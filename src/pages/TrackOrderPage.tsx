import React, { useState } from "react";
import { SAMPLE_ORDERS_DATA } from "../data/orders";
import { Order } from "../types";
import { useCurrency } from "../context/CurrencyContext";
import { useToast } from "../context/ToastContext";
import {
  Search,
  Truck,
  Package,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  AlertCircle
} from "lucide-react";

export const TrackOrderPage: React.FC = () => {
  const [orderQuery, setOrderQuery] = useState("VH-2026-8901");
  const [foundOrder, setFoundOrder] = useState<Order | null>(SAMPLE_ORDERS_DATA[0]);
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = orderQuery.trim().toUpperCase();
    if (!query) return;

    // Check saved local orders first or sample orders
    const saved = localStorage.getItem("vanya_demo_orders");
    let allOrders = SAMPLE_ORDERS_DATA;
    if (saved) {
      try {
        allOrders = [...JSON.parse(saved), ...SAMPLE_ORDERS_DATA];
      } catch {
        // fallback
      }
    }

    const match = allOrders.find(
      (o) =>
        o.orderNumber.toUpperCase() === query ||
        o.trackingNumber.toUpperCase() === query ||
        o.customerPhone.includes(query)
    );

    if (match) {
      setFoundOrder(match);
      showToast("Order Found!", `Displaying status for ${match.orderNumber}`);
    } else {
      showToast("Order Not Found", "Try testing with sample code VH-2026-8901", "warning");
      setFoundOrder(null);
    }
  };

  const getStepStatus = (stepIndex: number, currentStatus: string) => {
    const statusMap: Record<string, number> = {
      "Pending Inspection": 1,
      "Weaving in Loom": 2,
      "Quality Certified": 3,
      "Shipped via Courier": 4,
      "Delivered": 5
    };
    const currentStep = statusMap[currentStatus] || 3;
    if (stepIndex < currentStep) return "completed";
    if (stepIndex === currentStep) return "current";
    return "upcoming";
  };

  return (
    <div className="bg-[#FFFDED] min-h-screen pb-24 text-[#201355]">
      {/* Page Header */}
      <div className="bg-[#FAF5DC] border-b border-[#FCE762]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#4F4789]">
            <span className="text-[#FFB17A]">✦</span> Logistics & Traceability <span className="text-[#FFB17A]">✦</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#201355]">
            Track Your Handloom Dispatch
          </h1>
          <p className="text-sm text-[#201355]/75 max-w-xl mx-auto font-light leading-relaxed">
            Enter your order reference number or mobile number to review live inspection and express courier transit milestones.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        
        {/* Search Order Form */}
        <div className="bg-white p-6 rounded border border-[#FCE762]/40 shadow-sm space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#FCE762] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                placeholder="Enter Order # (e.g. VH-2026-8901)..."
                className="w-full pl-10 pr-4 py-3 bg-[#FFFDED] border border-[#FCE762]/50 rounded text-xs focus:outline-none focus:border-[#201355] uppercase font-mono"
              />
            </div>
            <button
              type="submit"
              className="bg-[#201355] hover:bg-[#4F4789] text-white px-6 py-3 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow"
            >
              Track Order
            </button>
          </form>

          {/* Quick test pills */}
          <div className="flex items-center gap-2 flex-wrap text-xs text-[#201355]/70 pt-1">
            <span className="font-semibold text-[#201355]">Demo Test Orders:</span>
            {["VH-2026-8901", "VH-2026-8902", "VH-2026-8903"].map((code) => (
              <button
                key={code}
                onClick={() => {
                  setOrderQuery(code);
                  const match = SAMPLE_ORDERS_DATA.find((o) => o.orderNumber === code);
                  if (match) setFoundOrder(match);
                }}
                className="px-2 py-0.5 bg-[#FFFDED] border border-[#FCE762]/40 rounded hover:border-[#201355] hover:text-[#201355] font-mono text-[11px]"
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Found Order Card */}
        {foundOrder ? (
          <div className="bg-white p-6 sm:p-8 rounded border border-[#FCE762]/40 shadow-lg space-y-8 animate-fade-in">
            {/* Top Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#FCE762]/20 gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#FCE762] tracking-wider">
                  Order Details
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#201355]">
                  {foundOrder.orderNumber}
                </h3>
                <p className="text-xs text-[#201355]/70 mt-0.5">
                  Placed on {foundOrder.date} · {foundOrder.items.length} Saree(s)
                </p>
              </div>

              <div className="sm:text-right">
                <span className="inline-block px-3 py-1 bg-[#201355]/10 text-[#201355] border border-[#201355]/30 rounded font-semibold text-xs">
                  {foundOrder.status}
                </span>
                <p className="text-[11px] text-[#201355]/60 mt-1">
                  Tracking: <strong className="font-mono text-[#201355]">{foundOrder.trackingNumber}</strong>
                </p>
              </div>
            </div>

            {/* Stepper Timeline */}
            <div className="space-y-4">
              <h4 className="font-serif text-sm font-bold text-[#201355] uppercase tracking-wider">
                Live Fulfillment Progress
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center">
                {[
                  { title: "Order Booked", desc: "Vault Reserved" },
                  { title: "Loom Audit", desc: "Pure Silk Mark" },
                  { title: "Quality Check", desc: "Zari Verified" },
                  { title: "Air Express", desc: "Blue Dart Apex" },
                  { title: "Doorstep", desc: "Delivered" }
                ].map((step, idx) => {
                  const state = getStepStatus(idx + 1, foundOrder.status);
                  return (
                    <div
                      key={step.title}
                      className={`p-3 rounded border text-xs transition-all ${
                        state === "completed"
                          ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                          : state === "current"
                          ? "bg-[#201355] text-white border-[#FCE762] shadow-md animate-pulse-subtle"
                          : "bg-gray-50 border-gray-200 text-gray-400 opacity-60"
                      }`}
                    >
                      <div className="font-bold flex items-center justify-center gap-1">
                        {state === "completed" && "✓ "}
                        {step.title}
                      </div>
                      <p className="text-[10px] mt-0.5">{step.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Items in this order */}
            <div className="space-y-3 pt-2">
              <h4 className="font-serif text-sm font-bold text-[#201355] uppercase tracking-wider">
                Sarees in Shipment
              </h4>
              <div className="divide-y divide-[#FCE762]/15">
                {foundOrder.items.map((item, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-12 h-14 object-cover rounded bg-[#FAF5DC] border border-[#FCE762]/30"
                      />
                      <div>
                        <p className="font-serif text-sm font-bold text-[#201355]">{item.productName}</p>
                        <p className="text-[10px] text-[#201355]/60 font-mono">SKU: {item.sku} · Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-serif text-sm font-bold text-[#201355]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Destination summary */}
            <div className="p-4 bg-[#FFFDED] rounded border border-[#FCE762]/20 text-xs flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <p className="font-bold text-[#201355] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FCE762]" />
                  <span>Delivery Address:</span>
                </p>
                <p className="text-[#201355]/80 mt-1">
                  {foundOrder.customerName}<br />
                  {foundOrder.shippingAddress.street}, {foundOrder.shippingAddress.city}, {foundOrder.shippingAddress.state} - {foundOrder.shippingAddress.pincode}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="font-bold text-[#201355]">Courier Partner:</p>
                <p className="text-[#201355]/80 mt-1">{foundOrder.courierName}</p>
                <p className="text-[#FCE762] font-semibold mt-1">
                  Est. Delivery: {foundOrder.estimatedDelivery}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded border border-[#FCE762]/30 space-y-2">
            <AlertCircle className="w-8 h-8 text-[#201355] mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#201355]">
              No Dispatch Record Found
            </h3>
            <p className="text-xs text-[#201355]/70 max-w-sm mx-auto">
              Please verify your order number format (e.g. VH-2026-8901) or test with one of the demo buttons above.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
