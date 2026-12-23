"use client";

import { getWikiDB } from "./schema";
import {
  getTechnologiesByEra,
  TECHNOLOGY_REGISTRY,
} from "@/data/technos-registry";
import { getBuildingData } from "@/lib/element-data-loader";
import {
  parseAreaId,
  parseTradePostId,
  type TradingCultureId,
} from "@/lib/trading-cultures";
import { getEraAbbr } from "@/lib/era-mappings";
import { slugify } from "@/lib/utils";
import { DEFAULT_MAX_QTY } from "@/data/config";
import { isRankGoodKey } from "@/resolvers/goods-keys";
import {
  parseBuildingId,
  positionWorkshopLabel,
  readWorkshopSelections,
  resolvePositionWorkshop,
  workshopMaxQty,
} from "@/resolvers/workshops";
import type { TechnoData } from "@/types/shared";

// ============================================================================
// TYPES HYDRATÉS
// ============================================================================

export interface HydratedTechno extends TechnoData {
  era: string;
  hidden: boolean; // calculator — exclure du total
  cp: boolean; // research tree — techno complétée
}

export interface HydratedBuilding {
  id: string;
  name: string;
  accordionName: string;
  /** true si c'est un workshop à position sans sélection du joueur */
  isUnresolvedWorkshop: boolean;
  imageName: string;
  imgLvl: boolean;
  category: string;
  subcategory: string;
  elementId: string;
  type: "construction" | "upgrade";
  era: string;
  level: number;
  maxQty: number;
  costs: {
    resources: Record<string, number>;
    goods: Array<{ resource: string; amount: number }>;
  };
  quantity: number;
  hidden: boolean;
}

export interface HydratedArea {
  id: string;
  culture: TradingCultureId;
  areaIndex: number;
  costs: {
    resources: Record<string, number>;
    goods: Array<{ resource: string; amount: number }>;
  };
  hidden: boolean;
}

export interface HydratedTradePost {
  id: string;
  culture: TradingCultureId;
  name: string;
  area: number;
  resource: string;
  levels: {
    unlock: boolean;
    lvl2: boolean;
    lvl3: boolean;
    lvl4: boolean;
    lvl5: boolean;
    lvl6: boolean;
  };
  costs: {
    resources: Record<string, number>;
    goods: Array<{ resource: string; amount: number }>;
  };
  sourceData?: {
    levels: { [key: number]: Array<{ resource: string; amount: number }> };
  };
  hidden: boolean;
}

// ============================================================================
// TECHNOS
// ============================================================================

export async function getHydratedTechnos(
  eraId: string,
): Promise<HydratedTechno[]> {
  const db = getWikiDB();
  const staticData = getTechnologiesByEra(eraId);
  const eraAbbr = getEraAbbr(eraId);
  const userStates = await db.technos
    .where("id")
    .startsWith(`${eraAbbr}_`)
    .toArray();
  const stateMap = new Map(userStates.map((s) => [s.id, s]));

  return staticData.map((techno) => {
    const state = stateMap.get(techno.id);
    return {
      ...techno,
      era: eraId,
      hidden: state ? !!state.hidden : false,
      cp: state ? !!state.cp : false,
    };
  });
}

export async function getAllHydratedTechnos(): Promise<HydratedTechno[]> {
  const db = getWikiDB();
  const userStates = await db.technos.toArray();
  const result: HydratedTechno[] = [];

  for (const state of userStates) {
    if (!state.id.match(/^([a-z]{2})_(\d+)$/)) continue;
    let techno: TechnoData | undefined;
    let foundEraId: string | undefined;

    for (const eraId of Object.keys(TECHNOLOGY_REGISTRY)) {
      techno = getTechnologiesByEra(eraId).find((t) => t.id === state.id);
      if (techno) {
        foundEraId = eraId;
        break;
      }
    }

    if (techno && foundEraId) {
      result.push({
        ...techno,
        era: foundEraId,
        hidden: !!state.hidden,
        cp: !!state.cp,
      });
    }
  }

  return result;
}

// ============================================================================
// BUILDINGS
// ============================================================================

