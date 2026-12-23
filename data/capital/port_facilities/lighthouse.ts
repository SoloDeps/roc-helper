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
    // HE — coûts déclarés par le game design (1.154.4).
    // La montée 1 → 2 existe mais ne déclare aucun coût.
    {
      level: 2,
      era: "HE",
      max_qty: 5,
      construction: {
        lubeck_mark: 75000,
        goods: [
          { amount: 2300, resource: "primary_lg" },
          { amount: 2300, resource: "secondary_lg" },
          { amount: 2300, resource: "tertiary_lg" },
          { amount: 5000, resource: "draperies" },
        ],
      },
      upgrade: {},
    },
  ],
};
