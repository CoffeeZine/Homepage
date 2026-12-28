"use client";

import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { STORE_CONFIG } from "../../data/storeData";
import {
  BagIcon,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "./Icons";
import ProductVisual from "./ProductVisual";

const CartDrawer = () => {
  const {
    items,
    isCartOpen,
    totalItems,
    subtotal,
    freeShippingThreshold,
    freeShippingRemaining,
    freeShippingProgress,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  const handleClose = () => {
    setCheckedOut(false);
    closeCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-store-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BagIcon className="w-5 h-5 text-store-forest" />
            <h2 className="text-base font-bold text-store-ink">
              Your Cart ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="p-2 rounded-full hover:bg-store-cream text-store-muted hover:text-store-ink transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-6 py-3 bg-store-cream border-b border-store-border">
          <p className="text-xs font-medium text-store-ink">
            {freeShippingRemaining === 0 ? (
              <span className="text-store-forest font-semibold">
                You unlocked FREE standard shipping!
              </span>
            ) : (
              <>
                Add{" "}
                <span className="font-bold text-store-forest">
                  {STORE_CONFIG.currencySymbol}
                  {freeShippingRemaining.toFixed(2)}
                </span>{" "}
                more for free shipping ({STORE_CONFIG.currencySymbol}
                {freeShippingThreshold}+)
              </>
            )}
          </p>
          <div className="mt-2 h-2 w-full rounded-full bg-store-border overflow-hidden">
            <div
              className="h-full bg-store-forest rounded-full transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <div className="w-14 h-14 rounded-full bg-store-sage text-store-forest flex items-center justify-center">
                <CheckIcon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-store-ink">
                Order Demo Confirmed!
              </h3>
              <p className="text-sm text-store-muted max-w-xs">
                Your storefront cart is ready to connect to Stripe or Shopify
                checkout when you launch.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-full bg-store-forest text-white text-sm font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
              <div className="w-14 h-14 rounded-full bg-store-cream text-store-muted flex items-center justify-center">
                <BagIcon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-store-ink">
                Your cart is empty
              </h3>
              <p className="text-xs sm:text-sm text-store-muted max-w-xs">
                Explore our clean supplements and everyday wellness essentials to
                get started.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-5 py-2.5 rounded-full bg-store-forest text-white text-xs sm:text-sm font-semibold"
              >
                Browse Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 p-3.5 rounded-2xl border border-store-border bg-white"
              >
                <div
                  className="w-20 h-20 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.surfaceColor }}
                >
                  <ProductVisual
                    packagingType={item.packagingType}
                    accentColor={item.accentColor}
                    brand={item.brand}
                    alt={item.name}
                    imageUrl={item.imageUrl}
                    imagePath={item.imagePath}
                    className="w-14 h-14"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-store-forest">
                        {item.brand}
                      </p>
                      <h4 className="text-sm font-bold text-store-ink truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-store-muted">{item.variant}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-store-muted hover:text-store-maple p-1 transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-store-border">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-store-muted hover:text-store-ink"
                      >
                        <MinusIcon className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-store-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 text-store-muted hover:text-store-ink"
                      >
                        <PlusIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-bold text-store-ink">
                      {STORE_CONFIG.currencySymbol}
                      {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="px-6 py-5 border-t border-store-border bg-store-cream/60 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-store-muted">
                <span>Shipping</span>
                <span>
                  {freeShippingRemaining === 0 ? "Free" : "Calculated at checkout"}
                </span>
              </div>
              <div className="flex items-center justify-between text-base font-extrabold text-store-ink">
                <span>Subtotal</span>
                <span>
                  {STORE_CONFIG.currencySymbol}
                  {subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-sm font-bold shadow-sm transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
