"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { NavLinks } from "../constant";
import { STORE_CONFIG } from "../data/storeData";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  BagIcon,
  BrandLeafIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "./store/Icons";

const SearchModal = dynamic(() => import("./store/SearchModal"), {
  ssr: false,
});

const Navbar = () => {
  const { totalItems, openCart } = useCart();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const userInitial = (
    user?.displayName?.[0] ||
    user?.email?.[0] ||
    ""
  ).toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-store-border">
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 -ml-2 rounded-lg text-store-ink hover:bg-store-cream"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-store-forest to-store-forest-dark text-white flex items-center justify-center shadow-sm ring-1 ring-black/5 group-hover:brightness-110 transition-all">
                <BrandLeafIcon className="w-5 h-5 text-[#FFE0CC]" />
              </span>
              <span className="block leading-none">
                <span className="block text-base sm:text-lg font-extrabold tracking-tight text-store-ink">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-store-forest">
                  Wellness Store
                </span>
              </span>
            </Link>
          </div>

          {/* Center: Nav Links */}
          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-store-ink">
            {NavLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="hover:text-store-forest transition-colors py-1"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-store-ink hover:bg-store-cream transition-colors text-sm font-medium"
            >
              <SearchIcon className="w-5 h-5" />
              <span className="hidden md:inline text-xs text-store-muted">
                Search
              </span>
            </button>

            {user ? (
              <Link
                href="/account"
                aria-label="Customer account"
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full hover:bg-store-cream transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-store-forest text-white text-xs font-bold flex items-center justify-center">
                  {userInitial || "U"}
                </span>
                <span className="hidden md:inline text-xs font-semibold text-store-ink max-w-[96px] truncate">
                  {user.displayName || "Account"}
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                aria-label="Account login"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full text-store-ink hover:bg-store-cream transition-colors text-xs font-semibold"
              >
                <UserIcon className="w-5 h-5" />
                <span className="hidden md:inline">Sign in</span>
              </Link>
            )}

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-store-sage hover:bg-store-forest text-store-forest hover:text-white transition-colors text-xs sm:text-sm font-semibold"
            >
              <BagIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-store-maple text-white text-[11px] font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-store-border bg-white px-4 py-4 space-y-2">
            {NavLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-store-ink hover:bg-store-cream hover:text-store-forest"
              >
                {link.text}
              </Link>
            ))}
            <Link
              href={user ? "/account" : "/login"}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-store-forest bg-store-sage/60"
            >
              {user ? "My Account" : "Sign In / Create Account"}
            </Link>
          </div>
        )}
      </header>

      {searchOpen && (
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
};

export default Navbar;
