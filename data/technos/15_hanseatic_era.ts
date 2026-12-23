import { TechnoData } from "@/types/shared";

export const technos_HE: TechnoData[] = [
  {
    id: "he_0",
    name: "Trade Guild Statutes",
    column: 0,
    required: [],
    costs: {
      research_points: 139,
      coins: 370000,
      food: 5000000,
      goods: [
        {
          amount: 18300,
          resource: "tertiary_lg",
        },
        {
          amount: 7990,
          resource: "primary_lg",
        },
      ],
    },
    rewards: [
      {
        title: "Common Warehouse",
        desc: "Unlocks a Common Warehouse upgrade",
        img: { kind: "wiki", imageName: "Common_Warehouse_Lv", level: 4 },
      },
      {
        title: "Shipyard",
        desc: "Unlocks a Shipyard upgrade",
        img: { kind: "wiki", imageName: "Shipyard_Lv", level: 3 },
      },
      {
        title: "Unlock",
        desc: "Baltic Nations",
        img: { kind: "catalog", imgType: "baltic" },
      },
      {
        title: "City Hall",
        desc: "Unlocks a City Hall upgrade",
        img: { kind: "catalog", imgType: "museum", invert: true },
      },
      {
        title: "Small Home",
        desc: "Unlocks a Small Home upgrade",
        img: { kind: "wiki", imageName: "Capital_Small_Home_Lv", level: 43 },
      },
    ],
  },
  {
    id: "he_1",
    name: "Clockmakers Guild",
    column: 1,
    required: ["he_0"],
    costs: {
      research_points: 151,
      coins: 760000,
      food: 4600000,
      goods: [
        {
          amount: 17700,
          resource: "primary_lg",
        },
        {
          amount: 7510,
          resource: "secondary_lg",
        },
        {
          amount: 4510,
          resource: "primary_eg",
        },
      ],
    },
    rewards: [
      {
        title: "Compact Culture Site",
        desc: "Unlocks a Compact Culture Site upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Compact_Culture_Site_Lv",
          level: 15,
        },
      },
      {
        title: "Rural Farm",
        desc: "Unlocks a Rural Farm upgrade",
        img: { kind: "wiki", imageName: "Capital_Rural_Farm_Lv", level: 43 },
      },
    ],
  },
  {
    id: "he_2",
    name: "Hanseatic Cog",
    column: 1,
    required: ["he_0"],
    costs: {
      research_points: 37,
      coins: 760000,
      food: 5700000,
      goods: [
        {
          amount: 14200,
          resource: "secondary_lg",
        },
        {
          amount: 5980,
          resource: "tertiary_lg",
        },
        {
          amount: 5980,
          resource: "primary_hm",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "10,000 Lübeck Marks",
        desc: "Gives you 10,000 Lübeck Marks",
        img: { kind: "local", path: "/images/goods/lubeck_mark.webp" },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_3",
    name: "Primary Good",
    column: 2,
    required: ["he_1"],
    costs: {
      research_points: 191,
      coins: 1300000,
      food: 5600000,
      goods: [
        {
          amount: 20100,
          resource: "tertiary_lg",
        },
        {
          amount: 14800,
          resource: "secondary_hm",
        },
      ],
    },
    rewards: [
      {
        title: "Primary Good",
        desc: "Unlocks a Primary Good upgrade",
        img: { kind: "good", priority: "primary" },
      },
      {
        title: "Primary Workshop",
        desc: "Unlocks the Primary workshop building",
        img: { kind: "catalog", imgType: "workshop", invert: true },
      },
    ],
  },
  {
    id: "he_4",
    name: "Burgher Militia",
    column: 2,
    required: ["he_1"],
    costs: {
      research_points: 94,
      coins: 410000,
      food: 4500000,
      goods: [
        {
          amount: 26600,
          resource: "primary_hm",
        },
        {
          amount: 4610,
          resource: "primary_he",
        },
        {
          amount: 16800,
          resource: "primary_lg",
        },
      ],
    },
    rewards: [
      {
        title: "Infantry Barracks",
        desc: "Unlocks a Infantry Barracks upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Infantry_Barracks_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_5",
    name: "Baltic Sea Maps",
    column: 2,
    required: ["he_2"],
    costs: {
      research_points: 209,
      coins: 430000,
      food: 10000000,
      goods: [
        {
          amount: 17200,
          resource: "primary_eg",
        },
        {
          amount: 5320,
          resource: "secondary_lg",
        },
        {
          amount: 2140,
          resource: "primary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
      {
        title: "Lighthouse",
        desc: "Unlocks the Lighthouse",
        img: { kind: "wiki", imageName: "Lighthouse_Lv", level: 2 },
      },
    ],
  },
  {
    id: "he_6",
    name: "Maritime Insurance",
    column: 2,
    required: ["he_2"],
    costs: {
      research_points: 116,
      coins: 800000,
      food: 7100000,
      goods: [
        {
          amount: 8450,
          resource: "primary_he",
        },
        {
          amount: 5270,
          resource: "primary_lg",
        },
        {
          amount: 4200,
          resource: "secondary_eg",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "Seafarer House",
        desc: "Allows constructing 2 more Seafarer House buildings in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_7",
    name: "Hanseatic Kontors",
    column: 3,
    required: ["he_3", "he_4"],
    costs: {
      research_points: 180,
      coins: 890000,
      food: 9400000,
      goods: [
        {
          amount: 15400,
          resource: "secondary_lg",
        },
        {
          amount: 8630,
          resource: "primary_eg",
        },
        {
          amount: 2600,
          resource: "secondary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Seafarer House",
        desc: "Unlocks a Seafarer House upgrade",
        img: { kind: "wiki", imageName: "Seafarer_House_Lv", level: 5 },
      },
      {
        title: "Average Home",
        desc: "Unlocks a Average Home upgrade",
        img: { kind: "wiki", imageName: "Capital_Average_Home_Lv", level: 43 },
      },
      {
        title: "Moderate Culture Site",
        desc: "Unlocks a Moderate Culture Site upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Moderate_Culture_Site_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_8",
    name: "Teuton Order Relations",
    column: 3,
    required: ["he_5", "he_4", "he_6"],
    costs: {
      research_points: 255,
      coins: 310000,
      food: 3200000,
      goods: [
        {
          amount: 10600,
          resource: "secondary_he",
        },
        {
          amount: 4430,
          resource: "tertiary_he",
        },
        {
          amount: 6620,
          resource: "secondary_hm",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade Village Silver Upgrade Keys",
        desc: "Gives you 2 Trade Village Silver Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_silver_upkey.webp",
        },
      },
      {
        title: "Seafarer House",
        desc: "Allows constructing 1 more Seafarer House building in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
      {
        title: "+10000",
        desc: "Increase Trade Token Limit",
        img: {
          kind: "local",
          path: "/images/technos/features/icon_limittradingtokens.webp",
        },
      },
    ],
  },
  {
    id: "he_9",
    name: "Baltic Grain Exports",
    column: 3,
    required: ["he_5", "he_6"],
    costs: {
      research_points: 209,
      coins: 390000,
      food: 2600000,
      goods: [
        {
          amount: 11500,
          resource: "primary_he",
        },
        {
          amount: 7150,
          resource: "tertiary_lg",
        },
        {
          amount: 5730,
          resource: "tertiary_eg",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade Village Silver Upgrade Keys",
        desc: "Gives you 2 Trade Village Silver Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_silver_upkey.webp",
        },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_10",
    name: "Naval Convoy System",
    column: 3,
    required: ["he_6"],
    costs: {
      research_points: 157,
      coins: 710000,
      food: 4900000,
      goods: [
        {
          amount: 17200,
          resource: "primary_lg",
        },
        {
          amount: 9390,
          resource: "tertiary_eg",
        },
        {
          amount: 2850,
          resource: "secondary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Silver Upgrade Keys",
        desc: "Gives you 3 Trade Village Silver Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_silver_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
    ],
  },
  {
    id: "he_11",
    name: "Hanseatic Sea Law",
    column: 4,
    required: ["he_7"],
    costs: {
      research_points: 151,
      coins: 930000,
      food: 4600000,
      goods: [
        {
          amount: 9880,
          resource: "tertiary_he",
        },
        {
          amount: 6160,
          resource: "secondary_lg",
        },
        {
          amount: 4910,
          resource: "primary_eg",
        },
      ],
    },
    rewards: [
      {
        title: "Small Home",
        desc: "Allows constructing 1 more Small Home building in Capital City",
        img: { kind: "catalog", imgType: "home", invert: true },
      },
      {
        title: "Small Home",
        desc: "Unlocks a Small Home upgrade",
        img: { kind: "wiki", imageName: "Capital_Small_Home_Lv", level: 44 },
      },
    ],
  },
  {
    id: "he_12",
    name: "Guild Crossbowmen",
    column: 4,
    required: ["he_7", "he_8"],
    costs: {
      research_points: 209,
      coins: 1100000,
      food: 10000000,
      goods: [
        {
          amount: 11100,
          resource: "secondary_he",
        },
        {
          amount: 9210,
          resource: "primary_eg",
        },
        {
          amount: 2770,
          resource: "primary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Ranged Barracks",
        desc: "Unlocks a Ranged Barracks upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Ranged_Barracks_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_13",
    name: "Salt Import Routes",
    column: 4,
    required: ["he_8", "he_9"],
    costs: {
      research_points: 168,
      coins: 920000,
      food: 11000000,
      goods: [
        {
          amount: 37900,
          resource: "tertiary_eg",
        },
        {
          amount: 8990,
          resource: "pelt",
        },
        {
          amount: 8990,
          resource: "amber",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "Seafarer House",
        desc: "Allows constructing 1 more Seafarer House building in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_14",
    name: "Kontor Establishment",
    column: 4,
    required: ["he_10", "he_9"],
    costs: {
      research_points: 174,
      coins: 390000,
      food: 10000000,
      goods: [
        {
          amount: 14800,
          resource: "primary_he",
        },
        {
          amount: 13500,
          resource: "amber",
        },
        {
          amount: 8990,
          resource: "pelt",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade Village Gold Upgrade Keys",
        desc: "Gives you 2 Trade Village Gold Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_gold_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
      {
        title: "Kontor",
        desc: "Unlocks the Kontor",
        img: { kind: "wiki", imageName: "Kontor_Lv", level: 1 },
      },
    ],
  },
  {
    id: "he_15",
    name: "Market Squares",
    column: 5,
    required: ["he_11"],
    costs: {
      research_points: 122,
      coins: 310000,
      food: 3700000,
      goods: [
        {
          amount: 9110,
          resource: "tertiary_he",
        },
        {
          amount: 5680,
          resource: "primary_lg",
        },
        {
          amount: 2240,
          resource: "primary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Little Culture Site",
        desc: "Allows constructing 1 more Little Culture Site building in Capital City",
        img: { kind: "catalog", imgType: "cultureSite", invert: true },
      },
      {
        title: "Primary Workshop",
        desc: "Allows constructing 1 more Primary Workshop building in Capital City",
        img: { kind: "catalog", imgType: "workshop", invert: true },
      },
      {
        title: "Little Culture Site",
        desc: "Unlocks a Little Culture Site upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Little_Culture_Site_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_16",
    name: "Sea Dikes",
    column: 5,
    required: ["he_11", "he_12", "he_13"],
    costs: {
      research_points: 128,
      coins: 970000,
      food: 5900000,
      goods: [
        {
          amount: 9930,
          resource: "primary_he",
        },
        {
          amount: 6210,
          resource: "tertiary_lg",
        },
        {
          amount: 4960,
          resource: "secondary_eg",
        },
      ],
    },
    rewards: [
      {
        title: "Rural Farm",
        desc: "Allows constructing 1 more Rural Farm building in Capital City",
        img: { kind: "catalog", imgType: "barn", invert: true },
      },
      {
        title: "Rural Farm",
        desc: "Unlocks a Rural Farm upgrade",
        img: { kind: "wiki", imageName: "Capital_Rural_Farm_Lv", level: 44 },
      },
    ],
  },
  {
    id: "he_17",
    name: "Winter Harbor Techniques",
    column: 5,
    required: ["he_13", "he_12"],
    costs: {
      research_points: 151,
      coins: 1100000,
      food: 6700000,
      goods: [
        {
          amount: 18900,
          resource: "secondary_lg",
        },
        {
          amount: 10700,
          resource: "secondary_eg",
        },
        {
          amount: 16200,
          resource: "pelt",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade City Silver Upgrade Keys",
        desc: "Gives you 2 Trade City Silver Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_silver_upkey.webp",
        },
      },
      {
        title: "Seafarer House",
        desc: "Allows constructing 2 more Seafarer House buildings in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
    ],
  },
  {
    id: "he_18",
    name: "Tidal Flats Navigation",
    column: 5,
    required: ["he_14"],
    costs: {
      research_points: 145,
      coins: 470000,
      food: 9300000,
      goods: [
        {
          amount: 10200,
          resource: "secondary_he",
        },
        {
          amount: 6340,
          resource: "secondary_lg",
        },
        {
          amount: 5090,
          resource: "tertiary_eg",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Silver Upgrade Keys",
        desc: "Gives you 3 Trade Village Silver Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_silver_upkey.webp",
        },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_19",
    name: "Masonry Facades",
    column: 6,
    required: ["he_15"],
    costs: {
      research_points: 151,
      coins: 970000,
      food: 3900000,
      goods: [
        {
          amount: 13000,
          resource: "tertiary_lg",
        },
        {
          amount: 3610,
          resource: "primary_he",
        },
        {
          amount: 2140,
          resource: "tertiary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Domestic Farm",
        desc: "Unlocks a Domestic Farm upgrade",
        img: { kind: "wiki", imageName: "Capital_Domestic_Farm_Lv", level: 43 },
      },
    ],
  },
  {
    id: "he_20",
    name: "Secondary Good",
    column: 6,
    required: ["he_15", "he_16"],
    costs: {
      research_points: 255,
      coins: 1100000,
      food: 5800000,
      goods: [
        {
          amount: 9930,
          resource: "tertiary_he",
        },
        {
          amount: 8270,
          resource: "primary_eg",
        },
        {
          amount: 2490,
          resource: "secondary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Secondary Good",
        desc: "Unlocks a Secondary Good upgrade",
        img: { kind: "good", priority: "secondary" },
      },
      {
        title: "Secondary Workshop",
        desc: "Unlocks the Secondary workshop building",
        img: { kind: "catalog", imgType: "workshop", invert: true },
      },
    ],
  },
  {
    id: "he_21",
    name: "Baltic Sandbar Mapping",
    column: 6,
    required: ["he_17", "he_18"],
    costs: {
      research_points: 162,
      coins: 660000,
      food: 3600000,
      goods: [
        {
          amount: 10500,
          resource: "secondary_he",
        },
        {
          amount: 6570,
          resource: "primary_lg",
        },
        {
          amount: 5270,
          resource: "tertiary_eg",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade City Silver Upgrade Keys",
        desc: "Gives you 2 Trade City Silver Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_silver_upkey.webp",
        },
      },
      {
        title: "Baltic Nations Ship",
        desc: "Unlocks a Baltic Nations Ship upgrade",
        img: { kind: "wiki", imageName: "Baltic_Nations_Ship_Lv", level: 2 },
      },
    ],
  },
  {
    id: "he_22",
    name: "Pomeranian Horsemen",
    column: 7,
    required: ["he_20", "he_19"],
    costs: {
      research_points: 157,
      coins: 960000,
      food: 6200000,
      goods: [
        {
          amount: 10900,
          resource: "primary_he",
        },
        {
          amount: 11700,
          resource: "primary_hm",
        },
        {
          amount: 21600,
          resource: "amber",
        },
      ],
    },
    rewards: [
      {
        title: "Cavalry Barracks",
        desc: "Unlocks a Cavalry Barracks upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Cavalry_Barracks_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_23",
    name: "Mercantile Embassies",
    column: 7,
    required: ["he_20", "he_21"],
    costs: {
      research_points: 244,
      coins: 420000,
      food: 9400000,
      goods: [
        {
          amount: 33100,
          resource: "secondary_hm",
        },
        {
          amount: 8530,
          resource: "tertiary_lg",
        },
        {
          amount: 21600,
          resource: "pelt",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade Village Gold Upgrade Keys",
        desc: "Gives you 2 Trade Village Gold Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_gold_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
      {
        title: "Seafarer House",
        desc: "Unlocks a Seafarer House upgrade",
        img: { kind: "wiki", imageName: "Seafarer_House_Lv", level: 6 },
      },
    ],
  },
  {
    id: "he_24",
    name: "Lettres De Change",
    column: 7,
    required: ["he_21"],
    costs: {
      research_points: 191,
      coins: 1000000,
      food: 9000000,
      goods: [
        {
          amount: 10800,
          resource: "secondary_he",
        },
        {
          amount: 6800,
          resource: "secondary_lg",
        },
        {
          amount: 5450,
          resource: "primary_eg",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Gold Upgrade Keys",
        desc: "Gives you 3 Trade Village Gold Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_gold_upkey.webp",
        },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
      {
        title: "Kontor",
        desc: "Allows constructing 1 more Kontor building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_25",
    name: "Hanseatic Diet",
    column: 8,
    required: ["he_22"],
    costs: {
      research_points: 197,
      coins: 690000,
      food: 8000000,
      goods: [
        {
          amount: 18900,
          resource: "secondary_eg",
        },
        {
          amount: 10000,
          resource: "tertiary_hm",
        },
        {
          amount: 2420,
          resource: "tertiary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Domestic Farm",
        desc: "Allows constructing 1 more Domestic Farm building in Capital City",
        img: { kind: "catalog", imgType: "barn", invert: true },
      },
      {
        title: "Domestic Farm",
        desc: "Unlocks a Domestic Farm upgrade",
        img: { kind: "wiki", imageName: "Capital_Domestic_Farm_Lv", level: 44 },
      },
    ],
  },
  {
    id: "he_26",
    name: "Civic Council Reforms",
    column: 8,
    required: ["he_22"],
    costs: {
      research_points: 249,
      coins: 1100000,
      food: 7600000,
      goods: [
        {
          amount: 9340,
          resource: "tertiary_he",
        },
        {
          amount: 5850,
          resource: "primary_lg",
        },
        {
          amount: 4680,
          resource: "tertiary_eg",
        },
      ],
    },
    rewards: [
      {
        title: "Primary Workshop",
        desc: "Allows constructing 1 more Primary Workshop building in Capital City",
        img: { kind: "catalog", imgType: "workshop", invert: true },
      },
      {
        title: "Rural Farm",
        desc: "Unlocks a Rural Farm upgrade",
        img: { kind: "wiki", imageName: "Capital_Rural_Farm_Lv", level: 45 },
      },
    ],
  },
  {
    id: "he_27",
    name: "Northern Mysticism",
    column: 8,
    required: ["he_23"],
    costs: {
      research_points: 191,
      coins: 1000000,
      food: 3100000,
      goods: [
        {
          amount: 9520,
          resource: "secondary_he",
        },
        {
          amount: 7990,
          resource: "secondary_eg",
        },
        {
          amount: 2370,
          resource: "primary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade City Gold Upgrade Keys",
        desc: "Gives you 2 Trade City Gold Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_gold_upkey.webp",
        },
      },
      {
        title: "Seafarer House",
        desc: "Allows constructing 2 more Seafarer House buildings in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
      {
        title: "Pier",
        desc: "Unlocks the Pier",
        img: { kind: "wiki", imageName: "Pier_Lv", level: 2 },
      },
    ],
  },
  {
    id: "he_28",
    name: "Amber Workshops",
    column: 8,
    required: ["he_23", "he_24"],
    costs: {
      research_points: 168,
      coins: 380000,
      food: 5300000,
      goods: [
        {
          amount: 12400,
          resource: "primary_he",
        },
        {
          amount: 5040,
          resource: "tertiary_he",
        },
        {
          amount: 7560,
          resource: "tertiary_hm",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Platinum Upgrade Keys",
        desc: "Gives you 3 Trade Village Platinum Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_platinum_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
    ],
  },
  {
    id: "he_29",
    name: "City Chronicles",
    column: 9,
    required: ["he_25"],
    costs: {
      research_points: 139,
      coins: 600000,
      food: 7800000,
      goods: [
        {
          amount: 18300,
          resource: "primary_he",
        },
        {
          amount: 10600,
          resource: "secondary_eg",
        },
        {
          amount: 8990,
          resource: "baltic_oil",
        },
      ],
    },
    rewards: [
      {
        title: "Average Home",
        desc: "Allows constructing 1 more Average Home building in Capital City",
        img: { kind: "catalog", imgType: "home", invert: true },
      },
      {
        title: "Average Home",
        desc: "Unlocks a Average Home upgrade",
        img: { kind: "wiki", imageName: "Capital_Average_Home_Lv", level: 44 },
      },
    ],
  },
  {
    id: "he_30",
    name: "Teutonic Knights",
    column: 9,
    required: ["he_27", "he_26"],
    costs: {
      research_points: 197,
      coins: 1100000,
      food: 4800000,
      goods: [
        {
          amount: 12400,
          resource: "secondary_he",
        },
        {
          amount: 7740,
          resource: "tertiary_lg",
        },
        {
          amount: 3080,
          resource: "primary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Heavy Infantry Barracks",
        desc: "Unlocks a Heavy Infantry Barracks upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Heavy_Infantry_Barracks_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_31",
    name: "Hulk Ship Construction",
    column: 9,
    required: ["he_27"],
    costs: {
      research_points: 174,
      coins: 480000,
      food: 7000000,
      goods: [
        {
          amount: 12400,
          resource: "tertiary_he",
        },
        {
          amount: 10300,
          resource: "tertiary_eg",
        },
        {
          amount: 3080,
          resource: "secondary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade City Gold Upgrade Keys",
        desc: "Gives you 2 Trade City Gold Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_gold_upkey.webp",
        },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_32",
    name: "Herring Fairs",
    column: 9,
    required: ["he_28"],
    costs: {
      research_points: 151,
      coins: 300000,
      food: 5500000,
      goods: [
        {
          amount: 28400,
          resource: "tertiary_hm",
        },
        {
          amount: 7200,
          resource: "primary_lg",
        },
        {
          amount: 13500,
          resource: "draperies",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Gold Upgrade Keys",
        desc: "Gives you 3 Trade Village Gold Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_gold_upkey.webp",
        },
      },
      {
        title: "2 Trade City Platinum Upgrade Keys",
        desc: "Gives you 2 Trade City Platinum Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_platinum_upkey.webp",
        },
      },
      {
        title: "Seafarer House",
        desc: "Allows constructing 2 more Seafarer House buildings in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
    ],
  },
  {
    id: "he_33",
    name: "Lübeck Conventions",
    column: 10,
    required: ["he_29"],
    costs: {
      research_points: 261,
      coins: 490000,
      food: 6100000,
      goods: [
        {
          amount: 10200,
          resource: "primary_he",
        },
        {
          amount: 10600,
          resource: "primary_hm",
        },
        {
          amount: 2550,
          resource: "tertiary_he",
        },
      ],
    },
    rewards: [
      {
        title: "Moderate Culture Site",
        desc: "Allows constructing 1 more Moderate Culture Site building in Capital City",
        img: { kind: "catalog", imgType: "cultureSite", invert: true },
      },
      {
        title: "Domestic Farm",
        desc: "Unlocks a Domestic Farm upgrade",
        img: { kind: "wiki", imageName: "Capital_Domestic_Farm_Lv", level: 45 },
      },
    ],
  },
  {
    id: "he_34",
    name: "Hanse Boycotts",
    column: 10,
    required: ["he_29", "he_30"],
    costs: {
      research_points: 145,
      coins: 970000,
      food: 6700000,
      goods: [
        {
          amount: 12400,
          resource: "tertiary_he",
        },
        {
          amount: 10200,
          resource: "secondary_eg",
        },
        {
          amount: 6160,
          resource: "primary_eg",
        },
      ],
    },
    rewards: [
      {
        title: "Small Home",
        desc: "Unlocks a Small Home upgrade",
        img: { kind: "wiki", imageName: "Capital_Small_Home_Lv", level: 45 },
      },
    ],
  },
  {
    id: "he_35",
    name: "Storm Protocols",
    column: 10,
    required: ["he_31", "he_32"],
    costs: {
      research_points: 151,
      coins: 820000,
      food: 3000000,
      goods: [
        {
          amount: 14800,
          resource: "primary_lg",
        },
        {
          amount: 6080,
          resource: "secondary_lg",
        },
        {
          amount: 2420,
          resource: "primary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Platinum Upgrade Keys",
        desc: "Gives you 3 Trade Village Platinum Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_platinum_upkey.webp",
        },
      },
      {
        title: "2 Trade City Platinum Upgrade Keys",
        desc: "Gives you 2 Trade City Platinum Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_platinum_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
    ],
  },
  {
    id: "he_36",
    name: "Faule Mette",
    column: 11,
    required: ["he_34", "he_35", "he_33"],
    costs: {
      research_points: 145,
      coins: 1000000,
      food: 8600000,
      goods: [
        {
          amount: 13600,
          resource: "secondary_he",
        },
        {
          amount: 11700,
          resource: "tertiary_eg",
        },
        {
          amount: 16200,
          resource: "draperies",
        },
      ],
    },
    rewards: [
      {
        title: "Siege Barracks",
        desc: "Unlocks a Siege Barracks upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Siege_Barracks_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_37",
    name: "Falconry Trade",
    column: 11,
    required: ["he_34", "he_35"],
    costs: {
      research_points: 180,
      coins: 400000,
      food: 5600000,
      goods: [
        {
          amount: 9340,
          resource: "primary_he",
        },
        {
          amount: 5800,
          resource: "tertiary_lg",
        },
        {
          amount: 2320,
          resource: "secondary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "3 Trade Village Diamond Upgrade Keys",
        desc: "Gives you 3 Trade Village Diamond Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_diamond_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
      {
        title: "Seafarer House",
        desc: "Allows constructing 2 more Seafarer House buildings in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
    ],
  },
  {
    id: "he_38",
    name: "Fjord Harbors",
    column: 11,
    required: ["he_35"],
    costs: {
      research_points: 191,
      coins: 480000,
      food: 5600000,
      goods: [
        {
          amount: 20700,
          resource: "tertiary_lg",
        },
        {
          amount: 14800,
          resource: "tertiary_hm",
        },
        {
          amount: 16200,
          resource: "baltic_oil",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade City Diamond Upgrade Keys",
        desc: "Gives you 2 Trade City Diamond Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_diamond_upkey.webp",
        },
      },
      {
        title: "4 Trade Village Platinum Upgrade Keys",
        desc: "Gives you 4 Trade Village Platinum Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_platinum_upkey.webp",
        },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
  {
    id: "he_39",
    name: "Salt Refining Techniques",
    column: 12,
    required: ["he_36"],
    costs: {
      research_points: 145,
      coins: 400000,
      food: 8600000,
      goods: [
        {
          amount: 11100,
          resource: "secondary_he",
        },
        {
          amount: 4610,
          resource: "tertiary_he",
        },
        {
          amount: 5550,
          resource: "secondary_eg",
        },
      ],
    },
    rewards: [
      {
        title: "Average Home",
        desc: "Unlocks a Average Home upgrade",
        img: { kind: "wiki", imageName: "Capital_Average_Home_Lv", level: 45 },
      },
    ],
  },
  {
    id: "he_40",
    name: "Tertiary Good",
    column: 12,
    required: ["he_36", "he_37"],
    costs: {
      research_points: 174,
      coins: 570000,
      food: 4000000,
      goods: [
        {
          amount: 10600,
          resource: "tertiary_he",
        },
        {
          amount: 6620,
          resource: "tertiary_lg",
        },
        {
          amount: 3970,
          resource: "secondary_lg",
        },
      ],
    },
    rewards: [
      {
        title: "Tertiary Good",
        desc: "Unlocks a Tertiary Good upgrade",
        img: { kind: "good", priority: "tertiary" },
      },
      {
        title: "Tertiary Workshop",
        desc: "Unlocks the Tertiary workshop building",
        img: { kind: "catalog", imgType: "workshop", invert: true },
      },
    ],
  },
  {
    id: "he_41",
    name: "Kalmar Union Treaties",
    column: 12,
    required: ["he_38", "he_37"],
    costs: {
      research_points: 186,
      coins: 490000,
      food: 7400000,
      goods: [
        {
          amount: 23100,
          resource: "primary_eg",
        },
        {
          amount: 4790,
          resource: "tertiary_he",
        },
        {
          amount: 5730,
          resource: "tertiary_eg",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "4 Trade Village Diamond Upgrade Keys",
        desc: "Gives you 4 Trade Village Diamond Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_diamond_upkey.webp",
        },
      },
      {
        title: "Common Warehouse",
        desc: "Allows constructing 1 more Common Warehouse building in Capital City",
        img: { kind: "catalog", imgType: "warehouse", invert: true },
      },
      {
        title: "Seafarer House",
        desc: "Allows constructing 2 more Seafarer House buildings in Capital City",
        img: { kind: "catalog", imgType: "sailorHome", invert: true },
      },
    ],
  },
  {
    id: "he_42",
    name: "Fortified Gatehouses",
    column: 13,
    required: ["he_39", "he_40"],
    costs: {
      research_points: 157,
      coins: 1300000,
      food: 9100000,
      goods: [
        {
          amount: 10400,
          resource: "tertiary_he",
        },
        {
          amount: 4330,
          resource: "primary_he",
        },
        {
          amount: 3890,
          resource: "primary_lg",
        },
      ],
    },
    rewards: [
      {
        title: "Large Culture Site",
        desc: "Unlocks a Large Culture Site upgrade",
        img: {
          kind: "wiki",
          imageName: "Capital_Large_Culture_Site_Lv",
          level: 15,
        },
      },
    ],
  },
  {
    id: "he_43",
    name: "Baltic Dominance",
    column: 13,
    required: ["he_41", "he_40"],
    costs: {
      research_points: 203,
      coins: 890000,
      food: 9600000,
      goods: [
        {
          amount: 23600,
          resource: "secondary_eg",
        },
        {
          amount: 7460,
          resource: "secondary_lg",
        },
        {
          amount: 2950,
          resource: "tertiary_he",
        },
      ],
    },
    allied: "baltic",
    rewards: [
      {
        title: "2 Trade City Diamond Upgrade Keys",
        desc: "Gives you 2 Trade City Diamond Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_city_diamond_upkey.webp",
        },
      },
      {
        title: "3 Trade Village Diamond Upgrade Keys",
        desc: "Gives you 3 Trade Village Diamond Upgrade Keys",
        img: {
          kind: "local",
          path: "/images/goods/baltic_trade_village_diamond_upkey.webp",
        },
      },
      {
        title: "Shipyard",
        desc: "Allows constructing 1 more Shipyard building in Capital City",
        img: { kind: "catalog", imgType: "shipyard", invert: true },
      },
    ],
  },
];
