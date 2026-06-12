"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { StarIcon } from "@/components/icons";
import type { Product } from "@/types";

interface ProductDetailsAccordionProps {
  product: Product;
}

interface AccordionSection {
  id: string;
  title: string;
  content: React.ReactNode;
  badge?: React.ReactNode;
}

import type React from "react";

function AccordionItem({
  section,
  isOpen,
  onToggle,
}: {
  section: AccordionSection;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-[14px] font-bold text-charcoal uppercase tracking-[0.3px]">{section.title}</span>
          {section.badge}
        </div>
        <ChevronDown className={cn("h-4 w-4 text-charcoal transition-transform duration-200", isOpen && "rotate-180")} />
      </button>
      <div className={cn("overflow-hidden transition-all duration-300 ease-in-out", isOpen ? "max-h-96 pb-5" : "max-h-0")}>
        <div className="text-sm text-warm-gray leading-relaxed">
          {section.content}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailsAccordion({ product }: ProductDetailsAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const fullStars = Math.round(product.rating);

  const sections: AccordionSection[] = [
    {
      id: "description",
      title: "Opis",
      content: <p className="whitespace-pre-line">{product.description}</p>,
    },
    {
      id: "reviews",
      title: `Opinie (${product.reviewCount})`,
      badge: (
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={i} filled={i < fullStars} className="h-3.5 w-3.5 text-charcoal" />
          ))}
        </div>
      ),
      content: <p className="text-warm-gray">Sekcja opinii — wkrótce</p>,
    },
    {
      id: "details",
      title: "Szczegóły",
      content: (
        <div className="flex flex-col gap-3">
          {product.features.length > 0 && (
            <ul className="flex flex-col gap-1">
              {product.features.map((f, i) => <li key={i}>• {f}</li>)}
            </ul>
          )}
          {product.materials && <p>{product.materials}</p>}
          {product.care && <p>{product.care}</p>}
        </div>
      ),
    },
  ];

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="border-t border-border">
      {sections.map((section) => (
        <AccordionItem
          key={section.id}
          section={section}
          isOpen={openId === section.id}
          onToggle={() => handleToggle(section.id)}
        />
      ))}
    </div>
  );
}
