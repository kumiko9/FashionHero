"use client";

import { Ruler } from "lucide-react";
import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: number[];
  selectedSize: number | null;
  onSelect: (size: number) => void;
}

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[13px] font-medium text-charcoal uppercase tracking-[0.5px]">Select Size</span>
        <button className="flex items-center gap-1 text-[12px] text-warm-gray underline hover:text-charcoal transition-colors">
          <Ruler className="w-3.5 h-3.5" />
          Size Guide
        </button>
      </div>

      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${sizes.length}, 1fr)` }}>
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={cn(
              "h-10 text-[12px] font-medium rounded-sm transition-all",
              selectedSize === size
                ? "bg-charcoal text-white"
                : "bg-white border border-border text-charcoal hover:border-charcoal"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
