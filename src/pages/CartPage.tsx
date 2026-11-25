import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useCurrency } from "../context/CurrencyContext";
import {
  ShoppingBag,
  Trash2,
  Gift,
  Tag,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowLeft
} from "lucide-react";

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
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
    setGiftWrap,
    giftMessage,
    setGiftMessage
  } = useCart();

  const { formatPrice } = useCurrency();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState("");

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim());
      setCouponInput("");
    }
  };

  const freeShippingPercentage = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#F4ECE0] border-2 border-[#C5A059] mx-auto flex items-center justify-center text-[#6B1724]">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold text-[#6B1724]">
            Your Shopping Bag is Currently Empty
          </h2>
          <p className="text-sm text-[#2A221E]/70 max-w-md mx-auto font-light leading-relaxed">
            Every thread woven with patience and certified Silk Mark authenticity. Explore our curated collections to select your sacred celebration saree.
          </p>
        </div>
        <div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] px-8 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#C5A059] shadow-lg transition-colors"
          >
            <span>Explore Handwoven Catalogue</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059]" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-[#F4ECE0] border-b border-[#C5A059]/30 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1724]">
              Shopping Bag & Troussau Summary
            </h1>
            <p className="text-xs text-[#2A221E]/70 mt-0.5">
              Review your handloom selections before entering demonstration checkout.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold uppercase tracking-wider text-[#6B1724] hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Free Shipping Progress Banner */}
        <div className="bg-white p-4 rounded border border-[#C5A059]/40 mb-8 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="flex items-center gap-2 text-[#6B1724]">
              <Truck className="w-4 h-4 text-[#C5A059]" />
              {amountNeededForFreeShipping > 0
                ? `Add ${formatPrice(amountNeededForFreeShipping)} more for Free Express Insured Shipping!`
                : "✨ Congratulations! You have unlocked Complimentary Express Insured Delivery across India."}
            </span>
            <span className="text-[#6B1724]">{freeShippingPercentage}%</span>
          </div>
          <div className="w-full bg-[#EAE0D0] h-2 rounded-full overflow-hidden">
            <div
              className="bg-gold-shimmer h-full transition-all duration-500 ease-out"
              style={{ width: `${freeShippingPercentage}%` }}
            />
          </div>
        </div>

        {/* 2-Column Cart Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Items Table */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded border border-[#C5A059]/30 overflow-hidden shadow-sm">
              <div className="hidden sm:grid grid-cols-12 gap-4 p-4 border-b border-[#C5A059]/20 text-xs font-semibold uppercase tracking-wider text-[#6B1724] bg-[#F4ECE0]/50">
                <span className="col-span-6">Saree Heirloom</span>
                <span className="col-span-2 text-center">Price</span>
                <span className="col-span-2 text-center">Quantity</span>
                <span className="col-span-2 text-right">Subtotal</span>
              </div>

              {/* Items List */}
              <div className="divide-y divide-[#C5A059]/15">
                {cart.map((item) => (
                  <div key={item.product.id} className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    {/* Item Info */}
                    <div className="sm:col-span-6 flex gap-4">
                      <Link
                        to={`/product/${item.product.id}`}
                        className="w-20 h-24 sm:w-24 sm:h-28 rounded overflow-hidden flex-shrink-0 bg-[#F4ECE0] border border-[#C5A059]/40"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </Link>

                      <div className="flex-1 space-y-1">
                        <span className="text-[10px] uppercase font-bold text-[#6B1724] tracking-wider">
                          {item.product.category}
                        </span>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="block font-serif text-base font-bold text-[#2A221E] hover:text-[#6B1724]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#2A221E]/60">
                          Fabric: {item.product.fabric}
                        </p>
                        <p className="text-[11px] text-[#2A221E]/50 font-mono">
                          SKU: {item.product.sku}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-xs text-[#6B1724] hover:underline flex items-center gap-1 pt-1 font-medium"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Unit Price */}
                    <div className="sm:col-span-2 sm:text-center text-xs font-semibold text-[#2A221E]">
                      <span className="sm:hidden text-[#2A221E]/60 mr-2">Price:</span>
                      {formatPrice(item.product.price)}
                    </div>

                    {/* Quantity Modifier */}
                    <div className="sm:col-span-2 flex sm:justify-center items-center">
                      <div className="flex items-center border border-[#C5A059] rounded bg-white">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs hover:bg-[#F4ECE0]"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs hover:bg-[#F4ECE0]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="sm:col-span-2 sm:text-right font-serif text-base font-bold text-[#6B1724]">
                      <span className="sm:hidden text-xs text-[#2A221E]/60 mr-2 font-sans">
                        Subtotal:
                      </span>
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Table Footer: Clear bag */}
              <div className="p-4 bg-[#F4ECE0]/30 border-t border-[#C5A059]/20 flex justify-between items-center text-xs">
                <button
                  onClick={clearCart}
                  className="text-[#6B1724] hover:underline flex items-center gap-1 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Entire Bag</span>
                </button>
                <span className="text-[#2A221E]/70">
                  {cart.reduce((s, i) => s + i.quantity, 0)} Sarees in Troussau
                </span>
              </div>
            </div>

            {/* Gift Wrap Box Card */}
            <div className="p-5 bg-white rounded border border-[#C5A059]/30 shadow-sm space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="mt-1 rounded text-[#6B1724] focus:ring-[#C5A059]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm font-bold text-[#6B1724] flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-[#C5A059]" />
                      Royal Velvet Gift Packaging (+₹150)
                    </span>
                    <span className="font-bold text-xs text-[#6B1724]">₹150</span>
                  </div>
                  <p className="text-xs text-[#2A221E]/70 mt-0.5 leading-relaxed">
                    Includes silk-padded heirloom presentation box, pure golden wax seal, and a handwritten calligraphy message card.
                  </p>
                </div>
              </label>

              {giftWrap && (
                <div className="pt-2">
                  <textarea
                    rows={2}
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="Enter your personalized gift message for the recipient..."
                    className="w-full text-xs p-3 bg-[#FAF7F2] border border-[#C5A059]/40 rounded focus:outline-none focus:border-[#6B1724]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary & Checkout Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded border border-[#C5A059]/40 shadow-lg space-y-5">
              <h3 className="font-serif text-lg font-bold text-[#6B1724] border-b border-[#C5A059]/20 pb-3 uppercase tracking-wider">
                Order Summary
              </h3>

              {/* Coupon Code Input */}
              <div>
                {couponDetails ? (
                  <div className="flex items-center justify-between bg-[#6B1724]/10 p-2.5 rounded border border-[#6B1724]/30 text-xs">
                    <div className="flex items-center gap-1.5 text-[#6B1724]">
                      <Tag className="w-4 h-4 text-[#C5A059]" />
                      <div>
                        <p className="font-bold">{couponDetails.code}</p>
                        <p className="text-[10px] text-[#6B1724]/80">{couponDetails.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-[#6B1724] hover:underline font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#2A221E] uppercase tracking-wider">
                      Privilege Coupon Code:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. HERITAGE10"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 uppercase text-xs p-2 bg-[#FAF7F2] border border-[#C5A059]/50 rounded focus:outline-none focus:border-[#6B1724]"
                      />
                      <button
                        type="submit"
                        className="bg-[#2A221E] hover:bg-[#6B1724] text-white text-xs px-3.5 py-2 rounded font-semibold transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Breakdown */}
              <div className="space-y-2.5 text-xs text-[#2A221E]/80 border-t border-b border-[#C5A059]/20 py-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-[#6B1724] font-semibold">
                    <span>Privilege Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}

                {giftWrapFee > 0 && (
                  <div className="flex justify-between">
                    <span>Royal Gift Packaging</span>
                    <span className="font-semibold">{formatPrice(giftWrapFee)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span>
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold">FREE (Insured Air Express)</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-baseline text-[#6B1724]">
                <span className="font-serif text-lg font-bold">Estimated Grand Total</span>
                <span className="font-serif text-2xl font-bold">{formatPrice(total)}</span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] py-4 rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-[#C5A059] shadow-xl hover:shadow-2xl transition-all"
              >
                <span>Proceed to Demonstration Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              {/* Trust badges */}
              <div className="pt-2 space-y-2 text-[11px] text-[#2A221E]/70 border-t border-[#C5A059]/20">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>100% Pure Silk Mark Certified Heirlooms</span>
                </p>
                <p className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>Doorstep Insured Transit via Blue Dart & DHL</span>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
