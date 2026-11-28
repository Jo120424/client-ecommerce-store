import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "../../types";
import { useCurrency } from "../../context/CurrencyContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { Heart, Eye, ShoppingBag, Star, ShieldCheck, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isLiked = isInWishlist(product.id);
  const primaryImage = product.images[0];
  const hoverImage = product.images[1] || primaryImage;

  return (
    <div
      className="group bg-white rounded-sm border-2 border-[#FCE762]/60 hover:border-[#6D28D9] transition-all duration-300 flex flex-col overflow-hidden hover:shadow-2xl relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with Hover Swap & Badges */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FEF9C3]/50">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={isHovered ? hoverImage : primaryImage}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.silkMarkCertified && (
            <span className="inline-flex items-center gap-1 bg-[#6D28D9] text-[#FFFDF7] text-[10px] font-bold px-2 py-0.5 rounded tracking-wider shadow">
              <ShieldCheck className="w-3 h-3 text-[#FCE762]" />
              SILK MARK
            </span>
          )}

          {product.discountPercentage && product.discountPercentage > 0 && (
            <span className="inline-flex items-center bg-[#FCE762] text-[#3B0764] text-[10px] font-black px-2 py-0.5 rounded tracking-wide shadow-md border border-[#EAB308]">
              {product.discountPercentage}% OFF
            </span>
          )}

          {product.stockCount <= 2 && product.inStock && (
            <span className="inline-flex items-center bg-[#7C3AED] text-[#FFFDF7] text-[10px] font-semibold px-2 py-0.5 rounded tracking-wide shadow">
              Only {product.stockCount} left
            </span>
          )}
        </div>

        {/* Top Right: Wishlist Heart */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 shadow ${
            isLiked
              ? "bg-[#6D28D9] text-[#FFFDF7]"
              : "bg-white/80 hover:bg-white text-[#3B0764] hover:text-[#3B0764]"
          }`}
          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
          title={isLiked ? "Remove from wishlist" : "Save to wishlist"}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current text-[#FCE762]" : ""}`} />
        </button>

        {/* Bottom Quick Actions (Reveals on Hover) */}
        <div
          className={`absolute bottom-3 inset-x-3 flex items-center gap-2 transition-all duration-300 z-10 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 bg-white/95 hover:bg-white text-[#3B0764] hover:text-[#3B0764] text-xs font-semibold py-2 px-3 rounded shadow flex items-center justify-center gap-1.5 border border-[#FCE762]/40 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-[#FCE762]" />
              <span>Quick View</span>
            </button>
          )}

          <button
            onClick={() => addToCart(product, 1)}
            className="flex-1 bg-[#6D28D9] hover:bg-[#7C3AED] text-[#FFFDF7] text-xs font-semibold py-2 px-3 rounded shadow flex items-center justify-center gap-1.5 transition-colors border border-[#FCE762]"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#FCE762]" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Origin */}
          <div className="flex items-center justify-between text-[11px] text-[#3B0764] font-medium tracking-wider uppercase mb-1">
            <span>{product.category}</span>
            <span className="text-[#FCE762] font-normal text-[10px]">{product.loomOrigin}</span>
          </div>

          {/* Product Name */}
          <Link
            to={`/product/${product.id}`}
            className="font-serif text-base font-semibold text-[#3B0764] hover:text-[#3B0764] transition-colors line-clamp-1"
            title={product.name}
          >
            {product.name}
          </Link>

          {/* Subtitle / Fabric info */}
          <p className="text-xs text-[#3B0764]/70 line-clamp-1 mt-0.5">
            {product.subtitle}
          </p>
        </div>

        {/* Pricing & Ratings */}
        <div className="mt-3 pt-2.5 border-t border-[#FCE762]/20 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-[#3B0764]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#3B0764]/50 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 text-xs text-[#3B0764]/80">
            <Star className="w-3.5 h-3.5 fill-[#FCE762] text-[#FCE762]" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-[10px] text-[#3B0764]/50">({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
