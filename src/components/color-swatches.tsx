"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProductColor } from "@/types";

interface ColorSwatchesProps {
  colors: ProductColor[];
  selectedColor: ProductColor;
  onSelect: (color: ProductColor) => void;
}

export function ColorSwatches({ colors, selectedColor, onSelect }: ColorSwatchesProps) {
  return (
    <div>
      <p className="text-[13px] font-medium uppercase tracking-[0.5px] text-charcoal mb-3">Select Color</p>
      <div className="flex gap-2 mb-2">
        {colors.map((color) => (
          <button
            key={color.hex}
            onClick={() => onSelect(color)}
            aria-label={color.name}
            className={cn(
              "w-12 h-12 rounded-sm border border-warm-gray/30 overflow-hidden transition-all",
              selectedColor.hex === color.hex
                ? "ring-1 ring-charcoal ring-offset-1 ring-offset-cream"
                : "hover:border-warm-gray/60"
            )}
          >
            {color.image ? (
              <Image
                src={color.image}
                alt={color.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full" style={{ backgroundColor: color.hex }} />
            )}
          </button>
        ))}
      </div>
      <p className="text-xs text-warm-gray">{selectedColor.name}</p>
    </div>
  );
}
