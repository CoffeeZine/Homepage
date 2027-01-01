"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ProductItem, STORE_CONFIG } from "../../data/storeData";
import { useCart } from "../../context/CartContext";
import { fetchStorefrontData } from "../../lib/storefrontFirestore";
import { CloseIcon, PlusIcon, SearchIcon } from "./Icons";
import ProductVisual from "./ProductVisual";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [query, setQuery] = useState("");
  const [catalog, setCatalog] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setLoading(true);
    fetchStorefrontData()
      .then((bundle) => {
        if (active) setCatalog(bundle.products);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.slice(0, 5);
    return catalog.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
    );
  }, [query, catalog]);

  if (!isOpen) return null;

  const handleQuickAdd = (product: ProductItem) => {
    addItem(product);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-24 px-3 sm:px-4 bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search store products"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-store-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-store-border">
          <SearchIcon className="w-5 h-5 text-store-muted shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search whey protein, vitamins, toothpaste tabs, bath soak..."
            className="flex-1 text-base text-store-ink placeholder:text-store-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-full hover:bg-store-cream text-store-muted hover:text-store-ink"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55dvh] sm:max-h-96 overflow-y-auto divide-y divide-store-border">
          {loading ? (
            <div className="py-10 text-center text-sm text-store-muted">
              Loading Firestore catalog...
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center px-6">
              <p className="text-sm font-semibold text-store-ink">
                {query
                  ? `No products found for "${query}"`
                  : "No products in Cloud Firestore yet"}
              </p>
              <p className="text-xs text-store-muted mt-1">
                {query
                  ? "Try searching for Whey, Creatine, Vitamins, Sunscreen, or Bath."
                  : "Seed your Firestore products collection to enable search."}
              </p>
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-store-cream/60 transition-colors"
              >
                <Link
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3.5 min-w-0 flex-1 group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: product.surfaceColor }}
                  >
                    <ProductVisual
                      packagingType={product.packagingType}
                      accentColor={product.accentColor}
                      brand={product.brand}
                      alt={`${product.brand} ${product.name}`}
                      imageUrl={product.imageUrl}
                      imagePath={product.imagePath}
                      className="w-10 h-10"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-store-forest">
                      {product.brand} · {product.category}
                    </p>
                    <p className="text-sm font-bold text-store-ink group-hover:text-store-forest truncate transition-colors">
                      {product.name}
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold text-store-ink">
                    {STORE_CONFIG.currencySymbol}
                    {product.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-xs font-semibold transition-colors"
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
