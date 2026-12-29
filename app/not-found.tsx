import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 px-4 text-center bg-store-cream/60">
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-store-border p-10 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
          404 · Page Not Found
        </p>
        <h1 className="text-2xl font-extrabold text-store-ink">
          We couldn&apos;t find that page
        </h1>
        <p className="text-sm text-store-muted">
          The page you are looking for may have moved or no longer exists.
        </p>
        <Link
          href="/"
          className="inline-block mt-2 px-6 py-2.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-sm font-semibold transition-colors"
        >
          Back to Storefront
        </Link>
      </div>
    </section>
  );
}
