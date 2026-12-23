"use client";

import * as React from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import Image from "next/image";

/**
 * Plafond de hauteur du popup desktop : une dizaine d'options, puis on scrolle
 * DEDANS.
 *
 * Par défaut, `SelectContent` monte jusqu'à
 * `--radix-select-content-available-height`, c'est-à-dire toute la hauteur
 * libre de la fenêtre : une liste de 60 niveaux s'étirait du haut au bas de
 * l'écran pour trois valeurs utiles. Le tiroir mobile, lui, était déjà borné
 * (`max-h-[50vh]`) — c'est le desktop qui manquait.
 *
 * `max-h-80` = 320 px ≈ 10 options de 32 px. À passer via `contentClassName`,
 * pas appliqué d'office : les listes courtes (une ère, deux choix) n'ont rien
 * à y gagner, et ce composant sert dans toute l'application.
 */
export const SELECT_TEN_OPTIONS = "max-h-80";

interface SelectOption {
  value: string;
  label: string;
  imageUrl?: string;
}

interface ResponsiveSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  label?: string;
  className?: string;
  selectClassName?: string;
  drawerBtnClassName?: string;
  disabled?: boolean;
  readOnly?: boolean;
  hideChevron?: boolean;
  rotateChevron?: boolean;
  nested?: boolean;
  drawerClassName?: string;
  /** Classes du POPUP desktop — cf. `SELECT_TEN_OPTIONS` pour plafonner sa hauteur. */
  contentClassName?: string;
  // ✅ CORRIGÉ : alignItemWithTrigger utilise toujours popper en interne
  // car item-aligned casse dans les modales Radix (bug portal/focus-scope)
  alignItemWithTrigger?: boolean;
}

const DrawerSelectContent = React.memo<{
  placeholder?: string;
  options: SelectOption[];
  value: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}>(({ placeholder, options, value, onSelect, onClose }) => {
  const handleSelect = (newValue: string) => {
    onSelect(newValue);
    onClose();
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="sticky top-0 z-10 backdrop-blur-sm border-b border-alpha-400 bg-background shrink-0">
        <div className="flex items-center justify-center h-10 px-4">
          <h3 className="text-sm font-semibold">
            {placeholder || "Select an option"}
          </h3>
        </div>
      </div>

      <div
        // Vaul capte le glisser vertical pour fermer le tiroir : sans
        // `data-vaul-no-drag`, le scroll de la liste est avalé par le geste.
        // `data-scroll-lock-ignore` évite que le scroll-lock d'un tiroir/modale
        // parent (react-remove-scroll) bloque cette liste portalisée.
        data-vaul-no-drag
        data-scroll-lock-ignore
        className="flex-1 overflow-y-auto overscroll-contain touch-pan-y p-2 pb-6 min-h-0"
      >
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <Button
              key={option.value}
              variant="ghost"
              onClick={() => handleSelect(option.value)}
              className={cn(
                "w-full justify-between h-12 px-4 mb-1 rounded-lg capitalize",
                isSelected && "bg-accent",
              )}
            >
              <div className="flex items-center gap-3">
                {option.imageUrl ? (
                  <Image
                    src={option.imageUrl}
                    alt={option.value}
                    className="size-7 object-contain brightness-110"
                    width={28}
                    height={28}
                  />
                ) : null}
                <span className="font-medium">{option.label}</span>
              </div>
              {isSelected && <Check className="size-5 text-primary" />}
            </Button>
          );
        })}
      </div>
    </div>
  );
});

DrawerSelectContent.displayName = "DrawerSelectContent";

