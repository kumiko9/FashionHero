import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct, getRelatedProducts, getComplementaryProducts } from "@/data/products";
import { ImageGallery } from "@/components/image-gallery";
import { ProductInfo } from "@/components/product-info";
import { RelatedProducts } from "@/components/related-products";
import { ProductBanner } from "@/components/product-banner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product Not Found — FashionHero" };
  }

  return {
    title: `${product.name} — FashionHero`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);
  const complementary = getComplementaryProducts(product);

  return (
    <>
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-[7fr_3fr] gap-8 md:gap-12 md:items-start">
          <div className="md:sticky md:top-6">
            <ImageGallery
              images={product.images}
              productName={product.name}
              colorName={product.colors[0]?.name}
              colorHex={product.colors[0]?.hex}
              badge={product.badge}
            />
          </div>
          <ProductInfo product={product} />
        </div>
      </main>

      {/* Complete the look */}
      <RelatedProducts products={complementary} title="Uzupełnij stylizację" />

      {/* Banner */}
      <div className="bg-white w-full py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ProductBanner product={product} />
        </div>
      </div>

      {/* Related products — full width white */}
      <RelatedProducts products={related} />

      {/* Club banner */}
      <div className="bg-white w-full py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div id="reviews" className="w-full bg-[#3a3a38] px-8 py-12 flex flex-col items-center text-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/40 text-[10px] uppercase tracking-[3px] font-medium">FashionHero Club</span>
          <h3 className="text-white text-2xl md:text-3xl font-light tracking-wide">
            Dołącz i zdobądź <span className="font-semibold">250 punktów</span> na start
          </h3>
          <p className="text-white/50 text-sm max-w-md">
            Wymieniaj punkty na nagrody, otrzymuj wcześniejszy dostęp do wyprzedaży i ekskluzywne oferty dla członków.
          </p>
        </div>
        <a href="/account/login" className="inline-flex items-center gap-3 bg-white text-charcoal text-[11px] font-bold uppercase tracking-[1.5px] px-8 py-3.5 hover:bg-white/90 transition-colors">
          Zarejestruj się za darmo <span>→</span>
        </a>
      </div>
      </div>
      </div>
    </>
  );
}
