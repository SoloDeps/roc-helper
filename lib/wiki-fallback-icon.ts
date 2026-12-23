import type { ImageType } from "@/lib/catalog";

/**
 * Icône flat de repli d'une image du wiki, déduite de son nom de fichier
 * (`Capital_Small_Home_Lv` → `home`).
 *
 * Le wiki publie les images d'une nouvelle ère après sa sortie : en attendant,
 * la carte montre l'icône du type de bâtiment plutôt qu'un cadre vide.
 *
 * ⚠️ Premier motif trouvé gagnant : les cas précis (`Rice_Farm`, `Fishing_Pier`)
 * passent avant les génériques (`Farm`, `Pier`).
 */
const FALLBACK_ICONS: [RegExp, ImageType][] = [
  [/Barracks/, "barracks"],
  [/Culture_Site/, "cultureSite"],
  [/Seafarer_House/, "sailorHome"],
  [/Home/, "home"],
  [/Rice_Farm/, "riceFarm"],
  [/Camel_Farm/, "camelFarm"],
  [/Farm/, "barn"],
  [/Warehouse/, "warehouse"],
  [/Fishing_Pier/, "fishingPier"],
  [/Expedition_Pier/, "expeditionPier"],
  [/Shipyard|Ship_|Lighthouse|Pier|Kontor/, "shipyard"],
  [/Gold_Mine/, "goldMine"],
  [/Papyrus_Field/, "papyrusField"],
  [/Aviary/, "aviary"],
  [/Quarry/, "quarry"],
  [/Ritual_Site/, "ritualSite"],
  [/Beehive/, "beehive"],
  [/Runestone/, "runestone"],
  [/Tavern/, "tavern"],
  [
    /Artisan|Stone_Mason|Tailor|Scribe|Carpenter|Spice_Merchant|Jeweler|Alchemist|Glassblower/,
    "workshop",
  ],
  [/Merchant/, "merchant"],
  [/Channel|Well|Noria|Oasis|Fountain|Irrigation|Water_Pump/, "irrigation"],
  [
    /Workshop|Factory|Brewer|Maker|Crafter|Processor|Goldsmith|Press|Outfitter|Carver|Sailor_Port/,
    "workshop",
  ],
];

/** `null` quand aucun motif ne reconnaît le bâtiment. */
export function getWikiFallbackIcon(imageName: string): ImageType | null {
  return FALLBACK_ICONS.find(([pattern]) => pattern.test(imageName))?.[1] ?? null;
}
