import { BuildingData } from "@/types/shared";

export const balticNationsShip: BuildingData = {
  id: "baltic-ship",
  name: "Baltic Nations Ship",
  category: "baltic",
  subcategory: "ships",
  imageName: "Baltic_Nations_Ship_Lv",
  levels: [
    // Le niveau 1 ne coûte rien : débloqué, pas acheté — comme le bateau ottoman.
    {
      level: 1,
      era: "HE",
      max_qty: 1,
    },
    {
      level: 2,
      era: "HE",
      max_qty: 1,
      upgrade: {
        lubeck_mark: 30000,
        goods: [
          { amount: 1500, resource: "primary_he" },
          { amount: 1200, resource: "secondary_he" },
          { amount: 750, resource: "tertiary_he" },
          { amount: 10000, resource: "amber" },
          { amount: 10000, resource: "pelt" },
        ],
      },
    },
  ],
};
