import React from "react";
import { TESTIMONIALS } from "../../data/storeData";
import { CheckIcon, StarIcon } from "./Icons";

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="py-14 sm:py-16 bg-store-sage/50 border-t border-store-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
            Community Love
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-store-ink mt-1">
            Trusted by Everyday Movers
          </h2>
          <p className="text-sm text-store-muted mt-2">
            Real feedback from customers making clean nutrition and natural care part
            of their routine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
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
                <p className="text-sm font-bold text-store-ink">{review.author}</p>
                <p className="text-xs text-store-muted">
                  {review.location} • {review.productName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
