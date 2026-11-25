import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS_DATA } from "../data/products";
import { SAMPLE_ORDERS_DATA, ADMIN_SAMPLE_STATS } from "../data/orders";
import { CATEGORIES_DATA } from "../data/categories";
import { Product, Order, OrderStatus } from "../types";
import { useCurrency } from "../context/CurrencyContext";
import { useToast } from "../context/ToastContext";
import { dataService } from "../lib/supabase";
import {
  Shield,
  TrendingUp,
  ShoppingBag,
  Package,
  Layers,
  Search,
  Plus,
  Edit,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Truck,
  Eye,
  Filter,
  X,
  Sparkles,
  ArrowUpRight
} from "lucide-react";

export const AdminPage: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders" | "inventory">("overview");
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS_DATA);
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [productSearch, setProductSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  // New Saree Demo Form State
  const [newSaree, setNewSaree] = useState({
    name: "",
    category: "Kanjivaram Silk Sarees",
    price: 35000,
    originalPrice: 42000,
    fabric: "100% Pure Mulberry Silk",
    color: "Rani Pink & Gold",
    stockCount: 5,
    loomOrigin: "Kanchipuram, Tamil Nadu"
  });

  useEffect(() => {
    dataService.getOrders().then(setOrders);
  }, []);

  const handleUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    await dataService.updateOrderStatus(orderId, newStatus);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    showToast("Order Status Updated", `Order #${orderId} marked as ${newStatus}`);
  };

  const handleToggleStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, inStock: !p.inStock } : p
      )
    );
    showToast("Stock Status Toggled", `Product #${productId} inventory updated.`);
  };

  const handleCreateNewSaree = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSaree.name) return;

    const created: Product = {
      id: `saree-custom-${Date.now()}`,
      name: newSaree.name,
      slug: newSaree.name.toLowerCase().replace(/\s+/g, "-"),
      subtitle: `${newSaree.fabric} with Pure Gold Zari Weave`,
      category: newSaree.category as any,
      categorySlug: newSaree.category.toLowerCase().replace(/\s+/g, "-"),
      fabric: newSaree.fabric,
      color: newSaree.color,
      colorHex: "#6B1724",
      price: Number(newSaree.price),
      originalPrice: Number(newSaree.originalPrice),
      discountPercentage: 15,
      inStock: true,
      stockCount: Number(newSaree.stockCount),
      isNew: true,
      silkMarkCertified: true,
      zariType: "Pure Gold & Silver Zari",
      blousePiece: "Included running 85cm silk",
      length: "6.2 meters",
      weight: "750g",
      weaveDuration: "20 days",
      care: "Dry clean only",
      description: "Artisan handwoven heirloom added via Admin Portal preview.",
      craftStory: "Crafted on wooden pit looms by master artisans.",
      images: [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
      ],
      occasion: ["Wedding", "Bridal", "Festive"],
      rating: 5.0,
      reviewCount: 1,
      sku: `VH-NEW-${Math.floor(100 + Math.random() * 900)}`,
      loomOrigin: newSaree.loomOrigin
    };

    setProducts([created, ...products]);
    setShowAddModal(false);
    showToast("Saree Added Successfully!", `${created.name} (${created.sku}) is now active in catalogue.`);
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory =
      selectedCategoryFilter === "all" || p.category === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    return (
      o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(orderSearch.toLowerCase())
    );
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-24 text-[#2A221E]">
      {/* Top Prototype Security Disclaimer Notice */}
      <div className="bg-[#2A221E] text-[#FAF7F2] py-2 px-4 text-xs border-b border-[#C5A059]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="bg-[#C5A059] text-[#1A1412] px-2 py-0.5 rounded font-bold uppercase text-[10px]">
              Prototype Preview
            </span>
            <span>
              Visual demonstration for client approval. This dashboard uses sample data and does not represent secure production administration.
            </span>
          </div>
          <Link to="/" className="text-[#C5A059] hover:underline font-semibold hidden sm:inline">
            Back to Public Store &rarr;
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Dashboard Title & Tabs Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#C5A059]/25 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#C5A059]" />
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1724]">
                Atelier Merchant & Loom Portal
              </h1>
            </div>
            <p className="text-xs text-[#2A221E]/70 mt-0.5">
              Manage inventory, oversee pit loom commissions, and update client order fulfillment statuses.
            </p>
          </div>

          {/* Tab Navigation Buttons */}
          <div className="flex items-center gap-1.5 bg-white p-1 rounded border border-[#C5A059]/40">
            {[
              { id: "overview", label: "Overview & Sales" },
              { id: "products", label: "Product Management" },
              { id: "orders", label: `Orders (${orders.length})` },
              { id: "inventory", label: "Looms & Stock" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#6B1724] text-white shadow"
                    : "text-[#2A221E] hover:text-[#6B1724]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 1. OVERVIEW & SALES ANALYTICS TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8 pt-8">
            {/* Stat Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs text-[#2A221E]/70 font-semibold uppercase">
                  <span>Gross Monthly Volume</span>
                  <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +{ADMIN_SAMPLE_STATS.growthPercentage}%
                  </span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1724]">
                  {formatPrice(ADMIN_SAMPLE_STATS.monthlyRevenue)}
                </p>
                <p className="text-[11px] text-[#2A221E]/60">
                  Target: {formatPrice(2000000)} across 4 flagship clusters
                </p>
              </div>

              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs text-[#2A221E]/70 font-semibold uppercase">
                  <span>Total Orders Handled</span>
                  <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1724]">
                  {ADMIN_SAMPLE_STATS.totalOrders}
                </p>
                <p className="text-[11px] text-[#2A221E]/60">
                  Avg Value: {formatPrice(ADMIN_SAMPLE_STATS.averageOrderValue)} / order
                </p>
              </div>

              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs text-[#2A221E]/70 font-semibold uppercase">
                  <span>Active Wooden Pit Looms</span>
                  <Layers className="w-4 h-4 text-[#C5A059]" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1724]">
                  {ADMIN_SAMPLE_STATS.activeLooms} Looms
                </p>
                <p className="text-[11px] text-[#2A221E]/60">
                  Kanchipuram (8), Varanasi (6), Arani (4)
                </p>
              </div>

              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs text-[#2A221E]/70 font-semibold uppercase">
                  <span>Silk Mark Quality Audit</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-emerald-800">
                  {ADMIN_SAMPLE_STATS.silkMarkAuditedPercentage}%
                </p>
                <p className="text-[11px] text-[#2A221E]/60">
                  Zero synthetic warp defects detected this quarter
                </p>
              </div>
            </div>

            {/* Sales Chart Visualization Simulation */}
            <div className="bg-white p-6 rounded border border-[#C5A059]/40 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#6B1724]">
                    Revenue by Handloom Category (Current Quarter)
                  </h3>
                  <p className="text-xs text-[#2A221E]/70">
                    Demonstration distribution across bridal, festive, and everyday silks.
                  </p>
                </div>
                <span className="text-xs text-[#C5A059] font-bold uppercase tracking-wider">
                  Live Audit Data
                </span>
              </div>

              {/* Graphical Bar Breakdown */}
              <div className="space-y-3 pt-2">
                {[
                  { name: "Kanjivaram Silk Sarees", percentage: 48, revenue: 712800, color: "bg-[#6B1724]" },
                  { name: "Banarasi Pure Katan Brocades", percentage: 26, revenue: 386100, color: "bg-[#821F35]" },
                  { name: "Soft Silk & Feathered Weaves", percentage: 14, revenue: 207900, color: "bg-[#C5A059]" },
                  { name: "Tussar & Organic Cottons", percentage: 12, revenue: 178200, color: "bg-[#3D3430]" }
                ].map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{item.name}</span>
                      <span className="text-[#6B1724]">
                        {formatPrice(item.revenue)} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-[#FAF7F2] h-3 rounded-full overflow-hidden border border-[#C5A059]/20">
                      <div
                        className={`h-full ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders Preview */}
            <div className="bg-white p-6 rounded border border-[#C5A059]/40 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-[#6B1724]">
                  Recent Client Commissions
                </h3>
                <button
                  onClick={() => setActiveTab("orders")}
                  className="text-xs text-[#6B1724] hover:underline font-semibold"
                >
                  View All Orders &rarr;
                </button>
              </div>

              <div className="divide-y divide-[#C5A059]/20">
                {orders.slice(0, 3).map((o) => (
                  <div key={o.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#6B1724]">{o.orderNumber}</span>
                      <span className="text-[#2A221E]/60 ml-2">{o.customerName}</span>
                      <p className="text-[11px] text-[#2A221E]/70 mt-0.5">
                        {o.items.length} item(s) · {o.paymentMethod}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-serif font-bold text-sm text-[#6B1724]">
                        {formatPrice(o.total)}
                      </span>
                      <p className="text-[10px] text-emerald-700 font-semibold">{o.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. PRODUCT MANAGEMENT TABLE TAB */}
        {activeTab === "products" && (
          <div className="space-y-6 pt-8">
            {/* Top Toolbar: Search, Category Filter, and Add New Saree button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded border border-[#C5A059]/30">
              <div className="flex items-center gap-3 w-full sm:w-auto flex-1">
                <div className="relative flex-1 sm:max-w-xs">
                  <Search className="w-3.5 h-3.5 text-[#C5A059] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by title or SKU..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full text-xs pl-8 pr-3 py-2 bg-[#FAF7F2] border border-[#C5A059]/50 rounded focus:outline-none focus:border-[#6B1724]"
                  />
                </div>

                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="text-xs bg-[#FAF7F2] border border-[#C5A059]/50 rounded px-2.5 py-2 font-medium"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES_DATA.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#6B1724] hover:bg-[#821F35] text-white px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider border border-[#C5A059] shadow transition-colors"
              >
                <Plus className="w-4 h-4 text-[#C5A059]" />
                <span>Add New Saree Weave</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded border border-[#C5A059]/30 overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4ECE0]/80 text-[#6B1724] border-b border-[#C5A059]/30 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-3.5">Weave & Thumbnail</th>
                    <th className="p-3.5">SKU & Origin</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Price</th>
                    <th className="p-3.5">Inventory</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C5A059]/15">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF7F2] transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-10 h-12 object-cover rounded bg-[#F4ECE0] border border-[#C5A059]/30"
                          />
                          <div>
                            <Link
                              to={`/product/${p.id}`}
                              className="font-serif font-bold text-sm text-[#2A221E] hover:text-[#6B1724]"
                            >
                              {p.name}
                            </Link>
                            <p className="text-[10px] text-[#2A221E]/60">{p.fabric}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className="font-mono text-[11px] font-semibold text-[#6B1724]">
                          {p.sku}
                        </span>
                        <p className="text-[10px] text-[#2A221E]/60">{p.loomOrigin}</p>
                      </td>

                      <td className="p-3.5 text-[#2A221E]/80">{p.category}</td>

                      <td className="p-3.5 font-serif font-bold text-sm text-[#6B1724]">
                        {formatPrice(p.price)}
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold">{p.stockCount} in stock</span>
                      </td>

                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            p.inStock
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {p.inStock ? "Active / In-Stock" : "Loom Running"}
                        </span>
                      </td>

                      <td className="p-3.5 text-right space-x-2">
                        <button
                          onClick={() => handleToggleStock(p.id)}
                          className="text-xs text-[#6B1724] hover:underline font-semibold"
                        >
                          Toggle Stock
                        </button>
                        <Link
                          to={`/product/${p.id}`}
                          className="text-xs text-[#C5A059] hover:underline font-semibold"
                          title="View on store"
                        >
                          View &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. ORDERS MANAGEMENT TAB */}
        {activeTab === "orders" && (
          <div className="space-y-6 pt-8">
            {/* Search Orders */}
            <div className="bg-white p-4 rounded border border-[#C5A059]/30 flex items-center justify-between">
              <div className="relative w-full sm:max-w-md">
                <Search className="w-3.5 h-3.5 text-[#C5A059] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by Order #, Customer Name, or Email..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full text-xs pl-8 pr-3 py-2 bg-[#FAF7F2] border border-[#C5A059]/50 rounded focus:outline-none focus:border-[#6B1724]"
                />
              </div>

              <span className="text-xs font-semibold text-[#6B1724]">
                Total Orders: {orders.length}
              </span>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded border border-[#C5A059]/30 overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4ECE0]/80 text-[#6B1724] border-b border-[#C5A059]/30 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-3.5">Order Number</th>
                    <th className="p-3.5">Date & Time</th>
                    <th className="p-3.5">Customer & City</th>
                    <th className="p-3.5">Items</th>
                    <th className="p-3.5">Total & Payment</th>
                    <th className="p-3.5">Current Status</th>
                    <th className="p-3.5 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C5A059]/15">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-[#FAF7F2] transition-colors">
                      <td className="p-3.5 font-bold text-[#6B1724] font-mono">
                        {ord.orderNumber}
                      </td>

                      <td className="p-3.5 text-[#2A221E]/70">{ord.date}</td>

                      <td className="p-3.5">
                        <p className="font-semibold text-[#2A221E]">{ord.customerName}</p>
                        <p className="text-[10px] text-[#2A221E]/60">
                          {ord.shippingAddress.city}, {ord.shippingAddress.state}
                        </p>
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold">{ord.items.length} Saree(s)</span>
                        <p className="text-[10px] text-[#6B1724] truncate max-w-xs">
                          {ord.items[0]?.productName}
                        </p>
                      </td>

                      <td className="p-3.5">
                        <span className="font-serif font-bold text-sm text-[#6B1724]">
                          {formatPrice(ord.total)}
                        </span>
                        <p className="text-[10px] text-[#2A221E]/60">{ord.paymentMethod}</p>
                      </td>

                      <td className="p-3.5">
                        <span className="px-2.5 py-1 rounded bg-[#6B1724]/10 text-[#6B1724] border border-[#6B1724]/30 font-semibold text-[11px]">
                          {ord.status}
                        </span>
                      </td>

                      {/* Status Dropdown Interface */}
                      <td className="p-3.5 text-right">
                        <select
                          value={ord.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(ord.id, e.target.value as OrderStatus)
                          }
                          className="bg-white border border-[#C5A059] text-xs text-[#6B1724] rounded px-2 py-1 font-semibold focus:outline-none cursor-pointer"
                        >
                          <option value="Pending Inspection">Pending Inspection</option>
                          <option value="Weaving in Loom">Weaving in Loom</option>
                          <option value="Quality Certified">Quality Certified</option>
                          <option value="Shipped via Courier">Shipped via Courier</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. INVENTORY & LOOMS OVERVIEW TAB */}
        {activeTab === "inventory" && (
          <div className="space-y-6 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-3">
                <h4 className="font-serif text-base font-bold text-[#6B1724]">
                  Kanchipuram Temple Looms
                </h4>
                <p className="text-xs text-[#2A221E]/70 leading-relaxed font-light">
                  8 active Korvai pit looms in Chinna Kanchipuram. 3 bridal commissions currently progressing with certified 24k electroplated silver bullion zari.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#6B1724] border-t border-[#C5A059]/20 flex justify-between">
                  <span>Capacity: 85%</span>
                  <span>Est. Completion: 12 days</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-3">
                <h4 className="font-serif text-base font-bold text-[#6B1724]">
                  Varanasi Madanpura Guild
                </h4>
                <p className="text-xs text-[#2A221E]/70 leading-relaxed font-light">
                  6 handlooms dedicated to pure Kadhwa jaals and Shikargah motifs on Katan silk. Zero loose reverse threads verified.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#6B1724] border-t border-[#C5A059]/20 flex justify-between">
                  <span>Capacity: 92%</span>
                  <span>Est. Completion: 18 days</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded border border-[#C5A059]/40 shadow-sm space-y-3">
                <h4 className="font-serif text-base font-bold text-[#6B1724]">
                  Bengal Wild Tussar Clusters
                </h4>
                <p className="text-xs text-[#2A221E]/70 leading-relaxed font-light">
                  4 women artisan co-operatives in Santiniketan executing traditional Kantha running needlework on wild forest ghicha silk.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#6B1724] border-t border-[#C5A059]/20 flex justify-between">
                  <span>Capacity: 70%</span>
                  <span>Est. Completion: 7 days</span>
                </div>
              </div>
            </div>

            {/* Low Inventory Warnings */}
            <div className="bg-white p-6 rounded border border-[#C5A059]/40 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#6B1724] flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span>Low Stock Loom Recommissioning Alerts</span>
              </h3>
              <p className="text-xs text-[#2A221E]/70">
                The following master sarees have 2 or fewer pieces left in inventory vault.
              </p>

              <div className="divide-y divide-[#C5A059]/20">
                {products
                  .filter((p) => p.stockCount <= 3)
                  .map((p) => (
                    <div key={p.id} className="py-3 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#2A221E]">{p.name}</span>
                        <p className="text-[11px] text-[#6B1724]">
                          SKU: {p.sku} · {p.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-rose-700 font-bold bg-rose-50 px-2 py-0.5 rounded">
                          Only {p.stockCount} left
                        </span>
                        <button
                          onClick={() => {
                            setProducts((prev) =>
                              prev.map((i) =>
                                i.id === p.id ? { ...i, stockCount: i.stockCount + 5 } : i
                              )
                            );
                            showToast("Loom Recommissioned", `Added +5 pieces to ${p.name}`);
                          }}
                          className="block text-[11px] text-[#6B1724] hover:underline font-semibold mt-1"
                        >
                          Recommission +5 &rarr;
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Add New Saree Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative w-full max-w-lg bg-[#FAF7F2] rounded border-2 border-[#C5A059] shadow-2xl p-6 z-10 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/30">
              <h3 className="font-serif text-lg font-bold text-[#6B1724]">
                Commission & Add New Saree
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#2A221E] hover:text-[#6B1724]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewSaree} className="space-y-4 pt-4 text-xs">
              <div>
                <label className="block font-semibold uppercase mb-1">Saree Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Rani Pink Korvai Brocade"
                  value={newSaree.name}
                  onChange={(e) => setNewSaree({ ...newSaree, name: e.target.value })}
                  className="w-full p-2 bg-white border border-[#C5A059] rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold uppercase mb-1">Category</label>
                  <select
                    value={newSaree.category}
                    onChange={(e) => setNewSaree({ ...newSaree, category: e.target.value })}
                    className="w-full p-2 bg-white border border-[#C5A059] rounded"
                  >
                    {CATEGORIES_DATA.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Loom Origin</label>
                  <input
                    type="text"
                    value={newSaree.loomOrigin}
                    onChange={(e) => setNewSaree({ ...newSaree, loomOrigin: e.target.value })}
                    className="w-full p-2 bg-white border border-[#C5A059] rounded"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Price (₹ INR)</label>
                  <input
                    type="number"
                    value={newSaree.price}
                    onChange={(e) => setNewSaree({ ...newSaree, price: Number(e.target.value) })}
                    className="w-full p-2 bg-white border border-[#C5A059] rounded"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newSaree.stockCount}
                    onChange={(e) => setNewSaree({ ...newSaree, stockCount: Number(e.target.value) })}
                    className="w-full p-2 bg-white border border-[#C5A059] rounded"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-[#C5A059] rounded font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#6B1724] text-white rounded font-bold uppercase tracking-wider"
                >
                  Create Saree
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
