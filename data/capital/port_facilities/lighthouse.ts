import { BuildingData } from "@/types/shared";

export const lighthouse: BuildingData = {
  id: "capital-port-facilities-lighthouse",
  name: "Lighthouse",
  category: "capital",
  subcategory: "port_facilities",
  imageName: "Lighthouse_Lv",
  levels: [
    {
      level: 1,
      era: "LG",
      max_qty: 5,
      construction: {
        aspers: 75000,
        goods: [
          {
            amount: 2300,
            resource: "tertiary_eg",
          },
          {
            amount: 2300,
            resource: "primary_eg",
          },
          {
            amount: 2300,
            resource: "secondary_eg",
          },
        ],
      },
    },
    // HE — formules `Lua_Building_DynamicHarbor_*` (docs/game-schema/ere-hanseatique.md §3).
    // Estimation : formule évaluée en e = 1, biens de l'ère précédente. Le bien
    // de culture `offset -1` #2 (10 000) n'est pas identifié, donc absent.
    {
      level: 2,
      era: "HE",
      max_qty: 5,
      upgrade: {
        goods: [
          { amount: 1000, resource: "primary_lg" },
          { amount: 1000, resource: "secondary_lg" },
          { amount: 1000, resource: "tertiary_lg" },
        ],
      },
    },
  ],
};
