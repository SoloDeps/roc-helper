// Le preset HE doit rester aligné sur les données : chaque entrée existe, et
// construction + upgrade d'un même niveau donnent la quantité max de l'ère.
import { describe, expect, it } from "vitest";
import { getBuildingData } from "@/lib/element-data-loader";
import { mergePositionWorkshopData } from "@/resolvers/workshops";
import { getAllTradePosts, getAvailableAreas, getAreaId, hasAreaData } from "@/lib/trading-cultures";
import { getSectionsForEraAndCategory, type BuildingEntry } from "@/data/presets";

const entries = ["capital", "harbor", "baltic"].flatMap((category) =>
  getSectionsForEraAndCategory("HE", category).flatMap((section) =>
    section.entries
      .filter((e): e is BuildingEntry => !e.kind || e.kind === "building")
      .map((e) => ({ category, ...e })),
  ),
);

const niveau = (e: (typeof entries)[number]) => {
  const data =
    mergePositionWorkshopData(e.buildingId, [], e.category) ??
    getBuildingData(`${e.category}_${e.buildingId}`);
  return data?.levels.find((l) => l.era === e.era && l.level === e.level);
};

describe("preset hanséatique", () => {
  it("couvre la capitale, le port et les Baltic Nations", () => {
    expect(new Set(entries.map((e) => e.category))).toEqual(
      new Set(["capital", "harbor", "baltic"]),
    );
  });

  it("propose les zones payantes et comptoirs non premium de la partie 1 balte", () => {
    const balte = getSectionsForEraAndCategory("HE", "baltic").flatMap((s) => s.entries);
    const zones = balte.flatMap((e) => (e.kind === "ottoman_area" ? [e.areaId] : []));
    const comptoirs = balte.flatMap((e) =>
      e.kind === "ottoman_tradepost" ? [e.tradePostId] : [],
    );
    expect(zones).toEqual(
      getAvailableAreas("baltic")
        .filter((a) => a <= 10 && hasAreaData("baltic", a))
        .map((a) => getAreaId("baltic", a)),
    );
    expect(comptoirs).toHaveLength(14);
    expect(comptoirs).toEqual(
      getAllTradePosts("baltic")
        .filter((tp) => tp.area <= 10 && tp.levels[2][0].resource !== "gems")
        .map((tp) => tp.id),
    );
  });

  for (const e of entries) {
    it(`${e.buildingId} ${e.type} ${e.level} : existe, total = quantité max`, () => {
      const l = niveau(e);
      expect(l?.[e.type]).toBeDefined();
      const total = entries
        .filter((o) => o.category === e.category && o.buildingId === e.buildingId && o.level === e.level)
        .reduce((n, o) => n + o.qty, 0);
      expect(total).toBe(l?.max_qty);
    });
  }
});
