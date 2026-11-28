import React, { useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import confetti from "canvas-confetti";
import { Order } from "../types";
import { useCurrency } from "../context/CurrencyContext";
import { useToast } from "../context/ToastContext";
import {
  CheckCircle2,
  Package,
  ShieldCheck,
  Truck,
  ArrowRight,
  Download,
  Share2,
  Sparkles,
  MapPin,
  Clock
} from "lucide-react";

export const OrderSuccessPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const order = (location.state as { order?: Order })?.order;

  // Fire celebration confetti on mount
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#201355", "#FCE762", "#FCE762", "#FFFDED"]
      });
    } catch {
      // ignore
    }
  }, []);

  const handleDownloadInvoice = () => {
    showToast(
      "Demonstration Invoice Downloaded",
      `Tax Invoice #${orderId || "VH-DEMO"} prepared with Silk Mark license seal.`
    );
  };

  return (
    <div className="bg-[#FFFDED] min-h-screen py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Celebration Header */}
        <div className="text-center space-y-3 bg-white p-8 rounded border border-[#FCE762] shadow-xl">
          <div className="w-16 h-16 rounded-full bg-[#201355] border-2 border-[#FCE762] mx-auto flex items-center justify-center text-[#FCE762] shadow-lg animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FCE762]">
            ✦ Order Confirmed & Scheduled For Inspection ✦
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#201355]">
            Thank You for Welcoming Our Heritage Weave
          </h1>

          <p className="text-sm text-[#201355]/80 max-w-lg mx-auto font-light leading-relaxed">
            Your sacred handloom order <strong className="text-[#201355] font-semibold">#{orderId}</strong> has been allocated to our master inspection atelier. A confirmation notice and tracking details have been logged.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleDownloadInvoice}
              className="inline-flex items-center gap-1.5 bg-[#FFFDED] hover:bg-[#FAF5DC] text-[#201355] border border-[#FCE762] px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4 text-[#FCE762]" />
              <span>Download Demo Invoice</span>
            </button>

            <Link
              to="/track-order"
              className="inline-flex items-center gap-1.5 bg-[#201355] hover:bg-[#4F4789] text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider shadow transition-colors"
            >
              <Truck className="w-4 h-4 text-[#FCE762]" />
              <span>Track Live Dispatch</span>
            </Link>
          </div>
        </div>

        {/* Live Tracking Progress Timeline Simulation */}
        <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow space-y-6">
          <h3 className="font-serif text-base font-bold text-[#201355] uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#FCE762]" />
            <span>Atelier Hand-Curation & Dispatch Timeline</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
            {/* Step 1 */}
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="w-6 h-6 rounded-full bg-[#201355] text-[#FCE762] text-xs font-bold flex items-center justify-center">
                  ✓
                </span>
                <span className="text-xs font-bold text-[#201355]">Order Placed</span>
              </div>
              <p className="text-[11px] text-[#201355]/70 pl-8">Allocated to loom vault</p>
            </div>

            {/* Step 2 */}
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="w-6 h-6 rounded-full bg-[#FCE762] text-[#201355] text-xs font-bold flex items-center justify-center animate-pulse">
                  2
                </span>
                <span className="text-xs font-bold text-[#201355]">Silk Mark Audit</span>
              </div>
              <p className="text-[11px] text-[#201355]/70 pl-8">Purity certificate attached</p>
            </div>

            {/* Step 3 */}
            <div className="space-y-1.5 text-center sm:text-left opacity-60">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <span className="text-xs font-bold text-[#201355]">Velvet Packaging</span>
              </div>
              <p className="text-[11px] text-[#201355]/70 pl-8">Sealed with golden wax</p>
            </div>

            {/* Step 4 */}
            <div className="space-y-1.5 text-center sm:text-left opacity-60">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center">
                  4
                </span>
                <span className="text-xs font-bold text-[#201355]">Air Express Handover</span>
              </div>
              <p className="text-[11px] text-[#201355]/70 pl-8">Blue Dart Apex transit</p>
            </div>
          </div>
        </div>

        {/* Order Details Breakdown */}
        {order && (
          <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow space-y-4">
            <h3 className="font-serif text-base font-bold text-[#201355] border-b border-[#FCE762]/20 pb-2 uppercase tracking-wider">
              Summary of Selected Weaves
            </h3>

            <div className="divide-y divide-[#FCE762]/15">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-12 h-14 object-cover rounded bg-[#FAF5DC] border border-[#FCE762]/30"
                    />
                    <div>
                      <p className="font-serif text-sm font-bold text-[#201355]">{item.productName}</p>
                      <p className="text-[10px] text-[#201355]/60">Qty: {item.quantity} · SKU: {item.sku}</p>
                    </div>
                  </div>
                  <span className="font-serif text-sm font-bold text-[#201355]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#FCE762]/20 flex justify-between items-center text-sm font-bold text-[#201355]">
              <span>Total Paid (Demonstration)</span>
              <span className="font-serif text-xl">{formatPrice(order.total)}</span>
            </div>

            <div className="p-3 bg-[#FFFDED] rounded text-xs space-y-1">
              <p className="font-bold text-[#201355]">Delivery Destination:</p>
              <p className="text-[#201355]/80">
                {order.customerName} · {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
              </p>
              <p className="text-[#201355]/60 text-[11px]">Contact: {order.customerPhone}</p>
            </div>
          </div>
        )}

        {/* Continue Exploring CTA */}
        <div className="text-center pt-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#201355] hover:bg-[#4F4789] text-white px-8 py-3.5 rounded font-semibold text-xs uppercase tracking-widest border border-[#FCE762] shadow-lg transition-colors"
          >
            <span>Continue Exploring Our Heirlooms</span>
            <ArrowRight className="w-4 h-4 text-[#FCE762]" />
          </Link>
        </div>

      </div>
    </div>
  );
};
