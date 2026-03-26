import type { Notification } from '@/app/types/models';
import type { NotificationsResponse, UnreadCountResponse } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function getNotificationsApi(page?: number, limit?: number): Promise<Notification[]> {
  const params = new URLSearchParams();
  if (page) params.set('page', String(page));
  if (limit) params.set('limit', String(limit));

  const res = await fetch(`${BASE_URL}/notifications?${params.toString()}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch notifications');
  return json.data as Notification[];
}

export async function getUnreadCountApi(): Promise<number> {
  const res = await fetch(`${BASE_URL}/notifications/unread-count`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch unread count');
  return json.count as number;
}

export async function markNotificationAsReadApi(notificationId: string): Promise<Notification> {
  const res = await fetch(`${BASE_URL}/notifications/${notificationId}/read`, {
    method: 'PATCH',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to mark notification as read');
  return json.data as Notification;
}

export async function markAllAsReadApi(): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/read-all`, {
    method: 'PATCH',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to mark all as read');
}

export async function deleteNotificationApi(notificationId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/${notificationId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete notification');
}