export function ResponsiveSelect({
  value,
  onValueChange,
  options,
  placeholder = "Select an option",
  label,
  className,
  selectClassName,
  drawerBtnClassName,
  disabled = false,
  readOnly = false,
  hideChevron = false,
  rotateChevron = false,
  alignItemWithTrigger = false,
  nested = false,
  drawerClassName,
  contentClassName,
}: ResponsiveSelectProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [open, setOpen] = React.useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleOpenChange = React.useCallback(
    (newOpen: boolean) => {
      if (!readOnly) {
        setOpen(newOpen);
      }
    },
    [readOnly],
  );

  if (isDesktop) {
    return (
      <div className={cn("flex flex-col space-y-2", className)}>
        {label && <label className="text-sm font-medium">{label}</label>}

        <Select
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          onOpenChange={readOnly ? () => {} : undefined}
        >
          <SelectTrigger
            className={cn(
              // min-w-0 + chevron non compressible : un libellé long se
              // tronque (…) au lieu de pousser l'icône hors du bouton.
              "w-full min-w-0 font-medium text-sm capitalize [&>svg]:shrink-0",
              readOnly && "cursor-default",
              selectClassName,
            )}
            onClick={readOnly ? (e) => e.preventDefault() : undefined}
          >
            {selectedOption ? (
              <div className="flex items-center gap-2 min-w-0">
                {selectedOption.imageUrl && (
                  <Image
                    src={selectedOption.imageUrl}
                    alt={selectedOption.value}
                    className="size-5 shrink-0 object-contain brightness-110"
                    width={20}
                    height={20}
                  />
                )}
                <span className="truncate">{selectedOption.label}</span>
              </div>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </SelectTrigger>

          {!readOnly && (
            <SelectContent
              // ✅ FIX CRITIQUE : on force toujours "popper" pour éviter le bug
              // Radix item-aligned + Dialog modal (portal bloqué par focus-scope).
              // On simule l'alignement visuellement via sideOffset=0 + align="start".
              position="popper"
              sideOffset={alignItemWithTrigger ? 0 : 4}
              align={alignItemWithTrigger ? "start" : "center"}
              // ✅ Contraindre la largeur pour coller au trigger quand aligné
              className={cn(
                alignItemWithTrigger &&
                  "w-[var(--radix-select-trigger-width)] max-h-[min(var(--radix-select-content-available-height),300px)]",
                contentClassName,
              )}
            >
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center gap-2 capitalize">
                    {option.imageUrl && (
                      <Image
                        src={option.imageUrl}
                        alt={option.value}
                        className="size-5 object-contain brightness-110"
                        width={20}
                        height={20}
                      />
                    )}
                    <span>{option.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          )}
        </Select>
      </div>
    );
  }

  // Mobile: Drawer (inchangé)
  return (
    <div className={cn("flex flex-col space-y-2", className)}>
      {label && <label className="text-sm font-medium">{label}</label>}

      <Drawer open={open} onOpenChange={handleOpenChange} nested={nested}>
        <DrawerTrigger asChild disabled={readOnly}>
          <Button
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-between h-12 min-w-0",
              readOnly && "cursor-default",
              drawerBtnClassName,
            )}
            onClick={readOnly ? (e) => e.preventDefault() : undefined}
          >
            <div className="flex items-center gap-3 min-w-0 capitalize">
              {selectedOption?.imageUrl ? (
                <Image
                  src={selectedOption.imageUrl}
                  alt={selectedOption.value}
                  className="size-7 shrink-0 object-contain brightness-110"
                  width={28}
                  height={28}
                />
              ) : null}
              <span className="truncate">
                {selectedOption?.label || placeholder}
              </span>
            </div>
            <div className="shrink-0">
              {!hideChevron && (
                <ChevronRight
                  className={cn(
                    "size-5 text-muted-foreground",
                    rotateChevron ? "rotate-90 -mr-2" : "",
                  )}
                />
              )}
            </div>
          </Button>
        </DrawerTrigger>

        {!readOnly && (
          <DrawerContent className={cn("max-h-[50vh] p-0", drawerClassName)}>
            <DrawerSelectContent
              placeholder={placeholder}
              options={options}
              value={value}
              onSelect={onValueChange}
              onClose={() => setOpen(false)}
            />
          </DrawerContent>
        )}
      </Drawer>
    </div>
  );
}
