import { BuildingData } from "@/types/shared";

export const glassblowerWorkshop: BuildingData = {
  id: "capital-workshops-glassblower",
  name: "Glassblower",
  category: "capital",
  subcategory: "workshops",
  imageName: "Capital_Glassblower_Lv",
  levels: [
    {
      level: 1,
      era: "EG",
      max_qty: 3,
      construction: {
        coins: 50000000,
        food: 30000000,
        goods: [
          {
            amount: 5500,
            resource: "primary_hm",
          },
          {
            amount: 5500,
            resource: "secondary_hm",
          },
          {
            amount: 5500,
            resource: "tertiary_hm",
          },
        ],
      },
    },
    {
      level: 2,
      era: "LG",
      max_qty: 3,
      construction: {
        coins: 55000000,
        food: 35000000,
        goods: [
          {
            amount: 5500,
            resource: "tertiary_eg",
          },
          {
            amount: 5500,
            resource: "primary_eg",
          },
          {
            amount: 5500,
            resource: "secondary_eg",
          },
        ],
      },
      upgrade: {
        coins: 12000000,
        food: 7000000,
        goods: [
          {
            amount: 3000,
            resource: "tertiary_eg",
          },
          {
            amount: 3000,
            resource: "primary_eg",
          },
          {
            amount: 3000,
            resource: "secondary_eg",
          },
        ],
      },
    },
    // HE — ESTIMATION : aucun atelier HE n'est déclaré dans le game design.
    // Construction : +5 M pièces / +5 M nourriture, comme d'EG à LG. Upgrade :
    // même rapport upgrade / construction qu'en LG (12/55 M, 7/35 M). Biens :
    // ceux de l'ère précédente, aux montants constants d'EG et LG (construction
    // 5 500, upgrade 3 000). À corriger sur relevé en jeu.
    {
      level: 3,
      era: "HE",
      max_qty: 3,
      construction: {
        coins: 60000000,
        food: 40000000,
        goods: [
          { amount: 5500, resource: "primary_lg" },
          { amount: 5500, resource: "secondary_lg" },
          { amount: 5500, resource: "tertiary_lg" },
        ],
      },
      upgrade: {
        coins: 13000000,
        food: 8000000,
        goods: [
          { amount: 3000, resource: "primary_lg" },
          { amount: 3000, resource: "secondary_lg" },
          { amount: 3000, resource: "tertiary_lg" },
        ],
      },
    },
  ],
};
