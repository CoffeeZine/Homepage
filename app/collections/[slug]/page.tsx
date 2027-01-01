import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS, STORE_CONFIG } from "../../../data/storeData";
import {
  SITE_OG_IMAGE_URL,
  absoluteUrl,
  buildCollectionSchema,
} from "../../../lib/seo";
import { fetchServerStorefrontData } from "../../../lib/storefrontServer";
import Breadcrumb from "../../../components/store/Breadcrumb";
import { StarIcon } from "../../../components/store/Icons";
import ProductVisual from "../../../components/store/ProductVisual";

export const revalidate = 60;

export async function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ slug: col.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { collections } = await fetchServerStorefrontData();
  const collection = collections.find((c) => c.slug === params.slug);

  if (!collection) {
    return {
      title: "Collection Not Found",
      description: "The requested wellness collection could not be found.",
    };
  }

  const canonicalPath = `/collections/${collection.slug}`;
  return {
    title: `${collection.title} — Clean Wellness Collection`,
    description: `Shop ${collection.title} at ${STORE_CONFIG.brandName}. ${collection.subtitle}. Third-party tested clean formulas with free shipping over $100.`,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${collection.title} | ${STORE_CONFIG.brandName}`,
      description: collection.subtitle,
      url: absoluteUrl(canonicalPath),
      type: "website",
      images: [
        {
          url: SITE_OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: `${collection.title} — ${STORE_CONFIG.brandName}`,
        },
      ],
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: { slug: string };
}) {
  const { collections, products } = await fetchServerStorefrontData();
  const collection = collections.find((c) => c.slug === params.slug);

  if (!collection) {
    notFound();
  }

  const collectionProducts = products.filter(
    (p) => p.categorySlug === collection.slug || p.category === collection.title
  );

  const schema = buildCollectionSchema(collection, collectionProducts);

  return (
    <section className="bg-white py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            {
              name: collection.title,
              href: `/collections/${collection.slug}`,
            },
          ]}
        />

        <div
          className={`rounded-3xl border border-store-border p-6 sm:p-10 ${
            collection.accentBg || "bg-store-cream"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
            Wellness Collection
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-store-ink mt-1.5">
            {collection.title}
          </h1>
          <p className="text-sm sm:text-base text-store-muted mt-2 max-w-2xl">
            {collection.subtitle}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collectionProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white rounded-2xl border border-store-border overflow-hidden flex flex-col hover:shadow-md hover:border-store-forest/30 transition-all"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative h-52 flex items-center justify-center p-6"
                style={{ backgroundColor: product.surfaceColor }}
              >
                {product.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-store-forest text-white">
                    {product.badge}
                  </span>
                )}
                <ProductVisual
                  packagingType={product.packagingType}
                  accentColor={product.accentColor}
                  brand={product.brand}
                  alt={`${product.brand} ${product.name}`}
                  imageUrl={product.imageUrl}
                  imagePath={product.imagePath}
                  className="w-32 h-32 group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-store-muted">
                  <span className="font-semibold uppercase tracking-wider text-store-forest">
                    {product.brand}
                  </span>
                  <div className="flex items-center gap-1">
                    <StarIcon className="w-3.5 h-3.5 text-amber-500" />
                    <span className="font-semibold text-store-ink">
                      {product.rating.toFixed(1)}
                    </span>
                    <span>({product.reviewCount})</span>
                  </div>
                </div>

                <h2 className="mt-1.5 text-base font-bold text-store-ink leading-snug">
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-store-forest transition-colors"
                  >
                    {product.name}
                  </Link>
                </h2>

                <p className="mt-1 text-xs text-store-muted line-clamp-2 leading-relaxed">
                  {product.shortDescription}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-store-ink">
                      {STORE_CONFIG.currencySymbol}
                      {product.price.toFixed(2)}
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-store-muted line-through">
                        {STORE_CONFIG.currencySymbol}
                        {product.compareAtPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    className="px-4 py-2 rounded-full bg-store-sage hover:bg-store-forest text-store-forest hover:text-white text-xs font-bold transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Cross-links to other collections */}
        <div className="pt-8 border-t border-store-border space-y-3">
          <h2 className="text-base font-bold text-store-ink">
            Explore Other Collections
          </h2>
          <div className="flex flex-wrap gap-2">
            {collections.map((other) => (
              <Link
                key={other.id}
                href={`/collections/${other.slug}`}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                  other.slug === collection.slug
                    ? "bg-store-forest text-white border-store-forest"
                    : "bg-white text-store-ink border-store-border hover:border-store-forest"
                }`}
              >
                {other.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
