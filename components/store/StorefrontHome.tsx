"use client";

import React, { useState } from "react";
import { ProductItem } from "../../data/storeData";
import HeroSection from "./HeroSection";
import TrustBar from "./TrustBar";
import CategoryGrid from "./CategoryGrid";
import FeaturedProducts from "./FeaturedProducts";
import BrandStory from "./BrandStory";
import TestimonialsSection from "./TestimonialsSection";
import NewsletterSection from "./NewsletterSection";
import QuickViewModal from "./QuickViewModal";

const StorefrontHome = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );

  return (
    <>
      <HeroSection />
      <TrustBar />
      <CategoryGrid
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <FeaturedProducts
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onQuickView={setQuickViewProduct}
      />
      <BrandStory />
      <TestimonialsSection />
      <NewsletterSection />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};

export default StorefrontHome;
