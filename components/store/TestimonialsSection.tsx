"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ProductItem, TestimonialItem } from "../../data/storeData";
import { useAuth } from "../../context/AuthContext";
import { createFirestoreReview } from "../../lib/storefrontFirestore";
import { CheckIcon, StarIcon } from "./Icons";

interface TestimonialsSectionProps {
  products: ProductItem[];
  reviews: TestimonialItem[];
  loading?: boolean;
  onReviewAdded?: (review: TestimonialItem) => void;
}

const TestimonialsSection = ({
  products,
  reviews,
  loading = false,
  onReviewAdded,
}: TestimonialsSectionProps) => {
  const { user, firebaseReady } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [productName, setProductName] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productName && products.length > 0) {
      setProductName(products[0].name);
    }
  }, [products, productName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!productName) {
      setError("Please select a product to review.");
      return;
    }
    if (quote.trim().length < 8) {
      setError("Please share at least a short sentence in your review.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const created = await createFirestoreReview({
        userId: user.uid,
        author: user.displayName || user.email?.split("@")[0] || "Customer",
        location: location.trim() || "Verified Customer",
        productName,
        rating,
        quote: quote.trim(),
      });
      onReviewAdded?.(created);
      setQuote("");
      setLocation("");
      setShowForm(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit review right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-16 py-14 sm:py-16 bg-store-sage/50 border-t border-store-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
              Community Love
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-store-ink mt-1">
              Trusted by Everyday Movers
            </h2>
            <p className="text-sm text-store-muted mt-2 max-w-xl">
              Real feedback from customers making clean nutrition and natural
              care part of their routine.
            </p>
          </div>

          {firebaseReady && (
            <div>
              {user ? (
                <button
                  type="button"
                  onClick={() => setShowForm((prev) => !prev)}
                  className="px-4 py-2.5 rounded-full bg-store-forest hover:bg-store-forest-dark text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  {showForm ? "Cancel Review" : "Write a Review"}
                </button>
              ) : (
                <Link
                  href="/login"
                  className="inline-block px-4 py-2.5 rounded-full bg-white border border-store-border hover:border-store-forest text-store-ink text-xs sm:text-sm font-semibold transition-colors"
                >
                  Sign in to leave a review
                </Link>
              )}
            </div>
          )}
        </div>

        {showForm && user && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-2xl bg-white border border-store-border p-5 sm:p-6 space-y-4 max-w-2xl"
          >
            <h3 className="text-base font-bold text-store-ink">
              Share your experience
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-store-muted mb-1">
                  Product
                </label>
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full rounded-xl border border-store-border px-3 py-2 text-base sm:text-sm text-store-ink"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-store-muted mb-1">
                  Rating
                </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full rounded-xl border border-store-border px-3 py-2 text-base sm:text-sm text-store-ink"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-store-muted mb-1">
                City / Region (optional)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Toronto, ON"
                className="w-full rounded-xl border border-store-border px-3 py-2 text-base sm:text-sm text-store-ink"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-store-muted mb-1">
                Review
              </label>
              <textarea
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="How has this fit into your daily routine?"
                className="w-full rounded-xl border border-store-border px-3 py-2 text-base sm:text-sm text-store-ink"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-store-maple">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-full bg-store-forest hover:bg-store-forest-dark disabled:opacity-60 text-white text-sm font-semibold"
            >
              {submitting ? "Submitting..." : "Publish Review"}
            </button>
          </form>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-44 rounded-2xl bg-white border border-store-border animate-pulse"
              />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl bg-white border border-store-border p-8 text-center text-sm text-store-muted">
            No customer reviews in Firestore yet. Sign in to share the first
            review!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-2xl p-6 border border-store-border shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <StarIcon key={idx} className="w-4 h-4" />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-store-forest bg-store-sage px-2.5 py-0.5 rounded-full">
                        <CheckIcon className="w-3 h-3" />
                        Verified Buyer
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-store-ink leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-store-border">
                  <p className="text-sm font-bold text-store-ink">
                    {review.author}
                  </p>
                  <p className="text-xs text-store-muted">
                    {review.location} • {review.productName}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
