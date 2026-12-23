"use client";

import { Slider } from "@/components/ui/slider";

interface QtySliderProps {
  value: number;
  min?: number;
  max: number;
  onChange: (v: number) => void;
}

export function QtySlider({ value, min = 1, max, onChange }: QtySliderProps) {
  // Une seule quantité possible : barre pleine et figée. Avec min === max, elle
  // s'afficherait vide, comme si la valeur était à 0.
  if (max > 0 && max <= min) {
    return (
      <Slider
        value={[max]}
        min={max - 1}
        max={max}
        disabled
        className="pointer-events-none data-[disabled]:opacity-100"
      />
    );
  }

  return (
    <Slider
      value={[value]}
      onValueChange={([v]) => onChange(v)}
      min={min}
      max={max}
      step={1}
    />
  );
}
