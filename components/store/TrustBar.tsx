import React from "react";
import { TRUST_ITEMS } from "../../data/storeData";
import { TrustFeatureIcon } from "./Icons";

const TrustBar = () => {
  return (
    <section id="trust" className="scroll-mt-16 bg-white border-b border-store-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-store-cream/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-store-sage text-store-forest flex items-center justify-center shrink-0">
                <TrustFeatureIcon type={item.icon} className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-store-ink">{item.title}</h2>
                <p className="text-xs text-store-muted mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
