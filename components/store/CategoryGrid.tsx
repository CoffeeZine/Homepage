"use client";

import React from "react";
import Link from "next/link";
import { StoreCollection } from "../../data/storeData";
import { ArrowRightIcon } from "./Icons";
import ProductVisual from "./ProductVisual";

interface CategoryGridProps {
  collections: StoreCollection[];
  loading?: boolean;
  activeCategory: string;
  onSelectCategory: (categoryTitle: string) => void;
}

const CategoryGrid = ({
  collections,
  loading = false,
  activeCategory,
  onSelectCategory,
}: CategoryGridProps) => {
  const handleSelect = (title: string) => {
    onSelectCategory(title);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const iconMapping = {
    protein: { packaging: "tub" as const, color: "#1B5E3F" },
    vitamins: { packaging: "bottle" as const, color: "#C85A32" },
    care: { packaging: "jar" as const, color: "#1E4E79" },
    bath: { packaging: "bar" as const, color: "#5B3A82" },
  };

  return (
    <section id="collections" className="scroll-mt-16 py-14 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
              Shop by Collection
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-store-ink mt-1">
              Curated Wellness Essentials
            </h2>
          </div>
          <button
            type="button"
            onClick={() => handleSelect("All")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-store-forest hover:text-store-forest-dark self-start sm:self-auto"
          >
            <span>View Full Catalog</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-44 rounded-2xl bg-store-cream animate-pulse border border-store-border"
              />
            ))}
          </div>
        ) : collections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-store-border bg-store-cream/50 p-8 text-center text-sm text-store-muted">
            No collections found in Cloud Firestore yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {collections.map((col) => {
              const isSelected = activeCategory === col.title;
              const art = iconMapping[col.iconType] || iconMapping.protein;

              return (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  className={`group text-left rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                    col.accentBg || "bg-store-cream"
                  } ${
                    isSelected
                      ? "border-store-forest ring-2 ring-store-forest/20 shadow-sm"
                      : "border-store-border/80 hover:border-store-forest/40 hover:shadow-sm"
                  }`}
                >
                  <span className="flex items-start justify-between gap-2 w-full">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-white/80 ${
                        col.accentText || "text-store-forest"
                      }`}
                    >
                      {col.itemCount} items
                    </span>
                    <ProductVisual
                      packagingType={art.packaging}
                      accentColor={art.color}
                      brand="SOS"
                      alt={`${col.title} collection`}
                      imageUrl={col.imageUrl}
                      imagePath={col.imagePath}
                      className="w-20 h-20 group-hover:scale-105 transition-transform"
                    />
                  </span>

                  <span className="block mt-4 w-full">
                    <span className="text-lg font-bold text-store-ink flex items-center justify-between">
                      <span>{col.title}</span>
                      <ArrowRightIcon className="w-4 h-4 text-store-muted group-hover:translate-x-1 group-hover:text-store-ink transition-all" />
                    </span>
                    <span className="block text-xs sm:text-sm text-store-muted mt-1 leading-relaxed">
                      {col.subtitle}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryGrid;
