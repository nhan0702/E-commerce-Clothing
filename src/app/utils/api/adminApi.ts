import type { ServerUser } from '@/app/types/models';
import type { AdminUsersQuery, AdminUsersResponse, UpdateUserPayload } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function adminGetUsersApi(query?: AdminUsersQuery): Promise<AdminUsersResponse> {
  const params = new URLSearchParams();
  if (query?.page) params.set('page', String(query.page));
  if (query?.limit) params.set('limit', String(query.limit));
  if (query?.search) params.set('search', query.search);
  if (query?.role) params.set('role', query.role);
  if (query?.status) params.set('status', query.status);

  const res = await fetch(`${BASE_URL}/admin/users?${params.toString()}`, {
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch users');
  return json as AdminUsersResponse;
}

export async function adminGetUserByIdApi(userId: string): Promise<ServerUser> {
  const res = await fetch(`${BASE_URL}/admin/users/${userId}`, {
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch user');
  return json.data as ServerUser;
}

export async function adminUpdateUserApi(userId: string, payload: UpdateUserPayload): Promise<ServerUser> {
  const res = await fetch(`${BASE_URL}/admin/users/${userId}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update user');
  return json.data as ServerUser;
}
