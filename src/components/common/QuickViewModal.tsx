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
      <div className="relative bg-[#FAF7F2] rounded-sm border-2 border-[#C5A059] shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto z-10 animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 text-[#2A221E] hover:text-[#6B1724] hover:bg-[#F4ECE0] rounded-full transition-colors z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Gallery Column */}
          <div className="space-y-3">
            <div className="aspect-[3/4] bg-[#F4ECE0] rounded overflow-hidden border border-[#C5A059]/30">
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
                      ? "border-[#6B1724] ring-1 ring-[#C5A059]"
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
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B1724]">
                  {product.category}
                </span>
                <span className="text-[11px] text-[#2A221E]/60 font-mono">
                  SKU: {product.sku}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-bold text-[#2A221E] leading-tight">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center text-[#C5A059]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-current"
                          : "text-[#C5A059]/30"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#2A221E]">
                  {product.rating} ({product.reviewCount} connoisseur reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 py-1">
                <span className="font-serif text-3xl font-bold text-[#6B1724]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-[#2A221E]/50 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="bg-[#C5A059]/20 text-[#6B1724] text-xs font-bold px-2 py-0.5 rounded">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>

              {/* Silk Mark Assurance */}
              {product.silkMarkCertified && (
                <div className="flex items-center gap-2 p-2 bg-[#F4ECE0] rounded border border-[#C5A059]/40 text-xs text-[#2A221E]">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>
                    <strong>100% Pure Silk Mark Certified</strong> · Tested Weave
                  </span>
                </div>
              )}

              {/* Specs Highlights */}
              <div className="space-y-1.5 text-xs text-[#2A221E]/80 border-t border-b border-[#C5A059]/20 py-3">
                <p>
                  <strong className="text-[#6B1724]">Fabric:</strong> {product.fabric}
                </p>
                <p>
                  <strong className="text-[#6B1724]">Zari:</strong> {product.zariType}
                </p>
                <p>
                  <strong className="text-[#6B1724]">Origin:</strong> {product.loomOrigin}
                </p>
                <p>
                  <strong className="text-[#6B1724]">Blouse:</strong> {product.blousePiece}
                </p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs font-semibold text-[#2A221E] uppercase tracking-wider">
                  Quantity:
                </span>
                <div className="flex items-center border border-[#C5A059] rounded">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-2.5 py-1 text-sm hover:bg-[#F4ECE0] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    className="px-2.5 py-1 text-sm hover:bg-[#F4ECE0] transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-[#2A221E]/60">
                  {product.stockCount} sarees left in stock
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 space-y-2.5">
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] py-2.5 px-4 rounded font-semibold text-sm flex items-center justify-center gap-2 border border-[#C5A059] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                  <span>Add to Shopping Bag</span>
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded border transition-colors ${
                    isLiked
                      ? "bg-[#6B1724] border-[#6B1724] text-[#FAF7F2]"
                      : "border-[#C5A059] text-[#2A221E] hover:bg-[#F4ECE0]"
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current text-[#C5A059]" : ""}`} />
                </button>
              </div>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="w-full py-2 text-center text-xs font-semibold text-[#6B1724] hover:text-[#821F35] flex items-center justify-center gap-1 uppercase tracking-wider"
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
