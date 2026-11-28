import React from "react";
import { Link } from "react-router-dom";
import { PRODUCTS_DATA } from "../../data/products";
import { ProductCard } from "../common/ProductCard";
import { Product } from "../../types";
import { ArrowRight, Flame } from "lucide-react";

interface TrendingProductsProps {
  onQuickView: (product: Product) => void;
}

export const TrendingProducts: React.FC<TrendingProductsProps> = ({ onQuickView }) => {
  const trendingProducts = PRODUCTS_DATA.filter((p) => p.isTrending || p.isBestseller).slice(0, 8);

  return (
    <section className="py-20 bg-[#FFFDF7] border-b border-[#FCE762]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6D28D9] flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#FFB17A]" />
              <span>Connoisseur Favorites</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B0764]">
              Trending & Most Cherished Heirlooms
            </h2>
            <div className="w-12 h-0.5 bg-[#FFB17A]" />
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-[#3B0764] hover:text-[#6D28D9] mt-4 md:mt-0 group"
          >
            <span>View All Bestsellers</span>
            <ArrowRight className="w-4 h-4 text-[#FCE762] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