// ── Ateliers de position ─────────────────────────────────────────────────────
// Un ID d'atelier porte la POSITION choisie par le joueur, pas le bâtiment :
// `capital_primary_workshop_construction_BA_1`. La traduction position →
// atelier réel vit dans `resolvers/workshops.ts`, seul propriétaire du sujet.

export async function getHydratedBuilding(
  id: string,
): Promise<HydratedBuilding | null> {
  const db = getWikiDB();
  const userState = await db.buildings.get(id);
  if (!userState) return null;

  const parsed = parseBuildingId(id);
  if (!parsed) return null;
  const { category, elementId, type, era, level } = parsed;

  // Une seule lecture du classement pour tout l'appel.
  const workshop = resolvePositionWorkshop(
    elementId,
    era,
    readWorkshopSelections(),
  );

  // Un atelier de position emprunte les données de l'atelier réel du joueur.
  const resolvedElementId = workshop ? workshop.buildingId : elementId;
  const buildingData = getBuildingData(`${category}_${resolvedElementId}`);
  if (!buildingData) return null;

  const levelData = buildingData.levels.find(
    (l) => l.level === level && l.era === era,
  );
  if (!levelData) return null;

  const costs = levelData[type];
  if (!costs) return null;

  const resources: Record<string, number> = {};
  const goods: Array<{ resource: string; amount: number }> = [];

  Object.entries(costs).forEach(([key, value]) => {
    if (key === "goods" && Array.isArray(value)) {
      value.forEach((g: { resource: string; amount: number }) => {
        if (g.resource)
          goods.push({ resource: slugify(g.resource), amount: g.amount });
      });
    } else if (typeof value === "number") {
      resources[key] = value;
    }
  });

  // L'accordéon nomme la POSITION ; la fiche nomme l'atelier que le joueur y a
  // rangé, ou « Workshop {ÈRE} » tant qu'il n'a rien rangé.
  const workshopQty = workshop
    ? workshopMaxQty(era, workshop.priorityIndex)
    : undefined;

  return {
    id,
    name: workshop
      ? (workshop.selectedName ?? `Workshop ${era}`)
      : buildingData.name,
    accordionName: workshop
      ? positionWorkshopLabel(workshop.priority)
      : buildingData.name,
    isUnresolvedWorkshop: workshop ? workshop.isDefault : false,
    imageName: buildingData.imageName || resolvedElementId,
    imgLvl: buildingData.imageName?.includes("_Lv") ?? false,
    category,
    subcategory: buildingData.subcategory || "unknown",
    elementId: resolvedElementId,
    type,
    era,
    level,
    maxQty: workshopQty ?? levelData.max_qty ?? DEFAULT_MAX_QTY,
    costs: { resources, goods },
    quantity: userState.qty ?? 1,
    hidden: !!userState.hidden,
  };
}

export async function getAllHydratedBuildings(): Promise<HydratedBuilding[]> {
  const db = getWikiDB();
  const userStates = await db.buildings.toArray();
  const result: HydratedBuilding[] = [];
  for (const state of userStates) {
    const hydrated = await getHydratedBuilding(state.id);
    if (hydrated) result.push(hydrated);
  }
  return result;
}

// ============================================================================
// ZONES DES CULTURES COMMERCIALES
// ============================================================================

export async function getHydratedArea(
  id: string,
): Promise<HydratedArea | null> {
  const parsed = parseAreaId(id);
  if (!parsed) return null;
  const { culture, areaIndex } = parsed;

  const db = getWikiDB();
  const userState = await db.ottomanAreas.get(id);

  const resources: Record<string, number> = {};
  const goods: Array<{ resource: string; amount: number }> = [];

  culture.areas[areaIndex].forEach((item) => {
    const resourceName = item.resource.toLowerCase();
    if (culture.goods.includes(resourceName)) {
      goods.push({ resource: slugify(resourceName), amount: item.amount });
    } else {
      resources[resourceName] = item.amount;
    }
  });

  return {
    id,
    culture: culture.id,
    areaIndex,
    costs: { resources, goods },
    hidden: userState ? !!userState.hidden : false,
  };
}

