// L'ère hanséatique (HE) entre dans l'application sans drapeau : ce que le game
// design déclare (1.154.4) est repris tel quel, le reste est absent.
import { describe, expect, it } from "vitest";
import { ERA_ORDER, ERA_GOODS, getEraForLevel } from "@/data/config";
import { smallHome } from "@/data/capital/homes/small_home";
import { littleCultureSite } from "@/data/capital/cultural_sites/little";
import { infantryBarracks } from "@/data/capital/barracks/infantry_barracks";
import { rangedBarracks } from "@/data/capital/barracks/ranged_barracks";
import { cavalryBarracks } from "@/data/capital/barracks/calvary_barracks";
import { heavyInfantryBarracks } from "@/data/capital/barracks/heavy_infantry_barracks";
import { siegeBarracks } from "@/data/capital/barracks/siege_barracks";
import { jewelerWorkshop } from "@/data/capital/workshops/jeweler";
import { alchemistWorkshop } from "@/data/capital/workshops/alchemist";
import { glassblowerWorkshop } from "@/data/capital/workshops/glassblower";
import { averageHome } from "@/data/capital/homes/average_home";
import { luxuriousHome } from "@/data/capital/homes/luxurious_home";
import { ruralFarm } from "@/data/capital/farms/rural_farm";
import { domesticFarm } from "@/data/capital/farms/domestic_farm";
import { moderateCultureSite } from "@/data/capital/cultural_sites/moderate";
import { compactCultureSite } from "@/data/capital/cultural_sites/compact";
import { shipyards } from "@/data/capital/ships/shipyards";
import { seafarerHouse } from "@/data/capital/harbor_houses/seafarer_house";
import { luxuriousSeafarerHouse } from "@/data/capital/harbor_houses/luxurious_seafarer_house";
import { commonWarehouse } from "@/data/capital/warehouses/common_warehouse";
import { largeWarehouse } from "@/data/capital/warehouses/large_warehouse";
import { pier } from "@/data/capital/port_facilities/pier";
import { lighthouse } from "@/data/capital/port_facilities/lighthouse";
import { kontor } from "@/data/capital/port_facilities/kontor";
import { getBuildings } from "@/lib/catalog";
import { getBuildingData } from "@/lib/element-data-loader";
import { workshopGroupIndex, workshopMaxQty } from "@/resolvers/workshops";
import type { BuildingData } from "@/types/shared";

const niveau = (b: BuildingData, level: number) => b.levels.find((l) => l.level === level);

describe("ère hanséatique", () => {
  it("suit LG dans l'ordre des ères, avec ses 3 rangs de biens", () => {
    expect(ERA_ORDER.slice(-2)).toEqual(["LG", "HE"]);
    expect(ERA_GOODS.HE).toEqual(["primary_he", "secondary_he", "tertiary_he"]);
    expect([43, 44, 45].map(getEraForLevel)).toEqual(["HE", "HE", "HE"]);
  });
});

describe("maisons — `Lua_Building_City_SmallHome_*`", () => {
  // `LevelUp_GoodCost_1` : `entityLevel % 3` → 1 : 1600, 2 : 600, 0 : 700,
  // évalué au niveau de départ, dont l'ère donne celle des biens ; `OffsetModulo_1`
  // la recule d'une ère à `% 3 == 1`. Soit 2 montées en biens de l'ère précédente, puis 1.
  // Relevé en jeu le 2026-10-26 : niv. 41 = 335 K · 670 K · 1 600 biens EG,
  // niv. 42 = 350 K · 700 K · 600 biens LG.
  it("upgrade : biens selon la formule courante, coins/food au niveau de départ", () => {
    const attendu = [
      [41, 335_000, 670_000, 1_600, "primary_eg"],
      [42, 350_000, 700_000, 600, "primary_lg"],
      [43, 365_000, 730_000, 700, "primary_lg"],
      [44, 380_000, 760_000, 1_600, "primary_lg"],
      [45, 395_000, 790_000, 600, "primary_he"],
    ] as const;
    for (const [level, coins, food, amount, resource] of attendu) {
      const upgrade = niveau(smallHome, level)?.upgrade;
      expect(upgrade?.coins, `niv. ${level}`).toBe(coins);
      expect(upgrade?.food, `niv. ${level}`).toBe(food);
      expect(upgrade?.goods?.[0], `niv. ${level}`).toEqual({ amount, resource });
    }
  });

  it("construction HE évaluée au niveau construit", () => {
    expect(niveau(smallHome, 43)?.construction).toMatchObject({ coins: 4_300_000, food: 9_460_000 });
    expect(niveau(smallHome, 43)?.construction?.goods?.[0]).toEqual({ amount: 2_500, resource: "primary_lg" });
  });
});

describe("sites culturels — niveau 15", () => {
  it("construction en 15, upgrade en 14", () => {
    const l15 = niveau(littleCultureSite, 15);
    expect(l15?.era).toBe("HE");
    expect(l15?.construction).toEqual({ coins: 5_000_000, food: 2_900_000 });
    expect(l15?.upgrade).toEqual({ coins: 850_000, food: 438_000 });
  });
});

