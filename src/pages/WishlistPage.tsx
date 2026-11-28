import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useCurrency } from "../context/CurrencyContext";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Star,
  Sparkles
} from "lucide-react";

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, clearWishlist, moveToCart } = useWishlist();
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();

  const handleMoveAllToBag = () => {
    wishlist.forEach((item) => {
      addToCart(item.product, 1);
    });
    clearWishlist();
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#FEF9C3] border-2 border-[#FCE762] mx-auto flex items-center justify-center text-[#1C1917]">
          <Heart className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
            Your Wishlist is Empty
          </h2>
          <p className="text-sm text-[#1C1917]/70 max-w-md mx-auto font-light leading-relaxed">
            Preserve your cherished weaves for upcoming muhurthams, family weddings, and festive seasons by clicking the heart icon on any saree.
          </p>
        </div>
        <div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#CA8A04] hover:bg-[#B45309] text-[#FFFDF5] px-8 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] shadow-lg transition-colors"
          >
            <span>Discover Heirlooms</span>
            <ArrowRight className="w-4 h-4 text-[#FCE762]" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF5] min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-[#FEF9C3] border-b border-[#FCE762]/30 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
              My Saved Heirlooms ({wishlist.length})
            </h1>
            <p className="text-xs text-[#1C1917]/70 mt-1">
              Your personal curation of handwoven pure silk sarees.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleMoveAllToBag}
              className="inline-flex items-center gap-2 bg-[#CA8A04] hover:bg-[#B45309] text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider border border-[#FCE762] shadow transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#FCE762]" />
              <span>Move All to Bag</span>
            </button>
            <button
              onClick={clearWishlist}
              className="text-xs text-[#1C1917] hover:underline font-semibold"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Wishlist Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map(({ product }) => (
            <div
              key={product.id}
              className="bg-white rounded border border-[#FCE762]/30 hover:border-[#CA8A04] transition-all shadow-sm hover:shadow-lg flex flex-col overflow-hidden relative group"
            >
              {/* Image */}
              <div className="aspect-[3/4] relative bg-[#FEF9C3] overflow-hidden">
                <Link to={`/product/${product.id}`} className="block w-full h-full">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 hover:bg-white text-[#1C1917] shadow"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {product.silkMarkCertified && (
                  <span className="absolute top-2.5 left-2.5 bg-[#CA8A04] text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow">
                    Silk Mark
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#1C1917] tracking-wider mb-0.5">
                    {product.category}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="font-serif text-sm font-bold text-[#1C1917] hover:text-[#1C1917] line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-[#1C1917]/60 line-clamp-1 mt-0.5">
                    {product.fabric}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#FCE762]/20 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-base font-bold text-[#1C1917]">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-[#1C1917]/60">
                      ★ {product.rating}
                    </span>
                  </div>

                  <button
                    onClick={() => moveToCart(product)}
                    className="w-full bg-[#CA8A04] hover:bg-[#B45309] text-white py-2 rounded text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#FCE762] transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#FCE762]" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
