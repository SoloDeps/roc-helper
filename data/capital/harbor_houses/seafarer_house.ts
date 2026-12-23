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
    // HE — coûts déclarés par le game design (1.154.4).
    {
      level: 5,
      era: "HE",
      max_qty: 34,
      construction: {
        goods: [
          { amount: 3000, resource: "primary_lg" },
          { amount: 2500, resource: "secondary_lg" },
          { amount: 2500, resource: "tertiary_lg" },
          { amount: 2000, resource: "tea" },
          { amount: 2000, resource: "brocade" },
        ],
      },
      upgrade: {
        food: 200000,
      },
    },
    // Niveau 6 : formules `Lua_Building_DynamicHarbor_*` de la montée 5 → 6.
    {
      level: 6,
      era: "HE",
      max_qty: 34,
      upgrade: {
        food: 250000,
        goods: [
          { amount: 850, resource: "primary_he" },
          { amount: 850, resource: "secondary_he" },
          { amount: 850, resource: "tertiary_he" },
          { amount: 2000, resource: "amber" },
          { amount: 2000, resource: "pelt" },
        ],
      },
    },
  ],
};
