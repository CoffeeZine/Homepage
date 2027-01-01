import Link from "next/link";
import { COLLECTIONS } from "../data/storeData";

export default function NotFound() {
  return (
    <section className="py-16 sm:py-24 px-4 text-center bg-store-cream/60">
      <div className="max-w-lg mx-auto bg-white rounded-3xl border border-store-border p-8 sm:p-10 space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
          404 · Page Not Found
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-store-ink">
          We couldn&apos;t find that page
        </h1>
        <p className="text-sm text-store-muted">
          The page you are looking for may have moved or no longer exists. Jump
          back to our storefront or browse a wellness collection below.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-sm font-semibold transition-colors"
          >
            Back to Storefront
          </Link>
          <Link
            href="/#catalog"
            className="px-6 py-2.5 rounded-full border border-store-border hover:border-store-forest text-store-ink text-sm font-semibold transition-colors"
          >
            Browse All Products
          </Link>
        </div>

        <div className="pt-5 border-t border-store-border space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-store-muted">
            Popular Collections
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="px-3.5 py-1.5 rounded-full bg-store-cream hover:bg-store-sage text-xs font-semibold text-store-ink hover:text-store-forest transition-colors"
              >
                {col.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
