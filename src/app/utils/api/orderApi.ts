import type { Order, OrderItem } from '@/app/types/models';
import type { CreateOrderPayload, OrderResponse, OrdersListResponse } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function createOrderApi(payload: CreateOrderPayload): Promise<Order> {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create order');
  return json.order as Order;
}

export async function getMyOrdersApi(page?: number, limit?: number): Promise<Order[]> {
  const params = new URLSearchParams();
  if (page) params.set('page', String(page));
  if (limit) params.set('limit', String(limit));

  const res = await fetch(`${BASE_URL}/orders/my-orders?${params.toString()}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch orders');
  return json.data as Order[];
}

export async function getMyOrderDetailApi(orderId: string): Promise<Order> {
  const res = await fetch(`${BASE_URL}/orders/my-orders/${orderId}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch order detail');
  return json.data as Order;
}

export async function cancelOrderApi(orderId: string): Promise<Order> {
  const res = await fetch(`${BASE_URL}/orders/${orderId}/cancel`, {
    method: 'POST',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to cancel order');
  return json.data as Order;
}

export async function returnRequestApi(orderId: string, reason: string, images?: File[]): Promise<Order> {
  const formData = new FormData();
  formData.append('reason', reason);
  if (images && images.length > 0) {
    images.forEach((img, idx) => formData.append(`images`, img));
  }

  const res = await fetch(`${BASE_URL}/orders/${orderId}/return-request`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` },
    body: formData,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to submit return request');
  return json.data as Order;
}