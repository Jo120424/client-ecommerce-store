// Supabase Integration Architecture & Preparation
// When the client is ready for production database integration,
// populate VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env

import { PRODUCTS_DATA } from "../data/products";
import { CATEGORIES_DATA } from "../data/categories";
import { SAMPLE_ORDERS_DATA } from "../data/orders";
import { Product, Order } from "../types";

export interface SupabaseConfig {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  isConfigured: boolean;
}

export const SUPABASE_CONFIG: SupabaseConfig = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
  isConfigured: Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)
};

/**
 * Data Service abstraction:
 * Currently serves realistic demonstration data from our verified mock dataset.
 * When Supabase credentials are provided, calls can simply be routed to `supabase.from('products').select(...)`
 */
export const dataService = {
  // Fetch all products with optional category / occasion filter
  getProducts: async (): Promise<Product[]> => {
    // Simulated micro-delay for realistic client review
    return new Promise((resolve) => {
      setTimeout(() => resolve([...PRODUCTS_DATA]), 100);
    });
  },

  // Fetch single product by id or slug
  getProductByIdOrSlug: async (idOrSlug: string): Promise<Product | undefined> => {
    return new Promise((resolve) => {
      const match = PRODUCTS_DATA.find(
        (p) => p.id === idOrSlug || p.slug === idOrSlug
      );
      setTimeout(() => resolve(match), 50);
    });
  },

  // Categories list
  getCategories: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...CATEGORIES_DATA]), 50);
    });
  },

  // Orders list (Admin)
  getOrders: async (): Promise<Order[]> => {
    const saved = localStorage.getItem("vanya_demo_orders");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [...SAMPLE_ORDERS_DATA];
  },

  // Save new order (Checkout)
  createOrder: async (newOrder: Order): Promise<Order> => {
    const currentOrders = await dataService.getOrders();
    const updated = [newOrder, ...currentOrders];
    localStorage.setItem("vanya_demo_orders", JSON.stringify(updated));
    return newOrder;
  },

  // Update order status (Admin)
  updateOrderStatus: async (orderId: string, status: Order["status"]): Promise<boolean> => {
    const currentOrders = await dataService.getOrders();
    const updated = currentOrders.map((o) =>
      o.id === orderId ? { ...o, status } : o
    );
    localStorage.setItem("vanya_demo_orders", JSON.stringify(updated));
    return true;
  }
};
