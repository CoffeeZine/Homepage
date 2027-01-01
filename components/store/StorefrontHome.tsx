"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  ProductItem,
  StoreCollection,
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

const QuickViewModal = dynamic(() => import("./QuickViewModal"), {
  ssr: false,
});

interface StorefrontHomeProps {
  initialCollections?: StoreCollection[];
  initialProducts?: ProductItem[];
  initialReviews?: TestimonialItem[];
  loadedFromServer?: boolean;
  authorBioSlot?: React.ReactNode;
}

const StorefrontHome = ({
  initialCollections = [],
  initialProducts = [],
  initialReviews = [],
  loadedFromServer = false,
  authorBioSlot,
}: StorefrontHomeProps) => {
  const [collections, setCollections] =
    useState<StoreCollection[]>(initialCollections);
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [reviews, setReviews] = useState<TestimonialItem[]>(initialReviews);
  const [loadingCatalog, setLoadingCatalog] = useState(
    !loadedFromServer && initialProducts.length === 0
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );

  useEffect(() => {
    if (loadedFromServer) return;
    let mounted = true;
    if (initialProducts.length === 0) {
      setLoadingCatalog(true);
    }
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
  }, [loadedFromServer, initialProducts.length]);

  const handleReviewAdded = (newReview: TestimonialItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <>
      <HeroSection featuredProducts={products} loading={loadingCatalog} />
      <TrustBar />
      <CategoryGrid
        collections={collections}
        loading={loadingCatalog}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <FeaturedProducts
        collections={collections}
        products={products}
        loading={loadingCatalog}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onQuickView={setQuickViewProduct}
      />
      <BrandStory />
      {authorBioSlot}
      <TestimonialsSection
        products={products}
        reviews={reviews}
        loading={loadingCatalog}
        onReviewAdded={handleReviewAdded}
      />
      <NewsletterSection />

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </>
  );
};

export default StorefrontHome;
