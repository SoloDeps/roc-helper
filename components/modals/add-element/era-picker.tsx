"use client";

import { Fragment, memo, type ReactNode } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Era } from "@/lib/constants";

/** L'ère épinglée en tête des listes. À la sortie de la suivante, seul cet id change. */
const PINNED_ERA_ID = "hanseatic_era";

const isPinned = (era: Era) => era.id === PINNED_ERA_ID;

interface EraPickerProps {
  eras: Era[];
  onSelect: (era: Era) => void;
  /** Icône de catégorie, affichée devant chaque ère. */
  iconSrc: string;
  /** Icône d'action, à droite (chevron, plus…). */
  action: ReactNode;
  disabled?: boolean;
}

/** Choix d'une ère sur deux colonnes, l'ère épinglée en premier sur toute la largeur. */
export const EraPicker = memo<EraPickerProps>(
  ({ eras, onSelect, iconSrc, action, disabled = false }) => {
    const ordered = [
      ...eras.filter(isPinned),
      ...eras.filter((era) => !isPinned(era)),
    ];

    return (
      <div className="grid grid-cols-2 gap-2 pb-20 md:pb-0">
        {ordered.map((era) => (
          <Fragment key={era.id}>
            <Button
              variant="outline"
              onClick={() => onSelect(era)}
              disabled={disabled}
              className={cn(
                "w-full h-16 px-3 gap-2 md:gap-3 justify-start text-left",
                isPinned(era) && "col-span-2",
              )}
            >
              <Image
                src={iconSrc}
                alt=""
                width={40}
                height={40}
                className="size-10 object-contain opacity-60 invert-100 dark:invert-0 shrink-0 select-none"
                unoptimized
              />
              <span className="flex flex-1 min-w-0 items-center gap-2.5">
                {/* Deux lignes plutôt qu'une troncature : à 375 px, « Kingdom
                    of Sicily » ne tient pas sur une seule. */}
                <span className="min-w-0 whitespace-normal line-clamp-2 text-sm font-medium leading-tight">
                  {era.name}
                </span>
                {isPinned(era) && (
                  <span className="inline-flex h-[18px] shrink-0 items-center rounded-[4px] px-1 text-[11px] font-semibold uppercase leading-none tracking-wide border border-blue-600/40 bg-blue-500/10 text-blue-600 dark:border-blue-400/40 dark:bg-blue-400/10 dark:text-blue-400">
                    New
                  </span>
                )}
              </span>
              <span className="hidden md:block shrink-0 text-muted-foreground [&_svg]:size-5">
                {action}
              </span>
            </Button>
            {/* Même trait que sous « Quick Preset », sans texte. */}
            {isPinned(era) && ordered.length > 1 && (
              <div className="col-span-2 my-1 h-px bg-border" />
            )}
          </Fragment>
        ))}
      </div>
    );
  },
);

EraPicker.displayName = "EraPicker";
