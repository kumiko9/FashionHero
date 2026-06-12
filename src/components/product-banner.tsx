import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

interface ProductBannerProps {
  product: Product;
}

export function ProductBanner({ product }: ProductBannerProps) {
  const image = product.images[1] ?? product.images[0];

  return (
    <div className="w-full grid grid-cols-[45%_55%] h-[360px]">
      {/* Left — light side */}
      <div className="bg-[#f0ede6] flex flex-col justify-center items-center text-center px-8 py-10 gap-4">
        <span className="text-warm-gray text-[10px] uppercase tracking-[3px] font-medium">
          Kolekcja {new Date().getFullYear()}
        </span>
        <h2 className="text-charcoal text-3xl font-light tracking-tight leading-snug">
          {product.name}
        </h2>
        <p className="text-warm-gray text-sm leading-relaxed max-w-xs">
          {product.description}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-2 inline-flex items-center gap-2 text-charcoal text-[11px] font-semibold uppercase tracking-[1.5px] border-b border-charcoal/30 pb-0.5 hover:border-charcoal transition-colors"
        >
          Zobacz produkt <span>→</span>
        </Link>
      </div>

      {/* Right — product image with gradient */}
      <div className="relative overflow-hidden bg-[#f0ede6]">
        {image && (
          <>
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#f0ede6]/60 via-transparent to-transparent pointer-events-none" />
          </>
        )}
      </div>
    </div>
  );
}
