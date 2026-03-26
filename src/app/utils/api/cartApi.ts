import type { Cart, CartItem } from '@/app/types/models';
import type { AddToCartPayload, UpdateCartQuantityPayload, ApplyCouponPayload, CartResponse } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function getCartApi(): Promise<Cart> {
  const res = await fetch(`${BASE_URL}/cart`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch cart');
  return json.data as Cart;
}

export async function addToCartApi(payload: AddToCartPayload): Promise<Cart> {
  const res = await fetch(`${BASE_URL}/cart/items`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to add item to cart');
  return json.data as Cart;
}

export async function updateCartItemApi(variantId: string, payload: UpdateCartQuantityPayload): Promise<Cart> {
  const res = await fetch(`${BASE_URL}/cart/items/${variantId}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update cart item');
  return json.data as Cart;
}

export async function removeCartItemApi(variantId: string): Promise<Cart> {
  const res = await fetch(`${BASE_URL}/cart/items/${variantId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to remove cart item');
  return json.data as Cart;
}

export async function applyCouponApi(payload: ApplyCouponPayload): Promise<Cart> {
  const res = await fetch(`${BASE_URL}/cart/coupon`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to apply coupon');
  return json.data as Cart;
}

export async function removeCouponApi(): Promise<Cart> {
  const res = await fetch(`${BASE_URL}/cart/coupon`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to remove coupon');
  return json.data as Cart;
}

export async function clearCartApi(): Promise<void> {
  const res = await fetch(`${BASE_URL}/cart`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to clear cart');
}