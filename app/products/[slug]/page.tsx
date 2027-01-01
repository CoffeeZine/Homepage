import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, STORE_CONFIG } from "../../../data/storeData";
import {
  SITE_OG_IMAGE_URL,
  absoluteUrl,
  buildProductSchema,
  truncateMetaDescription,
} from "../../../lib/seo";
import { fetchServerStorefrontData } from "../../../lib/storefrontServer";
import AuthorBio from "../../../components/store/AuthorBio";
import Breadcrumb from "../../../components/store/Breadcrumb";
import { CheckIcon, StarIcon } from "../../../components/store/Icons";
import ProductDetailClient from "../../../components/store/ProductDetailClient";
import ProductVisual from "../../../components/store/ProductVisual";

export const revalidate = 60;

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { products } = await fetchServerStorefrontData();
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested wellness product could not be found.",
    };
  }

  const canonicalPath = `/products/${product.slug}`;
  const ogImage = product.imageUrl
    ? absoluteUrl(product.imageUrl)
    : SITE_OG_IMAGE_URL;

  const productTitle =
    `${product.name} — ${product.brand}`.length <= 46
      ? `${product.name} — ${product.brand}`
      : product.name;

  return {
    title: productTitle,
    description: truncateMetaDescription(
      `${product.shortDescription} ${product.description}`,
      155
    ),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${product.name} | ${STORE_CONFIG.brandName}`,
      description: product.shortDescription,
      url: absoluteUrl(canonicalPath),
      type: "website",
      images: [{ url: ogImage, alt: `${product.brand} ${product.name}` }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const { products } = await fetchServerStorefrontData();
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter(
      (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug
    )
    .slice(0, 3);

  const productSchema = buildProductSchema(product);

  return (
    <article className="bg-white py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            {
              name: product.category,
              href: `/collections/${product.categorySlug}`,
            },
            { name: product.name, href: `/products/${product.slug}` },
          ]}
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Product Visual */}
          <div
            className="lg:col-span-6 rounded-3xl border border-store-border p-8 sm:p-12 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[420px]"
            style={{ backgroundColor: product.surfaceColor }}
          >
            <ProductVisual
              packagingType={product.packagingType}
              accentColor={product.accentColor}
              brand={product.brand}
              alt={`${product.brand} ${product.name} packaging`}
              imageUrl={product.imageUrl}
              imagePath={product.imagePath}
              priority
              className="w-44 h-44 sm:w-56 sm:h-56"
            />
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {product.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-xs font-semibold text-store-ink border border-store-border/60"
                >
                  <CheckIcon className="w-3.5 h-3.5 text-store-forest" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/collections/${product.categorySlug}`}
                  className="text-xs font-semibold uppercase tracking-wider text-store-forest hover:underline"
                >
                  {product.brand} · {product.category}
                </Link>
                {product.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-store-maple-soft text-store-maple">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-store-ink mt-2 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-1.5 mt-3 text-sm">
                <StarIcon className="w-4 h-4 text-amber-500" />
                <span className="font-bold text-store-ink">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-store-muted">
                  ({product.reviewCount} verified reviews)
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-store-ink">
                  {STORE_CONFIG.currencySymbol}
                  {product.price.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-store-muted line-through">
                    {STORE_CONFIG.currencySymbol}
                    {product.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm sm:text-base text-store-muted leading-relaxed">
                {product.description}
              </p>
            </div>

            <ProductDetailClient product={product} />

            <AuthorBio compact includeSchema={false} />
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="pt-10 border-t border-store-border space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-store-ink">
                More in {product.category}
              </h2>
              <Link
                href={`/collections/${product.categorySlug}`}
                className="text-sm font-semibold text-store-forest hover:underline"
              >
                View collection →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group rounded-2xl border border-store-border bg-white overflow-hidden hover:border-store-forest/40 hover:shadow-sm transition-all flex flex-col"
                >
                  <div
                    className="h-40 flex items-center justify-center p-4"
                    style={{ backgroundColor: item.surfaceColor }}
                  >
                    <ProductVisual
                      packagingType={item.packagingType}
                      accentColor={item.accentColor}
                      brand={item.brand}
                      alt={`${item.brand} ${item.name}`}
                      imageUrl={item.imageUrl}
                      imagePath={item.imagePath}
                      className="w-24 h-24 group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-store-forest">
                      {item.brand}
                    </p>
                    <h3 className="text-sm font-bold text-store-ink mt-1 group-hover:text-store-forest transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-auto pt-3 text-base font-extrabold text-store-ink">
                      {STORE_CONFIG.currencySymbol}
                      {item.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
