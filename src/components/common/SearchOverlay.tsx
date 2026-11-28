import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PRODUCTS_DATA } from "../../data/products";
import { useCurrency } from "../../context/CurrencyContext";
import { Search, X, ArrowRight, Sparkles, Tag } from "lucide-react";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  "Bridal Kanjivaram",
  "Banarasi Kadhwa",
  "Pure Soft Silk",
  "Wild Tussar Kantha",
  "Temple Borders",
  "Pastel Organza",
  "Chettinad Cotton"
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filteredProducts = query.trim()
    ? PRODUCTS_DATA.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q) ||
          p.loomOrigin.toLowerCase().includes(q) ||
          p.occasion.some((o) => o.toLowerCase().includes(q))
        );
      }).slice(0, 6)
    : [];

  const handleProductClick = (productId: string) => {
    onClose();
    navigate(`/product/${productId}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FFFDF7]/95 backdrop-blur-md animate-fade-in">
      {/* Top Bar with Search Input */}
      <div className="max-w-4xl w-full mx-auto px-4 pt-8 pb-4">
        <div className="flex justify-end mb-2">
          <button
            onClick={onClose}
            className="p-2 text-[#3B0764] hover:text-[#3B0764] hover:bg-[#FEF9C3] rounded-full transition-colors flex items-center gap-1 text-xs uppercase font-medium tracking-wider"
          >
            <span>Close (ESC)</span>
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#FCE762]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by weave, fabric, color, or motif (e.g., Kanjivaram, Emerald Green, Brocade)..."
            className="w-full pl-14 pr-24 py-4 text-base sm:text-lg bg-white border-2 border-[#FCE762] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#6D28D9] text-[#3B0764] placeholder-[#201355]/40 shadow-lg"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-14 top-1/2 -translate-y-1/2 text-xs text-[#3B0764]/50 hover:text-[#3B0764]"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#6D28D9] hover:bg-[#7C3AED] text-[#FFFDF7] p-2 rounded text-xs transition-colors"
            title="Search"
          >
            <ArrowRight className="w-4 h-4 text-[#FCE762]" />
          </button>
        </form>

        {/* Popular Trending Tags */}
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-[#3B0764] flex items-center gap-1 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FCE762]" />
            Trending:
          </span>
          {POPULAR_SEARCHES.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setQuery(tag);
                inputRef.current?.focus();
              }}
              className="text-xs bg-white border border-[#FCE762]/40 hover:border-[#6D28D9] hover:text-[#3B0764] px-2.5 py-1 rounded transition-colors text-[#3B0764]"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Container */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 overflow-y-auto pb-12">
        {query.trim() && (
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#FCE762]/20 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B0764]">
                Found {filteredProducts.length} Heirloom Matches
              </span>
              <button
                onClick={handleSearchSubmit}
                className="text-xs text-[#FCE762] hover:underline font-semibold"
              >
                View all results in Catalogue &rarr;
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 text-[#3B0764]/60">
                <p className="text-base font-serif">No matching sarees found for "{query}".</p>
                <p className="text-xs mt-1">Try exploring Kanjivaram, Banarasi, or Pure Silk.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleProductClick(p.id)}
                    className="flex gap-3 p-2.5 bg-white rounded border border-[#FCE762]/30 hover:border-[#6D28D9] hover:shadow-md transition-all cursor-pointer group"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-16 h-20 object-cover rounded bg-[#FEF9C3]"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] text-[#3B0764] font-semibold uppercase">
                          {p.category}
                        </p>
                        <h4 className="font-serif text-sm font-bold text-[#3B0764] group-hover:text-[#3B0764] line-clamp-1">
                          {p.name}
                        </h4>
                        <p className="text-[11px] text-[#3B0764]/60 line-clamp-1">{p.fabric}</p>
                      </div>
                      <span className="font-serif text-sm font-bold text-[#3B0764]">
                        {formatPrice(p.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
