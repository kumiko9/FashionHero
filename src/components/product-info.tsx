"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { Product, ProductColor } from "@/types";
import { ColorSwatches } from "@/components/color-swatches";
import { SizeSelector } from "@/components/size-selector";
import { useCart } from "@/components/cart-provider";
import { HeartIcon, HeartFilledIcon, StarIcon } from "@/components/icons";
import { useWishlist } from "@/components/wishlist-provider";
import { ProductDetailsAccordion } from "@/components/product-details-accordion";
import { ProductPersonalize } from "@/components/product-personalize";
import { Truck, CalendarClock, RotateCcw } from "lucide-react";
import { getSellerById } from "@/data/sellers";

interface ProductInfoProps {
  product: Product;
}

/** Deterministic stock level based on product id */
function getStockInfo(productId: string): { inStock: boolean; lowStock: boolean; quantity: number } {
  const hash = productId.charCodeAt(0) + (productId.charCodeAt(1) || 0);
  const quantity = (hash % 20) + 1;
  return {
    inStock: true,
    lowStock: quantity <= 5,
    quantity,
  };
}

function getEstimatedDelivery(): string {
  const now = new Date();
  const minDays = 5;
  const maxDays = 7;
  const startDate = new Date(now.getTime() + minDays * 86400000);
  const endDate = new Date(now.getTime() + maxDays * 86400000);
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
  return `${fmt.format(startDate)} - ${fmt.format(endDate)}`;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const { addItem } = useCart();

  const stock = useMemo(() => getStockInfo(product.id), [product.id]);
  const deliveryDate = useMemo(() => getEstimatedDelivery(), []);
  const seller = getSellerById(product.sellerId);
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const collectionName = product.category === "men"
    ? "Men's Collection"
    : product.category === "women"
    ? "Women's Collection"
    : "Collection";

  const collectionSlug = product.category === "men" ? "mens" : product.category === "women" ? "womens" : "mens";

  function handleAddToCart() {
    if (!selectedSize) return;
    addItem(product, selectedColor, selectedSize);
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Category badge */}
      <span className="text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
        <Link href={`/collections/${collectionSlug}`} className="hover:text-charcoal transition-colors">
          {collectionName}
        </Link>
      </span>

      {/* Product name */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h1 className="text-2xl md:text-3xl font-medium text-charcoal leading-tight">
            {product.name}
          </h1>
          <Link href="#reviews" className="flex items-center gap-1.5 flex-shrink-0 mt-1 hover:opacity-70 transition-opacity">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon
                  key={i}
                  filled={i < Math.round(product.rating)}
                  className="h-3.5 w-3.5 text-charcoal"
                />
              ))}
            </div>
            <span className="text-[11px] text-warm-gray underline">({product.reviewCount})</span>
          </Link>
        </div>
        {seller && (
          <Link href={`/collections/all?seller=${seller.slug}`} className="flex items-center gap-2 w-fit hover:opacity-70 transition-opacity">
            <div className="w-5 h-5 rounded-sm bg-charcoal flex items-center justify-center flex-shrink-0">
              <span className="text-white text-[9px] font-bold">{seller.name.charAt(0)}</span>
            </div>
            <span className="text-xs text-warm-gray">{seller.name}</span>
          </Link>
        )}
      </div>

      {/* Price */}
      <div className="flex items-center gap-3">
        <span className="text-xl font-medium text-charcoal">{product.price} zł</span>
        {product.originalPrice && (
          <span className="text-sm text-warm-gray line-through">
            {product.originalPrice} zł
          </span>
        )}
      </div>

      {/* Color swatches */}
      <ColorSwatches
        colors={product.colors}
        selectedColor={selectedColor}
        onSelect={setSelectedColor}
      />

      {/* Personalize */}
      <ProductPersonalize product={product} />

      {/* Size selector */}
      <SizeSelector
        sizes={product.sizes}
        selectedSize={selectedSize}
        onSelect={setSelectedSize}
      />

      {/* Buttons */}
      <div className="flex gap-2 mt-1">
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize}
          className="flex-1 py-4 bg-charcoal text-white text-[12px] font-medium uppercase tracking-[0.6px] rounded-none hover:bg-charcoal-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {selectedSize ? "Add to Cart — " + product.price + " zł" : "Select a Size"}
        </button>
        <button
          onClick={() => toggleWishlist(product.id)}
          className="flex-shrink-0 w-14 h-14 border border-charcoal flex items-center justify-center rounded-none hover:bg-charcoal/5 transition-colors"
          aria-label="Add to Wishlist"
        >
          {wishlisted ? (
            <HeartFilledIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-charcoal" />
          )}
        </button>
      </div>

      {/* Stock + shipping info */}
      <div className="flex flex-col gap-2.5 pt-3 border-t border-border">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-charcoal flex-shrink-0" />
          {stock.lowStock ? (
            <p className="text-xs text-amber-700 font-medium">Only {stock.quantity} left in stock</p>
          ) : (
            <p className="text-xs text-charcoal">Free Shipping on Orders over 299 zł</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-charcoal flex-shrink-0" />
          <p className="text-xs text-warm-gray">Estimated delivery: {deliveryDate}</p>
        </div>
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-charcoal flex-shrink-0" />
          <p className="text-xs text-warm-gray">Easy Returns</p>
        </div>
      </div>

      {/* Sustainability badge */}
      <div className="flex items-start gap-2.5 p-3 bg-[#f5f2ee] rounded-sm">
        <span className="text-warm-gray mt-0.5 flex-shrink-0">♻</span>
        <p className="text-[11px] text-warm-gray leading-relaxed">
          Ten produkt jest wykonany przynajmniej w 75% z włókien poliestru z recyklingu.
        </p>
      </div>

      {/* Product details accordion */}
      <ProductDetailsAccordion product={product} />
    </div>
  );
}
