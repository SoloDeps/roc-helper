import { describe, it, expect } from "vitest";
import {
  buildGraphData,
  getDetourPath,
  getDetours,
  layoutGraphVertical,
} from "./layout-graph";
import { getCampaignsByEra, CAMPAIGN_ERA_IDS } from "@/resolvers/campaigns";

function arbre(eraId: string) {
  const regions = getCampaignsByEra(eraId).map((r) => ({ ...r, costs: {} }));
  const { nodes, edges } = buildGraphData(regions);
  const places = layoutGraphVertical(nodes, edges, regions);
  return { places, detours: getDetours(places, edges) };
}

describe("liens de campagne qui sautent une région", () => {
  it("seuls EG, LG et HE en ont un, de la région 2 à la région 4", () => {
    const ids = CAMPAIGN_ERA_IDS.flatMap((e) => [...arbre(e).detours.keys()]);
    expect(ids).toEqual(["eg_2-eg_4", "lg_2-lg_4", "he_2-he_4"]);
  });

  it("he_2 → he_4 passe à gauche de Kraków, sans la toucher", () => {
    const { places, detours } = arbre("hanseatic_era");
    const krakow = places.find((n) => n.id === "he_3")!;
    expect(detours.get("he_2-he_4")!).toBeLessThan(krakow.position.x);
  });

  it("le tracé relie la source à la cible en longeant le détour", () => {
    const path = getDetourPath({ x: 0, y: 264 }, { x: 0, y: 52 }, -120);
    expect(path.startsWith("M 0,264")).toBe(true);
    expect(path).toContain("L -120,97");
    expect(path.endsWith("L 0,52")).toBe(true);
  });
});
