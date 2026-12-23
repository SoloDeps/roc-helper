"use client";

import { memo, useMemo, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, MapPin, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useAddElementStore,
  useTradingSelection,
} from "@/lib/stores/add-element-store";
import {
  useSubmitTradingAreas,
  useSubmitTradePosts,
} from "@/lib/stores/add-element-submission-hooks";
import {
  getAllTradePosts,
  getAreaId,
  getAreaTradePostNames,
  getAvailableAreas,
  getTradingCulture,
  hasAreaData,
  isAreaReleased,
  isPremiumTradePost,
  type TradingCultureId,
} from "@/lib/trading-cultures";
import { useTradingAreas, useTradePosts } from "@/hooks/use-database";

// ============================================================================
// AREAS SELECTION
// ============================================================================

interface TradingAreasSelectionProps {
  cultureId: TradingCultureId;
  onSubmit?: () => void;
}

export const TradingAreasSelection = memo<TradingAreasSelectionProps>(
  ({ cultureId, onSubmit }) => {
    const { toggleTradingArea } = useAddElementStore();
    const { selectedAreas } = useTradingSelection();
    const { submit, isLoading } = useSubmitTradingAreas(cultureId);

    // Get already added areas from DB (useLiveQuery returns data directly)
    const existingAreas = useTradingAreas();
    const existingAreaIds = useMemo(
      () => new Set((existingAreas || []).map((a) => a.id)),
      [existingAreas],
    );

    // Get available areas (filter out already added ones)
    const availableAreas = useMemo(() => {
      return getAvailableAreas(cultureId)
        .filter(
          (areaIndex) =>
            hasAreaData(cultureId, areaIndex) &&
            isAreaReleased(cultureId, areaIndex),
        )
        .map((areaIndex) => ({ id: getAreaId(cultureId, areaIndex), areaIndex }))
        .filter(({ id }) => !existingAreaIds.has(id));
    }, [cultureId, existingAreaIds]);

    // La sélection du store couvre toutes les cultures : ne compter que celle-ci
    const selectedCount = availableAreas.filter(({ id }) =>
      selectedAreas.has(id),
    ).length;

    const handleSubmit = useCallback(async () => {
      await submit();
      onSubmit?.();
    }, [submit, onSubmit]);

    const allSelected =
      availableAreas.length > 0 &&
      availableAreas.every(({ id }) => selectedAreas.has(id));

    const handleSelectAll = useCallback(() => {
      if (allSelected) {
        availableAreas.forEach(({ id }) => {
          if (selectedAreas.has(id)) toggleTradingArea(id);
        });
      } else {
        availableAreas.forEach(({ id }) => {
          if (!selectedAreas.has(id)) toggleTradingArea(id);
        });
      }
    }, [allSelected, availableAreas, selectedAreas, toggleTradingArea]);

    const hasSelection = selectedCount > 0;

    if (availableAreas.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <MapPin className="size-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium mb-2">
            All areas have been added
          </h3>
          <p className="text-sm text-muted-foreground">
            You&apos;ve already added all available{" "}
            {getTradingCulture(cultureId).shortName} areas to your list.
          </p>
        </div>
      );
    }

    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between bg-background z-10 py-2 border-b border-alpha-300 -mx-4 -mt-4 px-4">
          <p className="text-sm text-muted-foreground">
            {selectedCount} / {availableAreas.length} selected
          </p>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleSelectAll}
            className="h-7 text-sm"
          >
            {allSelected ? "Deselect all" : "Select all"}
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto pb-24 md:pb-4 pt-3">
          <div className="space-y-2 pb-4">
            <div className="grid grid-cols-1 gap-2">
              {availableAreas.map(({ id, areaIndex }) => {
                const isSelected = selectedAreas.has(id);
                const areaNames = getAreaTradePostNames(cultureId, areaIndex);

                return (
                  <div
                    key={id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-sm border cursor-pointer transition-all",
                      "hover:bg-accent/70",
                      isSelected
                        ? "bg-primary/10 border-primary"
                        : "bg-background-100 border-alpha-300",
                    )}
                    onClick={() => toggleTradingArea(id)}
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleTradingArea(id)}
                      className={cn(
                        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-white",
                      )}
                    />
                    <MapPin className="size-4 text-muted-foreground shrink-0" />
                    <div className="flex flex-col leading-tight">
                      <span className="text-sm font-medium">
                        Area {areaIndex}
                      </span>
                      {areaNames && (
                        <span className="text-[13px] font-medium text-muted-foreground">
                          {areaNames}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating Add Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:relative md:border-t-0 md:p-0 md:mt-4">
          <Button
            size="lg"
            variant="default"
            onClick={handleSubmit}
            disabled={!hasSelection || isLoading}
            className="w-full text-base"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              `Add ${selectedCount} ${selectedCount === 1 ? "area" : "areas"}`
            )}
          </Button>
        </div>
      </div>
    );
  },
);

