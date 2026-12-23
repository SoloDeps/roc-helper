import type { PresetSection } from "./index";

// Quantités : upgrade = nombre max LG, construction = ce que HE débloque en plus
// (voir docs/game-schema/ere-hanseatique.md). Vérifié par 15_HE.test.ts.
export const sections_HE: PresetSection[] = [
  // ── Capital ──────────────────────────────────────────────────────────────
  {
    id: "capital_homes_HE",
    label: "Homes",
    category: "capital",
    entries: [
      { buildingId: "small_home",   type: "construction", era: "HE", level: 43, qty: 1  },
      { buildingId: "small_home",   type: "upgrade",      era: "HE", level: 43, qty: 31 },
      { buildingId: "small_home",   type: "upgrade",      era: "HE", level: 44, qty: 32 },
      { buildingId: "small_home",   type: "upgrade",      era: "HE", level: 45, qty: 32 },
      { buildingId: "average_home", type: "construction", era: "HE", level: 43, qty: 1  },
      { buildingId: "average_home", type: "upgrade",      era: "HE", level: 43, qty: 15 },
      { buildingId: "average_home", type: "upgrade",      era: "HE", level: 44, qty: 16 },
      { buildingId: "average_home", type: "upgrade",      era: "HE", level: 45, qty: 16 },
    ],
  },
  {
    id: "capital_farms_HE",
    label: "Farms",
    category: "capital",
    entries: [
      { buildingId: "rural_farm",    type: "construction", era: "HE", level: 43, qty: 1  },
      { buildingId: "rural_farm",    type: "upgrade",      era: "HE", level: 43, qty: 14 },
      { buildingId: "rural_farm",    type: "upgrade",      era: "HE", level: 44, qty: 15 },
      { buildingId: "rural_farm",    type: "upgrade",      era: "HE", level: 45, qty: 15 },
      { buildingId: "domestic_farm", type: "construction", era: "HE", level: 43, qty: 1  },
      { buildingId: "domestic_farm", type: "upgrade",      era: "HE", level: 43, qty: 12 },
      { buildingId: "domestic_farm", type: "upgrade",      era: "HE", level: 44, qty: 13 },
      { buildingId: "domestic_farm", type: "upgrade",      era: "HE", level: 45, qty: 13 },
    ],
  },
  {
    id: "capital_culture_sites_HE",
    label: "Cultural Sites",
    category: "capital",
    entries: [
      { buildingId: "little_culture_site",   type: "construction", era: "HE", level: 15, qty: 1  },
      { buildingId: "little_culture_site",   type: "upgrade",      era: "HE", level: 15, qty: 10 },
      { buildingId: "compact_culture_site",  type: "upgrade",      era: "HE", level: 15, qty: 9  },
      { buildingId: "moderate_culture_site", type: "construction", era: "HE", level: 15, qty: 1  },
      { buildingId: "moderate_culture_site", type: "upgrade",      era: "HE", level: 15, qty: 7  },
      { buildingId: "large_culture_site",    type: "upgrade",      era: "HE", level: 15, qty: 1  },
    ],
  },
  {
    id: "capital_barracks_HE",
    label: "Barracks",
    category: "capital",
    entries: [
      { buildingId: "infantry_barracks",       type: "upgrade", era: "HE", level: 15, qty: 2 },
      { buildingId: "ranged_barracks",         type: "upgrade", era: "HE", level: 15, qty: 1 },
      { buildingId: "cavalry_barracks",        type: "upgrade", era: "HE", level: 15, qty: 1 },
      { buildingId: "heavy_infantry_barracks", type: "upgrade", era: "HE", level: 15, qty: 1 },
      { buildingId: "siege_barracks",          type: "upgrade", era: "HE", level: 15, qty: 1 },
    ],
  },
  {
    id: "capital_workshops_HE",
    label: "Workshops",
    category: "capital",
    entries: [
      { buildingId: "secondary_workshop", type: "upgrade", era: "HE", level: 3, qty: 1 },
      { buildingId: "tertiary_workshop",  type: "upgrade", era: "HE", level: 3, qty: 1 },
      { buildingId: "primary_workshop",   type: "construction", era: "HE", level: 3, qty: 2 },
      { buildingId: "primary_workshop",   type: "upgrade", era: "HE", level: 3, qty: 4 },
    ],
  },
  // ── Harbor ───────────────────────────────────────────────────────────────
  {
    id: "harbor_seafarer_houses_HE",
    label: "Seafarer Houses",
    category: "harbor",
    entries: [
      { buildingId: "seafarer_house", type: "construction", era: "HE", level: 5, qty: 14 },
      { buildingId: "seafarer_house", type: "upgrade",      era: "HE", level: 5, qty: 20 },
      { buildingId: "seafarer_house", type: "upgrade",      era: "HE", level: 6, qty: 34 },
    ],
  },
  {
    id: "harbor_shipyards_HE",
    label: "Shipyards",
    category: "harbor",
    entries: [
      { buildingId: "shipyard", type: "construction", era: "HE", level: 3, qty: 9  },
      { buildingId: "shipyard", type: "upgrade",      era: "HE", level: 3, qty: 14 },
    ],
  },
  {
    id: "harbor_warehouses_HE",
    label: "Warehouses",
    category: "harbor",
    entries: [
      { buildingId: "common_warehouse", type: "construction", era: "HE", level: 4, qty: 8  },
      // Coût laissé vide dans les données (cas douteux, à vérifier en jeu)
      { buildingId: "common_warehouse", type: "upgrade",      era: "HE", level: 4, qty: 13 },
    ],
  },
  {
    id: "harbor_port_facilities_HE",
    label: "Port Facilities",
    category: "harbor",
    entries: [
      { buildingId: "kontor",     type: "construction", era: "HE", level: 1, qty: 1 },
      // Montées 1 → 2 déclarées sans coût par le jeu
      { buildingId: "lighthouse", type: "upgrade",      era: "HE", level: 2, qty: 5 },
      { buildingId: "pier",       type: "upgrade",      era: "HE", level: 2, qty: 5 },
    ],
  },
  // ── Baltic Nations, partie 1 (la partie 2 est encore `ComingSoon`) ───────
  {
    id: "baltic_ships_HE",
    label: "Ships",
    category: "baltic",
    entries: [
      { buildingId: "nations_ship", type: "upgrade", era: "HE", level: 2, qty: 1 },
    ],
  },
  {
    id: "baltic_areas_HE",
    label: "Areas",
    category: "baltic",
    entries: [
      // La zone 0 est gratuite
      { kind: "ottoman_area", areaId: "ba_1" },
      { kind: "ottoman_area", areaId: "ba_2" },
      { kind: "ottoman_area", areaId: "ba_3" },
      { kind: "ottoman_area", areaId: "ba_4" },
      { kind: "ottoman_area", areaId: "ba_5" },
      { kind: "ottoman_area", areaId: "ba_6" },
      { kind: "ottoman_area", areaId: "ba_7" },
      { kind: "ottoman_area", areaId: "ba_8" },
      { kind: "ottoman_area", areaId: "ba_9" },
      { kind: "ottoman_area", areaId: "ba_10" },
    ],
  },
  {
    id: "baltic_tradeposts_HE",
    label: "Trade Posts",
    category: "baltic",
    entries: [
      // Sans les comptoirs premium (gemmes), comme pour les Ottomans
      { kind: "ottoman_tradepost", tradePostId: "btp_9" }, // area 0 — Noteborg Village
      { kind: "ottoman_tradepost", tradePostId: "btp_10" }, // area 0 — Cranz Village
      { kind: "ottoman_tradepost", tradePostId: "btp_4" }, // area 1 — Libau Village
      { kind: "ottoman_tradepost", tradePostId: "btp_11" }, // area 1 — Kalmar Village
      { kind: "ottoman_tradepost", tradePostId: "btp_15" }, // area 2 — Salis Village
      { kind: "ottoman_tradepost", tradePostId: "btp_14" }, // area 3 — Rostock City
      { kind: "ottoman_tradepost", tradePostId: "btp_3" }, // area 4 — Visby City
      { kind: "ottoman_tradepost", tradePostId: "btp_5" }, // area 5 — Riga City
      { kind: "ottoman_tradepost", tradePostId: "btp_1" }, // area 6 — Borgholm Village
      { kind: "ottoman_tradepost", tradePostId: "btp_6" }, // area 7 — Pillau Village
      { kind: "ottoman_tradepost", tradePostId: "btp_12" }, // area 8 — Pernau Village
      { kind: "ottoman_tradepost", tradePostId: "btp_8" }, // area 9 — Hela Village
      { kind: "ottoman_tradepost", tradePostId: "btp_17" }, // area 10 — Travemünde Village
      { kind: "ottoman_tradepost", tradePostId: "btp_18" }, // area 10 — Stralsund City
    ],
  },
];
