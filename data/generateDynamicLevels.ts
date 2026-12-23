import {
  BuildingLevel,
  Costs,
  EraCode,
  EraGoodsMap,
  EraGoods,
} from "@/types/shared";
import {
  ERA_ORDER,
  ERA_GOODS,
  BuildingId,
  getEraForLevel,
  getMaxQtyForBuilding,
  getPrevEra,
} from "@/data/config";

// ─────────────────────────────────────────────────────────────────────────────
// Helpers internes
// ─────────────────────────────────────────────────────────────────────────────

function eraBuildingLevel(level: number): 1 | 2 | 3 {
  return (((level - 1) % 3) + 1) as 1 | 2 | 3;
}

function getGoods(era: EraCode, eraGoodsMap?: EraGoodsMap): EraGoods {
  const goods = eraGoodsMap?.[era] ?? ERA_GOODS[era];
  if (!goods)
    throw new Error(
      `[generateDynamicLevels] Goods manquants pour l'ere "${era}"`,
    );
  return goods;
}

// ─────────────────────────────────────────────────────────────────────────────
// Pattern A — 3 niveaux par ère
// small_home, average_home, rural_farm, domestic_farm…
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Les formules Lua du game design (`Lua_Building_City_<Bâtiment>_*`) lues avec
 * leur `entityLevel` :
 *
 *  - CONSTRUCTION : `entityLevel` = niveau construit (`level`). Le coût de
 *    construction du niveau 40 est la formule évaluée en 40.
 *  - UPGRADE : `entityLevel` = niveau de DÉPART (`level - 1`). Le coût pour
 *    atteindre le niveau 41 est la formule évaluée en 40 — c'est elle qui
 *    reproduit l'upgrade statique 39 → 40 de la chaîne EG.
 */
export interface StandardLevelConfig {
  buildingId: BuildingId;
  defaultMaxQty: number;
  /**
   * Montant de bien de l'upgrade, indexé par `eraPos - 1` (niveaux 1, 2, 3 de
   * l'ère). `Lua_Building_City_*_LevelUp_GoodCost_1` le donne par
   * `entityLevel % 3` sur le niveau de départ : `% 3 == 1` → `goodsAmounts[1]`,
   * `% 3 == 2` → `goodsAmounts[2]`, `% 3 == 0` → `goodsAmounts[0]`.
   */
  goodsAmounts: [number, number, number];
  constructionGoodsAmount: number;
  upgrade: {
    coins: (level: number) => number;
    food: (level: number) => number;
  };
  construction: {
    coins: (level: number) => number;
    food: (level: number) => number;
  };
  level40Upgrade?: {
    coins: number;
    food: number;
    goodsSource: "previous" | "current";
    goodsAmount: number;
    extraGoods: { amount: number; resource: string }[];
  };
  eraGoodsMap?: EraGoodsMap;
}

export function generateStandardLevels(
  config: StandardLevelConfig,
  startLevel: number = 40,
  maxLevel?: number,
): BuildingLevel[] {
  const computedMax = maxLevel ?? ERA_ORDER.length * 3;
  const levels: BuildingLevel[] = [];

  // Persiste le max_qty courant sur les 3 niveaux d'une même ère.
  // Initialisé au defaultMaxQty pour couvrir un éventuel startLevel non aligné sur eraPos=1.
  let currentMaxQty: number = config.defaultMaxQty;

  for (let level = startLevel; level <= computedMax; level++) {
    const eraPos = eraBuildingLevel(level);
    const currentEra = getEraForLevel(level);
    const previousEra = getPrevEra(currentEra);
    // Les biens se lisent sur l'ère du niveau de DÉPART (`level - 1`), décalée
    // d'une ère par `OffsetModulo_1` au 2e niveau : deux montées en biens de
    // l'ère précédente (1er niveau : départ encore dans l'ère précédente ;
    // 2e niveau : offset -1), puis une en biens de l'ère courante. Relevé en
    // jeu : 40 et 41 en biens EG, 42 en biens LG.
    const goodsEra = eraPos === 3 ? currentEra : previousEra;
    const goodsAmount = config.goodsAmounts[eraPos - 1];

    // ── Upgrade ──────────────────────────────────────────────────────────────
    let upgrade: Costs;

    if (level === 40 && config.level40Upgrade) {
      const l40 = config.level40Upgrade;
      const sourceEra =
        l40.goodsSource === "previous" ? previousEra : currentEra;
      const [g1, g2, g3] = getGoods(sourceEra, config.eraGoodsMap);
      upgrade = {
        coins: l40.coins,
        food: l40.food,
        goods: [
          { amount: l40.goodsAmount, resource: g1 },
          { amount: l40.goodsAmount, resource: g2 },
          { amount: l40.goodsAmount, resource: g3 },
          ...l40.extraGoods,
        ],
      };
    } else {
      const [g1, g2, g3] = getGoods(goodsEra, config.eraGoodsMap);
      upgrade = {
        coins: config.upgrade.coins(level),
        food: config.upgrade.food(level),
        goods: [
          { amount: goodsAmount, resource: g1 },
          { amount: goodsAmount, resource: g2 },
          { amount: goodsAmount, resource: g3 },
        ],
      };
    }

    // ── Construction + max_qty ────────────────────────────────────────────────
    // max_qty est recalculé à l'entrée d'une nouvelle ère (eraPos === 1)
    // puis propagé sur les niveaux 2 et 3 de la même ère via currentMaxQty.
    let construction: Costs | undefined;

    if (eraPos === 1) {
      const [g1, g2, g3] = getGoods(previousEra, config.eraGoodsMap);
      currentMaxQty =
        getMaxQtyForBuilding(currentEra, config.buildingId) ??
        config.defaultMaxQty;
      construction = {
        coins: config.construction.coins(level),
        food: config.construction.food(level),
        goods: [
          { amount: config.constructionGoodsAmount, resource: g1 },
          { amount: config.constructionGoodsAmount, resource: g2 },
          { amount: config.constructionGoodsAmount, resource: g3 },
        ],
      };
    }

    levels.push({
      level,
      era: currentEra,
      max_qty: currentMaxQty,
      upgrade,
      ...(construction !== undefined && { construction }),
    });
  }

  return levels;
}

