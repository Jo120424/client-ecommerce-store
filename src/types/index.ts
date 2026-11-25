export type SareeCategory =
  | "Kanjivaram Silk Sarees"
  | "Banarasi Sarees"
  | "Cotton Sarees"
  | "Soft Silk Sarees"
  | "Tussar Sarees"
  | "Designer Sarees"
  | "Linen Sarees"
  | "Silk Cotton Sarees";

export type SareeOccasion =
  | "Wedding"
  | "Bridal"
  | "Festive"
  | "Party wear"
  | "Everyday elegance";

export type ZariType =
  | "Pure Gold & Silver Zari"
  | "Tested Antique Zari"
  | "Fine Copper Zari"
  | "Matte Thread Work";

export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  category: SareeCategory;
  categorySlug: string;
  fabric: string;
  color: string;
  colorHex: string;
  price: number;
  originalPrice: number;
  discountPercentage?: number;
  inStock: boolean;
  stockCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  silkMarkCertified: boolean;
  zariType: ZariType;
  blousePiece: string;
  length: string; // e.g. "6.2 meters (including 80cm blouse)"
  weight: string; // e.g. "780 grams"
  weaveDuration: string; // e.g. "22 days on traditional pit loom"
  care: string;
  description: string;
  craftStory: string;
  images: string[];
  occasion: SareeOccasion[];
  rating: number;
  reviewCount: number;
  sku: string;
  borderType?: string;
  palluDetails?: string;
  loomOrigin: string; // e.g. "Kanchipuram, Tamil Nadu" or "Varanasi, Uttar Pradesh"
}

export interface Category {
  id: string;
  name: SareeCategory;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: number;
  featuredTag?: string;
}

export interface Occasion {
  id: string;
  name: SareeOccasion;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  badgeText: string;
}

export interface CuratedCollection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bannerImage: string;
  accentColor: string;
  productIds: string[];
  tag: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedBlouseOption?: "unstitched" | "custom-stitched";
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  sareePurchased: string;
  userImage?: string;
}

export type OrderStatus =
  | "Pending Inspection"
  | "Weaving in Loom"
  | "Quality Certified"
  | "Shipped via Courier"
  | "Delivered";

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  sku: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: "UPI" | "Credit Card" | "Net Banking" | "Cash on Delivery";
  paymentStatus: "Completed" | "Pending Verification" | "Refunded";
  status: OrderStatus;
  trackingNumber: string;
  courierName: string;
  estimatedDelivery: string;
}

export interface FilterOptions {
  categories: SareeCategory[];
  fabrics: string[];
  occasions: SareeOccasion[];
  colors: string[];
  zariTypes: ZariType[];
  priceRange: [number, number];
  inStockOnly: boolean;
  silkMarkOnly: boolean;
  searchQuery: string;
  sortBy: "featured" | "price-asc" | "price-desc" | "newest" | "rating";
}
