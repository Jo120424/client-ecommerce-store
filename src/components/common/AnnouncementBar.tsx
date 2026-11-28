import React, { useState, useEffect } from "react";
import { BRAND_CONFIG } from "../../config/brand";
import { ChevronLeft, ChevronRight, Globe, ShieldCheck } from "lucide-react";
import { useCurrency } from "../../context/CurrencyContext";

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { currentCurrency, setCurrencyByCode, currencies } = useCurrency();
  const announcements = BRAND_CONFIG.announcements;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length);
  };

  return (
    <div className="bg-[#FCE762] text-[#3B0764] text-xs py-2 px-4 border-b border-[#EAB308] relative z-40 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 font-semibold">
        {/* Left: Silk Mark Assurance Pill */}
        <div className="hidden lg:flex items-center gap-1.5 text-[#6D28D9] font-bold tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-[#6D28D9]" />
          <span>SILK MARK CERTIFIED HEIRLOOMS</span>
        </div>

        {/* Center: Rotating Announcements */}
        <div className="flex-1 flex items-center justify-center gap-2 overflow-hidden">
          <button
            onClick={handlePrev}
            className="p-1 hover:text-[#6D28D9] transition-colors focus:outline-none"
            aria-label="Previous announcement"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          
          <div className="text-center font-bold tracking-wide truncate max-w-xl transition-all duration-500 ease-in-out">
            {announcements[currentIndex]}
          </div>

          <button
            onClick={handleNext}
            className="p-1 hover:text-[#6D28D9] transition-colors focus:outline-none"
            aria-label="Next announcement"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Currency Selector */}
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[#6D28D9]" />
          <select
            value={currentCurrency.code}
            onChange={(e) => setCurrencyByCode(e.target.value)}
            className="bg-[#FCE762] text-[#3B0764] text-xs border border-[#3B0764]/30 rounded px-1.5 py-0.5 focus:outline-none focus:border-[#6D28D9] cursor-pointer font-bold"
            aria-label="Select Currency"
          >
            {currencies.map((curr) => (
              <option key={curr.code} value={curr.code} className="bg-[#6D28D9] text-white">
                {curr.code} ({curr.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
