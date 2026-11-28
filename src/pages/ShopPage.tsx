import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { PRODUCTS_DATA } from "../data/products";
import { CATEGORIES_DATA } from "../data/categories";
import { OCCASIONS_DATA } from "../data/occasions";
import { ProductCard } from "../components/common/ProductCard";
import { QuickViewModal } from "../components/common/QuickViewModal";
import { Product, SareeCategory, SareeOccasion } from "../types";
import { useCurrency } from "../context/CurrencyContext";
import {
  Filter,
  X,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  Grid3X3,
  LayoutGrid,
  RotateCcw,
  Search,
  ShieldCheck
} from "lucide-react";

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { formatPrice } = useCurrency();

  // State
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [gridColumns, setGridColumns] = useState<3 | 4>(4);

  // Filters state
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get("category");
    return cat ? [cat] : [];
  });
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(() => {
    const occ = searchParams.get("occasion");
    return occ ? [occ] : [];
  });
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [silkMarkOnly, setSilkMarkOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>(searchParams.get("sort") || "featured");

  // Keep state in sync with URL search params
  useEffect(() => {
    const query = searchParams.get("search");
    if (query !== null) setSearchQuery(query);
  }, [searchParams]);

  // Extract distinct fabrics and colors from dataset
  const availableFabrics = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS_DATA.forEach((p) => {
      if (p.fabric.includes("Mulberry")) set.add("Pure Mulberry Silk");
      else if (p.fabric.includes("Katan")) set.add("Katan Silk");
      else if (p.fabric.includes("Soft Silk")) set.add("Soft Silk");
      else if (p.fabric.includes("Tussar")) set.add("Wild Tussar Silk");
      else if (p.fabric.includes("Cotton")) set.add("Pure Handloom Cotton");
      else if (p.fabric.includes("Linen")) set.add("Organic Linen");
      else if (p.fabric.includes("Organza")) set.add("Silk Organza");
      else set.add("Silk Blend");
    });
    return Array.from(set);
  }, []);

  const availableColors = useMemo(() => {
    return [
      { name: "Crimson Maroon", hex: "#201355" },
      { name: "Emerald Green", hex: "#1B4332" },
      { name: "Scarlet Red", hex: "#8B0000" },
      { name: "Midnight Blue", hex: "#1B2A4A" },
      { name: "Rani Pink", hex: "#C2185B" },
      { name: "Plum Violet", hex: "#4A154B" },
      { name: "Champagne Gold", hex: "#FCE762" },
      { name: "Natural Ecru", hex: "#C2A684" },
      { name: "Haldi Yellow", hex: "#FCE762" },
      { name: "Ivory Cream", hex: "#FFFDED" }
    ];
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((product) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.fabric.toLowerCase().includes(q) ||
          product.color.toLowerCase().includes(q) ||
          product.loomOrigin.toLowerCase().includes(q) ||
          product.sku.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      // Category
      if (selectedCategories.length > 0) {
        if (!selectedCategories.includes(product.category) && !selectedCategories.includes(product.categorySlug)) {
          return false;
        }
      }

      // Occasion
      if (selectedOccasions.length > 0) {
        const hasOccasion = product.occasion.some(
          (occ) => selectedOccasions.includes(occ) || selectedOccasions.includes(occ.toLowerCase())
        );
        if (!hasOccasion) return false;
      }

      // Fabric
      if (selectedFabrics.length > 0) {
        const matchesFabric = selectedFabrics.some((f) =>
          product.fabric.toLowerCase().includes(f.toLowerCase().replace("pure ", ""))
        );
        if (!matchesFabric) return false;
      }

      // Color
      if (selectedColors.length > 0) {
        const matchesColor = selectedColors.some((c) =>
          product.color.toLowerCase().includes(c.toLowerCase().split(" ")[0])
        );
        if (!matchesColor) return false;
      }

      // Price
      if (product.price > maxPrice) return false;

      // In Stock
      if (inStockOnly && !product.inStock) return false;

      // Silk Mark
      if (silkMarkOnly && !product.silkMarkCertified) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sortBy === "rating") return b.rating - a.rating;
      // Default: featured
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    searchQuery,
    selectedCategories,
    selectedOccasions,
    selectedFabrics,
    selectedColors,
    maxPrice,
    inStockOnly,
    silkMarkOnly,
    sortBy
  ]);

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedOccasions([]);
    setSelectedFabrics([]);
    setSelectedColors([]);
    setMaxPrice(60000);
    setInStockOnly(false);
    setSilkMarkOnly(false);
    setSearchQuery("");
    setSortBy("featured");
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedFabrics.length > 0 ||
    selectedColors.length > 0 ||
    maxPrice < 60000 ||
    inStockOnly ||
    silkMarkOnly ||
    searchQuery.trim() !== "";

  return (
    <div className="bg-[#FFFDF7] min-h-screen pb-20">
      {/* Page Header Banner */}
      <div className="bg-[#FEF9C3] border-b border-[#FCE762]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6D28D9] flex items-center justify-center gap-2">
            <span className="text-[#FFB17A]">✦</span>
            <span>The Handwoven Treasury</span>
            <span className="text-[#FFB17A]">✦</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B0764]">
            All Silk Sarees & Royal Weaves
          </h1>
          <p className="text-sm text-[#3B0764]/75 max-w-xl mx-auto font-light leading-relaxed">
            Discover {PRODUCTS_DATA.length} certified masterpieces woven on traditional pit looms across Kanchipuram, Varanasi, Chanderi, and Bengal clusters.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Control Bar: Search, Filters trigger, Sort, and Grid Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#FCE762]/20">
          
          {/* Left: Filter Toggle for Mobile & Products Count */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-white border border-[#FCE762] px-3.5 py-2 rounded text-xs font-semibold text-[#3B0764] shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#FCE762]" />
              <span>Filters {hasActiveFilters && "•"}</span>
            </button>

            <span className="text-xs font-medium text-[#3B0764]/70">
              Showing <strong className="text-[#3B0764]">{filteredProducts.length}</strong> of {PRODUCTS_DATA.length} Heirlooms
            </span>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#3B0764] hover:underline flex items-center gap-1 font-semibold ml-2"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All</span>
              </button>
            )}
          </div>

          {/* Right: Search, Sorting and View Mode */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search Box */}
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#FCE762] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search in catalogue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2 bg-white border border-[#FCE762]/50 rounded focus:outline-none focus:border-[#6D28D9]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#3B0764]/50 hover:text-[#3B0764]"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#3B0764]/70 hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-[#FCE762]/50 text-xs text-[#3B0764] rounded px-3 py-2 focus:outline-none focus:border-[#6D28D9] font-medium cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">New Arrivals First</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Grid Column Switcher (Desktop) */}
            <div className="hidden lg:flex items-center gap-1 border border-[#FCE762]/40 bg-white p-1 rounded">
              <button
                onClick={() => setGridColumns(3)}
                className={`p-1 rounded transition-colors ${
                  gridColumns === 3 ? "bg-[#6D28D9] text-white" : "text-[#3B0764]/60 hover:text-[#3B0764]"
                }`}
                title="3 Columns Grid"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridColumns(4)}
                className={`p-1 rounded transition-colors ${
                  gridColumns === 4 ? "bg-[#6D28D9] text-white" : "text-[#3B0764]/60 hover:text-[#3B0764]"
                }`}
                title="4 Columns Grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Pills Bar */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap py-4 border-b border-[#FCE762]/15">
            <span className="text-[11px] font-semibold text-[#3B0764] uppercase tracking-wider">
              Active Filters:
            </span>

            {selectedCategories.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1 text-xs bg-white border border-[#FCE762] text-[#3B0764] px-2.5 py-0.5 rounded-full"
              >
                <span>{c}</span>
                <button
                  onClick={() => setSelectedCategories((prev) => prev.filter((i) => i !== c))}
                  className="hover:text-black"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            {selectedOccasions.map((o) => (
              <span
                key={o}
                className="inline-flex items-center gap-1 text-xs bg-white border border-[#FCE762] text-[#3B0764] px-2.5 py-0.5 rounded-full"
              >
                <span>{o}</span>
                <button
                  onClick={() => setSelectedOccasions((prev) => prev.filter((i) => i !== o))}
                  className="hover:text-black"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            {selectedFabrics.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1 text-xs bg-white border border-[#FCE762] text-[#3B0764] px-2.5 py-0.5 rounded-full"
              >
                <span>{f}</span>
                <button
                  onClick={() => setSelectedFabrics((prev) => prev.filter((i) => i !== f))}
                  className="hover:text-black"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            {silkMarkOnly && (
              <span className="inline-flex items-center gap-1 text-xs bg-[#6D28D9] text-white px-2.5 py-0.5 rounded-full">
                <span>Silk Mark Only</span>
                <button onClick={() => setSilkMarkOnly(false)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Main Layout: Sidebar Filters + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
          
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block space-y-6 pr-4 border-r border-[#FCE762]/20">
            {/* Silk Mark Quick Toggle */}
            <div className="p-3.5 bg-white rounded border border-[#FCE762]/40 shadow-sm space-y-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#3B0764]">
                <input
                  type="checkbox"
                  checked={silkMarkOnly}
                  onChange={(e) => setSilkMarkOnly(e.target.checked)}
                  className="rounded text-[#3B0764] focus:ring-[#FCE762]"
                />
                <ShieldCheck className="w-4 h-4 text-[#FCE762]" />
                <span>Silk Mark Certified Only</span>
              </label>
              <p className="text-[10px] text-[#3B0764]/60 pl-6">
                Filters for tested 100% pure mulberry and wild natural silks.
              </p>
            </div>

            {/* In Stock Only */}
            <div className="flex items-center justify-between text-xs font-medium text-[#3B0764]">
              <span>In-Stock Ready to Ship</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded text-[#3B0764] focus:ring-[#FCE762]"
              />
            </div>

            {/* Price Filter Slider */}
            <div className="space-y-2 pt-2 border-t border-[#FCE762]/20">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-[#3B0764] uppercase tracking-wider">
                  Price Limit
                </span>
                <span className="font-bold text-[#3B0764]">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="4000"
                max="60000"
                step="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#201355] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#3B0764]/60">
                <span>₹4,000</span>
                <span>₹60,000</span>
              </div>
            </div>

            {/* Categories Filter */}
            <div className="space-y-2.5 pt-4 border-t border-[#FCE762]/20">
              <h4 className="font-serif text-sm font-bold text-[#3B0764] uppercase tracking-wider">
                Saree Categories
              </h4>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {CATEGORIES_DATA.map((cat) => (
                  <label
                    key={cat.id}
                    className="flex items-center justify-between text-xs text-[#3B0764] hover:text-[#3B0764] cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories((prev) => [...prev, cat.name]);
                          } else {
                            setSelectedCategories((prev) => prev.filter((i) => i !== cat.name));
                          }
                        }}
                        className="rounded text-[#3B0764] focus:ring-[#FCE762]"
                      />
                      <span>{cat.name}</span>
                    </div>
                    <span className="text-[10px] text-[#3B0764]/50">({cat.itemCount})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Occasions Filter */}
            <div className="space-y-2.5 pt-4 border-t border-[#FCE762]/20">
              <h4 className="font-serif text-sm font-bold text-[#3B0764] uppercase tracking-wider">
                Occasions
              </h4>
              <div className="space-y-1.5">
                {OCCASIONS_DATA.map((occ) => (
                  <label
                    key={occ.id}
                    className="flex items-center justify-between text-xs text-[#3B0764] hover:text-[#3B0764] cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedOccasions.includes(occ.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedOccasions((prev) => [...prev, occ.name]);
                          } else {
                            setSelectedOccasions((prev) => prev.filter((i) => i !== occ.name));
                          }
                        }}
                        className="rounded text-[#3B0764] focus:ring-[#FCE762]"
                      />
                      <span>{occ.name}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Fabric Filter */}
            <div className="space-y-2.5 pt-4 border-t border-[#FCE762]/20">
              <h4 className="font-serif text-sm font-bold text-[#3B0764] uppercase tracking-wider">
                Fabric Weaves
              </h4>
              <div className="space-y-1.5">
                {availableFabrics.map((fabric) => (
                  <label
                    key={fabric}
                    className="flex items-center gap-2 text-xs text-[#3B0764] hover:text-[#3B0764] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFabrics.includes(fabric)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedFabrics((prev) => [...prev, fabric]);
                        } else {
                          setSelectedFabrics((prev) => prev.filter((i) => i !== fabric));
                        }
                      }}
                      className="rounded text-[#3B0764] focus:ring-[#FCE762]"
                    />
                    <span>{fabric}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Swatches */}
            <div className="space-y-2.5 pt-4 border-t border-[#FCE762]/20">
              <h4 className="font-serif text-sm font-bold text-[#3B0764] uppercase tracking-wider">
                Auspicious Palette
              </h4>
              <div className="grid grid-cols-5 gap-2">
                {availableColors.map((color) => {
                  const isSelected = selectedColors.includes(color.name);
                  return (
                    <button
                      key={color.name}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedColors((prev) => prev.filter((c) => c !== color.name));
                        } else {
                          setSelectedColors((prev) => [...prev, color.name]);
                        }
                      }}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        isSelected
                          ? "border-[#6D28D9] scale-110 shadow-md ring-2 ring-[#FCE762]"
                          : "border-black/20 hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-white p-12 rounded border border-[#FCE762]/30 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FEF9C3] border border-[#FCE762] mx-auto flex items-center justify-center text-[#3B0764]">
                  <RotateCcw className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#3B0764]">
                  No matching sarees found
                </h3>
                <p className="text-xs text-[#3B0764]/70 max-w-sm mx-auto">
                  Try widening your price range or clearing active filters to view our full collection of handloom heirlooms.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-[#6D28D9] hover:bg-[#7C3AED] text-white text-xs uppercase font-semibold px-6 py-2.5 rounded border border-[#FCE762] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-2 ${
                  gridColumns === 3 ? "md:grid-cols-3" : "md:grid-cols-3 xl:grid-cols-4"
                } gap-4 sm:gap-6`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-[#FFFDF7] h-full shadow-2xl flex flex-col z-10 p-5 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#FCE762]/30">
              <h3 className="font-serif text-lg font-bold text-[#3B0764]">Filter Sarees</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 hover:bg-[#FEF9C3] rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Filter Controls */}
            <div className="space-y-6 pt-4 flex-1">
              {/* Silk Mark Toggle */}
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#3B0764]">
                <input
                  type="checkbox"
                  checked={silkMarkOnly}
                  onChange={(e) => setSilkMarkOnly(e.target.checked)}
                  className="rounded text-[#3B0764]"
                />
                <ShieldCheck className="w-4 h-4 text-[#FCE762]" />
                <span>Silk Mark Certified Only</span>
              </label>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#3B0764]">Max Price</span>
                  <span className="font-bold text-[#3B0764]">{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="4000"
                  max="60000"
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#201355]"
                />
              </div>

              {/* Categories */}
              <div>
                <h4 className="font-serif text-sm font-bold text-[#3B0764] mb-2">Categories</h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {CATEGORIES_DATA.map((cat) => (
                    <label
                      key={cat.id}
                      className="flex items-center justify-between text-xs text-[#3B0764]"
                    >
                      <span>{cat.name}</span>
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories((prev) => [...prev, cat.name]);
                          } else {
                            setSelectedCategories((prev) => prev.filter((i) => i !== cat.name));
                          }
                        }}
                        className="rounded text-[#3B0764]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#FCE762]/30 flex gap-2">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 border border-[#FCE762] rounded text-xs font-semibold text-[#3B0764]"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-[#6D28D9] text-white rounded text-xs font-semibold"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
