import React from "react";
import { Link } from "react-router-dom";
import { CATEGORIES_DATA } from "../../data/categories";
import { ArrowRight, Sparkles } from "lucide-react";

export const ShopByCategory: React.FC = () => {
  return (
    <section className="py-20 bg-[#FAF7F2] border-b border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059] flex items-center justify-center gap-2">
            <span>✦</span>
            <span>The Handloom Pantheon</span>
            <span>✦</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1724]">
            Shop by Saree Category
          </h2>
          <div className="w-16 h-0.5 bg-[#C5A059] mx-auto" />
          <p className="text-sm text-[#2A221E]/75 leading-relaxed font-light">
            From the sanctum sanctorum of Kanchipuram temple looms to the sacred ghats of Varanasi, explore eight celebrated Indian weaving traditions.
          </p>
        </div>

        {/* Categories Grid (4 columns on desktop, 2 on tablet/mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group relative rounded-sm overflow-hidden bg-[#F4ECE0] border border-[#C5A059]/30 hover:border-[#6B1724] transition-all duration-300 shadow hover:shadow-xl flex flex-col"
            >
              {/* Image with zoom effect */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Featured Tag Badge */}
                {cat.featuredTag && (
                  <span className="absolute top-2.5 right-2.5 bg-[#6B1724]/90 text-[#FAF7F2] text-[10px] font-semibold px-2 py-0.5 rounded tracking-wide border border-[#C5A059]/50 shadow">
                    {cat.featuredTag}
                  </span>
                )}

                {/* Floating Bottom Card Text */}
                <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                  <p className="text-[10px] uppercase tracking-widest text-[#C5A059] font-medium">
                    {cat.itemCount} Curated Weaves
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white group-hover:text-[#C5A059] transition-colors leading-snug">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1 mt-0.5 font-light">
                    {cat.subtitle}
                  </p>
                  
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C5A059] mt-2 group-hover:translate-x-1 transition-transform">
                    <span>Discover Category</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All CTAs */}
        <div className="mt-12 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#6B1724] hover:text-[#821F35] border-b-2 border-[#C5A059] pb-1 hover:border-[#6B1724] transition-all"
          >
            <span>Explore Complete {CATEGORIES_DATA.length} Category Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
