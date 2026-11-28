import React from "react";
import { Link } from "react-router-dom";
import { BRAND_CONFIG } from "../config/brand";
import { ShieldCheck, Award, Heart, Sparkles, MapPin, ArrowRight } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FFFDF5] min-h-screen pb-24 text-[#1C1917]">
      {/* Editorial Hero Banner */}
      <div className="relative bg-[#CA8A04] text-[#FFFDF5] py-20 sm:py-28 overflow-hidden border-b border-[#FCE762]">
        <img
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1920&q=85"
          alt="Handloom Weaving Craft"
          className="w-full h-full object-cover object-center absolute inset-0 filter brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/95 via-[#292524]/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs uppercase font-semibold tracking-[0.25em] text-[#FCE762] flex items-center gap-2">
            <span>✦</span>
            <span>A Legacy of Four Decades</span>
            <span>✦</span>
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FFFDF5] max-w-3xl leading-tight">
            Weaving Living Heirlooms for Eternity
          </h1>

          <p className="text-base text-[#FCE762] font-serif italic max-w-xl">
            "Every thread interlocked by hand; every motif steeped in temple devotion."
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-16">
        
        {/* Section 1: The Founding Creed */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold text-[#FCE762] tracking-wider">
              The Genesis
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
              Born From Sacred Temple Shrines
            </h2>
            <div className="w-16 h-0.5 bg-[#FCE762]" />
          </div>

          <p className="text-base text-[#1C1917]/80 leading-relaxed font-light">
            Founded in 1984 under the shade of ancient Kanchipuram temple gopurams, <strong className="text-[#1C1917] font-semibold">{BRAND_CONFIG.name}</strong> was created with a solemn vow: to protect India's purest handloom weaving traditions from the encroachment of mechanical powerlooms and synthetic threads.
          </p>

          <p className="text-base text-[#1C1917]/80 leading-relaxed font-light">
            Over forty years, our ateliers have remained devoted to the slow, sacred rhythm of the wooden pit loom. Here, two master weavers sit side-by-side for hours, manually interlocking the heavy contrast border with the saree body using the ancient Korvai technique.
          </p>
        </div>

        {/* Section 2: Purity & The Silk Mark Seal */}
        <div className="p-8 bg-[#FEF9C3] rounded border border-[#FCE762]/40 space-y-4 shadow-sm">
          <div className="flex items-center gap-3 text-[#1C1917]">
            <div className="w-10 h-10 rounded-full bg-[#CA8A04] text-[#FCE762] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">100% Pure Silk Mark Certification</h3>
              <p className="text-xs text-[#1C1917]/70">National Organization License: {BRAND_CONFIG.silkMarkId}</p>
            </div>
          </div>

          <p className="text-sm text-[#1C1917]/80 leading-relaxed font-light">
            Every piece crafted at our ateliers is individually tagged with a tamper-evident holographic Silk Mark certificate. We utilize exclusively Grade-A 3-ply mulberry silk, certified natural wild tussar, and pure silver thread dipped in 24k gold.
          </p>
        </div>

        {/* Section 3: The Weaving Clusters */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold text-[#FCE762] tracking-wider">
              Artisan Geography
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
              Our Sovereign Weaving Clusters
            </h2>
            <div className="w-16 h-0.5 bg-[#FCE762]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 bg-white rounded border border-[#FCE762]/30 shadow-sm space-y-2">
              <MapPin className="w-5 h-5 text-[#FCE762]" />
              <h4 className="font-serif text-lg font-bold text-[#1C1917]">Kanchipuram</h4>
              <p className="text-xs text-[#1C1917]/70 leading-relaxed font-light">
                Famous for temple gopuram borders, heavyweight pure mulberry silk, and the sacred Korvai three-shuttle technique.
              </p>
            </div>

            <div className="p-5 bg-white rounded border border-[#FCE762]/30 shadow-sm space-y-2">
              <MapPin className="w-5 h-5 text-[#FCE762]" />
              <h4 className="font-serif text-lg font-bold text-[#1C1917]">Varanasi</h4>
              <p className="text-xs text-[#1C1917]/70 leading-relaxed font-light">
                Home to seventh-generation weavers crafting delicate Kadhwa brocades, gold zari jaals, and gossamer Katan silks.
              </p>
            </div>

            <div className="p-5 bg-white rounded border border-[#FCE762]/30 shadow-sm space-y-2">
              <MapPin className="w-5 h-5 text-[#FCE762]" />
              <h4 className="font-serif text-lg font-bold text-[#1C1917]">Bengal & Bihar</h4>
              <p className="text-xs text-[#1C1917]/70 leading-relaxed font-light">
                Renowned for wild ghicha tussar, organic linen, and women-led Kantha folk embroidery clusters in Santiniketan.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-[#FCE762]/30">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#CA8A04] hover:bg-[#B45309] text-white px-8 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] shadow-lg transition-colors"
          >
            <span>Explore The Heirloom Vault</span>
            <ArrowRight className="w-4 h-4 text-[#FCE762]" />
          </Link>
        </div>

      </div>
    </div>
  );
};
