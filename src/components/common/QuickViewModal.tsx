import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "../../types";
import { useCurrency } from "../../context/CurrencyContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { X, Star, ShoppingBag, Heart, ShieldCheck, Check, ArrowRight } from "lucide-react";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) return null;

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative bg-[#FFFDF5] rounded-sm border-2 border-[#FCE762] shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto z-10 animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 text-[#1C1917] hover:text-[#1C1917] hover:bg-[#FEF9C3] rounded-full transition-colors z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Gallery Column */}
          <div className="space-y-3">
            <div className="aspect-[3/4] bg-[#FEF9C3] rounded overflow-hidden border border-[#FCE762]/30">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-20 flex-shrink-0 rounded overflow-hidden border-2 transition-all ${
                    selectedImageIndex === idx
                      ? "border-[#CA8A04] ring-1 ring-[#FCE762]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div className="flex flex-col justify-between">
            <div className="space-y-3">
              {/* Badges & SKU */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                  {product.category}
                </span>
                <span className="text-[11px] text-[#1C1917]/60 font-mono">
                  SKU: {product.sku}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-bold text-[#1C1917] leading-tight">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center text-[#FCE762]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-current"
                          : "text-[#FCE762]/30"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#1C1917]">
                  {product.rating} ({product.reviewCount} connoisseur reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 py-1">
                <span className="font-serif text-3xl font-bold text-[#1C1917]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-[#1C1917]/50 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="bg-[#FCE762]/20 text-[#1C1917] text-xs font-bold px-2 py-0.5 rounded">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>

              {/* Silk Mark Assurance */}
              {product.silkMarkCertified && (
                <div className="flex items-center gap-2 p-2 bg-[#FEF9C3] rounded border border-[#FCE762]/40 text-xs text-[#1C1917]">
                  <ShieldCheck className="w-4 h-4 text-[#FCE762] flex-shrink-0" />
                  <span>
                    <strong>100% Pure Silk Mark Certified</strong> · Tested Weave
                  </span>
                </div>
              )}

              {/* Specs Highlights */}
              <div className="space-y-1.5 text-xs text-[#1C1917]/80 border-t border-b border-[#FCE762]/20 py-3">
                <p>
                  <strong className="text-[#1C1917]">Fabric:</strong> {product.fabric}
                </p>
                <p>
                  <strong className="text-[#1C1917]">Zari:</strong> {product.zariType}
                </p>
                <p>
                  <strong className="text-[#1C1917]">Origin:</strong> {product.loomOrigin}
                </p>
                <p>
                  <strong className="text-[#1C1917]">Blouse:</strong> {product.blousePiece}
                </p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs font-semibold text-[#1C1917] uppercase tracking-wider">
                  Quantity:
                </span>
                <div className="flex items-center border border-[#FCE762] rounded">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-2.5 py-1 text-sm hover:bg-[#FEF9C3] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    className="px-2.5 py-1 text-sm hover:bg-[#FEF9C3] transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-[#1C1917]/60">
                  {product.stockCount} sarees left in stock
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 space-y-2.5">
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#CA8A04] hover:bg-[#B45309] text-[#FFFDF5] py-2.5 px-4 rounded font-semibold text-sm flex items-center justify-center gap-2 border border-[#FCE762] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 text-[#FCE762]" />
                  <span>Add to Shopping Bag</span>
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded border transition-colors ${
                    isLiked
                      ? "bg-[#CA8A04] border-[#CA8A04] text-[#FFFDF5]"
                      : "border-[#FCE762] text-[#1C1917] hover:bg-[#FEF9C3]"
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current text-[#FCE762]" : ""}`} />
                </button>
              </div>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="w-full py-2 text-center text-xs font-semibold text-[#1C1917] hover:text-[#CA8A04] flex items-center justify-center gap-1 uppercase tracking-wider"
              >
                <span>View Full Artisan Details & Draping Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
