// Le preset LG suit les quantités max : construction + upgrade d'un même niveau
// = max LG, et l'upgrade d'entrée d'ère ne dépasse pas ce qui existait en EG.
import { describe, expect, it } from "vitest";
import { getBuildingData, getMaxQuantity } from "@/lib/element-data-loader";
import { mergePositionWorkshopData } from "@/resolvers/workshops";
import { getSectionsForEraAndCategory, type BuildingEntry } from "@/data/presets";

const entries = ["capital", "harbor"].flatMap((category) =>
  getSectionsForEraAndCategory("LG", category).flatMap((section) =>
    section.entries.map((e) => ({ category, ...(e as BuildingEntry) })),
  ),
);

describe("preset gothique tardif", () => {
  for (const e of entries) {
    it(`${e.buildingId} ${e.type} ${e.level} : quantités alignées sur les max`, () => {
      const data =
        mergePositionWorkshopData(e.buildingId, [], e.category) ??
        getBuildingData(`${e.category}_${e.buildingId}`);
      if (!data) throw new Error(`${e.buildingId} absent du registre`);
      const lg = data.levels.filter((l) => l.era === "LG");
      expect(lg.find((l) => l.level === e.level)?.[e.type]).toBeDefined();

      const total = entries
        .filter((o) => o.category === e.category && o.buildingId === e.buildingId && o.level === e.level)
        .reduce((n, o) => n + o.qty, 0);
      expect(total).toBe(getMaxQuantity(data, "LG"));

      if (e.type === "upgrade" && e.level === Math.min(...lg.map((l) => l.level))) {
        expect(e.qty).toBe(getMaxQuantity(data, "EG"));
      }
    });
  }
});
