"use client";

import React from "react";
import Link from "next/link";
import { ProductItem, STORE_CONFIG } from "../../data/storeData";
import { useCart } from "../../context/CartContext";
import { PlusIcon, StarIcon } from "./Icons";
import ProductVisual from "./ProductVisual";

interface ProductCardProps {
  product: ProductItem;
  onQuickView: (product: ProductItem) => void;
}

const ProductCard = ({ product, onQuickView }: ProductCardProps) => {
  const { addItem } = useCart();

  const badgeStyle =
    product.badge === "Save 15%"
      ? "bg-store-maple text-white"
      : product.badge === "New"
      ? "bg-store-ink text-white"
      : "bg-store-forest text-white";

  return (
    <article className="group bg-white rounded-2xl border border-store-border overflow-hidden flex flex-col hover:shadow-md hover:border-store-forest/30 transition-all">
      {/* Visual Area */}
      <div
        className="relative h-56 flex items-center justify-center p-6 cursor-pointer"
        style={{ backgroundColor: product.surfaceColor }}
        onClick={() => onQuickView(product)}
      >
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide ${badgeStyle}`}
          >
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

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/95 text-store-ink text-xs font-semibold shadow-sm border border-store-border hover:bg-store-ink hover:text-white"
        >
          Quick View
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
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

        <h3 className="mt-1.5 text-base font-bold text-store-ink leading-snug">
          <Link
            href={`/products/${product.slug}`}
            className="text-left hover:text-store-forest transition-colors"
          >
            {product.name}
          </Link>
        </h3>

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

          <button
            type="button"
            onClick={() => addItem(product)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-store-sage hover:bg-store-forest text-store-forest hover:text-white text-xs font-bold transition-colors"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
