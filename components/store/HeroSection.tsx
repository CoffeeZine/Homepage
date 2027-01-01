"use client";

import React from "react";
import Link from "next/link";
import { ProductItem, STORE_CONFIG } from "../../data/storeData";
import { useCart } from "../../context/CartContext";
import { ArrowRightIcon, BrandLeafIcon, StarIcon } from "./Icons";
import ProductVisual from "./ProductVisual";

interface HeroSectionProps {
  featuredProducts: ProductItem[];
  loading?: boolean;
}

const HeroSection = ({
  featuredProducts,
  loading = false,
}: HeroSectionProps) => {
  const { addItem } = useCart();
  const heroFeatured = featuredProducts[0];
  const heroSecondary = featuredProducts[3] || featuredProducts[1];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-store-cream via-white to-store-sage border-b border-store-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-store-sage border border-store-forest/15 text-store-forest text-xs font-semibold uppercase tracking-wider">
              <BrandLeafIcon
                className="w-4 h-4 text-store-maple"
                cutoutColor="#EEF4F0"
              />
              <span>{STORE_CONFIG.brandTagline}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-store-ink tracking-tight leading-[1.12]">
              {STORE_CONFIG.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-store-muted max-w-2xl leading-relaxed">
              {STORE_CONFIG.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white font-semibold text-sm sm:text-base shadow-sm transition-all"
              >
                <span>Shop Best Sellers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <a
                href="#collections"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-store-cream text-store-ink border border-store-border font-semibold text-sm sm:text-base transition-all"
              >
                Explore Collections
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-store-border/80">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-store-ink">
                  4.9 / 5
                </p>
                <p className="text-xs text-store-muted">
                  Verified customer rating
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-store-ink">
                  100%
                </p>
                <p className="text-xs text-store-muted">
                  Transparent clean labels
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-store-ink">
                  $100+
                </p>
                <p className="text-xs text-store-muted">
                  Free standard shipping
                </p>
              </div>
            </div>
          </div>

          {/* Right Product Spotlight Cards */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-white border border-store-border p-4 sm:p-8 shadow-sm">
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-5 w-40 bg-store-cream rounded-full" />
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="h-48 rounded-2xl bg-store-cream" />
                    <div className="h-48 rounded-2xl bg-store-cream" />
                  </div>
                  <div className="h-10 rounded-full bg-store-cream" />
                </div>
              ) : heroFeatured ? (
                <>
                  <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-store-maple-soft text-store-maple">
                      Featured Everyday Duo
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold shrink-0">
                      <StarIcon className="w-4 h-4" />
                      <span className="text-store-ink">
                        {heroFeatured.rating}
                      </span>
                      <span className="text-store-muted">
                        ({heroFeatured.reviewCount})
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4 items-stretch">
                    {/* Primary Spotlight */}
                    <Link
                      href={`/products/${heroFeatured.slug}`}
                      className="rounded-2xl bg-store-sage/70 hover:bg-store-sage p-3 sm:p-4 flex flex-col items-center text-center border border-store-forest/10 transition-colors"
                    >
                      <ProductVisual
                        packagingType={heroFeatured.packagingType}
                        accentColor={heroFeatured.accentColor}
                        brand={heroFeatured.brand}
                        alt={`${heroFeatured.brand} ${heroFeatured.name}`}
                        imageUrl={heroFeatured.imageUrl}
                        imagePath={heroFeatured.imagePath}
                        priority
                        className="w-20 h-20 sm:w-28 sm:h-28"
                      />
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-store-forest mt-2">
                        {heroFeatured.brand}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-store-ink line-clamp-2 mt-0.5">
                        {heroFeatured.name}
                      </p>
                      <div className="mt-auto pt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                        <span className="text-sm font-bold text-store-ink">
                          ${heroFeatured.price.toFixed(2)}
                        </span>
                        {heroFeatured.compareAtPrice && (
                          <span className="text-xs text-store-muted line-through">
                            ${heroFeatured.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </Link>

                    {/* Secondary Spotlight */}
                    {heroSecondary ? (
                      <Link
                        href={`/products/${heroSecondary.slug}`}
                        className="rounded-2xl bg-store-maple-soft/70 hover:bg-store-maple-soft p-3 sm:p-4 flex flex-col items-center text-center border border-store-maple/10 transition-colors"
                      >
                        <ProductVisual
                          packagingType={heroSecondary.packagingType}
                          accentColor={heroSecondary.accentColor}
                          brand={heroSecondary.brand}
                          alt={`${heroSecondary.brand} ${heroSecondary.name}`}
                          imageUrl={heroSecondary.imageUrl}
                          imagePath={heroSecondary.imagePath}
                          priority
                          className="w-20 h-20 sm:w-28 sm:h-28"
                        />
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-store-maple mt-2">
                          {heroSecondary.brand}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-store-ink line-clamp-2 mt-0.5">
                          {heroSecondary.name}
                        </p>
                        <div className="mt-auto pt-3">
                          <span className="text-sm font-bold text-store-ink">
                            ${heroSecondary.price.toFixed(2)}
                          </span>
                        </div>
                      </Link>
                    ) : (
                      <div className="rounded-2xl bg-store-cream p-3 sm:p-4 flex items-center justify-center text-xs text-store-muted text-center">
                        Add more products in Firestore to feature a bundle duo.
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 sm:pt-5 border-t border-store-border flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-store-muted">
                        Start your daily routine
                      </p>
                      <p className="text-sm font-semibold text-store-ink truncate">
                        Quick-add {heroFeatured.name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addItem(heroFeatured)}
                      className="px-4 py-2.5 rounded-full bg-store-ink hover:bg-store-forest text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      + Quick Add
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-12 text-center space-y-2">
                  <p className="text-sm font-bold text-store-ink">
                    Storefront Ready for Firestore Products
                  </p>
                  <p className="text-xs text-store-muted">
                    Seed your <code className="font-mono">products</code>{" "}
                    collection in Cloud Firestore to display featured items here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
