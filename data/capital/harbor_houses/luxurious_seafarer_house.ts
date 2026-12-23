import { BuildingData } from "@/types/shared";

export const luxuriousSeafarerHouse: BuildingData = {
  id: "capital-homes-luxurious-seafarer-house",
  name: "Luxurious Seafarer House",
  category: "capital",
  subcategory: "homes",
  imageName: "Luxurious_Seafarer_House_Lv",
  levels: [
    {
      level: 1,
      era: "EG",
      max_qty: 2,
      construction: {
        gems: 790,
      },
    },
    {
      level: 3,
      era: "LG",
      max_qty: 2,
      construction: {
        gems: 1500,
      },
      upgrade: {
        gems: 710,
      },
    },
    // HE — coûts déclarés par le game design (1.154.4).
    {
      level: 5,
      era: "HE",
      max_qty: 3,
      construction: {
        gems: 2210,
      },
      upgrade: {
        gems: 710,
      },
    },
  ],
};
