import type { ServerUser } from '@/app/types/models';
import type { UpdateProfilePayload } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function getProfileApi(): Promise<ServerUser> {
  const res = await fetch(`${BASE_URL}/users/profile`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch profile');
  return json.data as ServerUser;
}

export async function updateProfileApi(payload: UpdateProfilePayload): Promise<ServerUser> {
  const res = await fetch(`${BASE_URL}/users/profile`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update profile');
  return json.data as ServerUser;
}

export async function uploadAvatarApi(file: File): Promise<ServerUser> {
  const formData = new FormData();
  formData.append('avatar', file);
  const res = await fetch(`${BASE_URL}/users/avatar`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` },
    body: formData,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to upload avatar');
  return json.data as ServerUser;
}

export async function sendVerificationOtpApi(): Promise<void> {
  const res = await fetch(`${BASE_URL}/users/send-verification-otp`, {
    method: 'POST',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to send OTP');
}

export async function verifyEmailApi(otp: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/users/verify-email`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ otp }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to verify email');
}
