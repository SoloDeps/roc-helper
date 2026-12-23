"use client";

import { memo, useMemo } from "react";
import { Plus, Check } from "lucide-react";
import { ERAS } from "@/lib/catalog";
import { EraPicker } from "./add-element/era-picker";
import { useCampaigns } from "@/hooks/use-database";
import { useSubmitCampaign } from "@/lib/stores/add-campaign-submission-hook";

export const CampaignSelection = memo(() => {
  const { submit, isLoading } = useSubmitCampaign();
  const existingCampaigns = useCampaigns();

  // Extract unique era IDs from saved campaign regions
  const existingEraIds = useMemo(() => {
    const eraSet = new Set<string>();
    (existingCampaigns || []).forEach((c) => {
      // e.g. "sa_2" → prefix "sa" → era "stone_age"
      const abbr = c.id.match(/^([a-z]+)_/)?.[1];
      if (abbr) {
        // find era by abbr
        const era = ERAS.find((e) => e.abbr.toLowerCase() === abbr);
        if (era) eraSet.add(era.id);
      }
    });
    return eraSet;
  }, [existingCampaigns]);

  const availableEras = useMemo(
    () => ERAS.filter((era) => !existingEraIds.has(era.id)),
    [existingEraIds],
  );

  if (availableEras.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Check className="size-12 text-green-500 mb-4" />
        <h3 className="text-lg font-medium mb-2">All campaigns added</h3>
        <p className="text-sm text-muted-foreground">
          You&apos;ve already added all available campaign eras.
        </p>
      </div>
    );
  }

  return (
    <EraPicker
      eras={availableEras}
      onSelect={(era) => submit(era.id)}
      iconSrc="/images/game_icons/icon_flat_barracks.webp"
      action={<Plus />}
      disabled={isLoading}
    />
  );
});

CampaignSelection.displayName = "CampaignSelection";
