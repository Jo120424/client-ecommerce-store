import { Order } from "../types";

export const SAMPLE_ORDERS_DATA: Order[] = [
  {
    id: "ord-1001",
    orderNumber: "VH-2026-8901",
    date: "24 Nov 2026, 02:45 PM",
    customerName: "Radhika Meenakshisundaram",
    customerEmail: "radhika.m@example.com",
    customerPhone: "+91 98401 22334",
    shippingAddress: {
      street: "Villa 14, Royal Palm Groves, ECR Road",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600115",
      country: "India"
    },
    items: [
      {
        productId: "saree-01",
        productName: "Royal Crimson & Gold Korvai Kanjivaram",
        productImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80",
        price: 38500,
        quantity: 1,
        sku: "VH-KAN-0192"
      }
    ],
    subtotal: 38500,
    discount: 3850,
    shippingFee: 0,
    total: 34650,
    paymentMethod: "UPI",
    paymentStatus: "Completed",
    status: "Quality Certified",
    trackingNumber: "BD-EXP-84729104",
    courierName: "Blue Dart Apex Air",
    estimatedDelivery: "27 Nov 2026"
  },
  {
    id: "ord-1002",
    orderNumber: "VH-2026-8902",
    date: "23 Nov 2026, 11:20 AM",
    customerName: "Gayathri Shankarnarayan",
    customerEmail: "gayathri.s@example.com",
    customerPhone: "+91 98202 55667",
    shippingAddress: {
      street: "Flat 802, Signature Towers, Cuffe Parade",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400005",
      country: "India"
    },
    items: [
      {
        productId: "saree-03",
        productName: "Varanasi Moonlit Raktambari Banarasi Brocade",
        productImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&q=80",
        price: 42000,
        quantity: 1,
        sku: "VH-BAN-0841"
      },
      {
        productId: "saree-06",
        productName: "Peacock Plum Soft Silk Saree",
        productImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=400&q=80",
        price: 18500,
        quantity: 1,
        sku: "VH-SFT-0408"
      }
    ],
    subtotal: 60500,
    discount: 6050,
    shippingFee: 0,
    total: 54450,
    paymentMethod: "Credit Card",
    paymentStatus: "Completed",
    status: "Shipped via Courier",
    trackingNumber: "DHL-INT-9932187",
    courierName: "DHL Express World",
    estimatedDelivery: "26 Nov 2026"
  },
  {
    id: "ord-1003",
    orderNumber: "VH-2026-8903",
    date: "22 Nov 2026, 06:15 PM",
    customerName: "Pooja Hegde",
    customerEmail: "pooja.h@example.com",
    customerPhone: "+91 97410 88990",
    shippingAddress: {
      street: "7th Cross, RMV 2nd Stage, Dollars Colony",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560094",
      country: "India"
    },
    items: [
      {
        productId: "saree-12",
        productName: "Organza Zardozi Rose Cocktail Saree",
        productImage: "https://images.unsplash.com/photo-1614777986387-015c2a89b696?auto=format&fit=crop&w=400&q=80",
        price: 27500,
        quantity: 1,
        sku: "VH-DES-0701"
      }
    ],
    subtotal: 27500,
    discount: 0,
    shippingFee: 0,
    total: 27500,
    paymentMethod: "Net Banking",
    paymentStatus: "Completed",
    status: "Pending Inspection",
    trackingNumber: "BD-EXP-84729105",
    courierName: "Blue Dart Apex Air",
    estimatedDelivery: "28 Nov 2026"
  },
  {
    id: "ord-1004",
    orderNumber: "VH-2026-8904",
    date: "21 Nov 2026, 09:30 AM",
    customerName: "Sunita Agarwal",
    customerEmail: "sunita.a@example.com",
    customerPhone: "+91 99100 44332",
    shippingAddress: {
      street: "B-44, Greater Kailash 1",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110048",
      country: "India"
    },
    items: [
      {
        productId: "saree-10",
        productName: "Pure Chettinad Handloom Cotton with Temple Borders",
        productImage: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=400&q=80",
        price: 4800,
        quantity: 2,
        sku: "VH-COT-0610"
      }
    ],
    subtotal: 9600,
    discount: 960,
    shippingFee: 0,
    total: 8640,
    paymentMethod: "UPI",
    paymentStatus: "Completed",
    status: "Delivered",
    trackingNumber: "DTDC-EXP-440192",
    courierName: "DTDC Prime",
    estimatedDelivery: "23 Nov 2026"
  }
];

export const ADMIN_SAMPLE_STATS = {
  monthlyRevenue: 1485000,
  growthPercentage: 24.8,
  totalOrders: 142,
  averageOrderValue: 28400,
  activeLooms: 18,
  pendingInspections: 6,
  readyToShip: 9,
  silkMarkAuditedPercentage: 100
};
