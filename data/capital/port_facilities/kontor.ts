import { BuildingData } from "@/types/shared";

export const kontor: BuildingData = {
  id: "capital-port-facilities-kontor",
  name: "Kontor",
  category: "capital",
  subcategory: "port_facilities",
  imageName: "Kontor_Lv",
  levels: [
    // HE — coûts déclarés par le game design (1.154.4). Les biens de culture sont
    // désignés par rang et décalage d'ère : LG = partie 2 ottomane, thé et brocart.
    {
      level: 1,
      era: "HE",
      max_qty: 1,
      construction: {
        goods: [
          { amount: 5000, resource: "primary_lg" },
          { amount: 4200, resource: "secondary_lg" },
          { amount: 4200, resource: "tertiary_lg" },
          { amount: 10000, resource: "tea" },
          { amount: 10000, resource: "brocade" },
        ],
      },
    },
  ],
};
