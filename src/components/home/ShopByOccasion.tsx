import React from "react";
import { Link } from "react-router-dom";
import { OCCASIONS_DATA } from "../../data/occasions";
import { ArrowRight, Sparkles } from "lucide-react";

export const ShopByOccasion: React.FC = () => {
  return (
    <section className="py-20 bg-[#FEF9C3] border-b border-[#FCE762]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CA8A04] flex items-center gap-1.5">
              <span className="text-[#FFB17A]">✦</span>
              <span>Curated for Your Milestones</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
              Shop by Occasion
            </h2>
            <div className="w-12 h-0.5 bg-[#FFB17A]" />
          </div>
          <p className="text-sm text-[#1C1917]/70 max-w-md mt-4 md:mt-0 font-light">
            Whether for sacred bridal vows or daily poise, find weaves crafted with the exact gravity your moment deserves.
          </p>
        </div>

        {/* Occasions Display: Asymmetrical Editorial Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {OCCASIONS_DATA.map((occ, idx) => (
            <Link
              key={occ.id}
              to={`/occasion/${occ.slug}`}
              className={`group relative rounded-sm overflow-hidden bg-[#FFFDF5] border border-[#FCE762]/30 hover:border-[#CA8A04] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col ${
                idx === 0 || idx === 1 ? "lg:col-span-1 min-h-[380px]" : "min-h-[380px]"
              }`}
            >
              <img
                src={occ.image}
                alt={occ.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108 absolute inset-0"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#292524]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Occasion Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="bg-[#CA8A04] text-[#FFFDF5] text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-[#FCE762]/40">
                  {occ.badgeText}
                </span>
              </div>

              {/* Text Card Details */}
              <div className="relative z-10 mt-auto p-5 text-white">
                <p className="text-[11px] font-sans text-[#FCE762] uppercase tracking-wider mb-1 font-medium">
                  {occ.tagline}
                </p>
                <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#FCE762] transition-colors">
                  {occ.name}
                </h3>
                <p className="text-xs text-white/80 line-clamp-2 mt-1.5 font-light">
                  {occ.description}
                </p>

                <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-semibold text-[#FCE762]">
                  <span className="uppercase tracking-wider">Explore Edit</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
