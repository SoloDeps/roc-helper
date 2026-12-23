import { TradePostData } from "@/types/shared";

// Coûts d'amélioration : tables `Dac_TradePost_BalticNations_*_UpgradeCosts_*`.
// Leur `when` est le niveau de DÉPART : `when = 1` est ici le niveau 2.

type LevelCost = { amount: number; resource: string };

const KEY_TIERS = ["silver", "gold", "platinum", "diamond", "advanced"] as const;

function buildLevels(
  unlockCost: LevelCost[],
  upgradeCost: (step: number) => LevelCost[],
): TradePostData["levels"] {
  return {
    1: unlockCost,
    2: upgradeCost(0),
    3: upgradeCost(1),
    4: upgradeCost(2),
    5: upgradeCost(3),
    6: upgradeCost(4),
  };
}

function village(marks: number[], primary: number[]) {
  return (unlockCost: LevelCost[] = []) =>
    buildLevels(unlockCost, (i) => [
      { amount: marks[i], resource: "lubeck_mark" },
      { amount: primary[i], resource: "primary_he" },
      { amount: 1, resource: `baltic_trade_village_${KEY_TIERS[i]}_upkey` },
    ]);
}

function city(marks: number[], secondary: number[], tertiary: number[]) {
  return (unlockCost: LevelCost[] = []) =>
    buildLevels(unlockCost, (i) => [
      { amount: marks[i], resource: "lubeck_mark" },
      { amount: secondary[i], resource: "secondary_he" },
      { amount: tertiary[i], resource: "tertiary_he" },
      { amount: 1, resource: `baltic_trade_city_${KEY_TIERS[i]}_upkey` },
    ]);
}

function premium(gems: number[]) {
  return (unlockCost: LevelCost[] = []) =>
    buildLevels(unlockCost, (i) => [{ amount: gems[i], resource: "gems" }]);
}

const villagePart1 = village(
  [10000, 10000, 10000, 10000, 50000],
  [300, 300, 300, 300, 1000],
);
const villagePart2 = village(
  [40000, 45000, 50000, 55000, 60000],
  [500, 600, 700, 850, 1000],
);
const cityPart1 = city(
  [50000, 50000, 50000, 50000, 100000],
  [500, 500, 500, 500, 1000],
  [500, 500, 500, 500, 500],
);
const cityPart2 = city(
  [100000, 105000, 110000, 115000, 125000],
  [500, 600, 700, 850, 1000],
  [500, 600, 700, 850, 1000],
);
const villagePremium = premium(
  [490, 590, 690, 790, 890],
);
const cityPremium = premium(
  [590, 690, 790, 890, 990],
);

/**
 * `gameId` est le numéro du jeu (`TradePost_BalticNations_NN_*`) et sert
 * d'identifiant Dexie (`btp_N`) : ne jamais le changer.
 */
