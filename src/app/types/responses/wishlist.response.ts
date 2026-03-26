import type { WishlistItem } from '../models';

export interface AddToWishlistPayload {
  product_id: string;
}

export interface WishlistResponse {
  message: string;
  data: WishlistItem | WishlistItem[];
}