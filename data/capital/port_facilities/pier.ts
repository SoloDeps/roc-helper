import { BuildingData } from "@/types/shared";

export const pier: BuildingData = {
  id: "capital-port-facilities-pier",
  name: "Pier",
  category: "capital",
  subcategory: "port_facilities",
  imageName: "Pier_Lv",
  levels: [
    {
      level: 1,
      era: "LG",
      max_qty: 5,
      construction: {
        aspers: 50000,
        goods: [
          {
            amount: 1800,
            resource: "tertiary_eg",
          },
          {
            amount: 1800,
            resource: "primary_eg",
          },
          {
            amount: 1800,
            resource: "secondary_eg",
          },
        ],
      },
    },
    // HE — formules `Lua_Building_DynamicHarbor_*` (docs/game-schema/ere-hanseatique.md §3).
    // Estimation : formule évaluée en e = 1, biens de l'ère précédente. Le bien
    // de culture `offset -1` #1 (10 000) n'est pas identifié, donc absent.
    {
      level: 2,
      era: "HE",
      max_qty: 5,
      upgrade: {
        goods: [
          { amount: 800, resource: "primary_lg" },
          { amount: 800, resource: "secondary_lg" },
          { amount: 800, resource: "tertiary_lg" },
        ],
      },
    },
  ],
};
