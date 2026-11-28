import React from "react";
import { TESTIMONIALS_DATA, DEMO_NOTICE } from "../../data/reviews";
import { Star, Quote, ShieldCheck, Info } from "lucide-react";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[#FFFDF5] border-b border-[#FCE762]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CA8A04] flex items-center justify-center gap-2">
            <span className="text-[#FFB17A]">✦</span>
            <span>Voices of Royalty</span>
            <span className="text-[#FFB17A]">✦</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
            Patron Reflections & Celebrations
          </h2>
          <div className="w-16 h-0.5 bg-[#FFB17A] mx-auto" />
          <p className="text-sm text-[#1C1917]/75 leading-relaxed font-light">
            Read heartfelt words from brides, connoisseurs, and families who welcomed our heirlooms into their sacred celebrations.
          </p>

          {/* Prototype Demonstration Disclaimer Banner */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FEF9C3] border border-[#FCE762]/40 rounded text-[11px] text-[#1C1917] font-medium">
            <Info className="w-3.5 h-3.5 text-[#FCE762]" />
            <span>{DEMO_NOTICE}</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-sm border border-[#FCE762]/30 hover:border-[#CA8A04] shadow hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-[#FCE762]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#FCE762]/30" />
                </div>

                {/* Review Title */}
                <h4 className="font-serif text-base font-bold text-[#1C1917] leading-snug">
                  "{rev.title}"
                </h4>

                {/* Comment */}
                <p className="text-xs text-[#1C1917]/75 leading-relaxed font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Saree info */}
              <div className="pt-4 mt-4 border-t border-[#FCE762]/20 flex items-center gap-3">
                {rev.userImage && (
                  <img
                    src={rev.userImage}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover border border-[#FCE762]"
                  />
                )}
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#1C1917]">{rev.author}</p>
                  <p className="text-[10px] text-[#1C1917]/60">{rev.location}</p>
                  <p className="text-[10px] text-[#1C1917] font-medium truncate mt-0.5">
                    Weave: {rev.sareePurchased}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
