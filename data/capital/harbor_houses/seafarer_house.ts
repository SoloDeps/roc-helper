import { BuildingData } from "@/types/shared";

export const seafarerHouse: BuildingData = {
  id: "capital-homes-seafarer-house",
  name: "Seafarer House",
  category: "capital",
  subcategory: "homes",
  imageName: "Seafarer_House_Lv",
  levels: [
    {
      level: 1,
      era: "EG",
      max_qty: 16,
      construction: {
        coins: 250000,
        food: 100000,
        goods: [
          {
            amount: 1000,
            resource: "primary_hm",
          },
          {
            amount: 1000,
            resource: "secondary_hm",
          },
          {
            amount: 1000,
            resource: "tertiary_hm",
          },
        ],
      },
    },
    {
      level: 2,
      era: "EG",
      max_qty: 16,
      upgrade: {
        food: 75000,
        goods: [
          {
            amount: 1000,
            resource: "primary_eg",
          },
          {
            amount: 750,
            resource: "secondary_eg",
          },
          {
            amount: 5000,
            resource: "wheat",
          },
          {
            amount: 5000,
            resource: "pomegranate",
          },
        ],
      },
    },
    {
      level: 3,
      era: "LG",
      max_qty: 20,
      construction: {
        goods: [
          { amount: 2000, resource: "confection" },
          { amount: 2000, resource: "syrup" },
          {
            amount: 3000,
            resource: "primary_eg",
          },
          {
            amount: 2500,
            resource: "secondary_eg",
          },
          {
            amount: 2500,
            resource: "tertiary_eg",
          },
        ],
      },
      upgrade: {
        food: 100000,
        goods: [
          {
            amount: 1200,
            resource: "primary_eg",
          },
          {
            amount: 1000,
            resource: "tertiary_eg",
          },
          {
            amount: 2000,
            resource: "confection",
          },
          {
            amount: 2000,
            resource: "syrup",
          },
        ],
      },
    },
    {
      level: 4,
      era: "LG",
      max_qty: 20,
      upgrade: {
        food: 150000,
        goods: [
          {
            amount: 1000,
            resource: "primary_lg",
          },
          {
            amount: 750,
            resource: "secondary_lg",
          },
          {
            amount: 750,
            resource: "tertiary_lg",
          },
          {
            amount: 2000,
            resource: "apricot",
          },
          {
            amount: 2000,
            resource: "mohair",
          },
        ],
      },
    },
    // HE — formules `Lua_Building_DynamicHarbor_*` (docs/game-schema/ere-hanseatique.md §3).
    // ⚠️ Niveau 5 : seule la nourriture (`50 000 × 4`) est connue ; les biens de
    // la montée 4 → 5 et la construction HE ne sont pas encore déclarés.
    {
      level: 5,
      era: "HE",
      max_qty: 20,
      upgrade: {
        food: 200000,
      },
    },
    {
      level: 6,
      era: "HE",
      max_qty: 20,
      upgrade: {
        food: 250000,
        goods: [
          { amount: 850, resource: "primary_he" },
          { amount: 850, resource: "secondary_he" },
          { amount: 850, resource: "tertiary_he" },
          { amount: 2000, resource: "wheat" },
          { amount: 2000, resource: "pomegranate" },
        ],
      },
    },
  ],
};
