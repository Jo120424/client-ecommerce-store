// Central Brand Configuration for Client Prototype
// All brand names, slogans, contact info, and policies are centralized here
// making it trivial to rebrand for client approval.

export interface CurrencyConfig {
  code: string;
  symbol: string;
  rate: number; // relative to INR (base currency)
  label: string;
}

export const BRAND_CONFIG = {
  name: "VANYA HERITAGE",
  subName: "ATELIER OF ROYAL SILKS",
  tagline: "The Poetry of Handwoven Silk & Zari Heirlooms",
  shortDesc: "Curating India's finest handloom silk sarees from master weavers of Kanchipuram, Varanasi, Chanderi, and Tussar clusters.",
  establishedYear: 1984,
  
  contact: {
    phone: "+91 98400 12345",
    whatsapp: "+91 98400 12345",
    email: "concierge@vanyaheritage.com",
    supportHours: "Mon - Sat: 10:00 AM - 8:00 PM IST",
    flagshipAddress: "No. 42, Cathedral Road, Poes Garden, Chennai, Tamil Nadu 600086",
    boutiques: [
      { city: "Chennai", area: "Cathedral Road, Poes Garden", phone: "+91 98400 12345" },
      { city: "Bengaluru", area: "100ft Road, Indiranagar", phone: "+91 98400 54321" },
      { city: "Hyderabad", area: "Road No. 36, Jubilee Hills", phone: "+91 98400 98765" },
    ]
  },

  announcements: [
    "✨ Complimentary Insured Express Shipping across India on orders above ₹2,999",
    "👑 100% Pure Silk Mark Certified with Pure Gold & Silver Zari Guarantee",
    "🌍 Worldwide Express Delivery to USA, UK, Canada, UAE & Singapore via DHL",
    "🎁 Festive Wedding Edit '26: Use code HERITAGE10 for 10% privilege discount"
  ],

  silkMarkCertified: true,
  silkMarkId: "SM-TN-2026-9812",

  currencies: [
    { code: "INR", symbol: "₹", rate: 1, label: "INR (₹) - India" },
    { code: "USD", symbol: "$", rate: 0.012, label: "USD ($) - United States" },
    { code: "GBP", symbol: "£", rate: 0.0094, label: "GBP (£) - United Kingdom" },
    { code: "EUR", symbol: "€", rate: 0.011, label: "EUR (€) - Europe" },
    { code: "AED", symbol: "د.إ", rate: 0.044, label: "AED (د.إ) - UAE" },
    { code: "SGD", symbol: "S$", rate: 0.016, label: "SGD (S$) - Singapore" }
  ] as CurrencyConfig[],

  socials: {
    instagram: "https://instagram.com/vanyaheritagesilks",
    facebook: "https://facebook.com/vanyaheritagesilks",
    pinterest: "https://pinterest.com/vanyaheritagesilks",
    youtube: "https://youtube.com/vanyaheritagesilks"
  },

  disclaimerText: "Demonstration Frontend Prototype prepared for Client Review. No financial transactions or production data collected."
};
