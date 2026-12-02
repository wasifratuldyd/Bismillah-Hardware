export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  productCount: number;
  image: string;
  displayOrder: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface BulkPricingTier {
  minQty: number;
  unitPriceBdt: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  /** Active selling price in BDT (discounted price if on offer) */
  priceBdt: number;
  /** Original price before discount, if applicable */
  compareAtPriceBdt?: number;
  unit: string;
  stockQty: number;
  reorderThreshold: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isSpecialOffer: boolean;
  warranty: string;
  origin: string;
  image: string;
  tags: string[];
  specifications: ProductSpecification[];
  bulkTiers?: BulkPricingTier[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductSearchQuery {
  q?: string;
  category?: string;
  brand?: string;
  minPriceBdt?: number;
  maxPriceBdt?: number;
  inStockOnly?: boolean;
  featuredOnly?: boolean;
  bestSellerOnly?: boolean;
  newArrivalOnly?: boolean;
  specialOfferOnly?: boolean;
  sortBy?: "relevance" | "price_asc" | "price_desc" | "bestselling" | "rating" | "newest";
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  image: string;
  unit: string;
  priceBdt: number;
  compareAtPriceBdt?: number;
  quantity: number;
  maxStock: number;
}

export type DeliveryCityZone =
  | "Chattogram City"
  | "Dhaka Metro"
  | "Other District Courier"
  | "Showroom Pickup (Chattogram)";

export type PaymentMethodId = "cod" | "bkash" | "nagad" | "bank_transfer";

export interface PaymentMethodDescriptor {
  id: PaymentMethodId;
  name: string;
  subtitle: string;
  status: "active" | "requires_credentials";
  description: string;
  requiredEnvVars?: string[];
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  slug: string;
  image: string;
  unit: string;
  unitPriceBdt: number;
  quantity: number;
  lineTotalBdt: number;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  note: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  orderNotes?: string;
  items: OrderItem[];
  subtotalBdt: number;
  deliveryChargeBdt: number;
  totalBdt: number;
  paymentMethod: PaymentMethodId;
  paymentStatus: "Cash on Delivery" | "Merchant Credentials Required" | "Paid" | "Cancelled";
  status: OrderStatus;
  timeline: OrderTimelineEvent[];
  createdAt: string;
  updatedAt: string;
}

export type UserRole = "customer" | "admin";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  role: UserRole;
  createdAt: string;
}

export interface StoredUser extends PublicUser {
  passwordHash: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "new" | "reviewed";
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}