export async function getAllHydratedAreas(): Promise<
  HydratedArea[]
> {
  const db = getWikiDB();
  const userStates = await db.ottomanAreas.toArray();
  const result: HydratedArea[] = [];

  for (const state of userStates) {
    const hydrated = await getHydratedArea(state.id);
    if (hydrated) result.push(hydrated);
  }

  return result;
}

// ============================================================================
// COMPTOIRS DES CULTURES COMMERCIALES
// ============================================================================

function calculateTradePostCosts(
  tradePostData: {
    levels: { [key: number]: Array<{ resource: string; amount: number }> };
  },
  checkedLevels: HydratedTradePost["levels"],
  cultureGoods: string[],
): HydratedTradePost["costs"] {
  const costs: HydratedTradePost["costs"] = { resources: {}, goods: [] };
  const goodsMap = new Map<string, number>();
  const levelMapping: Record<keyof HydratedTradePost["levels"], number> =
    {
      unlock: 1,
      lvl2: 2,
      lvl3: 3,
      lvl4: 4,
      lvl5: 5,
      lvl6: 6,
    };

  Object.entries(checkedLevels).forEach(([levelKey, isChecked]) => {
    if (isChecked) return;
    const levelNum =
      levelMapping[levelKey as keyof HydratedTradePost["levels"]];
    const levelData = tradePostData.levels?.[levelNum];
    if (!levelData || !Array.isArray(levelData)) return;

    levelData.forEach((item) => {
      const resourceName = item.resource.toLowerCase();
      let normalizedResource = resourceName;
      if (
        resourceName.includes("_eg") ||
        resourceName.includes("lategothicera")
      ) {
        normalizedResource = slugify(resourceName);
      }
      if (
        cultureGoods.includes(resourceName) ||
        isRankGoodKey(normalizedResource)
      ) {
        const normalized = slugify(resourceName);
        goodsMap.set(normalized, (goodsMap.get(normalized) || 0) + item.amount);
      } else {
        costs.resources[resourceName] =
          ((costs.resources[resourceName] as number) || 0) + item.amount;
      }
    });
  });

  costs.goods = Array.from(goodsMap.entries()).map(([resource, amount]) => ({
    resource,
    amount,
  }));
  return costs;
}

export async function getHydratedTradePost(
  id: string,
): Promise<HydratedTradePost | null> {
  const parsed = parseTradePostId(id);
  if (!parsed) return null;
  const { culture, tradePost: tradePostData } = parsed;

  const db = getWikiDB();
  const userState = await db.ottomanTradePosts.get(id);

  const rawLevels = userState?.levels ?? {
    unlock: 0,
    lvl2: 0,
    lvl3: 0,
    lvl4: 0,
    lvl5: 0,
    lvl6: 0,
  };
  const levels: HydratedTradePost["levels"] = {
    unlock: !!rawLevels.unlock,
    lvl2: !!rawLevels.lvl2,
    lvl3: !!rawLevels.lvl3,
    lvl4: !!rawLevels.lvl4,
    lvl5: !!rawLevels.lvl5,
    lvl6: !!rawLevels.lvl6,
  };

  const sourceData = {
    levels: tradePostData.levels as unknown as {
      [key: number]: Array<{ resource: string; amount: number }>;
    },
  };

  return {
    id,
    culture: culture.id,
    name: tradePostData.name,
    area: tradePostData.area,
    resource: tradePostData.resource,
    levels,
    costs: calculateTradePostCosts(sourceData, levels, culture.goods),
    sourceData,
    hidden: userState ? !!userState.hidden : false,
  };
}

export async function getAllHydratedTradePosts(): Promise<
  HydratedTradePost[]
> {
  const db = getWikiDB();
  const userStates = await db.ottomanTradePosts.toArray();
  const result: HydratedTradePost[] = [];
  for (const state of userStates) {
    const hydrated = await getHydratedTradePost(state.id);
    if (hydrated) result.push(hydrated);
  }
  return result;
}
