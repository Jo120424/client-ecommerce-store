import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface HeroSlide {
  id: string;
  tagline: string;
  title: string;
  subtitle: string;
  image: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  accentBadge: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    tagline: "ROYAL HERITAGE BRIDAL EDIT '26",
    title: "Eternal Korvai Kanjivarams",
    subtitle: "Woven on traditional wooden pit looms with certified 3-ply pure mulberry silk and authentic 24k gold-electroplated silver bullion zari.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1920&q=85",
    primaryCtaText: "Explore Bridal Heirlooms",
    primaryCtaLink: "/occasion/bridal",
    secondaryCtaText: "Shop Kanjivaram Weaves",
    secondaryCtaLink: "/category/kanjivaram-silk-sarees",
    accentBadge: "Silk Mark Certified Pure Mulberry Silk"
  },
  {
    id: "slide-2",
    tagline: "VARANASI MOONLIT MASTERPIECES",
    title: "Kadhwa Zari Brocades",
    subtitle: "Individual leaf butis meticulously hand-locked without floating threads on the reverse. Woven over weeks by 7th-generation master weavers.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1920&q=85",
    primaryCtaText: "Discover Banarasi Brocades",
    primaryCtaLink: "/category/banarasi-sarees",
    secondaryCtaText: "The Handloom Craft",
    secondaryCtaLink: "/about",
    accentBadge: "Pure Katan Silk & Pure Silver Zari"
  },
  {
    id: "slide-3",
    tagline: "MODERN CONTEMPORARY ELEGANCE",
    title: "Featherlight Soft Silks",
    subtitle: "Supple, liquid drapes meeting understated antique zari borders. Effortless royal poise for festive rituals and starlit evening galas.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1920&q=85",
    primaryCtaText: "Shop Soft Silks",
    primaryCtaLink: "/category/soft-silk-sarees",
    secondaryCtaText: "All Festive Sarees",
    secondaryCtaLink: "/shop",
    accentBadge: "Featherweight 490g Pure Silk"
  }
];

export const HeroBanner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative bg-[#201355] text-[#FFFDED] overflow-hidden min-h-[580px] lg:min-h-[720px] flex items-center">
      {/* Background Image with Dark Vignette Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover object-center transition-all duration-1000 ease-out transform scale-100 filter brightness-[0.78]"
        />
        {/* Luxury Vignette & Maroon Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#201355]/95 via-[#201355]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#201355] via-transparent to-black/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl space-y-6 animate-slide-up">
          
          {/* Accent Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#201355]/90 border border-[#FCE762] rounded text-[11px] font-semibold text-[#FFFDED] tracking-widest uppercase shadow-lg">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FCE762]" />
            <span>{slide.accentBadge}</span>
          </div>

          {/* Tagline */}
          <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#FCE762] flex items-center gap-2">
            <span>✦</span>
            <span>{slide.tagline}</span>
            <span>✦</span>
          </p>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FFFDED] leading-[1.1]">
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#FFFDED]/85 leading-relaxed max-w-xl font-light">
            {slide.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              to={slide.primaryCtaLink}
              className="inline-flex items-center justify-center gap-2 bg-[#201355] hover:bg-[#4F4789] text-[#FFFDED] px-7 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <span>{slide.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 text-[#FCE762] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to={slide.secondaryCtaLink}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-[#FFFDED] backdrop-blur-md px-6 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FFFDED]/30 hover:border-[#FCE762] transition-all duration-300"
            >
              <span>{slide.secondaryCtaText}</span>
            </Link>
          </div>

          {/* Silk Mark Assurance note */}
          <div className="pt-4 flex items-center gap-6 text-xs text-[#FFFDED]/75 border-t border-[#FFFDED]/15">
            <div>
              <p className="font-serif text-[#FCE762] font-bold text-sm">100%</p>
              <p className="text-[10px] uppercase tracking-wider">Certified Silk</p>
            </div>
            <div className="h-6 w-px bg-[#FFFDED]/20" />
            <div>
              <p className="font-serif text-[#FCE762] font-bold text-sm">24K</p>
              <p className="text-[10px] uppercase tracking-wider">Gold Dipped Zari</p>
            </div>
            <div className="h-6 w-px bg-[#FFFDED]/20" />
            <div>
              <p className="font-serif text-[#FCE762] font-bold text-sm">Pan-India</p>
              <p className="text-[10px] uppercase tracking-wider">Free Shipping</p>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <button
        onClick={() =>
          setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#201355] text-[#FFFDED] border border-[#FCE762]/40 backdrop-blur-sm transition-all focus:outline-none"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 text-[#FCE762]" />
      </button>

      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#201355] text-[#FFFDED] border border-[#FCE762]/40 backdrop-blur-sm transition-all focus:outline-none"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 text-[#FCE762]" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === idx
                ? "w-8 h-2 bg-[#FCE762]"
                : "w-2 h-2 bg-[#FFFDED]/40 hover:bg-[#FFFDED]/80"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
