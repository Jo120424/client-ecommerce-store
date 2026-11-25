import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useCurrency } from "../../context/CurrencyContext";
import {
  X,
  ShoppingBag,
  Trash2,
  Gift,
  Tag,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Truck
} from "lucide-react";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shippingFee,
    giftWrapFee,
    total,
    amountNeededForFreeShipping,
    freeShippingThreshold,
    couponCode,
    couponDetails,
    applyCoupon,
    removeCoupon,
    giftWrap,
    setGiftWrap
  } = useCart();

  const { formatPrice } = useCurrency();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState("");

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim());
      setCouponInput("");
    }
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  const freeShippingPercentage = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col z-10 animate-fade-in border-l border-[#C5A059]/40">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#C5A059]/30 flex items-center justify-between bg-[#F4ECE0]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#6B1724]" />
            <h3 className="font-serif text-lg font-bold text-[#6B1724]">
              Your Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-[#2A221E] hover:text-[#6B1724] hover:bg-white rounded transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {cart.length > 0 && (
          <div className="bg-[#6B1724]/5 px-4 py-3 border-b border-[#C5A059]/20">
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span className="flex items-center gap-1.5 text-[#6B1724]">
                <Truck className="w-3.5 h-3.5 text-[#C5A059]" />
                {amountNeededForFreeShipping > 0
                  ? `Add ${formatPrice(amountNeededForFreeShipping)} more for FREE Insured Shipping`
                  : "✨ You have qualified for FREE Express Insured Shipping!"}
              </span>
              <span className="font-semibold text-[#6B1724]">{freeShippingPercentage}%</span>
            </div>
            <div className="w-full bg-[#EAE0D0] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gold-shimmer h-full transition-all duration-500 ease-out"
                style={{ width: `${freeShippingPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F4ECE0] border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold text-[#6B1724]">
                  Your Bag is Empty
                </h4>
                <p className="text-xs text-[#2A221E]/70 mt-1 max-w-xs">
                  Discover timeless handwoven silk heirlooms and pure zari weaves crafted for your celebrations.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigate("/shop");
                }}
                className="bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold py-2.5 px-6 rounded border border-[#C5A059] transition-colors"
              >
                Explore Heirlooms
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-3.5 pb-4 border-b border-[#C5A059]/20"
              >
                {/* Thumbnail */}
                <Link
                  to={`/product/${item.product.id}`}
                  onClick={() => setIsCartOpen(false)}
                  className="w-20 h-24 flex-shrink-0 rounded overflow-hidden bg-[#F4ECE0] border border-[#C5A059]/30"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={() => setIsCartOpen(false)}
                        className="font-serif text-sm font-semibold text-[#2A221E] hover:text-[#6B1724] line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-[#2A221E]/40 hover:text-[#6B1724] p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#6B1724] font-medium">
                      {item.product.category}
                    </p>
                    <p className="text-[10px] text-[#2A221E]/60">
                      SKU: {item.product.sku}
                    </p>
                  </div>

                  {/* Quantity & Item Total */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-[#C5A059]/60 rounded bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs text-[#2A221E] hover:bg-[#F4ECE0]"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-[#2A221E] hover:bg-[#F4ECE0]"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-serif text-sm font-bold text-[#6B1724]">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions & Breakdown */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#C5A059]/30 bg-[#F4ECE0] space-y-3">
            {/* Gift Wrap Checkbox */}
            <div className="flex items-center justify-between text-xs py-1 border-b border-[#C5A059]/20">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="rounded text-[#6B1724] focus:ring-[#C5A059]"
                />
                <span className="flex items-center gap-1 text-[#2A221E]">
                  <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Royal Velvet Gift Box (+₹150)</span>
                </span>
              </label>
              {giftWrap && <span className="font-semibold text-[#6B1724]">₹150</span>}
            </div>

            {/* Coupon Code Section */}
            <div>
              {couponDetails ? (
                <div className="flex items-center justify-between bg-[#6B1724]/10 p-2 rounded border border-[#6B1724]/30 text-xs">
                  <div className="flex items-center gap-1.5 text-[#6B1724]">
                    <Tag className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span className="font-bold">{couponDetails.code}</span>
                    <span className="text-[11px]">({couponDetails.description})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-[#6B1724] hover:underline font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Coupon: try HERITAGE10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full text-xs uppercase bg-white border border-[#C5A059]/50 rounded px-2.5 py-1.5 focus:outline-none focus:border-[#6B1724]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#2A221E] hover:bg-[#6B1724] text-white text-xs px-3 py-1.5 rounded font-medium transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-1.5 text-xs text-[#2A221E]/80 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#6B1724] font-medium">
                  <span>Privilege Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              {giftWrapFee > 0 && (
                <div className="flex justify-between">
                  <span>Royal Packaging</span>
                  <span>{formatPrice(giftWrapFee)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="text-[#6B1724] font-semibold">FREE (Insured)</span>
                  ) : (
                    formatPrice(shippingFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#6B1724] pt-2 border-t border-[#C5A059]/30">
                <span className="font-serif">Grand Total</span>
                <span className="font-serif text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleProceedCheckout}
                className="w-full bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] py-3 rounded font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#C5A059] shadow-lg transition-colors"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="block text-center text-xs text-[#6B1724] hover:underline font-semibold"
              >
                View Detailed Shopping Bag Page
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