TradingAreasSelection.displayName = "TradingAreasSelection";

// ============================================================================
// TRADE POSTS SELECTION
// ============================================================================

interface TradePostsSelectionProps {
  cultureId: TradingCultureId;
  onSubmit?: () => void;
}

export const TradePostsSelection = memo<TradePostsSelectionProps>(
  ({ cultureId, onSubmit }) => {
    const { toggleTradePost } = useAddElementStore();
    const { selectedTradePosts } = useTradingSelection();
    const { submit, isLoading } = useSubmitTradePosts(cultureId);

    // Get already added trade posts from DB (useLiveQuery returns data directly)
    const existingTradePosts = useTradePosts();
    const existingIds = useMemo(
      () => new Set((existingTradePosts || []).map((tp) => tp.id)),
      [existingTradePosts],
    );

    // Get available trade posts (filter out already added ones)
    const availableTradePosts = useMemo(() => {
      return getAllTradePosts(cultureId).filter(
        (tp) => !existingIds.has(tp.id) && isAreaReleased(cultureId, tp.area),
      );
    }, [cultureId, existingIds]);

    const selectedCount = availableTradePosts.filter((tp) =>
      selectedTradePosts.has(tp.id),
    ).length;

    // Group trade posts by area
    const tradePostsByArea = useMemo(() => {
      const groups = new Map<number, typeof availableTradePosts>();
      availableTradePosts.forEach((tp) => {
        if (!groups.has(tp.area)) {
          groups.set(tp.area, []);
        }
        groups.get(tp.area)!.push(tp);
      });
      return Array.from(groups.entries()).sort((a, b) => a[0] - b[0]);
    }, [availableTradePosts]);

    const handleSubmit = useCallback(async () => {
      await submit();
      onSubmit?.();
    }, [submit, onSubmit]);

    const allSelected =
      availableTradePosts.length > 0 &&
      availableTradePosts.every((tp) => selectedTradePosts.has(tp.id));

    const handleSelectAll = useCallback(() => {
      if (allSelected) {
        availableTradePosts.forEach((tp) => {
          if (selectedTradePosts.has(tp.id)) toggleTradePost(tp.id);
        });
      } else {
        availableTradePosts.forEach((tp) => {
          if (!selectedTradePosts.has(tp.id)) toggleTradePost(tp.id);
        });
      }
    }, [
      allSelected,
      availableTradePosts,
      selectedTradePosts,
      toggleTradePost,
    ]);

    const hasSelection = selectedCount > 0;

    if (availableTradePosts.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Store className="size-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium mb-2">
            All trade posts have been added
          </h3>
          <p className="text-sm text-muted-foreground">
            You&apos;ve already added all available{" "}
            {getTradingCulture(cultureId).shortName} trade posts to your list.
          </p>
        </div>
      );
    }

    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between bg-background z-10 py-2 border-b border-alpha-300 -mx-4 -mt-4 px-4">
          <p className="text-sm text-muted-foreground">
            {selectedCount} / {availableTradePosts.length} selected
          </p>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleSelectAll}
            className="h-7 text-sm"
          >
            {allSelected ? "Deselect all" : "Select all"}
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto pb-24 md:pb-4 pt-3">
          <div className="space-y-4 pb-4">
            {tradePostsByArea.map(([areaIndex, tradePosts]) => (
              <div key={areaIndex} className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <MapPin className="size-4" />
                  Area {areaIndex}
                </h3>

                <div className="grid grid-cols-1 gap-2 pl-6">
                  {tradePosts.map((tradePost) => {
                    const isSelected = selectedTradePosts.has(tradePost.id);

                    return (
                      <div
                        key={tradePost.id}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-sm border cursor-pointer transition-all",
                          "hover:bg-accent/70",
                          isSelected
                            ? "bg-primary/10 border-primary"
                            : "bg-background-100 border-alpha-300",
                        )}
                        onClick={() => toggleTradePost(tradePost.id)}
                      >
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() =>
                            toggleTradePost(tradePost.id)
                          }
                          className={cn(
                            "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-white",
                          )}
                        />
                        <Store className="size-4 text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium">
                            {tradePost.name}
                          </span>
                          <span className="text-[13px] font-medium text-muted-foreground ml-2">
                            ({tradePost.resource.replace(/_/g, " ")})
                          </span>
                        </div>
                        {isPremiumTradePost(tradePost) && (
                          <Badge variant="premium">Premium</Badge>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Add Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:relative md:border-t-0 md:p-0 md:mt-4">
          <Button
            size="lg"
            variant="default"
            onClick={handleSubmit}
            disabled={!hasSelection || isLoading}
            className="w-full text-base"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              `Add ${selectedCount} ${selectedCount === 1 ? "trade post" : "trade posts"}`
            )}
          </Button>
        </div>
      </div>
    );
  },
);

TradePostsSelection.displayName = "TradePostsSelection";
