"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";

export function Slider({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <SliderPrimitive.Root
      value={[value]}
      min={1}
      max={3}
      step={1}
      onValueChange={([next]) => onChange(next)}
      className="relative flex h-6 w-full touch-none select-none items-center"
    >
      <SliderPrimitive.Track className="relative h-2 grow overflow-hidden rounded-full bg-muted">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border bg-background shadow transition focus:outline-none focus:ring-2 focus:ring-ring" />
    </SliderPrimitive.Root>
  );
}
