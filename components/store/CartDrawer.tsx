"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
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

interface OrderConfirmation {
  orderId: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  persisted: boolean;
}

const CartDrawer = () => {
  const { user } = useAuth();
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

  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  useEffect(() => {
    if (user) {
      if (!customerName && user.displayName) setCustomerName(user.displayName);
      if (!customerEmail && user.email) setCustomerEmail(user.email);
    }
  }, [user, customerName, customerEmail]);

  if (!isCartOpen) return null;

  const estimatedShipping =
    freeShippingRemaining === 0 ? 0 : STORE_CONFIG.standardShippingFee;

  const handleClose = () => {
    setConfirmation(null);
    setShowCheckoutForm(false);
    setError("");
    closeCart();
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers,
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          shippingAddress: shippingAddress.trim(),
          items: items.map((item) => ({
            productId: item.productId,
            variant: item.variant,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to place order.");
        return;
      }

      setConfirmation({
        orderId: data.orderId,
        subtotal: data.subtotal,
        shippingCost: data.shippingCost,
        total: data.total,
        persisted: Boolean(data.persisted),
      });
      setShowCheckoutForm(false);
      clearCart();
    } catch {
      setError("Network error placing order. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
        className="w-full max-w-md bg-white h-[100dvh] shadow-2xl flex flex-col"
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {confirmation ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-store-sage text-store-forest flex items-center justify-center">
                <CheckIcon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-extrabold text-store-ink">
                Order Confirmed!
              </h3>
              <p className="text-xs font-mono bg-store-cream px-3 py-1.5 rounded-full border border-store-border text-store-ink">
                Order #{confirmation.orderId}
              </p>
              <p className="text-sm text-store-muted max-w-xs">
                Total charged:{" "}
                <span className="font-bold text-store-ink">
                  {STORE_CONFIG.currencySymbol}
                  {confirmation.total.toFixed(2)}
                </span>{" "}
                (Shipping:{" "}
                {confirmation.shippingCost === 0
                  ? "Free"
                  : `${STORE_CONFIG.currencySymbol}${confirmation.shippingCost.toFixed(2)}`}
                ).
              </p>
              {!confirmation.persisted && (
                <p className="text-xs text-store-muted max-w-xs">
                  Preview mode: add Firebase Admin credentials to save orders to
                  Firestore.
                </p>
              )}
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
          ) : showCheckoutForm ? (
            <form
              id="cart-checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-store-ink">
                  Shipping &amp; Contact Details
                </h3>
                <button
                  type="button"
                  onClick={() => setShowCheckoutForm(false)}
                  className="text-xs font-semibold text-store-forest hover:underline"
                >
                  Back to items
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-store-ink mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Claire Martin"
                  className="w-full rounded-xl border border-store-border px-3.5 py-2.5 text-base sm:text-sm text-store-ink focus:outline-none focus:border-store-forest"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-store-ink mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-store-border px-3.5 py-2.5 text-base sm:text-sm text-store-ink focus:outline-none focus:border-store-forest"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-store-ink mb-1">
                  Shipping Address (optional)
                </label>
                <textarea
                  rows={2}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="123 Maple Ave, Toronto, ON"
                  className="w-full rounded-xl border border-store-border px-3.5 py-2 text-base sm:text-sm text-store-ink focus:outline-none focus:border-store-forest"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-store-maple">{error}</p>
              )}
            </form>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 sm:gap-4 p-3.5 rounded-2xl border border-store-border bg-white"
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
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-store-forest">
                        {item.brand}
                      </p>
                      <h4 className="text-sm font-bold text-store-ink truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-store-muted truncate">
                        {item.variant}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-store-muted hover:text-store-maple p-2 -mr-1 -mt-1 transition-colors shrink-0"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-store-border">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="p-2 text-store-muted hover:text-store-ink"
                      >
                        <MinusIcon className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-store-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="p-2 text-store-muted hover:text-store-ink"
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
        {items.length > 0 && !confirmation && (
          <div className="px-6 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] border-t border-store-border bg-store-cream/60 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-store-muted">
                <span>Shipping</span>
                <span>
                  {estimatedShipping === 0
                    ? "Free"
                    : `${STORE_CONFIG.currencySymbol}${estimatedShipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between text-base font-extrabold text-store-ink">
                <span>Total</span>
                <span>
                  {STORE_CONFIG.currencySymbol}
                  {(subtotal + estimatedShipping).toFixed(2)}
                </span>
              </div>
            </div>

            {showCheckoutForm ? (
              <button
                type="submit"
                form="cart-checkout-form"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-store-forest hover:bg-store-forest-dark disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors"
              >
                {submitting ? "Placing Order..." : "Confirm & Place Order"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowCheckoutForm(true)}
                className="w-full py-3.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-sm font-bold shadow-sm transition-colors"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
