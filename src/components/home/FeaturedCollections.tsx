import React from "react";
import { Link } from "react-router-dom";
import { COLLECTIONS_DATA } from "../../data/collections";
import { ArrowRight, Sparkles, Award } from "lucide-react";

export const FeaturedCollections: React.FC = () => {
  return (
    <section className="py-20 bg-[#201355] text-[#FFFDED] border-b border-[#FCE762]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FCE762] flex items-center justify-center gap-2">
            <span>✦</span>
            <span>Archival Masterpieces</span>
            <span>✦</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFDED]">
            Featured Collections
          </h2>
          <div className="w-16 h-0.5 bg-[#FCE762] mx-auto" />
          <p className="text-sm text-[#FFFDED]/75 leading-relaxed font-light">
            Carefully curated themes that transcend seasons, celebrating centuries-old temple architecture, courtly Mughal aesthetics, and whispered silk textures.
          </p>
        </div>

        {/* Featured Editorial Layout: Alternating Large Cards */}
        <div className="space-y-12">
          {COLLECTIONS_DATA.map((col, idx) => (
            <div
              key={col.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#201355] rounded-sm border border-[#FCE762]/30 overflow-hidden shadow-2xl p-6 sm:p-8 ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Side */}
              <div
                className={`lg:col-span-7 aspect-[16/10] overflow-hidden rounded relative group ${
                  idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <img
                  src={col.bannerImage}
                  alt={col.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-[#201355] text-[#FFFDED] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded border border-[#FCE762] shadow">
                  {col.tag}
                </span>
              </div>

              {/* Text Side */}
              <div
                className={`lg:col-span-5 space-y-4 ${
                  idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#FCE762] font-medium">
                  {col.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {col.title}
                </h3>
                <div className="w-12 h-0.5 bg-[#FCE762]" />
                <p className="text-sm text-[#FFFDED]/80 leading-relaxed font-light">
                  {col.description}
                </p>

                <div className="pt-2">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 bg-[#201355] hover:bg-[#4F4789] text-[#FFFDED] px-6 py-3 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] transition-all group"
                  >
                    <span>Explore This Archive</span>
                    <ArrowRight className="w-4 h-4 text-[#FCE762] group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
