import React from "react";
import { Heart, Camera } from "lucide-react";

const LOOKBOOK_IMAGES = [
  {
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    caption: "Bridal Muhurtham in Royal Crimson Korvai Kanjivaram",
    likes: "2.4k"
  },
  {
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    caption: "Moonlit Katan Silk Brocade woven in Varanasi",
    likes: "1.9k"
  },
  {
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
    caption: "Emerald Green with Antique Rettai Pettu borders",
    likes: "3.1k"
  },
  {
    image: "https://images.unsplash.com/photo-1614777986387-015c2a89b696?auto=format&fit=crop&w=600&q=80",
    caption: "Champagne Soft Silk with delicate zari feathering",
    likes: "2.8k"
  },
  {
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=600&q=80",
    caption: "Wild Ghicha Tussar with tribal needlework from Bengal",
    likes: "1.7k"
  },
  {
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
    caption: "Chettinad pure cotton double-thread daily grace",
    likes: "1.5k"
  }
];

export const InstagramLookbook: React.FC = () => {
  return (
    <section className="py-20 bg-[#FFFDF5] border-b border-[#FCE762]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CA8A04] flex items-center justify-center gap-2">
            <span className="text-[#FFB17A]">✦</span>
            <span>Real Brides & Connoisseurs</span>
            <span className="text-[#FFB17A]">✦</span>
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
            #VanyaHeritageHeirlooms
          </h2>
          <div className="w-16 h-0.5 bg-[#FFB17A] mx-auto" />
          <p className="text-xs text-[#1C1917]/70 font-light">
            Tag us to be featured in our seasonal atelier editorial archive.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {LOOKBOOK_IMAGES.map((item, idx) => (
            <div
              key={idx}
              className="group relative aspect-square rounded overflow-hidden bg-[#FEF9C3] border border-[#FCE762]/20 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#CA8A04]/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center text-white">
                <Camera className="w-5 h-5 text-[#FCE762] mb-1.5" />
                <p className="text-[10px] line-clamp-2 font-medium">{item.caption}</p>
                <div className="flex items-center gap-1 text-[11px] text-[#FCE762] mt-2 font-semibold">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{item.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
