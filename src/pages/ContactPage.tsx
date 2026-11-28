import React, { useState } from "react";
import { BRAND_CONFIG } from "../config/brand";
import { useToast } from "../context/ToastContext";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Calendar,
  Send,
  MessageCircle,
  ShieldCheck
} from "lucide-react";

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();

  const [appointment, setAppointment] = useState({
    name: "",
    phone: "",
    email: "",
    boutique: "Chennai Flagship (Poes Garden)",
    date: "",
    occasion: "Bridal Muhurtham",
    notes: ""
  });

  const [enquiry, setEnquiry] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointment.name || !appointment.phone || !appointment.date) {
      showToast("Please fill in all appointment fields", "", "warning");
      return;
    }
    showToast(
      "Bespoke Consultation Booked!",
      `Our Senior Bridal Stylist will contact you at ${appointment.phone} to finalize timing.`
    );
    setAppointment({
      name: "",
      phone: "",
      email: "",
      boutique: "Chennai Flagship (Poes Garden)",
      date: "",
      occasion: "Bridal Muhurtham",
      notes: ""
    });
  };

  const handleSendEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiry.name || !enquiry.email) return;
    showToast("Concierge Message Received", "We will respond within 4 business hours.");
    setEnquiry({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-[#FFFDED] min-h-screen pb-24 text-[#201355]">
      {/* Page Header */}
      <div className="bg-[#FAF5DC] border-b border-[#FCE762]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#4F4789]">
            <span className="text-[#FFB17A]">✦</span> Private Concierge & Showrooms <span className="text-[#FFB17A]">✦</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#201355]">
            Boutique Locations & Stylist Concierge
          </h1>
          <p className="text-sm text-[#201355]/75 max-w-xl mx-auto font-light leading-relaxed">
            Experience our pure handloom collections in person with private bridal suite appointments, or connect directly with our styling specialists.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Boutique Showroom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRAND_CONFIG.contact.boutiques.map((b) => (
            <div
              key={b.city}
              className="bg-white p-6 rounded border border-[#FCE762]/40 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#201355]">{b.city} Atelier</h3>
                <span className="text-[10px] bg-[#201355]/10 text-[#201355] px-2 py-0.5 rounded font-bold uppercase">
                  Flagship
                </span>
              </div>
              <p className="flex items-start gap-2 text-xs text-[#201355]/80">
                <MapPin className="w-4 h-4 text-[#FCE762] flex-shrink-0 mt-0.5" />
                <span>{b.area}</span>
              </p>
              <p className="flex items-center gap-2 text-xs text-[#201355]/80">
                <Phone className="w-4 h-4 text-[#FCE762] flex-shrink-0" />
                <span>{b.phone}</span>
              </p>
              <div className="pt-2 border-t border-[#FCE762]/20 text-[11px] text-[#FCE762] font-medium">
                Private Valet & VIP Bridal Suite Available
              </div>
            </div>
          ))}
        </div>

        {/* 2-Column: Appointment Booking & Quick Message */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left: Book Bridal Appointment Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded border border-[#FCE762]/40 shadow-md space-y-6">
            <div className="space-y-1 border-b border-[#FCE762]/25 pb-4">
              <span className="text-xs uppercase font-bold text-[#FCE762] tracking-wider">
                Personalized Service
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#201355]">
                Book a Private Bridal Consultation
              </h2>
              <p className="text-xs text-[#201355]/70 font-light">
                Our master drapers and color consultants will prepare exclusive loom pieces aligned with your wedding dates.
              </p>
            </div>

            <form onSubmit={handleBookAppointment} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={appointment.name}
                    onChange={(e) => setAppointment({ ...appointment, name: e.target.value })}
                    placeholder="e.g. Priyamvada S"
                    className="w-full p-2.5 bg-[#FFFDED] border border-[#FCE762]/50 rounded"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={appointment.phone}
                    onChange={(e) => setAppointment({ ...appointment, phone: e.target.value })}
                    placeholder="+91 98400 12345"
                    className="w-full p-2.5 bg-[#FFFDED] border border-[#FCE762]/50 rounded"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Select Atelier</label>
                  <select
                    value={appointment.boutique}
                    onChange={(e) => setAppointment({ ...appointment, boutique: e.target.value })}
                    className="w-full p-2.5 bg-[#FFFDED] border border-[#FCE762]/50 rounded"
                  >
                    <option value="Chennai Flagship (Poes Garden)">Chennai Flagship (Poes Garden)</option>
                    <option value="Bengaluru Atelier (Indiranagar)">Bengaluru Atelier (Indiranagar)</option>
                    <option value="Hyderabad Studio (Jubilee Hills)">Hyderabad Studio (Jubilee Hills)</option>
                    <option value="Virtual Video Styling Call">Virtual Video Styling Call</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={appointment.date}
                    onChange={(e) => setAppointment({ ...appointment, date: e.target.value })}
                    className="w-full p-2.5 bg-[#FFFDED] border border-[#FCE762]/50 rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase mb-1">Occasion / Weaves of Interest</label>
                <input
                  type="text"
                  value={appointment.occasion}
                  onChange={(e) => setAppointment({ ...appointment, occasion: e.target.value })}
                  placeholder="e.g. Wedding Muhurtham Kanjivaram, Reception Banarasi..."
                  className="w-full p-2.5 bg-[#FFFDED] border border-[#FCE762]/50 rounded"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase mb-1">Special Preferences / Notes</label>
                <textarea
                  rows={3}
                  value={appointment.notes}
                  onChange={(e) => setAppointment({ ...appointment, notes: e.target.value })}
                  placeholder="Color preferences, budget, or family members attending..."
                  className="w-full p-2.5 bg-[#FFFDED] border border-[#FCE762]/50 rounded"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#201355] hover:bg-[#4F4789] text-white py-3.5 rounded font-bold uppercase tracking-widest text-xs border border-[#FCE762] shadow-lg transition-colors"
              >
                Confirm Appointment Request
              </button>
            </form>
          </div>

          {/* Right: Contact Information & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded border border-[#FCE762]/40 shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#201355] border-b border-[#FCE762]/20 pb-3">
                Concierge Contact Details
              </h3>

              <div className="space-y-3.5 text-xs text-[#201355]/80">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FCE762]" />
                  <span>Phone: {BRAND_CONFIG.contact.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FCE762]" />
                  <span>Email: {BRAND_CONFIG.contact.email}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#FCE762]" />
                  <span>Hours: {BRAND_CONFIG.contact.supportHours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FCE762] flex-shrink-0 mt-0.5" />
                  <span>Flagship Address: {BRAND_CONFIG.contact.flagshipAddress}</span>
                </p>
              </div>

              {/* Direct WhatsApp Pill */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${BRAND_CONFIG.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 rounded text-xs font-bold uppercase tracking-wider shadow transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>

            {/* Quick Enquiry Card */}
            <div className="bg-[#FAF5DC] p-6 rounded border border-[#FCE762]/30 space-y-3">
              <h4 className="font-serif text-base font-bold text-[#201355]">
                Quick General Enquiry
              </h4>
              <form onSubmit={handleSendEnquiry} className="space-y-2 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={enquiry.name}
                  onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                  className="w-full p-2 bg-white border border-[#FCE762]/40 rounded"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={enquiry.email}
                  onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                  className="w-full p-2 bg-white border border-[#FCE762]/40 rounded"
                />
                <textarea
                  rows={2}
                  required
                  placeholder="How can we assist you?"
                  value={enquiry.message}
                  onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                  className="w-full p-2 bg-white border border-[#FCE762]/40 rounded"
                />
                <button
                  type="submit"
                  className="w-full bg-[#201355] text-white py-2 rounded font-semibold uppercase text-[11px]"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
