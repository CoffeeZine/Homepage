"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ProductItem, STORE_CONFIG } from "../../data/storeData";
import { useCart } from "../../context/CartContext";
import {
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
} from "./Icons";
import ProductVisual from "./ProductVisual";

interface QuickViewModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

const QuickViewModal = ({ product, onClose }: QuickViewModalProps) => {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || "Standard");
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    addItem(product, selectedVariant, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 p-2.5 rounded-full bg-white/95 hover:bg-store-cream text-store-ink border border-store-border shadow-sm"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {/* Left Artwork */}
        <div
          className="p-6 sm:p-8 flex flex-col items-center justify-center min-h-[190px] sm:min-h-[260px]"
          style={{ backgroundColor: product.surfaceColor }}
        >
          <ProductVisual
            packagingType={product.packagingType}
            accentColor={product.accentColor}
            brand={product.brand}
            alt={product.name}
            imageUrl={product.imageUrl}
            imagePath={product.imagePath}
            className="w-32 h-32 sm:w-44 sm:h-44"
          />
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {product.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-store-ink"
              >
                <CheckIcon className="w-3 h-3 text-store-forest" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Details */}
        <div className="p-5 sm:p-8 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-store-forest">
                {product.brand} · {product.category}
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-store-ink mt-1.5 leading-snug">
              {product.name}
            </h3>

            <div className="flex items-center gap-1.5 mt-2 text-xs">
              <StarIcon className="w-4 h-4 text-amber-500" />
              <span className="font-bold text-store-ink">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-store-muted">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-store-ink">
                {STORE_CONFIG.currencySymbol}
                {product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-store-muted line-through">
                  {STORE_CONFIG.currencySymbol}
                  {product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="mt-3 text-xs sm:text-sm text-store-muted leading-relaxed">
              {product.description}
            </p>

            {/* Variants */}
            <div className="mt-4">
              <p className="text-xs font-bold text-store-ink mb-2">
                Select Option
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? "bg-store-forest text-white border-store-forest"
                          : "bg-white text-store-ink border-store-border hover:border-store-forest/60"
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quantity + Add */}
          <div className="pt-4 border-t border-store-border space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-store-border px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-store-muted hover:text-store-ink"
                >
                  <MinusIcon className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-bold text-store-ink">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2 text-store-muted hover:text-store-ink"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-sm font-bold transition-colors"
              >
                Add to Cart · {STORE_CONFIG.currencySymbol}
                {(product.price * quantity).toFixed(2)}
              </button>
            </div>

            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block text-center text-xs font-semibold text-store-forest hover:underline"
            >
              View full product details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
