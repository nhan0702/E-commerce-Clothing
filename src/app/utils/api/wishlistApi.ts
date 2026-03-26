import type { WishlistItem } from '@/app/types/models';
import type { AddToWishlistPayload, WishlistResponse } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function getWishlistApi(): Promise<WishlistItem[]> {
  const res = await fetch(`${BASE_URL}/wishlist`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch wishlist');
  return json.data as WishlistItem[];
}

export async function addToWishlistApi(payload: AddToWishlistPayload): Promise<WishlistItem> {
  const res = await fetch(`${BASE_URL}/wishlist`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to add to wishlist');
  return json.data as WishlistItem;
}

export async function removeFromWishlistApi(productId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/wishlist/${productId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to remove from wishlist');
}

export async function checkInWishlistApi(productId: string): Promise<{ inWishlist: boolean }> {
  const res = await fetch(`${BASE_URL}/wishlist/check/${productId}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to check wishlist');
  return json as { inWishlist: boolean };
}