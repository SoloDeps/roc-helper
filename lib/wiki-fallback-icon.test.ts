import { describe, expect, it } from "vitest";
import { TECHNOLOGY_REGISTRY } from "@/data/technos-registry";
import { getWikiFallbackIcon } from "@/lib/wiki-fallback-icon";

describe("icône flat de repli des images du wiki", () => {
  it("couvre chaque image wiki des rewards de technologies", () => {
    const sansRepli = new Set<string>();
    for (const techno of Object.values(TECHNOLOGY_REGISTRY).flat()) {
      for (const { img } of techno.rewards ?? []) {
        if (img.kind === "wiki" && !getWikiFallbackIcon(img.imageName)) {
          sansRepli.add(img.imageName);
        }
      }
    }
    expect([...sansRepli]).toEqual([]);
  });

  it("distingue les noms qui partagent un mot", () => {
    expect(getWikiFallbackIcon("Capital_Rural_Farm_Lv")).toBe("barn");
    expect(getWikiFallbackIcon("China_Rice_Farm_Lv")).toBe("riceFarm");
    expect(getWikiFallbackIcon("Pier_Lv")).toBe("shipyard");
    expect(getWikiFallbackIcon("Viking_Fishing_Pier_Lv")).toBe("fishingPier");
    expect(getWikiFallbackIcon("Viking_Tavern_Runestone")).toBe("runestone");
    expect(getWikiFallbackIcon("Baltic_Nations_Ship_Lv")).toBe("shipyard");
    expect(getWikiFallbackIcon("Inconnu")).toBeNull();
  });

  it("le Kontor est un site culturel", () => {
    expect(getWikiFallbackIcon("Kontor_Lv")).toBe("cultureSite");
  });
});
