"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { STORE_CONFIG } from "../../data/storeData";
import {
  CustomerOrderRecord,
  fetchCustomerOrders,
} from "../../lib/storefrontFirestore";
import {
  ArrowRightIcon,
  CheckIcon,
  UserIcon,
} from "../../components/store/Icons";

const AccountPage = () => {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { totalItems, openCart } = useCart();
  const [orders, setOrders] = useState<CustomerOrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoadingOrders(true);
    fetchCustomerOrders(user.uid)
      .then((list) => {
        if (active) setOrders(list);
      })
      .finally(() => {
        if (active) setLoadingOrders(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (loading) {
    return (
      <section className="py-20 text-center text-sm text-store-muted">
        Loading your account...
      </section>
    );
  }

  if (!user) {
    return (
      <section className="py-16 sm:py-24 px-4 bg-store-cream/60">
        <div className="max-w-md mx-auto bg-white rounded-3xl border border-store-border p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-store-sage text-store-forest flex items-center justify-center mx-auto">
            <UserIcon className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-store-ink">
            Sign in to view your account
          </h1>
          <p className="text-sm text-store-muted">
            Access your profile, leave verified reviews, and track your orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
            <Link
              href="/login"
              className="px-6 py-2.5 rounded-full bg-store-forest text-white text-sm font-semibold"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2.5 rounded-full border border-store-border text-store-ink text-sm font-semibold"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 sm:py-20 px-4 bg-store-cream/60">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl border border-store-border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
              Customer Account
            </p>
            <h1 className="text-2xl font-extrabold text-store-ink mt-1">
              {user.displayName || "Welcome"}
            </h1>
            <p className="text-sm text-store-muted mt-0.5">{user.email}</p>
            {user.emailVerified && (
              <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-store-sage text-store-forest text-xs font-semibold">
                <CheckIcon className="w-3.5 h-3.5" />
                Verified Email
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-full border border-store-border hover:bg-store-cream text-sm font-semibold text-store-ink self-start sm:self-auto"
          >
            Sign Out
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-store-border p-6 space-y-3">
            <h2 className="text-base font-bold text-store-ink">Shopping Bag</h2>
            <p className="text-sm text-store-muted">
              You currently have {totalItems} item{totalItems === 1 ? "" : "s"}{" "}
              in your cart.
            </p>
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-store-forest"
            >
              <span>Open Cart Drawer</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-store-border p-6 space-y-3">
            <h2 className="text-base font-bold text-store-ink">
              Continue Exploring
            </h2>
            <p className="text-sm text-store-muted">
              Browse new wellness formulas or leave a review on products you
              love.
            </p>
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-store-forest"
            >
              <span>Shop Catalog</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Order History */}
        <div className="bg-white rounded-3xl border border-store-border p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-extrabold text-store-ink">
            Order History
          </h2>

          {loadingOrders ? (
            <p className="text-sm text-store-muted">Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="text-sm text-store-muted">
              No orders placed under this account yet.
            </p>
          ) : (
            <div className="divide-y divide-store-border">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-store-ink">
                      #{order.orderId}
                    </p>
                    <p className="text-xs text-store-muted">
                      {order.itemsCount} item{order.itemsCount === 1 ? "" : "s"} •{" "}
                      <span className="capitalize">{order.status}</span>
                    </p>
                  </div>
                  <p className="font-bold text-store-ink">
                    {STORE_CONFIG.currencySymbol}
                    {order.total.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AccountPage;