describe("casernes — `Lua_Building_City_*Barracks_*`", () => {
  const casernes = [
    [infantryBarracks, 2, [72_000_000, 40_000_000], [11_900_000, 6_600_000], 6_800, 8_500],
    [rangedBarracks, 1, [84_000_000, 52_000_000], [15_400_000, 7_400_000], 7_400, 9_250],
    [cavalryBarracks, 1, [95_000_000, 56_000_000], [16_400_000, 9_500_000], 8_800, 11_000],
    [heavyInfantryBarracks, 1, [118_000_000, 67_000_000], [20_100_000, 13_800_000], 10_000, 12_500],
    [siegeBarracks, 1, [148_000_000, 92_000_000], [24_000_000, 15_200_000], 12_400, 15_500],
  ] as const;

  for (const [caserne, maxQty, [cCoins, cFood], [uCoins, uFood], biens, biensHE] of casernes) {
    it(`${caserne.name} : niveau 15 en HE, construit en biens HE, monté en biens LG`, () => {
      expect(niveau(caserne, 15)).toEqual({
        level: 15,
        era: "HE",
        max_qty: maxQty,
        construction: {
          coins: cCoins,
          food: cFood,
          goods: ["primary_he", "secondary_he", "tertiary_he"].map((resource) => ({ amount: biensHE, resource })),
        },
        upgrade: {
          coins: uCoins,
          food: uFood,
          goods: ["primary_lg", "secondary_lg", "tertiary_lg"].map((resource) => ({ amount: biens, resource })),
        },
      });
    });
  }
});

describe("ateliers — niveau 3 HE", () => {
  it("HE rejoint le groupe Jeweler / Alchemist / Glassblower", () => {
    expect(workshopGroupIndex("HE")).toBe(workshopGroupIndex("LG"));
    expect([0, 1, 2].map((i) => workshopMaxQty("HE", i))).toEqual([3, 1, 1]);
  });

  for (const atelier of [jewelerWorkshop, alchemistWorkshop, glassblowerWorkshop]) {
    it(`${atelier.name} : niveau 3 en HE, biens LG`, () => {
      const lg = (amount: number) =>
        ["primary_lg", "secondary_lg", "tertiary_lg"].map((resource) => ({ amount, resource }));
      expect(niveau(atelier, 3)).toEqual({
        level: 3,
        era: "HE",
        max_qty: 3,
        construction: { coins: 55_000_000, food: 35_000_000, goods: lg(5_500) },
        upgrade: { coins: 12_000_000, food: 7_000_000, goods: lg(3_000) },
      });
    });
  }
});

describe("port — niveaux HE", () => {
  const he = (amounts: [number, number, number]) =>
    ["primary_he", "secondary_he", "tertiary_he"].map((resource, i) => ({ amount: amounts[i], resource }));

  it("Shipyard 3 : montée en aspers, biens HE, thé et brocart", () => {
    expect(niveau(shipyards, 3)?.upgrade).toEqual({
      aspers: 120_000,
      goods: [
        ...he([1_500, 1_500, 1_500]),
        { amount: 3_000, resource: "tea" },
        { amount: 3_000, resource: "brocade" },
      ],
    });
  });

  it("Common Warehouse s'arrête au niveau 4, amélioration vide", () => {
    expect(commonWarehouse.levels.map((l) => l.level)).toEqual([1, 2, 3, 4]);
    expect(niveau(commonWarehouse, 4)?.upgrade).toEqual({});
  });

  it("Pier 2 et Lighthouse 2 : amélioration sans coût", () => {
    expect(niveau(pier, 2)?.upgrade).toEqual({});
    expect(niveau(lighthouse, 2)?.upgrade).toEqual({});
  });

  it("Kontor : un seul niveau, au catalogue avec Pier et Lighthouse", () => {
    expect(kontor.levels).toEqual([
      {
        level: 1,
        era: "HE",
        max_qty: 1,
        construction: {
          goods: [
            { amount: 5_000, resource: "primary_lg" },
            { amount: 4_200, resource: "secondary_lg" },
            { amount: 4_200, resource: "tertiary_lg" },
            { amount: 10_000, resource: "tea" },
            { amount: 10_000, resource: "brocade" },
          ],
        },
      },
    ]);
    expect(getBuildings("harbor", "port_facilities")).toContainEqual({
      id: "kontor",
      name: "Kontor",
      imgType: "cultureSite",
    });
    expect(getBuildingData("harbor_kontor")?.levels).toEqual(kontor.levels);
  });
});

describe("quantités max HE — valeur LG + déblocages des technologies HE", () => {
  const cas = [
    [smallHome, 31, 32],
    [averageHome, 15, 16],
    [luxuriousHome, 12, 12],
    [ruralFarm, 14, 15],
    [domesticFarm, 12, 13],
    [littleCultureSite, 10, 11],
    [compactCultureSite, 9, 9],
    [moderateCultureSite, 7, 8],
    [shipyards, 14, 23],
    [seafarerHouse, 20, 34],
    [luxuriousSeafarerHouse, 2, 3],
    [commonWarehouse, 13, 21],
    [largeWarehouse, 2, 3],
  ] as const;

  for (const [batiment, lg, he] of cas) {
    it(`${batiment.name} : ${lg} → ${he}`, () => {
      const quantites = (era: string) =>
        batiment.levels.filter((l) => l.era === era).map((l) => l.max_qty);
      // Domestic Farm niv. 40 porte encore 11 dans la saisie LG : on lit le dernier niveau.
      expect(quantites("LG").at(-1)).toBe(lg);
      expect(new Set(quantites("HE"))).toEqual(new Set([he]));
    });
  }
});
