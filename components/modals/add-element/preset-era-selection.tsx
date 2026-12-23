"use client";

import { memo, useCallback } from "react";
import { ERAS } from "@/lib/catalog";
import type { Era } from "@/lib/constants";
import { useAddElementStore } from "@/lib/stores/add-element-store";
import { ChevronRight } from "lucide-react";
import { EraPicker } from "./era-picker";

export const PresetEraSelection = memo(() => {
  const { setPresetEra } = useAddElementStore();

  const handleSelect = useCallback(
    (era: Era) => {
      setPresetEra(era.abbr);
      useAddElementStore.setState({ currentStep: "preset_selection" });
    },
    [setPresetEra],
  );

  return (
    <EraPicker
      eras={ERAS}
      onSelect={handleSelect}
      iconSrc="/images/game_icons/icon_flat_research_points.webp"
      action={<ChevronRight />}
    />
  );
});

PresetEraSelection.displayName = "PresetEraSelection";
