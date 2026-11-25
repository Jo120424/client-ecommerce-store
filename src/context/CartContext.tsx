import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { Product, CartItem } from "../types";
import { useToast } from "./ToastContext";

interface Coupon {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  description: string;
}

const AVAILABLE_COUPONS: Record<string, Coupon> = {
  HERITAGE10: {
    code: "HERITAGE10",
    type: "percentage",
    value: 10,
    description: "10% Royal Privilege Discount"
  },
  BRIDAL15: {
    code: "BRIDAL15",
    type: "percentage",
    value: 15,
    description: "15% Bridal Troussau Celebration Offer"
  },
  ROYAL500: {
    code: "ROYAL500",
    type: "fixed",
    value: 500,
    description: "₹500 Flat Artisan Welcome Bonus"
  }
};

const FREE_SHIPPING_THRESHOLD = 2999;
const GIFT_WRAP_FEE = 150;

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedBlouseOption?: "unstitched" | "custom-stitched") => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  giftWrapFee: number;
  total: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  couponCode: string | null;
  couponDetails: Coupon | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  giftWrap: boolean;
  setGiftWrap: (enabled: boolean) => void;
  giftMessage: string;
  setGiftMessage: (msg: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("vanya_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState<string | null>(() => {
    return localStorage.getItem("vanya_coupon") || null;
  });
  const [giftWrap, setGiftWrap] = useState<boolean>(false);
  const [giftMessage, setGiftMessage] = useState<string>("");

  useEffect(() => {
    try {
      localStorage.setItem("vanya_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cart]);

  useEffect(() => {
    if (couponCode) {
      localStorage.setItem("vanya_coupon", couponCode);
    } else {
      localStorage.removeItem("vanya_coupon");
    }
  }, [couponCode]);

  const addToCart = (
    product: Product,
    quantity: number = 1,
    selectedBlouseOption: "unstitched" | "custom-stitched" = "unstitched"
  ) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedBlouseOption }];
    });

    showToast("Added to Shopping Bag", `${product.name} (${quantity})`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find((i) => i.product.id === productId);
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
    if (item) {
      showToast("Removed from Bag", item.product.name, "info");
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode(null);
    setGiftWrap(false);
    setGiftMessage("");
    localStorage.removeItem("vanya_cart");
    localStorage.removeItem("vanya_coupon");
  };

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const couponDetails = useMemo(() => {
    if (!couponCode) return null;
    return AVAILABLE_COUPONS[couponCode.toUpperCase()] || null;
  }, [couponCode]);

  const discount = useMemo(() => {
    if (!couponDetails || subtotal === 0) return 0;
    if (couponDetails.type === "percentage") {
      return Math.round((subtotal * couponDetails.value) / 100);
    }
    return Math.min(couponDetails.value, subtotal);
  }, [couponDetails, subtotal]);

  const shippingFee = useMemo(() => {
    if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) {
      return 0;
    }
    return 250; // nominal standard shipping
  }, [subtotal]);

  const giftWrapFee = giftWrap ? GIFT_WRAP_FEE : 0;

  const total = useMemo(() => {
    return Math.max(0, subtotal - discount + shippingFee + giftWrapFee);
  }, [subtotal, discount, shippingFee, giftWrapFee]);

  const amountNeededForFreeShipping = useMemo(() => {
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  }, [subtotal]);

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (AVAILABLE_COUPONS[cleanCode]) {
      setCouponCode(cleanCode);
      showToast("Coupon Applied Successfully!", AVAILABLE_COUPONS[cleanCode].description);
      return true;
    }
    showToast("Invalid Coupon Code", "Try using HERITAGE10 for 10% privilege discount", "warning");
    return false;
  };

  const removeCoupon = () => {
    setCouponCode(null);
    showToast("Coupon Removed", "Discount has been updated", "info");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        discount,
        shippingFee,
        giftWrapFee,
        total,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountNeededForFreeShipping,
        isCartOpen,
        setIsCartOpen,
        couponCode,
        couponDetails,
        applyCoupon,
        removeCoupon,
        giftWrap,
        setGiftWrap,
        giftMessage,
        setGiftMessage
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
