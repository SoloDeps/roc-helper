import { OttomanAreaData } from "@/types/shared";

// Zones baltes — `trading_expansion.TradingExpansion_BalticNations_N`.
// Partie 1 : zones 0 à 10. Partie 2 : zones 11 à 18 (comptoirs `ComingSoon`).
// Les zones 0 et 11 ouvrent chaque partie et ne coûtent rien.
export const areas_table: OttomanAreaData = {
  0: [],
  1: [
    { amount: 50000, resource: "lubeck_mark" },
    { amount: 5000, resource: "amber" },
    { amount: 5000, resource: "pelt" },
  ],
  2: [
    { amount: 75000, resource: "lubeck_mark" },
    { amount: 15000, resource: "amber" },
    { amount: 15000, resource: "pelt" },
  ],
  3: [
    { amount: 90000, resource: "lubeck_mark" },
    { amount: 15000, resource: "amber" },
    { amount: 15000, resource: "pelt" },
  ],
  4: [
    { amount: 160000, resource: "lubeck_mark" },
    { amount: 20000, resource: "amber" },
    { amount: 20000, resource: "pelt" },
  ],
  5: [
    { amount: 250000, resource: "lubeck_mark" },
    { amount: 20000, resource: "pelt" },
    { amount: 6000, resource: "baltic_oil" },
  ],
  6: [
    { amount: 300000, resource: "lubeck_mark" },
    { amount: 20000, resource: "amber" },
    { amount: 6000, resource: "draperies" },
  ],
  7: [
    { amount: 350000, resource: "lubeck_mark" },
    { amount: 7500, resource: "baltic_oil" },
    { amount: 7500, resource: "draperies" },
  ],
  8: [
    { amount: 400000, resource: "lubeck_mark" },
    { amount: 9000, resource: "baltic_oil" },
    { amount: 9000, resource: "draperies" },
  ],
  9: [
    { amount: 450000, resource: "lubeck_mark" },
    { amount: 10000, resource: "baltic_oil" },
    { amount: 10000, resource: "draperies" },
  ],
  10: [
    { amount: 500000, resource: "lubeck_mark" },
    { amount: 10000, resource: "baltic_oil" },
    { amount: 10000, resource: "draperies" },
  ],
  11: [],
  12: [
    { amount: 100000, resource: "lubeck_mark" },
    { amount: 20000, resource: "amber" },
    { amount: 20000, resource: "pelt" },
  ],
  13: [
    { amount: 250000, resource: "lubeck_mark" },
    { amount: 10000, resource: "baltic_oil" },
    { amount: 10000, resource: "draperies" },
  ],
  14: [
    { amount: 250000, resource: "lubeck_mark" },
    { amount: 10000, resource: "baltic_oil" },
    { amount: 10000, resource: "draperies" },
  ],
  15: [
    { amount: 400000, resource: "lubeck_mark" },
    { amount: 10000, resource: "baltic_fish" },
    { amount: 10000, resource: "beeswax" },
  ],
  16: [
    { amount: 750000, resource: "lubeck_mark" },
    { amount: 15000, resource: "baltic_fish" },
    { amount: 15000, resource: "beeswax" },
  ],
  17: [
    { amount: 1000000, resource: "lubeck_mark" },
    { amount: 20000, resource: "baltic_fish" },
    { amount: 6000, resource: "salted_herring" },
  ],
  18: [
    { amount: 1000000, resource: "lubeck_mark" },
    { amount: 20000, resource: "beeswax" },
    { amount: 6000, resource: "candles" },
  ],
};

/**
 * Prérequis de chaque zone (`requiredExpansions`), par numéro de zone.
 * Aucun écran ne les affiche encore, ni pour les Ottomans.
 */
export const area_requirements: Record<number, number[]> = {
  0: [],
  1: [0],
  2: [0],
  3: [1, 2],
  4: [1, 2],
  5: [1, 2],
  6: [4],
  7: [5, 6],
  8: [5, 6],
  9: [7, 8],
  10: [8, 9],
  11: [],
  12: [11],
  13: [11],
  14: [12],
  15: [13],
  16: [12, 15],
  17: [16],
  18: [15, 16],
};
