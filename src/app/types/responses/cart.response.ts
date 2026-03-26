import type { Cart, CartItem } from '../models';

export interface AddToCartPayload {
  variant_id: string;
  quantity: number;
}

export interface UpdateCartQuantityPayload {
  quantity: number;
}

export interface ApplyCouponPayload {
  coupon_code: string;
}

export interface CartResponse {
  message: string;
  data: Cart;
}