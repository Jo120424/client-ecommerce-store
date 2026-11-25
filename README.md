# VANYA HERITAGE | Luxury Ethnic Fashion & Saree E-Commerce Platform
### Phase 1: Interactive Frontend Prototype for Client Approval

---

## 👑 1. Design & Brand Identity

**Vanya Heritage** (Atelier of Royal Silks & Heirlooms) is an award-winning Indian ethnic fashion and handloom saree e-commerce prototype designed to deliver an opulent, editorial shopping experience.

### Visual Palette
* **Warm Ivory & Cream Backgrounds**: `#FAF7F2`, `#F4ECE0`, `#FFFEFC`
* **Deep Royal Maroon Accents**: `#6B1724`, `#821F35`, `#4F0E19`
* **Muted Antique Gold Detailing**: `#C5A059`, `#D4AF37`, `#EEE0B9`
* **Typography**:
  - Headings: `Cinzel` & `Cormorant Garamond` (Regal serif)
  - Body Text: `Plus Jakarta Sans` (Clean, modern sans-serif)

### Brand Configuration
All brand assets, taglines, phone numbers, WhatsApp links, and showroom addresses are centralized in [`src/config/brand.ts`](file:///C:/Users/opppo/.gemini/antigravity/scratch/vanya-heritage-silks/src/config/brand.ts) for effortless rebranding prior to client sign-off.

---

## ✨ 2. Architecture & Interactive Capabilities

### 🛍️ Client-Facing Storefront
1. **Dynamic Announcement Bar**:
   - Rotating announcements highlighting free pan-India insured delivery, Silk Mark certification, and international shipping.
   - Live multi-currency selector (₹ INR, $ USD, £ GBP, € EUR, د.إ AED, S$ SGD) dynamically re-calculating prices across the store.
2. **Editorial Homepage**:
   - Hero Banner slider with smooth transitions and deep vignette styling.
   - Shop by Category (8 sample handloom categories).
   - Shop by Occasion (Wedding, Bridal, Festive, Party wear, Everyday elegance).
   - New Arrivals with interactive category filter tabs.
   - Featured Curated Collections (The Maharani Temple Heirlooms, Varanasi Moonlit Brocades, Featherweight Silks).
   - Trending Bestsellers with Quick View and Quick Add to Bag.
   - Brand Story & Master Weaver heritage section.
   - Customer Testimonials (clearly marked as demonstration content).
   - VIP Newsletter club with instant 10% privilege discount unlock.
   - Real Brides & Connoisseurs Instagram Lookbook gallery.
3. **Comprehensive Product Catalogue (`/shop`)**:
   - Sidebar filters: Category, Fabric, Occasion, Color swatch, Price Range slider, In-stock only, Silk Mark certified only.
   - Responsive column toggle (2, 3, or 4 columns).
   - Live search and multi-criteria sorting.
   - Active filter pills with one-click "Reset All".
4. **Dedicated Category (`/category/:slug`) & Occasion (`/occasion/:slug`) Pages**:
   - Custom hero banners, breadcrumbs, and curated products for each cluster.
5. **Product Details Page (`/product/:id`)**:
   - High-resolution gallery with thumbnail selector and fullscreen lightbox modal.
   - Availability tracker and SKU reference.
   - Blouse piece selector (Unstitched running fabric vs. Bespoke tailoring).
   - Live PIN code delivery checker (e.g., test with `600001` or `560001`).
   - Accordions for artisan craftsmanship, fabric specs, and silk care instructions.
   - Complementary heirlooms recommendation grid.
6. **Persistent Shopping Bag & Slide-Over Drawer (`/cart`)**:
   - LocalStorage persistence (`vanya_cart`).
   - Free shipping progress bar (Free above ₹2,999).
   - Royal gift packaging option (+₹150) with customizable handwritten note.
   - Privilege coupon code validation (`HERITAGE10` for 10% off, `BRIDAL15` for 15% off, `ROYAL500` for ₹500 off).
7. **Demonstration Checkout (`/checkout`)**:
   - Prominent disclaimer banner: Simulation mode, no real payment data processed.
   - One-click **"Fill Demo Customer Data"** button for immediate client review.
   - Shipping options (Complimentary Insured Air vs. VIP White-Glove Handloom Delivery).
   - Payment method selection UI (UPI / QR Code, Card demo form, Net Banking, Cash on Delivery).
8. **Celebration Screen (`/order-success/:orderId`)**:
   - Confetti burst on order placement.
   - Live dispatch timeline stepper (Vault Reserved → Silk Mark Audit → Velvet Casing → Air Express → Delivered).
   - Simulated tax invoice download.
9. **Wishlist (`/wishlist`)**:
   - LocalStorage persistence (`vanya_wishlist`), move all to bag, individual removals.
10. **Client Concierge & Tracking**:
    - **Track Order Live (`/track-order`)**: Enter `VH-2026-8901` to test live courier milestones.
    - **Silk Care Guide (`/silk-care`)**: Master weaver storage, crease rotation, and neem leaf preservation guide.
    - **Atelier Locations & Booking (`/contact`)**: Showrooms in Chennai, Bengaluru, and Hyderabad with appointment booking simulation.
    - **Floating WhatsApp Concierge**: Interactive modal with pre-filled enquiry topics.

---

## 🛡️ 3. Admin Dashboard Preview (`/admin`)

Designed specifically for client review of backend operational workflows:
* **Overview & Sales Analytics**:
  - Gross monthly volume metrics, average order value, active pit looms, and 100% Silk Mark audit rate.
  - Graphical breakdown of revenue by handloom category.
* **Product Management Table**:
  - Real-time search and category filtering.
  - One-click stock status toggling (Active vs. Loom Running).
  - **"Add New Saree Weave"** modal with live addition to the active product catalogue.
* **Order Fulfillment Interface**:
  - Live order search by order number or customer name.
  - Interactive status dropdown: `Pending Inspection` → `Weaving in Loom` → `Quality Certified` → `Shipped via Courier` → `Delivered`.
* **Looms & Inventory Hub**:
  - Status cards for Kanchipuram, Varanasi, and Bengal artisan clusters.
  - Low stock warning alerts with one-click loom recommissioning.

---

## 🚀 4. How to Run Locally

### Prerequisites
* Node.js v18+ (tested on Node v24)
* npm or pnpm

### Quick Start
```bash
# Navigate to the project directory
cd vanya-heritage-silks

# Start the Vite development server
npm run dev
```

Open your browser to:
**`http://localhost:5173`**

### Production Build
```bash
# Verify TypeScript and build the optimized production distribution
npm run build

# Preview the production build locally
npm run preview
```

---

## 🔌 5. Future Supabase Integration

The data layer has been decoupled into [`src/lib/supabase.ts`](file:///C:/Users/opppo/.gemini/antigravity/scratch/vanya-heritage-silks/src/lib/supabase.ts).

To connect a live Supabase backend:
1. Create a project at [supabase.com](https://supabase.com).
2. Create a `.env` file with your credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. The `dataService` methods in `src/lib/supabase.ts` can immediately route queries to your Supabase tables (`products`, `orders`, `categories`).

---

## 🚢 6. Public Preview Deployment

This prototype is static-ready and can be deployed with zero backend dependencies on:
* **Vercel**: Connect the repository and set build command to `npm run build` and output directory to `dist`.
* **Netlify**: Set publish directory to `dist` with `npm run build`.
* **Cloudflare Pages**: Connect Git or upload the `dist` directory.
