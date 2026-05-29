export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role: 'customer' | 'admin' | 'super_admin';
  is_verified: boolean;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  parent_id: string | null;
  description: string | null;
  tint: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price_cents: number;
  compare_at_price_cents: number | null;
  category_id: string;
  brand_id: string;
  tagline: string | null;
  is_active: boolean;
  is_featured: boolean;
  is_new: boolean;
  search_vector?: string;
  created_at: string;
  updated_at: string;
  images?: ProductImage[];
  variants?: ProductVariant[];
  brand?: Brand;
  category?: Category;
  age_groups?: string[];
  vip_exclusive?: boolean;
  tags?: string[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt: string | null;
  sort_order: number;
  is_primary: boolean;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  sku: string;
  price_cents: number;
  stock_quantity: number;
  attributes: Record<string, string>;
  is_active: boolean;
}

export interface Cart {
  id: string;
  user_id: string;
  status: 'active' | 'converted';
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  cart_id: string;
  product_id: string;
  variant_id: string | null;
  quantity: number;
  price_cents: number;
  product?: Product;
}

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  subtotal_cents: number;
  shipping_cents: number;
  discount_cents: number;
  total_cents: number;
  shipping_address: Address | null;
  billing_address: Address | null;
  shipping_method_id: string | null;
  payment_method: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  notes: string | null;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string | null;
  name: string;
  brand: string;
  price_cents: number;
  quantity: number;
  fulfilled_quantity: number;
  refunded_quantity: number;
  product?: Product;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  district: string;
  province: string;
  postal_code: string | null;
  is_default: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  title: string | null;
  body: string | null;
  is_verified_purchase: boolean;
  created_at: string;
  user?: Profile;
}

export interface Promotion {
  id: string;
  code: string;
  description: string | null;
  type: 'percentage' | 'fixed';
  value: number;
  min_order_cents: number;
  max_uses: number | null;
  used_count: number;
  starts_at: string;
  expires_at: string | null;
  is_active: boolean;
  created_at: string;
}

export interface LandingBanner {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link_url: string | null;
  position: number;
  is_active: boolean;
  created_at: string;
}

export interface StoreSetting {
  key: string;
  value: string;
  is_public: boolean;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  category: string;
  image_url: string | null;
  read_time: string;
  tint: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface CuratedCollection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  tint: string | null;
  item_count: number;
  is_active: boolean;
  created_at: string;
}

// Utility functions
export function formatPriceCents(cents: number): string {
  return 'Rs. ' + Math.round(cents / 100).toLocaleString('en-LK');
}

export function parsePriceString(priceStr: string): number {
  return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
}
