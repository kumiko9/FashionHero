"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

const MAX_LENGTH = 11;

interface ProductPersonalizeProps {
  product: Product;
}

export function ProductPersonalize({ product }: ProductPersonalizeProps) {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  function clear() {
    setLeft("");
    setRight("");
  }

  const complementImage = product.images[0];

  return (
    <div className="flex flex-col gap-5 pt-1">
      {/* Personalizacja */}
      <div>
        <p className="text-[13px] font-semibold text-charcoal mb-1">Personalizuj</p>
        <p className="text-[12px] text-warm-gray mb-3 leading-relaxed">
          Dodaj imię lub numer, aby spersonalizować swój produkt lub zrobić z niego doskonały prezent!
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="border border-border bg-white px-3 py-2.5 flex items-center justify-between">
            <input
              type="text"
              maxLength={MAX_LENGTH}
              value={left}
              onChange={(e) => setLeft(e.target.value)}
              placeholder="Lewa strona"
              className="text-[12px] text-charcoal placeholder:text-warm-gray/50 bg-white outline-none w-full"
            />
            <span className="text-[11px] text-warm-gray/50 flex-shrink-0 ml-2">{left.length} / {MAX_LENGTH}</span>
          </div>
          <div className="border border-border bg-white px-3 py-2.5 flex items-center justify-between">
            <input
              type="text"
              maxLength={MAX_LENGTH}
              value={right}
              onChange={(e) => setRight(e.target.value)}
              placeholder="Prawa strona"
              className="text-[12px] text-charcoal placeholder:text-warm-gray/50 bg-white outline-none w-full"
            />
            <span className="text-[11px] text-warm-gray/50 flex-shrink-0 ml-2">{right.length} / {MAX_LENGTH}</span>
          </div>
        </div>
        {(left || right) && (
          <div className="flex justify-end mt-2">
            <button onClick={clear} className="text-[11px] text-charcoal underline hover:opacity-60 transition-opacity">
              Wyczyść wszystko
            </button>
          </div>
        )}
      </div>

      {/* Dobierz pasujące produkty */}
      <div>
        <p className="text-[13px] font-semibold text-charcoal mb-3">Dobierz pasujące produkty</p>
        <Link href={`/collections/all`} className="flex items-center gap-4 bg-[#f5f2ee] px-4 py-3 hover:bg-warm-gray/10 transition-colors">
          {complementImage && (
            <>
              <Image src={complementImage} alt={product.name} width={56} height={56} className="w-14 h-14 object-cover" />
              <span className="text-warm-gray text-lg font-light">+</span>
              <div className="w-14 h-14 bg-warm-gray/20 flex items-center justify-center text-warm-gray/40 text-xl">?</div>
            </>
          )}
          <span className="ml-auto text-[13px] font-semibold text-charcoal underline">Zobacz produkty</span>
        </Link>
      </div>
    </div>
  );
}
