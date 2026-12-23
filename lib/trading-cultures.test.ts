import { beforeEach, describe, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { area_requirements } from "@/data/allieds/baltic/areas";
import { getBuildings } from "@/lib/catalog";
import { goodsByCivilization } from "@/lib/constants";
import { getBuildingData } from "@/lib/element-data-loader";
import { calculateTotalCosts } from "@/lib/utils/calculations";
import {
  TRADING_CULTURES,
  getAllTradePosts,
  getAreaData,
  getAvailableAreas,
  getTradingCulture,
  getTradingSelectionKind,
  hasAreaData,
  isAreaReleased,
  isPremiumTradePost,
  parseAreaId,
  parseTradePostId,
} from "@/lib/trading-cultures";
import type { Good } from "@/types/shared";

// ─── Fausse base : juste ce que le code testé appelle sur Dexie ──────────────

type Row = { id: string; hidden: number; levels?: Record<string, number> };

class FakeTable {
  rows = new Map<string, Row>();
  fill(...rows: Row[]) {
    this.rows = new Map(rows.map((r) => [r.id, r]));
  }
  ids = () => [...this.rows.keys()];
  get = async (id: string) => this.rows.get(id);
  toArray = async () => [...this.rows.values()];
  bulkPut = async (rows: Row[]) => rows.forEach((r) => this.rows.set(r.id, r));
  where = () => ({
    startsWith: (prefix: string) => {
      const match = () =>
        [...this.rows.values()].filter((r) => r.id.startsWith(prefix));
      return {
        toArray: async () => match(),
        delete: async () => match().forEach((r) => this.rows.delete(r.id)),
      };
    },
  });
}

const db = vi.hoisted(
  () => ({}) as { ottomanAreas: FakeTable; ottomanTradePosts: FakeTable },
);
vi.mock("@/lib/db/schema", () => ({ getWikiDB: () => db }));

import {
  getAllHydratedAreas,
  getAllHydratedTradePosts,
} from "@/lib/db/data-hydration";
import { deleteAllAreas, deleteAllTradePosts } from "@/lib/db/delete-utils";
import {
  toggleHideAllAreas,
  toggleHideAllTradePosts,
} from "@/lib/db/hide-show-utils";

const NO_LEVEL = { unlock: 0, lvl2: 0, lvl3: 0, lvl4: 0, lvl5: 0, lvl6: 0 };

beforeEach(() => {
  db.ottomanAreas = new FakeTable();
  db.ottomanTradePosts = new FakeTable();
});

// ─── Identifiants enregistrés chez les utilisateurs ──────────────────────────

describe("identifiants Dexie", () => {
  it("les comptoirs ottomans gardent leur position", () => {
    const ids = getAllTradePosts("ottoman").map((tp) => `${tp.id} ${tp.name}`);
    expect(ids).toHaveLength(32);
    expect(ids[0]).toBe("otp_0 Cunda Village");
    expect(ids[7]).toBe("otp_7 Hadrianopolis City");
    expect(ids[17]).toBe("otp_17 Bursa City");
    expect(ids[18]).toBe("otp_18 Mut Village");
    expect(ids[31]).toBe("otp_31 Rize City");
  });

  it("les comptoirs baltes portent le numéro du jeu", () => {
    const byId = new Map(getAllTradePosts("baltic").map((tp) => [tp.id, tp]));
    expect([...byId.keys()].sort()).toEqual(
      Array.from({ length: 32 }, (_, i) => `btp_${i + 1}`).sort(),
    );
    expect(byId.get("btp_1")?.name).toBe("Borgholm Village");
    expect(byId.get("btp_2")?.name).toBe("Stockholm City");
    expect(byId.get("btp_32")?.name).toBe("Skanör City");
  });

  it("un id se relit dans sa culture, un id inconnu est ignoré", () => {
    expect(parseAreaId("oa_3")?.culture.id).toBe("ottoman");
    expect(parseAreaId("ba_3")?.culture.id).toBe("baltic");
    expect(parseTradePostId("otp_3")?.tradePost.name).toBe("Bozcaada Village");
    expect(parseTradePostId("btp_3")?.tradePost.name).toBe("Visby City");
    for (const id of ["oa_99", "xx_1", "otp_1", ""]) {
      expect(parseAreaId(id)).toBeNull();
    }
    for (const id of ["otp_32", "btp_0", "btp_33", "ba_1"]) {
      expect(parseTradePostId(id)).toBeNull();
    }
  });
});

// ─── Données baltes ──────────────────────────────────────────────────────────

describe("données Baltic Nations", () => {
  const posts = getAllTradePosts("baltic");

  it("19 zones, seules 0 et 11 sont gratuites", () => {
    const areas = getAvailableAreas("baltic");
    expect(areas).toEqual(Array.from({ length: 19 }, (_, i) => i));
    expect(areas.filter((a) => !hasAreaData("baltic", a))).toEqual([0, 11]);
    expect(getAreaData("baltic", 1)).toEqual([
      { amount: 50000, resource: "lubeck_mark" },
      { amount: 5000, resource: "amber" },
      { amount: 5000, resource: "pelt" },
    ]);
    expect(getAreaData("baltic", 18)).toEqual([
      { amount: 1000000, resource: "lubeck_mark" },
      { amount: 20000, resource: "beeswax" },
      { amount: 6000, resource: "candles" },
    ]);
  });

  it("seule la partie 1 balte est sortie, toutes les zones ottomanes le sont", () => {
    const released = (id: "ottoman" | "baltic") =>
      getAvailableAreas(id).filter((a) => isAreaReleased(id, a));
    expect(released("baltic")).toEqual(Array.from({ length: 11 }, (_, i) => i));
    expect(released("ottoman")).toEqual(getAvailableAreas("ottoman"));
    expect(posts.filter((tp) => isAreaReleased("baltic", tp.area))).toHaveLength(18);
  });

  it("les prérequis restent dans la même partie et précèdent la zone", () => {
    expect(Object.keys(area_requirements)).toHaveLength(19);
    expect(area_requirements[16]).toEqual([12, 15]);
    for (const [area, required] of Object.entries(area_requirements)) {
      for (const r of required) {
        expect(r).toBeLessThan(Number(area));
        expect(r >= 11).toBe(Number(area) >= 11);
      }
    }
  });

  it("32 comptoirs, dont 6 premium et 10 villes, un ou deux par zone", () => {
    expect(posts).toHaveLength(32);
    expect(posts.filter(isPremiumTradePost)).toHaveLength(6);
    expect(
      getAllTradePosts("ottoman").filter(isPremiumTradePost).map((tp) => tp.id),
    ).toEqual(["otp_4", "otp_6", "otp_10", "otp_14", "otp_20", "otp_22"]);
    expect(posts.filter((tp) => tp.name.endsWith(" City"))).toHaveLength(10);
    expect(new Set(posts.map((tp) => tp.area)).size).toBe(19);
  });

  it("« when » est le niveau de départ : when 1 paie le niveau 2", () => {
    const levels = (id: string) => parseTradePostId(id)!.tradePost.levels;
    expect(levels("btp_1")[1]).toEqual([
      { amount: 25000, resource: "lubeck_mark" },
      { amount: 5000, resource: "draperies" },
    ]);
    expect(levels("btp_1")[2]).toEqual([
      { amount: 10000, resource: "lubeck_mark" },
      { amount: 300, resource: "primary_he" },
      { amount: 1, resource: "baltic_trade_village_silver_upkey" },
    ]);
    expect(levels("btp_32")[6]).toEqual([
      { amount: 125000, resource: "lubeck_mark" },
      { amount: 1000, resource: "secondary_he" },
      { amount: 1000, resource: "tertiary_he" },
      { amount: 1, resource: "baltic_trade_city_advanced_upkey" },
    ]);
    expect(levels("btp_16")[6]).toEqual([{ amount: 890, resource: "gems" }]);
    expect(levels("btp_7")[6]).toEqual([{ amount: 990, resource: "gems" }]);
  });

  it("chaque ressource a une icône et une place dans les totaux", () => {
    const known = new Set([
      "gems",
      "primary_he",
      "secondary_he",
      "tertiary_he",
      ...goodsByCivilization["BALTIC NATIONS"].goods,
      ...goodsByCivilization.ITEMS.goods,
    ]);
    const goods: Good[] = [
      ...Object.values(getTradingCulture("baltic").areas).flat(),
      ...posts.flatMap((tp) => Object.values<Good[]>(tp.levels).flat()),
    ];
    const used = new Set(goods.map((g) => g.resource));
    expect(used.size).toBeGreaterThan(20);
    for (const resource of used) {
      expect(known, resource).toContain(resource);
      if (resource.endsWith("_he")) continue;
      const icon = path.resolve(`public/images/goods/${resource}.webp`);
      expect(existsSync(icon), resource).toBe(true);
    }
  });

  it("le bateau est au catalogue et mène à sa fiche", () => {
    const [ship] = getBuildings("baltic", "baltic_ship");
    expect(getBuildingData(`baltic_${ship.id}`)?.name).toBe(
      "Baltic Nations Ship",
    );
    expect(getTradingSelectionKind("baltic", "baltic_ship")).toBeUndefined();
    expect(getTradingSelectionKind("baltic", "baltic_areas")).toBe("areas");
    expect(getTradingSelectionKind("ottoman", "ottoman_tradeposts")).toBe(
      "tradeposts",
    );
  });
});

// ─── Tables partagées ────────────────────────────────────────────────────────

describe("opérations de masse limitées à une culture", () => {
  beforeEach(() => {
    db.ottomanAreas.fill(
      { id: "oa_1", hidden: 0 },
      { id: "oa_18", hidden: 1 },
      { id: "ba_1", hidden: 0 },
    );
    db.ottomanTradePosts.fill(
      { id: "otp_0", hidden: 0, levels: NO_LEVEL },
      { id: "btp_1", hidden: 0, levels: NO_LEVEL },
    );
  });

  it("supprimer une culture garde l'autre", async () => {
    await deleteAllAreas("baltic");
    await deleteAllTradePosts("ottoman");
    expect(db.ottomanAreas.ids()).toEqual(["oa_1", "oa_18"]);
    expect(db.ottomanTradePosts.ids()).toEqual(["btp_1"]);
  });

  it("masquer puis réafficher une culture ne touche pas l'autre", async () => {
    const hidden = (t: FakeTable) => [...t.rows.values()].map((r) => r.hidden);
    await toggleHideAllAreas("ottoman");
    expect(hidden(db.ottomanAreas)).toEqual([1, 1, 0]);
    await toggleHideAllAreas("ottoman");
    expect(hidden(db.ottomanAreas)).toEqual([0, 0, 0]);
    await toggleHideAllTradePosts("baltic");
    expect(hidden(db.ottomanTradePosts)).toEqual([0, 1]);
  });
});

describe("hydratation et totaux", () => {
  it("sépare les cultures et additionne les deux", async () => {
    db.ottomanAreas.fill(
      { id: "oa_1", hidden: 0 },
      { id: "ba_1", hidden: 0 },
      { id: "ba_2", hidden: 1 },
    );
    db.ottomanTradePosts.fill(
      { id: "otp_1", hidden: 0, levels: NO_LEVEL },
      { id: "btp_1", hidden: 0, levels: { ...NO_LEVEL, unlock: 1, lvl6: 1 } },
    );
    const areas = await getAllHydratedAreas();
    const posts = await getAllHydratedTradePosts();
    expect(areas.map((a) => a.culture)).toEqual(["ottoman", "baltic", "baltic"]);
    expect(posts.map((p) => p.culture)).toEqual(["ottoman", "baltic"]);

    const totals = calculateTotalCosts([], [], areas, posts, []);
    // Ottoman : zone 50 000 + Urla (5 000 + 4 × 10 000 + 50 000)
    expect(totals.main.aspers).toBe(145000);
    // Balte : zone 50 000 + Borgholm niv. 2 à 5 (4 × 10 000), zone 2 masquée
    expect(totals.main.lubeck_mark).toBe(90000);
    expect(totals.main.baltic_trade_village_silver_upkey).toBe(1);
    expect(totals.main.trade_village_silver_upkey).toBe(1);
    expect(totals.goods.get("amber")).toBe(5000);
    expect(totals.goods.get("primary_he")).toBe(1200);
    expect(totals.goods.get("wheat")).toBe(5000);
  });

  it("aucune culture ne partage un préfixe", () => {
    const prefixes = TRADING_CULTURES.flatMap((c) => [
      c.areaPrefix,
      c.tradePostPrefix,
    ]);
    expect(new Set(prefixes).size).toBe(prefixes.length);
  });
});
