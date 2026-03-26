export interface Address {
  address_id: string;
  user_id: string;
  recipient_name: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  is_default: boolean;
  created_at: string;
}

export interface Cart {
  cart_id: string;
  user_id: string;
  items: CartItem[];
  subtotal: number;
  discount?: number;
  total: number;
  coupon?: {
    coupon_id: string;
    code: string;
    discount_type: 'PERCENTAGE' | 'FIXED';
    discount_value: number;
  };
}

export interface CartItem {
  variant_id: string;
  variant: {
    variant_id: string;
    product: {
      product_id: string;
      name: string;
      images: { url: string }[];
    };
    size: { size_id: string; name: string };
    color: { color_id: string; name: string };
    price: number;
  };
  quantity: number;
}

export interface Order {
  order_id: string;
  order_code: string;
  user_id: string;
  customer_name: string;
  customer_phone: string;
  shipping_address: string;
  note?: string;
  payment_method: string;
  order_status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURN_REQUESTED';
  total_amount: number;
  items: OrderItem[];
  created_at: string;
}

export interface OrderItem {
  item_id: string;
  order_id: string;
  product_variant: {
    variant_id: string;
    product: {
      product_id: string;
      name: string;
      images: { url: string }[];
    };
    size: { size_id: string; name: string };
    color: { color_id: string; name: string };
    price: number;
  };
  quantity: number;
  price: number;
}

export interface WishlistItem {
  wishlist_id: string;
  user_id: string;
  product: {
    product_id: string;
    name: string;
    images: { url: string }[];
    price_range: { min: number; max: number };
  };
  created_at: string;
}

export interface Review {
  review_id: string;
  user_id: string;
  product_id: string;
  rating: number;
  comment?: string;
  images?: { url: string }[];
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string;
  user?: {
    user_id: string;
    full_name: string;
    avatar_url?: string;
  };
}

export interface Notification {
  notification_id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'ORDER' | 'PROMOTION' | 'SYSTEM';
  is_read: boolean;
  created_at: string;
}