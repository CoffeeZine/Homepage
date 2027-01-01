import Link from "next/link";
import { footerLinks } from "../constant";
import { STORE_CONFIG } from "../data/storeData";
import { BrandLeafIcon } from "./store/Icons";

const PAYMENT_METHODS = ["Visa", "Mastercard", "Amex", "Apple Pay", "Shop Pay"];

const Footer = () => (
  <footer className="bg-store-ink text-white border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-store-forest to-store-forest-dark text-white flex items-center justify-center ring-1 ring-white/15">
              <BrandLeafIcon className="w-5 h-5 text-[#FFE0CC]" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              {STORE_CONFIG.brandName}
            </span>
          </Link>

          <p className="text-sm text-white/70 max-w-sm leading-relaxed">
            {STORE_CONFIG.brandTagline}. Clean, effective nutritional
            supplements and eco-conscious personal care delivered directly to
            your door.
          </p>

          <p className="text-xs text-white/60">
            Questions? Reach us at{" "}
            <a
              href={`mailto:${STORE_CONFIG.supportEmail}`}
              className="text-white underline hover:text-emerald-300"
            >
              {STORE_CONFIG.supportEmail}
            </a>
          </p>
        </div>

        {/* Link Columns */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
                {column.title}
              </h2>
              <ul className="space-y-2 text-sm text-white/70">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
        <p>© 2026 {STORE_CONFIG.brandName}. All rights reserved.</p>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
          {PAYMENT_METHODS.map((method) => (
            <span
              key={method}
              className="px-2.5 py-1 rounded bg-white/10 text-white/80 text-[11px] font-medium"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
