import type { Review } from '@/app/types/models';
import type { CreateReviewPayload, UpdateReviewPayload, ReviewsResponse } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function getProductReviewsApi(productId: string, page?: number, limit?: number): Promise<Review[]> {
  const params = new URLSearchParams();
  if (page) params.set('page', String(page));
  if (limit) params.set('limit', String(limit));

  const res = await fetch(`${BASE_URL}/reviews/product/${productId}?${params.toString()}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch reviews');
  return json.data as Review[];
}

export async function createReviewApi(payload: CreateReviewPayload): Promise<Review> {
  const res = await fetch(`${BASE_URL}/reviews`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create review');
  return json.data as Review;
}

export async function getMyReviewApi(productId: string): Promise<Review | null> {
  const res = await fetch(`${BASE_URL}/reviews/my-review/${productId}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch my review');
  return json.data as Review | null;
}

export async function updateReviewApi(reviewId: string, payload: UpdateReviewPayload): Promise<Review> {
  const res = await fetch(`${BASE_URL}/reviews/${reviewId}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update review');
  return json.data as Review;
}

export async function deleteReviewApi(reviewId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/reviews/${reviewId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete review');
}