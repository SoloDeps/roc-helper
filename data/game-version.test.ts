// La version affichée à l'accueil n'est vraie que si TOUTES les extractions
// viennent du même game design : ce test attrape un domaine oublié.
import { describe, expect, it } from "vitest";
import { GAME_DESIGN_CHECKSUM } from "@/data/game-version.generated";
import { BUILDING_EXTRACT } from "@/data/buildings/generated/buildings.generated";
import { CAMPAIGN_EXTRACT } from "@/data/campaigns/generated/campaign.generated";
import { HERITAGE_EXTRACT } from "@/data/heritage/generated/heritage.generated";
import { TECHNOLOGY_EXTRACT } from "@/data/technos/generated/technologies.generated";
import { WONDER_EXTRACT } from "@/data/wonders/generated/wonders.generated";

describe("version du jeu", () => {
  it.each([
    ["buildings", BUILDING_EXTRACT],
    ["campaign", CAMPAIGN_EXTRACT],
    ["heritage", HERITAGE_EXTRACT],
    ["technos", TECHNOLOGY_EXTRACT],
    ["wonders", WONDER_EXTRACT],
  ])("%s vient du game design de la version affichée", (_, extract) => {
    expect(extract.generatedFrom.gameDesignChecksum).toBe(GAME_DESIGN_CHECKSUM);
  });
});