export const trade_post_table: TradePostData[] = [
  // ── AREA 0 ──
  {
    gameId: 9,
    area: 0,
    name: "Noteborg Village",
    resource: "pelt",
    levels: villagePart1([
      { amount: 5000, resource: "lubeck_mark" },
    ]),
  },
  {
    gameId: 10,
    area: 0,
    name: "Cranz Village",
    resource: "amber",
    levels: villagePart1(),
  },
  // ── AREA 1 ──
  {
    gameId: 4,
    area: 1,
    name: "Libau Village",
    resource: "amber",
    levels: villagePart1([
      { amount: 25000, resource: "lubeck_mark" },
      { amount: 10000, resource: "pelt" },
    ]),
  },
  {
    gameId: 11,
    area: 1,
    name: "Kalmar Village",
    resource: "pelt",
    levels: villagePart1(),
  },
  // ── AREA 2 ──
  {
    gameId: 15,
    area: 2,
    name: "Salis Village",
    resource: "pelt",
    levels: villagePart1(),
  },
  {
    gameId: 16,
    area: 2,
    name: "Memel Village",
    resource: "amber",
    levels: villagePremium([
      { amount: 390, resource: "gems" },
    ]),
  },
  // ── AREA 3 ──
  {
    gameId: 13,
    area: 3,
    name: "Helsinki Village",
    resource: "pelt",
    levels: villagePremium([
      { amount: 390, resource: "gems" },
    ]),
  },
  {
    gameId: 14,
    area: 3,
    name: "Rostock City",
    resource: "draperies",
    levels: cityPart1([
      { amount: 35000, resource: "lubeck_mark" },
      { amount: 15000, resource: "pelt" },
    ]),
  },
  // ── AREA 4 ──
  {
    gameId: 3,
    area: 4,
    name: "Visby City",
    resource: "baltic_oil",
    levels: cityPart1([
      { amount: 10000, resource: "lubeck_mark" },
      { amount: 10000, resource: "amber" },
    ]),
  },
  // ── AREA 5 ──
  {
    gameId: 5,
    area: 5,
    name: "Riga City",
    resource: "draperies",
    levels: cityPart1(),
  },
  // ── AREA 6 ──
  {
    gameId: 1,
    area: 6,
    name: "Borgholm Village",
    resource: "pelt",
    levels: villagePart1([
      { amount: 25000, resource: "lubeck_mark" },
      { amount: 5000, resource: "draperies" },
    ]),
  },
  {
    gameId: 2,
    area: 6,
    name: "Stockholm City",
    resource: "baltic_oil",
    levels: cityPremium([
      { amount: 490, resource: "gems" },
    ]),
  },
  // ── AREA 7 ──
  {
    gameId: 6,
    area: 7,
    name: "Pillau Village",
    resource: "amber",
    levels: villagePart1(),
  },
  // ── AREA 8 ──
  {
    gameId: 12,
    area: 8,
    name: "Pernau Village",
    resource: "pelt",
    levels: villagePart1(),
  },
  // ── AREA 9 ──
  {
    gameId: 7,
    area: 9,
    name: "Lübeck City",
    resource: "draperies",
    levels: cityPremium([
      { amount: 490, resource: "gems" },
    ]),
  },
  {
    gameId: 8,
    area: 9,
    name: "Hela Village",
    resource: "amber",
    levels: villagePart1(),
  },
  // ── AREA 10 ──
  {
    gameId: 17,
    area: 10,
    name: "Travemünde Village",
    resource: "amber",
    levels: villagePart1(),
  },
  {
    gameId: 18,
    area: 10,
    name: "Stralsund City",
    resource: "baltic_oil",
    levels: cityPart1([
      { amount: 20000, resource: "lubeck_mark" },
      { amount: 15000, resource: "amber" },
    ]),
  },
  // ── AREA 11 ──
  {
    gameId: 19,
    area: 11,
    name: "Wenden Village",
    resource: "beeswax",
    levels: villagePart2(),
  },
  {
    gameId: 20,
    area: 11,
    name: "Fischland Village",
    resource: "baltic_fish",
    levels: villagePart2(),
  },
  // ── AREA 12 ──
  {
    gameId: 21,
    area: 12,
    name: "Vitt Village",
    resource: "baltic_fish",
    levels: villagePremium([
      { amount: 490, resource: "gems" },
    ]),
  },
  {
    gameId: 22,
    area: 12,
    name: "Fellin Village",
    resource: "beeswax",
    levels: villagePart2(),
  },
  // ── AREA 13 ──
  {
    gameId: 23,
    area: 13,
    name: "Kaunas Village",
    resource: "beeswax",
    levels: villagePremium([
      { amount: 490, resource: "gems" },
    ]),
  },
  {
    gameId: 24,
    area: 13,
    name: "Novgorod City",
    resource: "candles",
    levels: cityPart2([
      { amount: 50000, resource: "lubeck_mark" },
      { amount: 30000, resource: "amber" },
    ]),
  },
  // ── AREA 14 ──
  {
    gameId: 25,
    area: 14,
    name: "Hiddensee Village",
    resource: "baltic_fish",
    levels: villagePart2(),
  },
  {
    gameId: 26,
    area: 14,
    name: "Falsterbo City",
    resource: "salted_herring",
    levels: cityPart2([
      { amount: 50000, resource: "lubeck_mark" },
      { amount: 30000, resource: "pelt" },
    ]),
  },
  // ── AREA 15 ──
  {
    gameId: 27,
    area: 15,
    name: "Leba Village",
    resource: "baltic_fish",
    levels: villagePart2(),
  },
  // ── AREA 16 ──
  {
    gameId: 28,
    area: 16,
    name: "Kokenhusen Village",
    resource: "beeswax",
    levels: villagePart2(),
  },
  {
    gameId: 29,
    area: 16,
    name: "Farö Village",
    resource: "baltic_fish",
    levels: villagePart2([
      { amount: 50000, resource: "lubeck_mark" },
      { amount: 12000, resource: "draperies" },
    ]),
  },
  // ── AREA 17 ──
  {
    gameId: 30,
    area: 17,
    name: "Wolmar Village",
    resource: "beeswax",
    levels: villagePart2([
      { amount: 50000, resource: "lubeck_mark" },
      { amount: 12000, resource: "baltic_oil" },
    ]),
  },
  {
    gameId: 31,
    area: 17,
    name: "Dorpat City",
    resource: "candles",
    levels: cityPart2(),
  },
  // ── AREA 18 ──
  {
    gameId: 32,
    area: 18,
    name: "Skanör City",
    resource: "salted_herring",
    levels: cityPart2(),
  },
];
