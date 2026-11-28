import React, { useState } from "react";
import { BRAND_CONFIG } from "../../config/brand";
import { MessageCircle, X, Send, Sparkles, PhoneCall, ShieldCheck } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState("");

  const handleLaunchWhatsApp = (prefilledText: string) => {
    const text = encodeURIComponent(prefilledText || "Hello Vanya Heritage! I would like assistance with your saree collection.");
    const cleanNumber = BRAND_CONFIG.contact.whatsapp.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${text}`, "_blank");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Concierge Popover Dialog */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-[#FFFDED] rounded-md shadow-2xl border-2 border-[#FCE762] overflow-hidden animate-fade-in text-[#201355]">
          {/* Header */}
          <div className="bg-[#201355] text-[#FFFDED] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#FCE762] text-[#201355] flex items-center justify-center font-serif font-bold text-base shadow">
                ✦
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[#FCE762]">
                  {BRAND_CONFIG.name} Concierge
                </h4>
                <p className="text-[10px] text-[#FFFDED]/80 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Stylist Online · Instant Assistance
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#FFFDED]/80 hover:text-white rounded"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 text-xs">
            <div className="bg-white p-3 rounded border border-[#FCE762]/30 shadow-sm">
              <p className="font-medium text-[#201355]">Namaste!</p>
              <p className="text-[#201355]/80 mt-1 leading-relaxed">
                Welcome to Vanya Heritage. How may our handloom stylists assist your bridal or festive curation today?
              </p>
            </div>

            {/* Quick Enquiry Pills */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-[#201355] uppercase tracking-wide">
                Quick Enquiries:
              </p>
              <button
                onClick={() =>
                  handleLaunchWhatsApp(
                    "Hello! I would like to book a private Bridal Saree Consultation."
                  )
                }
                className="w-full text-left p-2 rounded bg-white hover:bg-[#FAF5DC] border border-[#FCE762]/40 text-[#201355] transition-colors flex items-center justify-between"
              >
                <span>💍 Book Bridal Saree Consultation</span>
                <span className="text-[#FCE762]">&rarr;</span>
              </button>
              <button
                onClick={() =>
                  handleLaunchWhatsApp(
                    "Hi, can you verify silk authenticity or Silk Mark card for an order?"
                  )
                }
                className="w-full text-left p-2 rounded bg-white hover:bg-[#FAF5DC] border border-[#FCE762]/40 text-[#201355] transition-colors flex items-center justify-between"
              >
                <span>🛡️ Silk Mark Certification Verification</span>
                <span className="text-[#FCE762]">&rarr;</span>
              </button>
              <button
                onClick={() =>
                  handleLaunchWhatsApp(
                    "Hello, do you offer custom blouse hand embroidery stitching?"
                  )
                }
                className="w-full text-left p-2 rounded bg-white hover:bg-[#FAF5DC] border border-[#FCE762]/40 text-[#201355] transition-colors flex items-center justify-between"
              >
                <span>🪡 Custom Blouse Tailoring Inquiry</span>
                <span className="text-[#FCE762]">&rarr;</span>
              </button>
            </div>

            {/* Custom Message Field */}
            <div className="pt-2">
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Type your question..."
                  className="flex-1 bg-white border border-[#FCE762]/50 rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#201355]"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleLaunchWhatsApp(customMsg);
                  }}
                />
                <button
                  onClick={() => handleLaunchWhatsApp(customMsg)}
                  className="bg-[#201355] hover:bg-[#4F4789] text-white p-2 rounded transition-colors"
                  title="Send via WhatsApp"
                >
                  <Send className="w-3.5 h-3.5 text-[#FCE762]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3.5 py-2.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-white"
        aria-label="WhatsApp Concierge"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#201355] border border-white rounded-full" />
        </div>
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          Stylist WhatsApp
        </span>
      </button>
    </div>
  );
};
