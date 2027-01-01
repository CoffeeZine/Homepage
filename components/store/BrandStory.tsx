import React from "react";
import { BRAND_VALUES, STORE_CONFIG } from "../../data/storeData";
import { ArrowRightIcon, BrandLeafIcon, CheckIcon } from "./Icons";

const BrandStory = () => {
  return (
    <section id="our-story" className="scroll-mt-16 py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-store-forest to-store-forest-dark text-white p-8 sm:p-10 overflow-hidden shadow-md">
              <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10" />
              <div className="absolute -left-8 -bottom-10 w-36 h-36 rounded-full bg-store-maple/30" />

              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
                  <BrandLeafIcon className="w-9 h-9 text-[#FFD2B8]" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
                    Our Wellness Pledge
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">
                    {STORE_CONFIG.brandTagline}
                  </h3>
                </div>

                <p className="text-sm text-emerald-100 leading-relaxed">
                  We partner with trusted wellness labs and eco-minded makers to
                  curate clean formulas you can feel confident bringing into your
                  daily routine.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
                  <div>
                    <p className="text-2xl font-extrabold">120+</p>
                    <p className="text-xs text-emerald-200">Clean-label SKUs</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold">10,000+</p>
                    <p className="text-xs text-emerald-200">Orders delivered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-store-maple">
                About {STORE_CONFIG.brandName}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-store-ink mt-2 leading-tight">
                Nature-Backed Science Without the Guesswork
              </h2>
              <p className="mt-4 text-sm sm:text-base text-store-muted leading-relaxed">
                Shopping for supplements and everyday personal care shouldn&apos;t
                require decoding vague proprietary blends. Every item in our store
                is selected for bioavailable ingredients, honest labeling, and
                practical daily results.
              </p>
            </div>

            <div className="space-y-4">
              {BRAND_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-store-cream border border-store-border/80"
                >
                  <div className="w-7 h-7 rounded-full bg-store-forest text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-store-ink">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-store-muted mt-0.5">
                      {val.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 text-sm font-bold text-store-forest hover:text-store-forest-dark"
              >
                <span>Browse Featured Formulas</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
