import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export const SilkCarePage: React.FC = () => {
  return (
    <div className="bg-[#FFFDF5] min-h-screen pb-24 text-[#1C1917]">
      {/* Page Header */}
      <div className="bg-[#FEF9C3] border-b border-[#FCE762]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CA8A04]">
            <span className="text-[#FFB17A]">✦</span> Longevity & Preservation <span className="text-[#FFB17A]">✦</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
            Silk Care & Heirloom Preservation Guide
          </h1>
          <p className="text-sm text-[#1C1917]/75 max-w-xl mx-auto font-light leading-relaxed">
            A pure handwoven silk saree is crafted to survive generations. Follow our master weavers' age-old guidelines to maintain pristine zari luster.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        
        {/* Core Rule Card */}
        <div className="bg-[#CA8A04] text-[#FFFDF5] p-6 sm:p-8 rounded border-2 border-[#FCE762] shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-[#FCE762] font-serif font-bold text-lg">
            <ShieldCheck className="w-5 h-5" />
            <span>The Golden Rule of Pure Zari Preservation</span>
          </div>
          <p className="text-sm text-[#FFFDF5]/90 leading-relaxed font-light">
            Pure gold and silver electroplated threads are precious metals woven into natural protein silk fibers. They should never come into direct contact with alcohol perfumes, synthetic sprays, or acidic plastic bags.
          </p>
        </div>

        {/* 4 Pillars of Heirloom Care */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow-sm space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1C1917] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE762] text-[#1C1917] text-xs flex items-center justify-center font-bold">1</span>
              <span>Muslin Cloth Storage</span>
            </h3>
            <p className="text-xs text-[#1C1917]/80 leading-relaxed font-light">
              Always store your Kanjivaram and Banarasi sarees wrapped individually in pure unbleached cotton muslin fabric. Natural muslin allows the silk to breathe while shielding it from ambient humidity and dust.
            </p>
          </div>

          <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow-sm space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1C1917] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE762] text-[#1C1917] text-xs flex items-center justify-center font-bold">2</span>
              <span>Crease & Fold Rotation</span>
            </h3>
            <p className="text-xs text-[#1C1917]/80 leading-relaxed font-light">
              Once every three to four months, unfold the saree, air it out in a shaded, well-ventilated room for a few hours, and refold along new creases. This prevents permanent stress fractures in heavy gold zari borders.
            </p>
          </div>

          <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow-sm space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1C1917] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE762] text-[#1C1917] text-xs flex items-center justify-center font-bold">3</span>
              <span>Natural Neem Repellents</span>
            </h3>
            <p className="text-xs text-[#1C1917]/80 leading-relaxed font-light">
              Never use synthetic chemical naphthalene balls directly next to pure silver zari, as sulphur compounds will cause tarnishing. Instead, place dry neem leaves, cloves, or cedar wood blocks in cupboard corners.
            </p>
          </div>

          <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow-sm space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#1C1917] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FCE762] text-[#1C1917] text-xs flex items-center justify-center font-bold">4</span>
              <span>Professional Dry Clean Only</span>
            </h3>
            <p className="text-xs text-[#1C1917]/80 leading-relaxed font-light">
              Handloom silks and Korvai weaves should strictly be dry-cleaned by experienced artisan cleaners. When ironing at home, use low heat and always place a clean cotton cloth barrier over the reverse side of the zari.
            </p>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-8 border-t border-[#FCE762]/30 space-y-3">
          <p className="text-xs text-[#1C1917]/70">
            Have questions regarding restoration of vintage family silks?
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#CA8A04] hover:bg-[#B45309] text-white px-7 py-3 rounded text-xs font-bold uppercase tracking-wider border border-[#FCE762] shadow transition-colors"
          >
            <span>Consult Atelier Silk Specialists</span>
            <ArrowRight className="w-4 h-4 text-[#FCE762]" />
          </Link>
        </div>

      </div>
    </div>
  );
};
