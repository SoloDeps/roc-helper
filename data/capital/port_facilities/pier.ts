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
    // HE — coûts déclarés par le game design (1.154.4).
    // La montée 1 → 2 existe mais ne déclare aucun coût.
    {
      level: 2,
      era: "HE",
      max_qty: 5,
      construction: {
        lubeck_mark: 50000,
        goods: [
          { amount: 1800, resource: "primary_lg" },
          { amount: 1800, resource: "secondary_lg" },
          { amount: 1800, resource: "tertiary_lg" },
          { amount: 5000, resource: "baltic_oil" },
        ],
      },
      upgrade: {},
    },
  ],
};
