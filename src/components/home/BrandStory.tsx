import React from "react";
import { Link } from "react-router-dom";
import { BRAND_CONFIG } from "../../config/brand";
import { ShieldCheck, Sparkles, Award, ArrowRight, HeartHandshake } from "lucide-react";

export const BrandStory: React.FC = () => {
  return (
    <section className="py-24 bg-[#FEF9C3] border-b border-[#FCE762]/30 relative overflow-hidden">
      {/* Subtle background decorative motifs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FCE762]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#6D28D9]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Images Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded overflow-hidden shadow-xl border-2 border-[#FCE762]/40">
                  <img
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
                    alt="Master Weaver Korvai Handloom"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 bg-[#6D28D9] text-[#FFFDF7] rounded border border-[#FCE762] shadow-lg">
                  <p className="font-serif text-2xl font-bold text-[#FCE762]">40+ Years</p>
                  <p className="text-xs text-[#FFFDF7]/80 uppercase tracking-wider mt-0.5">
                    Of Preserving Generational Handlooms
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="p-4 bg-white rounded border border-[#FCE762]/40 shadow text-[#3B0764]">
                  <div className="flex items-center gap-2 text-[#3B0764]">
                    <ShieldCheck className="w-5 h-5 text-[#FCE762]" />
                    <span className="font-bold text-xs uppercase tracking-wide">
                      Silk Mark License
                    </span>
                  </div>
                  <p className="text-[11px] text-[#3B0764]/70 mt-1">
                    Every warp & weft strictly audited under {BRAND_CONFIG.silkMarkId}.
                  </p>
                </div>

                <div className="aspect-[3/4] rounded overflow-hidden shadow-xl border-2 border-[#FCE762]/40">
                  <img
                    src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
                    alt="Authentic Silver Zari Weaving"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Text Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6D28D9] flex items-center gap-2">
                <span className="text-[#FFB17A]">✦</span>
                <span>The Atelier Philosophy</span>
                <span className="text-[#FFB17A]">✦</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B0764] leading-tight">
                Where Sacred Thread Meets Generational Devotion
              </h2>
              <div className="w-16 h-0.5 bg-[#FFB17A]" />
            </div>

            <p className="text-base text-[#3B0764]/80 leading-relaxed font-light">
              At <strong className="text-[#3B0764] font-semibold">{BRAND_CONFIG.name}</strong>, we believe a handwoven saree is not merely an attire; it is a sacred archive of human patience, mathematical symmetry, and ancestral memory.
            </p>

            <p className="text-sm text-[#3B0764]/75 leading-relaxed font-light">
              Each Kanjivaram and Banarasi in our vault begins with pure mulberry silk nurtured by local sericulture farmers. Our master weavers—many belonging to seven generations of guild lineages—spend between 14 to 45 uninterrupted days at the wooden pit loom, hand-locking every motif without mechanical short-cuts.
            </p>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-3 bg-white/70 rounded border border-[#FCE762]/30">
                <Award className="w-5 h-5 text-[#FCE762] mb-1.5" />
                <h4 className="font-serif text-sm font-bold text-[#3B0764]">Purity Assured</h4>
                <p className="text-[11px] text-[#3B0764]/70 mt-0.5">24k gold dipped silver thread certified for life.</p>
              </div>

              <div className="p-3 bg-white/70 rounded border border-[#FCE762]/30">
                <HeartHandshake className="w-5 h-5 text-[#FCE762] mb-1.5" />
                <h4 className="font-serif text-sm font-bold text-[#3B0764]">Artisan Dignity</h4>
                <p className="text-[11px] text-[#3B0764]/70 mt-0.5">Direct fair-trade wage co-operative model.</p>
              </div>

              <div className="p-3 bg-white/70 rounded border border-[#FCE762]/30">
                <Sparkles className="w-5 h-5 text-[#FCE762] mb-1.5" />
                <h4 className="font-serif text-sm font-bold text-[#3B0764]">Zero Synthetics</h4>
                <p className="text-[11px] text-[#3B0764]/70 mt-0.5">100% biodegradable natural silk and dyes.</p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#6D28D9] hover:bg-[#7C3AED] text-[#FFFDF7] px-7 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] shadow-lg transition-all"
              >
                <span>Read The Full Heritage Memoir</span>
                <ArrowRight className="w-4 h-4 text-[#FCE762]" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
