import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS_DATA } from "../../data/products";
import { ProductCard } from "../common/ProductCard";
import { Product } from "../../types";
import { ArrowRight, Sparkles } from "lucide-react";

interface NewArrivalsProps {
  onQuickView: (product: Product) => void;
}

const TABS = [
  { label: "All New Arrivals", category: "all" },
  { label: "Kanjivaram Silk", category: "Kanjivaram Silk Sarees" },
  { label: "Banarasi Weaves", category: "Banarasi Sarees" },
  { label: "Soft Silks", category: "Soft Silk Sarees" },
  { label: "Designer Couture", category: "Designer Sarees" }
];

export const NewArrivals: React.FC<NewArrivalsProps> = ({ onQuickView }) => {
  const [activeTab, setActiveTab] = useState("all");

  const newProducts = PRODUCTS_DATA.filter((p) => p.isNew);

  const displayedProducts =
    activeTab === "all"
      ? newProducts.slice(0, 8)
      : newProducts.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <section className="py-20 bg-[#FFFDF7] border-b border-[#FCE762]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6D28D9] flex items-center justify-center gap-2">
            <span className="text-[#FFB17A]">✦</span>
            <span>Fresh Off The Pit Looms</span>
            <span className="text-[#FFB17A]">✦</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B0764]">
            New Arrivals
          </h2>
          <div className="w-16 h-0.5 bg-[#FFB17A] mx-auto" />
          <p className="text-sm text-[#3B0764]/75 leading-relaxed font-light">
            Our latest repertoire of heirloom sarees, freshly certified with authentic Silk Mark verification and hand-inspected zari luster.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          {TABS.map((tab) => (
            <button
              key={tab.category}
              onClick={() => setActiveTab(tab.category)}
              className={`text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded transition-all duration-200 ${
                activeTab === tab.category
                  ? "bg-[#6D28D9] text-[#FFFDF7] border border-[#FCE762] shadow"
                  : "bg-white text-[#3B0764] border border-[#FCE762]/30 hover:border-[#6D28D9] hover:text-[#3B0764]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center justify-center gap-2 bg-[#6D28D9] hover:bg-[#7C3AED] text-[#FFFDF7] px-8 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] shadow hover:shadow-lg transition-all"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-4 h-4 text-[#FCE762]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
