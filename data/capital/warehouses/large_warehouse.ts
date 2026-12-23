import { BuildingData } from "@/types/shared";

export const largeWarehouse: BuildingData = {
  id: "capital-warehouses-large-warehouse",
  name: "Large Warehouse",
  category: "capital",
  subcategory: "warehouses",
  imageName: "Large_Warehouse_Lv",
  levels: [
    {
      level: 1,
      era: "EG",
      max_qty: 2,
      construction: {
        gems: 590,
      },
    },
    {
      level: 3,
      era: "LG",
      max_qty: 2,
      construction: {
        gems: 1200,
      },
      upgrade: {
        gems: 610,
      },
    },
    // HE — formules `Lua_Building_DynamicHarbor_*` (docs/game-schema/ere-hanseatique.md §3).
    // Gemmes : `PremiumWarehouse_Construction_PremiumCost_1` en e = 5 (EG = 3,
    // LG = 4), upgrade = écart avec la construction LG, comme en LG. Estimation.
    {
      level: 5,
      era: "HE",
      max_qty: 2,
      construction: {
        gems: 1810,
      },
      upgrade: {
        gems: 610,
      },
    },
  ],
};
