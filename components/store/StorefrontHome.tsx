"use client";

import React, { useEffect, useState } from "react";
import {
  COLLECTIONS,
  PRODUCTS,
  ProductItem,
  StoreCollection,
  TESTIMONIALS,
  TestimonialItem,
} from "../../data/storeData";
import { fetchStorefrontData } from "../../lib/storefrontFirestore";
import HeroSection from "./HeroSection";
import TrustBar from "./TrustBar";
import CategoryGrid from "./CategoryGrid";
import FeaturedProducts from "./FeaturedProducts";
import BrandStory from "./BrandStory";
import TestimonialsSection from "./TestimonialsSection";
import NewsletterSection from "./NewsletterSection";
import QuickViewModal from "./QuickViewModal";

const StorefrontHome = () => {
  const [collections, setCollections] = useState<StoreCollection[]>(COLLECTIONS);
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [reviews, setReviews] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  const [activeCategory, setActiveCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );

  useEffect(() => {
    let mounted = true;
    setLoadingCatalog(true);
    fetchStorefrontData()
      .then((bundle) => {
        if (!mounted) return;
        setCollections(bundle.collections);
        setProducts(bundle.products);
        setReviews(bundle.reviews);
      })
      .finally(() => {
        if (mounted) setLoadingCatalog(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleReviewAdded = (newReview: TestimonialItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <>
      <HeroSection featuredProducts={products} />
      <TrustBar />
      <CategoryGrid
        collections={collections}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <FeaturedProducts
        products={products}
        loading={loadingCatalog}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onQuickView={setQuickViewProduct}
      />
      <BrandStory />
      <TestimonialsSection
        reviews={reviews}
        onReviewAdded={handleReviewAdded}
      />
      <NewsletterSection />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};

export default StorefrontHome;