// ─────────────────────────────────────────────────────────────────────────────
// Pattern B — 1 niveau par ère, level = eraIndex × 3, gems only
// luxurious_home, luxurious_farm…
// ─────────────────────────────────────────────────────────────────────────────

export interface LuxuryLevelConfig {
  buildingId: BuildingId;
  defaultMaxQty: number;
  upgrade: { gems: number };
  construction: { gems: (level: number) => number };
}

export function generateLuxuryLevels(
  config: LuxuryLevelConfig,
  startEraIndex: number = 14,
  maxEraIndex?: number,
): BuildingLevel[] {
  const computedMax = maxEraIndex ?? ERA_ORDER.length;
  const levels: BuildingLevel[] = [];

  for (let eraIndex = startEraIndex; eraIndex <= computedMax; eraIndex++) {
    const level = eraIndex * 3;
    const currentEra = ERA_ORDER[eraIndex - 1];
    if (!currentEra) continue;

    const max_qty =
      getMaxQtyForBuilding(currentEra, config.buildingId) ??
      config.defaultMaxQty;

    levels.push({
      level,
      era: currentEra,
      max_qty,
      upgrade: { gems: config.upgrade.gems },
      construction: { gems: config.construction.gems(level) },
    });
  }

  return levels;
}

// ─────────────────────────────────────────────────────────────────────────────
// Pattern C — 1 niveau par ère, level = era_index (pas ×3)
// little/compact/moderate/large/luxurious culture site, casernes
// ─────────────────────────────────────────────────────────────────────────────

export interface CultureLevelConfig {
  buildingId: BuildingId;
  defaultMaxQty: number;
  construction: {
    coins?: (level: number) => number;
    food?: (level: number) => number;
    gems?: (level: number) => number;
    /** Montant de chacun des 3 biens, payés en biens de l'ère du niveau. */
    currentEraGoods?: number;
  };
  upgrade: {
    coins?: (level: number) => number;
    food?: (level: number) => number;
    gems?: number;
    /** Montant de chacun des 3 biens, payés en biens de l'ère précédente. */
    previousEraGoods?: number;
  };
  eraGoodsMap?: EraGoodsMap;
}

export function generateCultureLevels(
  config: CultureLevelConfig,
  startEraIndex: number = 14,
  maxEraIndex?: number,
): BuildingLevel[] {
  const computedMax = maxEraIndex ?? ERA_ORDER.length;
  const levels: BuildingLevel[] = [];

  for (let eraIndex = startEraIndex; eraIndex <= computedMax; eraIndex++) {
    const level = eraIndex;
    const currentEra = ERA_ORDER[eraIndex - 1];
    if (!currentEra) continue;

    const max_qty =
      getMaxQtyForBuilding(currentEra, config.buildingId) ??
      config.defaultMaxQty;

    const construction: Costs = {
      ...(config.construction.coins !== undefined && {
        coins: config.construction.coins(level),
      }),
      ...(config.construction.food !== undefined && {
        food: config.construction.food(level),
      }),
      ...(config.construction.gems !== undefined && {
        gems: config.construction.gems(level),
      }),
      ...(config.construction.currentEraGoods !== undefined && {
        goods: getGoods(currentEra, config.eraGoodsMap).map(
          (resource) => ({ amount: config.construction.currentEraGoods!, resource }),
        ),
      }),
    };

    const upgrade: Costs = {
      ...(config.upgrade.coins !== undefined && {
        coins: config.upgrade.coins(level),
      }),
      ...(config.upgrade.food !== undefined && {
        food: config.upgrade.food(level),
      }),
      ...(config.upgrade.gems !== undefined && { gems: config.upgrade.gems }),
      ...(config.upgrade.previousEraGoods !== undefined && {
        goods: getGoods(getPrevEra(currentEra), config.eraGoodsMap).map(
          (resource) => ({ amount: config.upgrade.previousEraGoods!, resource }),
        ),
      }),
    };

    levels.push({
      level,
      era: currentEra,
      max_qty,
      construction,
      upgrade,
    });
  }

  return levels;
}
