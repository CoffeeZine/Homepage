"use client";

import React, { useState } from "react";
import { ProductItem, STORE_CONFIG } from "../../data/storeData";
import { useCart } from "../../context/CartContext";
import { MinusIcon, PlusIcon } from "./Icons";

interface ProductDetailClientProps {
  product: ProductItem;
}

const ProductDetailClient = ({ product }: ProductDetailClientProps) => {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0] || "Standard"
  );
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-bold text-store-ink mb-2">Select Option</p>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((variant) => {
            const active = selectedVariant === variant;
            return (
              <button
                key={variant}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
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

      <div className="pt-4 border-t border-store-border flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-full border border-store-border px-1 bg-white">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="p-2.5 text-store-muted hover:text-store-ink"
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
            className="p-2.5 text-store-muted hover:text-store-ink"
          >
            <PlusIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, selectedVariant, quantity)}
          className="flex-1 min-w-[200px] py-3.5 px-6 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-sm font-bold transition-colors shadow-sm"
        >
          Add to Cart · {STORE_CONFIG.currencySymbol}
          {(product.price * quantity).toFixed(2)}
        </button>
      </div>
    </div>
  );
};

export default ProductDetailClient;
