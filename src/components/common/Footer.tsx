import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BRAND_CONFIG } from "../../config/brand";
import { CATEGORIES_DATA } from "../../data/categories";
import { useToast } from "../../context/ToastContext";
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Award,
  Package,
  RefreshCw
} from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email", "", "warning");
      return;
    }
    showToast("Welcome to Vanya Heritage Privileges!", "Your exclusive code HERITAGE10 is ready to use.");
    setEmail("");
  };

  return (
    <footer className="bg-[#1A1412] text-[#FAF7F2] border-t-2 border-[#C5A059] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Pillars / Value Propositions Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 mb-12 border-b border-[#FAF7F2]/10">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#6B1724] rounded border border-[#C5A059]/40 text-[#C5A059]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C5A059]">Silk Mark Certified</h4>
              <p className="text-xs text-[#FAF7F2]/70 mt-1">
                100% pure mulberry natural silk tested by the Silk Mark Organization of India.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#6B1724] rounded border border-[#C5A059]/40 text-[#C5A059]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C5A059]">Pure Zari Guarantee</h4>
              <p className="text-xs text-[#FAF7F2]/70 mt-1">
                Authentic silver thread dipped in 24k gold, crafted by generational master weavers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#6B1724] rounded border border-[#C5A059]/40 text-[#C5A059]">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C5A059]">Insured Global Delivery</h4>
              <p className="text-xs text-[#FAF7F2]/70 mt-1">
                Express shipping across India & international courier to 40+ countries.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#6B1724] rounded border border-[#C5A059]/40 text-[#C5A059]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C5A059]">7-Day Exchange</h4>
              <p className="text-xs text-[#FAF7F2]/70 mt-1">
                Hassle-free handover and dedicated bespoke stylist support.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#FAF7F2]/10">
          
          {/* Col 1: Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-display text-2xl font-bold tracking-widest text-[#C5A059]">
                {BRAND_CONFIG.name}
              </span>
              <p className="text-[10px] tracking-[0.25em] text-[#FAF7F2]/80 uppercase -mt-1 font-sans">
                {BRAND_CONFIG.subName}
              </p>
            </Link>
            
            <p className="text-sm text-[#FAF7F2]/80 leading-relaxed max-w-sm">
              {BRAND_CONFIG.shortDesc} Each piece is an irreplaceable work of living heritage, woven with patience and devotion.
            </p>

            {/* Newsletter Subscription Box */}
            <div className="pt-2">
              <h5 className="font-serif text-base text-[#C5A059] font-medium flex items-center gap-1.5 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Join the Royal Circle</span>
              </h5>
              <p className="text-xs text-[#FAF7F2]/70 mb-3">
                Receive private invitations to preview new bridal weaves and enjoy 10% privilege discount.
              </p>
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="bg-[#2A221E] border border-[#C5A059]/40 text-sm px-3.5 py-2.5 rounded-l text-[#FAF7F2] placeholder-[#FAF7F2]/40 focus:outline-none focus:border-[#C5A059] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#6B1724] hover:bg-[#821F35] text-[#FAF7F2] px-4 py-2.5 rounded-r font-medium text-xs uppercase tracking-wider border border-l-0 border-[#C5A059] flex items-center gap-1 transition-colors"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                </button>
              </form>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#C5A059] mb-4 tracking-wider uppercase">
              Silk Weaves
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75">
              {CATEGORIES_DATA.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-[#C5A059] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/shop" className="text-[#C5A059] hover:underline font-medium">
                  View All Collections &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Client Services */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#C5A059] mb-4 tracking-wider uppercase">
              Client Concierge
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75">
              <li>
                <Link to="/track-order" className="hover:text-[#C5A059] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/silk-care" className="hover:text-[#C5A059] transition-colors">
                  Silk Care & Preservation
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C5A059] transition-colors">
                  The Handloom Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C5A059] transition-colors">
                  Book Boutique Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C5A059] transition-colors">
                  Bridal Styling Concierge
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-[#C5A059] hover:underline font-medium">
                  Admin Dashboard Preview
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Flagship Boutiques & Contact */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#C5A059] mb-4 tracking-wider uppercase">
              Flagship Atelier
            </h4>
            <div className="space-y-3 text-xs text-[#FAF7F2]/75">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.contact.flagshipAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{BRAND_CONFIG.contact.supportHours}</span>
              </p>

              {/* Silk Mark Seal representation */}
              <div className="pt-2 mt-2 border-t border-[#FAF7F2]/10 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border border-[#C5A059] flex items-center justify-center bg-[#6B1724] text-[#C5A059] font-serif font-bold text-xs">
                  SM
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#C5A059]">Authorized Silk Mark User</p>
                  <p className="text-[10px] text-[#FAF7F2]/60">License: {BRAND_CONFIG.silkMarkId}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Demonstration Note */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All handloom weaves preserved.
          </p>

          {/* Payment Icons Simulation */}
          <div className="flex items-center gap-2 flex-wrap text-[11px]">
            <span className="text-[#C5A059]">Secure Demonstration Payments:</span>
            <span className="px-2 py-0.5 bg-[#2A221E] border border-[#FAF7F2]/10 rounded">UPI / QR</span>
            <span className="px-2 py-0.5 bg-[#2A221E] border border-[#FAF7F2]/10 rounded">Visa</span>
            <span className="px-2 py-0.5 bg-[#2A221E] border border-[#FAF7F2]/10 rounded">Mastercard</span>
            <span className="px-2 py-0.5 bg-[#2A221E] border border-[#FAF7F2]/10 rounded">RuPay</span>
            <span className="px-2 py-0.5 bg-[#2A221E] border border-[#FAF7F2]/10 rounded">Net Banking</span>
          </div>

          <p className="text-[11px] text-[#C5A059] italic text-center md:text-right">
            {BRAND_CONFIG.disclaimerText}
          </p>
        </div>
      </div>
    </footer>
  );
};
