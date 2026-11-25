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
        <div className="w-20 h-20 rounded-full bg-[#F4ECE0] border-2 border-[#C5A059] mx-auto flex items-center justify-center text-[#6B1724]">
          <Heart className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold text-[#6B1724]">
            Your Wishlist is Empty
          </h2>
          <p className="text-sm text-[#2A221E]/70 max-w-md mx-auto font-light leading-relaxed">
            Preserve your cherished weaves for upcoming muhurthams, family weddings, and festive seasons by clicking the heart icon on any saree.
          </p>
        </div>
        <div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] px-8 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#C5A059] shadow-lg transition-colors"
          >
            <span>Discover Heirlooms</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059]" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-[#F4ECE0] border-b border-[#C5A059]/30 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1724]">
              My Saved Heirlooms ({wishlist.length})
            </h1>
            <p className="text-xs text-[#2A221E]/70 mt-1">
              Your personal curation of handwoven pure silk sarees.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleMoveAllToBag}
              className="inline-flex items-center gap-2 bg-[#6B1724] hover:bg-[#821F35] text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider border border-[#C5A059] shadow transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
              <span>Move All to Bag</span>
            </button>
            <button
              onClick={clearWishlist}
              className="text-xs text-[#6B1724] hover:underline font-semibold"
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
              className="bg-white rounded border border-[#C5A059]/30 hover:border-[#6B1724] transition-all shadow-sm hover:shadow-lg flex flex-col overflow-hidden relative group"
            >
              {/* Image */}
              <div className="aspect-[3/4] relative bg-[#F4ECE0] overflow-hidden">
                <Link to={`/product/${product.id}`} className="block w-full h-full">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 hover:bg-white text-[#6B1724] shadow"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {product.silkMarkCertified && (
                  <span className="absolute top-2.5 left-2.5 bg-[#6B1724] text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow">
                    Silk Mark
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#6B1724] tracking-wider mb-0.5">
                    {product.category}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="font-serif text-sm font-bold text-[#2A221E] hover:text-[#6B1724] line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-[#2A221E]/60 line-clamp-1 mt-0.5">
                    {product.fabric}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#C5A059]/20 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-base font-bold text-[#6B1724]">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-[#2A221E]/60">
                      ★ {product.rating}
                    </span>
                  </div>

                  <button
                    onClick={() => moveToCart(product)}
                    className="w-full bg-[#6B1724] hover:bg-[#821F35] text-white py-2 rounded text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#C5A059] transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#C5A059]" />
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
