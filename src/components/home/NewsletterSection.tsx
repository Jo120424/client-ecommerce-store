import React, { useState } from "react";
import { useToast } from "../../context/ToastContext";
import { Sparkles, ArrowRight, ShieldCheck, Mail } from "lucide-react";

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email", "", "warning");
      return;
    }
    showToast(
      "Welcome to the Vanya Heritage Circle!",
      "Use coupon code HERITAGE10 for 10% off your first heirloom purchase."
    );
    setEmail("");
  };

  return (
    <section className="py-20 bg-maroon-silk text-[#FFFDF7] relative overflow-hidden border-b border-[#FCE762]/40">
      {/* Decorative Shimmer Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FCE762]/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#6D28D9] border border-[#FCE762] rounded text-[11px] font-semibold text-[#FCE762] tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Atelier Privilege Club</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFDF7]">
          Experience The Art of Pure Silk First
        </h2>

        <p className="text-sm sm:text-base text-[#FFFDF7]/85 max-w-xl mx-auto font-light leading-relaxed">
          Subscribe to receive curated releases of limited loom runs, invitations to private trunk shows, and an immediate <strong className="text-[#FCE762]">10% privilege invitation discount</strong>.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Mail className="w-4 h-4 text-[#FCE762] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for private preview..."
              className="w-full pl-10 pr-4 py-3 bg-[#6D28D9] border border-[#FCE762] rounded text-sm text-[#FFFDF7] placeholder-[#FFFDED]/40 focus:outline-none focus:ring-2 focus:ring-[#FCE762]"
            />
          </div>
          <button
            type="submit"
            className="bg-[#FFB17A] hover:bg-[#F09454] text-[#3B0764] font-bold px-6 py-3 rounded text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-lg"
          >
            <span>Claim 10% Off</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[11px] text-[#FFFDF7]/60 pt-2 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FCE762]" />
          <span>We respect your privacy. Strictly no spam, ever. Unsubscribe at any time.</span>
        </p>
      </div>
    </section>
  );
};
