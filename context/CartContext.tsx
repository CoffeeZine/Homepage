"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ProductItem, STORE_CONFIG } from "../data/storeData";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  brand: string;
  variant: string;
  price: number;
  quantity: number;
  packagingType: ProductItem["packagingType"];
  accentColor: string;
  surfaceColor: string;
  imageUrl?: string;
  imagePath?: string;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  totalItems: number;
  subtotal: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: ProductItem, variant?: string, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = "sos_company_cart_v1";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage entries
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const addItem = (product: ProductItem, variant?: string, quantity = 1) => {
    const selectedVariant = variant || product.variants[0] || "Standard";
    const key = `${product.id}__${selectedVariant}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          variant: selectedVariant,
          price: product.price,
          quantity,
          packagingType: product.packagingType,
          accentColor: product.accentColor,
          surfaceColor: product.surfaceColor,
          imageUrl: product.imageUrl,
          imagePath: product.imagePath,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(key);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const freeShippingThreshold = STORE_CONFIG.freeShippingThreshold;
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(
    100,
    (subtotal / freeShippingThreshold) * 100
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        totalItems,
        subtotal,
        freeShippingThreshold,
        freeShippingRemaining,
        freeShippingProgress,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
};
