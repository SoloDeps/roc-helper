"use client";

import { memo, useMemo } from "react";
import { Plus, Check } from "lucide-react";
import { ERAS } from "@/lib/catalog";
import { EraPicker } from "./add-element/era-picker";
import { useSubmitTechno } from "@/lib/stores/add-element-submission-hooks";
import { useTechnos } from "@/hooks/use-database";

export const TechnologySelection = memo(() => {
  const { submit, isLoading } = useSubmitTechno();

  // Get already added technos from DB
  const existingTechnos = useTechnos();

  //  Extract era IDs (full IDs, not abbreviations)
  // existingTechnos contain { era: "early_gothic_era", ... }
  const existingEraIds = useMemo(
    () => new Set((existingTechnos || []).map((t) => t.era)),
    [existingTechnos],
  );

  //  Filter out already added eras using full IDs
  const availableEras = useMemo(() => {
    return ERAS.filter((era) => !existingEraIds.has(era.id));
  }, [existingEraIds]);

  if (availableEras.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Check className="size-12 text-green-500 mb-4" />
        <h3 className="text-lg font-medium mb-2">All technologies added</h3>
        <p className="text-sm text-muted-foreground">
          You&apos;ve already added all available technologies to your list.
        </p>
      </div>
    );
  }

  return (
    <EraPicker
      eras={availableEras}
      onSelect={(era) => submit(era.id)}
      iconSrc="/images/game_icons/icon_flat_research_points.webp"
      action={<Plus />}
      disabled={isLoading}
    />
  );
});

TechnologySelection.displayName = "TechnologySelection";
