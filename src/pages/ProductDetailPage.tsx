import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { PRODUCTS_DATA } from "../data/products";
import { ProductCard } from "../components/common/ProductCard";
import { Product } from "../types";
import { useCurrency } from "../context/CurrencyContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { BRAND_CONFIG } from "../config/brand";
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Star,
  ChevronRight,
  Truck,
  RotateCcw,
  Sparkles,
  Scissors,
  Check,
  MapPin,
  Maximize2,
  X,
  Share2
} from "lucide-react";

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = PRODUCTS_DATA.find((p) => p.id === id || p.slug === id);

  // States
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [blouseOption, setBlouseOption] = useState<"unstitched" | "custom-stitched">("unstitched");
  const [pincode, setPincode] = useState("");
  const [deliveryEstimate, setDeliveryEstimate] = useState<string | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<string>("details");

  // Reset scroll and state on product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSelectedImageIndex(0);
    setQuantity(1);
    setDeliveryEstimate(null);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="font-serif text-3xl font-bold text-[#3B0764]">Weave Not Found</h2>
        <p className="text-sm text-[#3B0764]/70 mt-2">The requested saree could not be located.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#6D28D9] text-white px-6 py-2.5 rounded text-xs uppercase font-semibold"
        >
          Return to Catalogue
        </Link>
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);

  // Related products (same category or shared occasions)
  const relatedProducts = PRODUCTS_DATA.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.occasion.some((o) => product.occasion.includes(o)))
  ).slice(0, 4);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      showToast("Please enter a valid 6-digit Indian PIN Code", "", "warning");
      return;
    }
    // Realistic simulation
    const days = pincode.startsWith("6") || pincode.startsWith("5") ? 2 : 4;
    const estDate = new Date();
    estDate.setDate(estDate.getDate() + days);
    const formattedDate = estDate.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "short"
    });
    setDeliveryEstimate(`Express Insured Delivery by ${formattedDate} via Blue Dart Apex`);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, blouseOption);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, blouseOption);
    navigate("/checkout");
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("Product link copied to clipboard!", product.name);
  };

  return (
    <div className="bg-[#FFFDF7] min-h-screen pb-24">
      {/* Breadcrumb Navigation */}
      <div className="bg-[#FEF9C3] border-b border-[#FCE762]/25 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs text-[#3B0764]/70">
          <Link to="/" className="hover:text-[#3B0764]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#FCE762]" />
          <Link to="/shop" className="hover:text-[#3B0764]">Sarees</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#FCE762]" />
          <Link to={`/category/${product.categorySlug}`} className="hover:text-[#3B0764]">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#FCE762]" />
          <span className="text-[#3B0764] font-medium truncate max-w-xs sm:max-w-md">
            {product.name}
          </span>
        </div>
      </div>

      {/* Main Product Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Multi-Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Large Image */}
            <div className="relative aspect-[3/4] bg-[#FEF9C3] rounded-sm overflow-hidden border border-[#FCE762]/40 group shadow-lg">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-top cursor-zoom-in transition-transform duration-700 group-hover:scale-105"
                onClick={() => setLightboxOpen(true)}
              />

              {/* Silk Mark Seal in Corner */}
              {product.silkMarkCertified && (
                <div className="absolute top-4 left-4 bg-[#6D28D9] text-[#FFFDF7] text-xs font-semibold px-3 py-1 rounded shadow-lg flex items-center gap-1.5 border border-[#FCE762]">
                  <ShieldCheck className="w-4 h-4 text-[#FCE762]" />
                  <span>100% PURE SILK MARK</span>
                </div>
              )}

              {/* Lightbox / Zoom Hint Trigger */}
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-[#3B0764] p-2.5 rounded-full shadow border border-[#FCE762]/40 transition-colors"
                title="Open Fullscreen Lightbox"
                aria-label="Fullscreen zoom view"
              >
                <Maximize2 className="w-4 h-4 text-[#3B0764]" />
              </button>
            </div>

            {/* Thumbnail Selector Rail */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`aspect-[3/4] rounded overflow-hidden border-2 transition-all ${
                    selectedImageIndex === idx
                      ? "border-[#6D28D9] ring-2 ring-[#FCE762]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Artisan Weaver Trust Card */}
            <div className="p-4 bg-[#FEF9C3] rounded border border-[#FCE762]/30 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#3B0764] font-semibold">
                <Sparkles className="w-4 h-4 text-[#FCE762]" />
                <span>Artisan Pit Loom Traceability</span>
              </div>
              <p className="text-[#3B0764]/80 leading-relaxed font-light">
                {product.craftStory}
              </p>
              <div className="pt-1 flex items-center justify-between text-[11px] text-[#3B0764] font-medium border-t border-[#FCE762]/20">
                <span>Loom Cluster: {product.loomOrigin}</span>
                <span>Weaving Duration: {product.weaveDuration}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Details & Purchase Actions */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Header info */}
            <div className="space-y-2 border-b border-[#FCE762]/25 pb-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-widest text-[#3B0764]">
                  {product.category}
                </span>
                <span className="text-xs text-[#3B0764]/60 font-mono">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3B0764] leading-tight">
                {product.name}
              </h1>

              <p className="text-sm text-[#3B0764]/75 font-light">
                {product.subtitle}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center text-[#FCE762]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? "fill-current" : "text-[#FCE762]/30"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#3B0764]">
                  {product.rating} · ({product.reviewCount} certified customer reviews)
                </span>
                <button
                  onClick={handleShare}
                  className="ml-auto text-xs text-[#3B0764] hover:underline flex items-center gap-1"
                  title="Share Saree"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#3B0764]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-base text-[#3B0764]/50 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="bg-[#FCE762] text-[#3B0764] text-xs font-black px-2.5 py-0.5 rounded border border-[#EAB308] shadow-sm">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#3B0764]/60">
                Inclusive of all taxes & complimentary insured doorstep delivery across India.
              </p>
            </div>

            {/* Availability Status */}
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-emerald-800">
                In Stock & Hand-Inspected ({product.stockCount} heirlooms left)
              </span>
            </div>

            {/* Blouse Stitching Option Selector */}
            <div className="space-y-2 p-3.5 bg-white rounded border border-[#FCE762]/40">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#3B0764] uppercase tracking-wider flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5 text-[#FCE762]" />
                  Blouse Piece Configuration:
                </span>
                <span className="text-[11px] text-[#3B0764]/70 font-medium">Included: 85 cm unstitched</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setBlouseOption("unstitched")}
                  className={`p-2.5 rounded border text-left text-xs transition-all ${
                    blouseOption === "unstitched"
                      ? "border-[#6D28D9] bg-[#6D28D9]/5 font-semibold text-[#3B0764]"
                      : "border-gray-200 text-[#3B0764] hover:border-[#FCE762]"
                  }`}
                >
                  <p className="font-bold">Unstitched Fabric</p>
                  <p className="text-[10px] text-[#3B0764]/70 mt-0.5">Complementary in Box</p>
                </button>
                <button
                  type="button"
                  onClick={() => setBlouseOption("custom-stitched")}
                  className={`p-2.5 rounded border text-left text-xs transition-all ${
                    blouseOption === "custom-stitched"
                      ? "border-[#6D28D9] bg-[#6D28D9]/5 font-semibold text-[#3B0764]"
                      : "border-gray-200 text-[#3B0764] hover:border-[#FCE762]"
                  }`}
                >
                  <p className="font-bold">Bespoke Tailoring</p>
                  <p className="text-[10px] text-[#3B0764]/70 mt-0.5">Stylist Calls for Measurements</p>
                </button>
              </div>
            </div>

            {/* Quantity Selector & Purchase CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-[#3B0764] uppercase tracking-wider">
                  Quantity:
                </span>
                <div className="flex items-center border border-[#FCE762] rounded bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-sm hover:bg-[#FEF9C3] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    className="px-3 py-1.5 text-sm hover:bg-[#FEF9C3] transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons: Add to Bag, Buy Now, Wishlist */}
              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#6D28D9] hover:bg-[#7C3AED] text-[#FFFDF7] py-3.5 px-4 rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border-2 border-[#FCE762] shadow-xl hover:scale-[1.02] transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-[#FCE762]" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-[#FCE762] hover:bg-[#FACC15] text-[#3B0764] py-3.5 px-4 rounded font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] transition-all border-2 border-[#EAB308]"
                >
                  <span>Buy Now</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3.5 rounded border transition-colors ${
                    isLiked
                      ? "bg-[#6D28D9] border-[#6D28D9] text-[#FFFDF7]"
                      : "border-[#FCE762] text-[#3B0764] hover:bg-white"
                  }`}
                  aria-label="Save to Wishlist"
                  title={isLiked ? "Saved in Wishlist" : "Save to Wishlist"}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current text-[#FCE762]" : ""}`} />
                </button>
              </div>
            </div>

            {/* Delivery Pincode Checker Simulation */}
            <div className="p-4 bg-white rounded border border-[#FCE762]/30 space-y-2">
              <p className="text-xs font-semibold text-[#3B0764] flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#FCE762]" />
                <span>Estimate Insured Delivery Date</span>
              </p>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 6-digit Indian PIN (e.g. 600001, 560001)..."
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  maxLength={6}
                  className="flex-1 text-xs bg-[#FFFDF7] border border-[#FCE762]/50 rounded px-3 py-2 focus:outline-none focus:border-[#6D28D9]"
                />
                <button
                  type="submit"
                  className="bg-[#6D28D9] hover:bg-[#6D28D9] text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
                >
                  Check
                </button>
              </form>
              {deliveryEstimate && (
                <p className="text-xs text-emerald-800 font-semibold pt-1 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{deliveryEstimate}</span>
                </p>
              )}
            </div>

            {/* Luxury Accordions */}
            <div className="border-t border-[#FCE762]/30 pt-4 space-y-2">
              {/* Accordion 1: Description */}
              <div className="border border-[#FCE762]/30 rounded overflow-hidden bg-white">
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === "details" ? "" : "details")
                  }
                  className="w-full p-3.5 text-left text-xs font-bold text-[#3B0764] uppercase tracking-wider flex items-center justify-between hover:bg-[#FEF9C3] transition-colors"
                >
                  <span>Artisan Details & Weave Description</span>
                  <span>{activeAccordion === "details" ? "−" : "+"}</span>
                </button>
                {activeAccordion === "details" && (
                  <div className="p-4 text-xs text-[#3B0764]/80 border-t border-[#FCE762]/20 space-y-2 font-light leading-relaxed">
                    <p>{product.description}</p>
                    <p><strong>Border Design:</strong> {product.borderType}</p>
                    <p><strong>Pallu Grandeur:</strong> {product.palluDetails}</p>
                  </div>
                )}
              </div>

              {/* Accordion 2: Specs */}
              <div className="border border-[#FCE762]/30 rounded overflow-hidden bg-white">
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === "specs" ? "" : "specs")
                  }
                  className="w-full p-3.5 text-left text-xs font-bold text-[#3B0764] uppercase tracking-wider flex items-center justify-between hover:bg-[#FEF9C3] transition-colors"
                >
                  <span>Fabric, Zari & Measurement Specs</span>
                  <span>{activeAccordion === "specs" ? "−" : "+"}</span>
                </button>
                {activeAccordion === "specs" && (
                  <div className="p-4 text-xs text-[#3B0764]/80 border-t border-[#FCE762]/20 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <p><strong>Pure Fabric:</strong> {product.fabric}</p>
                      <p><strong>Zari Grade:</strong> {product.zariType}</p>
                      <p><strong>Saree Length:</strong> {product.length}</p>
                      <p><strong>Approx Weight:</strong> {product.weight}</p>
                      <p><strong>Silk Mark ID:</strong> {BRAND_CONFIG.silkMarkId}</p>
                      <p><strong>Loom Cluster:</strong> {product.loomOrigin}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 3: Care */}
              <div className="border border-[#FCE762]/30 rounded overflow-hidden bg-white">
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === "care" ? "" : "care")
                  }
                  className="w-full p-3.5 text-left text-xs font-bold text-[#3B0764] uppercase tracking-wider flex items-center justify-between hover:bg-[#FEF9C3] transition-colors"
                >
                  <span>Silk Preservation & Care Guidelines</span>
                  <span>{activeAccordion === "care" ? "−" : "+"}</span>
                </button>
                {activeAccordion === "care" && (
                  <div className="p-4 text-xs text-[#3B0764]/80 border-t border-[#FCE762]/20 space-y-1.5 font-light leading-relaxed">
                    <p>{product.care}</p>
                    <p>• Avoid spraying perfume directly on pure zari borders.</p>
                    <p>• Wrap in clean, unbleached cotton muslin cloth.</p>
                    <p>• Change fold creases once every 4 months to prevent thread tension wear.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Related Heirlooms Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-[#FCE762]/30 space-y-8">
            <div className="text-center space-y-2">
              <p className="text-xs uppercase font-semibold tracking-[0.25em] text-[#6D28D9]">
                <span className="text-[#FFB17A]">✦</span> Complete Your Trousseau <span className="text-[#FFB17A]">✦</span>
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B0764]">
                Complementary Heirlooms You May Adore
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-black transition-colors"
            aria-label="Close fullscreen view"
          >
            <X className="w-6 h-6" />
          </button>

          <img
            src={product.images[selectedImageIndex] || product.images[0]}
            alt={product.name}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded border border-[#FCE762]/40"
          />
        </div>
      )}
    </div>
  );
};
