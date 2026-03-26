const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export interface ProductListResponse {
  data?: unknown[];
  products?: unknown[];
  pagination?: { total: number; page: number; limit: number; pages: number };
  [key: string]: unknown;
}

export interface ProductDetailResponse {
  data?: unknown;
  product?: unknown;
  [key: string]: unknown;
}

export interface CategoriesResponse {
  data?: unknown[];
  categories?: unknown[];
  [key: string]: unknown;
}

export interface PromotionsResponse {
  data?: unknown[];
  promotions?: unknown[];
  [key: string]: unknown;
}

export interface ShippingMethodsResponse {
  shippingMethods?: unknown[];
  data?: unknown[];
  [key: string]: unknown;
}

export interface ShippingZonesResponse {
  shippingZones?: unknown[];
  data?: unknown[];
  [key: string]: unknown;
}

export interface CalculateShippingPayload {
  shipping_method_id: string;
  zone_id?: string;
  address?: string;
  district?: string;
  city?: string;
  ward?: string;
  weight?: number;
  subtotal?: number;
}

export interface CalculateShippingResponse {
  fee?: number;
  estimated_days?: number;
  [key: string]: unknown;
}

export interface CouponValidatePayload {
  code: string;
  total_amount?: number;
}

export interface CouponValidateResponse {
  valid: boolean;
  discount_amount?: number;
  coupon?: unknown;
  [key: string]: unknown;
}

// Public endpoints - no Authorization header by default
export async function getProductsApi(page?: number, limit?: number, categoryId?: string, search?: string): Promise<ProductListResponse> {
  const params = new URLSearchParams();
  if (page) params.set('page', String(page));
  if (limit) params.set('limit', String(limit));
  if (categoryId) params.set('categoryId', categoryId);
  if (search) params.set('search', search);

  const res = await fetch(`${BASE_URL}/products?${params.toString()}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch products');
  return json as ProductListResponse;
}

export async function getProductByIdApi(productId: string): Promise<ProductDetailResponse> {
  const res = await fetch(`${BASE_URL}/products/${productId}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch product');
  return json as ProductDetailResponse;
}

export async function getCategoriesApi(): Promise<CategoriesResponse> {
  const res = await fetch(`${BASE_URL}/categories`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch categories');
  return json as CategoriesResponse;
}

export async function getActivePromotionsApi(): Promise<PromotionsResponse> {
  const res = await fetch(`${BASE_URL}/promotions`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch promotions');
  return json as PromotionsResponse;
}

export async function getShippingMethodsApi(): Promise<ShippingMethodsResponse> {
  const res = await fetch(`${BASE_URL}/shipping`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch shipping methods');
  return json as ShippingMethodsResponse;
}

export async function getShippingZonesApi(): Promise<ShippingZonesResponse> {
  const res = await fetch(`${BASE_URL}/shipping/zones`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch shipping zones');
  return json as ShippingZonesResponse;
}

export async function calculateShippingApi(payload: CalculateShippingPayload): Promise<CalculateShippingResponse> {
  const res = await fetch(`${BASE_URL}/shipping/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to calculate shipping');
  return (json.data || json) as CalculateShippingResponse;
}

export async function validateCouponApi(payload: CouponValidatePayload): Promise<CouponValidateResponse> {
  const res = await fetch(`${BASE_URL}/coupons/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to validate coupon');
  return (json.data || json) as CouponValidateResponse;
}
