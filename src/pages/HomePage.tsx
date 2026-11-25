import React, { useState } from "react";
import { HeroBanner } from "../components/home/HeroBanner";
import { ShopByCategory } from "../components/home/ShopByCategory";
import { ShopByOccasion } from "../components/home/ShopByOccasion";
import { NewArrivals } from "../components/home/NewArrivals";
import { FeaturedCollections } from "../components/home/FeaturedCollections";
import { TrendingProducts } from "../components/home/TrendingProducts";
import { BrandStory } from "../components/home/BrandStory";
import { Testimonials } from "../components/home/Testimonials";
import { NewsletterSection } from "../components/home/NewsletterSection";
import { InstagramLookbook } from "../components/home/InstagramLookbook";
import { QuickViewModal } from "../components/common/QuickViewModal";
import { Product } from "../types";

export const HomePage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <div className="space-y-0">
      {/* 1. Large Editorial Hero Banner */}
      <HeroBanner />

      {/* 2. Shop by Category */}
      <ShopByCategory />

      {/* 3. Shop by Occasion */}
      <ShopByOccasion />

      {/* 4. New Arrivals */}
      <NewArrivals onQuickView={(product) => setQuickViewProduct(product)} />

      {/* 5. Featured Curated Collections */}
      <FeaturedCollections />

      {/* 6. Trending Bestsellers */}
      <TrendingProducts onQuickView={(product) => setQuickViewProduct(product)} />

      {/* 7. Brand Story & Handloom Heritage */}
      <BrandStory />

      {/* 8. Customer Testimonials (Demonstration Content) */}
      <Testimonials />

      {/* 9. VIP Newsletter & Privilege Discount */}
      <NewsletterSection />

      {/* 10. Social Lookbook */}
      <InstagramLookbook />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
