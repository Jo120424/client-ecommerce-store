import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { CurrencyProvider } from "./context/CurrencyContext";
import { ToastProvider } from "./context/ToastContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

// Components
import { DemoDisclaimerBanner } from "./components/common/DemoDisclaimerBanner";
import { AnnouncementBar } from "./components/common/AnnouncementBar";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { CartDrawer } from "./components/common/CartDrawer";
import { SearchOverlay } from "./components/common/SearchOverlay";
import { FloatingWhatsApp } from "./components/common/FloatingWhatsApp";
import { BackToTop } from "./components/common/BackToTop";

// Pages
import { HomePage } from "./pages/HomePage";
import { ShopPage } from "./pages/ShopPage";
import { CategoryPage } from "./pages/CategoryPage";
import { OccasionPage } from "./pages/OccasionPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrderSuccessPage } from "./pages/OrderSuccessPage";
import { WishlistPage } from "./pages/WishlistPage";
import { AdminPage } from "./pages/AdminPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { TrackOrderPage } from "./pages/TrackOrderPage";
import { SilkCarePage } from "./pages/SilkCarePage";

// ScrollToTop on route transition helper
const ScrollToTopOnRoute: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const AppContent: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2] text-[#2A221E] selection:bg-[#6B1724] selection:text-[#FAF7F2]">
      <ScrollToTopOnRoute />
      
      {/* 1. Prototype Notice Banner */}
      <DemoDisclaimerBanner />

      {/* 2. Announcement Bar */}
      <AnnouncementBar />

      {/* 3. Luxury Header */}
      <Header onOpenSearch={() => setSearchOpen(true)} />

      {/* Main Routed Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/occasion/:slug" element={<OccasionPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/silk-care" element={<SilkCarePage />} />
        </Routes>
      </main>

      {/* 4. Luxury Footer */}
      <Footer />

      {/* Overlays & Global Controls */}
      <CartDrawer />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
};

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <CurrencyProvider>
        <ToastProvider>
          <CartProvider>
            <WishlistProvider>
              <AppContent />
            </WishlistProvider>
          </CartProvider>
        </ToastProvider>
      </CurrencyProvider>
    </Router>
  );
}
