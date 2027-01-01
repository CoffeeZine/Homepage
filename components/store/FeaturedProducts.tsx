"use client";

import React, { useMemo, useState } from "react";
import { ProductItem, StoreCollection } from "../../data/storeData";
import ProductCard from "./ProductCard";

interface FeaturedProductsProps {
  collections: StoreCollection[];
  products: ProductItem[];
  loading?: boolean;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onQuickView: (product: ProductItem) => void;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const FeaturedProducts = ({
  collections,
  products,
  loading = false,
  activeCategory,
  onSelectCategory,
  onQuickView,
}: FeaturedProductsProps) => {
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filterTabs = useMemo(() => {
    const names = collections.map((c) => c.title);
    if (names.length === 0) {
      const fromProducts = Array.from(new Set(products.map((p) => p.category)));
      return ["All", ...fromProducts];
    }
    return ["All", ...names];
  }, [collections, products]);

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === "All"
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    switch (sortBy) {
      case "price-asc":
        return base.sort((a, b) => a.price - b.price);
      case "price-desc":
        return base.sort((a, b) => b.price - a.price);
      case "rating":
        return base.sort((a, b) => b.rating - a.rating);
      default:
        return base;
    }
  }, [products, activeCategory, sortBy]);

  return (
    <section
      id="catalog"
      className="scroll-mt-16 py-14 sm:py-16 bg-store-cream/70 border-y border-store-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
              Featured Catalog
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-store-ink mt-1">
              Everyday Wellness &amp; Nutrition
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="catalog-sort"
              className="text-xs font-semibold text-store-muted"
            >
              Sort by
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-store-border bg-white px-4 py-2 text-base sm:text-sm font-medium text-store-ink focus:outline-none focus:border-store-forest"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7">
          {filterTabs.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? "bg-store-forest text-white shadow-sm"
                    : "bg-white text-store-ink border border-store-border hover:border-store-forest/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl border border-store-border bg-white animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-store-border p-10 text-center space-y-2">
            <h3 className="text-base font-bold text-store-ink">
              No products in Cloud Firestore yet
            </h3>
            <p className="text-sm text-store-muted max-w-md mx-auto">
              Add your service account key to{" "}
              <code className="font-mono">Homepage/service-account.json</code>{" "}
              and run <code className="font-mono">npm run seed:firestore</code>{" "}
              (or add documents directly in Firebase Console).
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
