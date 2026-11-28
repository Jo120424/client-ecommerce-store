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
    <div className="bg-[#201355] text-[#FFFDED] text-xs py-2 px-4 border-b border-[#FCE762]/30 relative z-40 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Silk Mark Assurance Pill */}
        <div className="hidden lg:flex items-center gap-1.5 text-[#FCE762] font-medium tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>SILK MARK CERTIFIED HEIRLOOMS</span>
        </div>

        {/* Center: Rotating Announcements */}
        <div className="flex-1 flex items-center justify-center gap-2 overflow-hidden">
          <button
            onClick={handlePrev}
            className="p-1 hover:text-[#FCE762] transition-colors focus:outline-none"
            aria-label="Previous announcement"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          
          <div className="text-center font-medium tracking-wide truncate max-w-xl transition-all duration-500 ease-in-out">
            {announcements[currentIndex]}
          </div>

          <button
            onClick={handleNext}
            className="p-1 hover:text-[#FCE762] transition-colors focus:outline-none"
            aria-label="Next announcement"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Currency Selector */}
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[#FCE762]" />
          <select
            value={currentCurrency.code}
            onChange={(e) => setCurrencyByCode(e.target.value)}
            className="bg-transparent text-[#FFFDED] text-xs border border-[#FCE762]/40 rounded px-1.5 py-0.5 focus:outline-none focus:border-[#FCE762] cursor-pointer"
            aria-label="Select Currency"
          >
            {currencies.map((curr) => (
              <option key={curr.code} value={curr.code} className="bg-[#201355] text-white">
                {curr.code} ({curr.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
