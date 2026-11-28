import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { BRAND_CONFIG } from "../../config/brand";
import { CATEGORIES_DATA } from "../../data/categories";
import { OCCASIONS_DATA } from "../../data/occasions";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Shield,
  Layers,
  PhoneCall
} from "lucide-react";

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [occasionDropdownOpen, setOccasionDropdownOpen] = useState(false);
  
  const location = useLocation();
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoryDropdownOpen(false);
    setOccasionDropdownOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b-2 border-[#FCE762] py-2.5"
          : "bg-white border-b-2 border-[#FCE762]/70 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#6D28D9] hover:text-[#EAB308] focus:outline-none transition-colors"
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <button
              onClick={onOpenSearch}
              className="p-2 ml-1 text-[#6D28D9] hover:text-[#EAB308] focus:outline-none transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Brand Logo & Royal Insignia */}
          <div className="flex-1 lg:flex-initial text-center lg:text-left">
            <Link to="/" className="inline-flex flex-col items-center lg:items-start group">
              <div className="flex items-center gap-2">
                <span className="text-[#EAB308] text-xl font-serif">✦</span>
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-widest text-[#6D28D9] group-hover:text-[#7C3AED] transition-colors">
                  {BRAND_CONFIG.name}
                </span>
                <span className="text-[#EAB308] text-xl font-serif">✦</span>
              </div>
              <span className="text-[10px] sm:text-xs font-sans uppercase tracking-[0.25em] text-[#EAB308] font-bold -mt-0.5">
                {BRAND_CONFIG.subName}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            <Link
              to="/"
              className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#6D28D9] relative py-1 ${
                location.pathname === "/"
                  ? "text-[#3B0764] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FCE762]"
                  : "text-[#3B0764]/85"
              }`}
            >
              Home
            </Link>

            <Link
              to="/shop"
              className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#6D28D9] relative py-1 ${
                location.pathname === "/shop"
                  ? "text-[#3B0764] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FCE762]"
                  : "text-[#3B0764]/85"
              }`}
            >
              All Sarees
            </Link>

            {/* Categories Mega Dropdown */}
            <div
              className="relative group py-2"
              onMouseEnter={() => setCategoryDropdownOpen(true)}
              onMouseLeave={() => setCategoryDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium tracking-wider uppercase text-[#3B0764]/85 group-hover:text-[#6D28D9] transition-colors"
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-[#FCE762]" />
              </button>

              {/* Dropdown Panel */}
              {categoryDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-[#FFFDF7] shadow-2xl rounded-sm border border-[#FCE762]/30 p-6 grid grid-cols-2 gap-4 animate-fade-in z-50">
                  <div className="col-span-2 pb-2 mb-2 border-b border-[#FCE762]/20 flex justify-between items-center">
                    <span className="font-serif text-base italic text-[#3B0764] font-semibold">
                      Explore Handwoven Saree Weaves
                    </span>
                    <Link
                      to="/shop"
                      className="text-xs uppercase tracking-wider text-[#FCE762] hover:underline font-semibold"
                    >
                      View All 8 Categories &rarr;
                    </Link>
                  </div>
                  {CATEGORIES_DATA.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      className="flex items-center gap-3 p-2 rounded hover:bg-[#FEF9C3] transition-colors group/cat"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-12 h-12 object-cover rounded border border-[#FCE762]/30"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#3B0764] group-hover/cat:text-[#3B0764] transition-colors">
                          {cat.name}
                        </p>
                        <p className="text-xs text-[#3B0764]/70 line-clamp-1">
                          {cat.subtitle}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Shop by Occasion Dropdown */}
            <div
              className="relative group py-2"
              onMouseEnter={() => setOccasionDropdownOpen(true)}
              onMouseLeave={() => setOccasionDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium tracking-wider uppercase text-[#3B0764] group-hover:text-[#3B0764] transition-colors"
              >
                <span>Occasion</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-[#FCE762]" />
              </button>

              {occasionDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-[#FFFDF7] shadow-xl rounded-sm border border-[#FCE762]/30 py-3 animate-fade-in z-50">
                  {OCCASIONS_DATA.map((occ) => (
                    <Link
                      key={occ.id}
                      to={`/occasion/${occ.slug}`}
                      className="flex items-center justify-between px-4 py-2 hover:bg-[#FEF9C3] text-sm text-[#3B0764] hover:text-[#3B0764] transition-colors"
                    >
                      <span>{occ.name}</span>
                      <span className="text-[10px] text-[#FCE762] uppercase font-sans tracking-wide">
                        {occ.badgeText}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#3B0764] relative py-1 ${
                location.pathname === "/about"
                  ? "text-[#3B0764] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FCE762]"
                  : "text-[#3B0764]"
              }`}
            >
              Our Story
            </Link>

            <Link
              to="/silk-care"
              className="text-sm font-medium tracking-wider uppercase transition-colors hover:text-[#3B0764] text-[#3B0764]"
            >
              Silk Care
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-4 sm:space-x-5">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="hidden lg:flex items-center gap-2 text-sm text-[#3B0764] hover:text-[#3B0764] p-1.5 transition-colors group"
              title="Search Sarees"
              aria-label="Search Sarees"
            >
              <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-1.5 text-[#3B0764] hover:text-[#6D28D9] transition-colors"
              title="My Wishlist"
              aria-label={`Wishlist (${wishlistCount})`}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#7C3AED] text-[#FFFDF7] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#FFFDED]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 text-[#3B0764] hover:text-[#6D28D9] transition-colors group"
              title="Shopping Bag"
              aria-label={`Cart (${totalItemsCount})`}
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FFB17A] text-[#3B0764] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#FFFDED] animate-pulse-subtle">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Admin Portal Quick Access */}
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded bg-[#6D28D9]/10 text-[#3B0764] border border-[#6D28D9]/20 hover:bg-[#6D28D9] hover:text-[#FFFDF7] transition-colors"
              title="Admin Prototype Preview"
            >
              <Shield className="w-3.5 h-3.5 text-[#FCE762]" />
              <span>Admin Preview</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="relative w-4/5 max-w-sm bg-[#FFFDF7] h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            <div className="p-4 border-b border-[#FCE762]/20 flex items-center justify-between">
              <div>
                <span className="font-display font-bold text-lg text-[#3B0764] tracking-wider">
                  {BRAND_CONFIG.name}
                </span>
                <p className="text-[10px] text-[#FCE762] tracking-widest uppercase">
                  {BRAND_CONFIG.subName}
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#3B0764] hover:bg-[#FEF9C3] rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Links */}
            <div className="p-4 flex-1 space-y-4">
              <Link
                to="/"
                className="block text-base font-medium text-[#3B0764] hover:text-[#3B0764] py-1 border-b border-[#FCE762]/10"
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="block text-base font-medium text-[#3B0764] hover:text-[#3B0764] py-1 border-b border-[#FCE762]/10"
              >
                All Sarees Catalogue
              </Link>

              {/* Mobile Categories Accordion */}
              <div>
                <p className="text-xs uppercase font-semibold tracking-wider text-[#FCE762] mb-2">
                  Shop by Category
                </p>
                <div className="space-y-1.5 pl-2">
                  {CATEGORIES_DATA.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      className="block text-sm text-[#3B0764] hover:text-[#3B0764] py-1"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Occasions Accordion */}
              <div>
                <p className="text-xs uppercase font-semibold tracking-wider text-[#FCE762] mb-2">
                  Shop by Occasion
                </p>
                <div className="space-y-1.5 pl-2">
                  {OCCASIONS_DATA.map((occ) => (
                    <Link
                      key={occ.id}
                      to={`/occasion/${occ.slug}`}
                      className="block text-sm text-[#3B0764] hover:text-[#3B0764] py-1"
                    >
                      {occ.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#FCE762]/20 space-y-2">
                <Link
                  to="/about"
                  className="block text-sm text-[#3B0764] hover:text-[#3B0764]"
                >
                  Heritage & Brand Story
                </Link>
                <Link
                  to="/silk-care"
                  className="block text-sm text-[#3B0764] hover:text-[#3B0764]"
                >
                  Silk Care Guide
                </Link>
                <Link
                  to="/track-order"
                  className="block text-sm text-[#3B0764] hover:text-[#3B0764]"
                >
                  Track Your Order
                </Link>
                <Link
                  to="/contact"
                  className="block text-sm text-[#3B0764] hover:text-[#3B0764]"
                >
                  Boutique Concierge & Locations
                </Link>
                <Link
                  to="/admin"
                  className="block text-sm font-semibold text-[#3B0764] pt-2"
                >
                  Admin Prototype Dashboard &rarr;
                </Link>
              </div>
            </div>

            {/* Mobile Footer Contact Note */}
            <div className="p-4 bg-[#FEF9C3] border-t border-[#FCE762]/20 text-xs text-[#3B0764]/80 space-y-1">
              <p className="font-medium text-[#3B0764]">Atelier Concierge:</p>
              <p className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-[#FCE762]" />
                {BRAND_CONFIG.contact.phone}
              </p>
              <p className="text-[11px] text-[#3B0764]/60 pt-1">
                Silk Mark ID: {BRAND_CONFIG.silkMarkId}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
