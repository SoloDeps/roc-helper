import { BuildingData } from "@/types/shared";

export const luxuriousSeafarerHouse: BuildingData = {
  id: "capital-homes-luxurious-seafarer-house",
  name: "Luxurious Seafarer House",
  category: "capital",
  subcategory: "homes",
  imageName: "Luxurious_Seafarer_House_Lv",
  levels: [
    {
      level: 1,
      era: "EG",
      max_qty: 2,
      construction: {
        gems: 790,
      },
    },
    {
      level: 3,
      era: "LG",
      max_qty: 2,
      construction: {
        gems: 1500,
      },
      upgrade: {
        gems: 710,
      },
    },
    // HE — formules `Lua_Building_DynamicHarbor_*` (docs/game-schema/ere-hanseatique.md §3).
    // Gemmes : `PremiumHome_Construction_PremiumCost_1` en e = 5 (EG = 3, LG = 4),
    // upgrade = écart avec la construction LG, comme en LG. Estimation.
    {
      level: 5,
      era: "HE",
      max_qty: 2,
      construction: {
        gems: 2210,
      },
      upgrade: {
        gems: 710,
      },
    },
  ],
};
