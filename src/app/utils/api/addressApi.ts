import type { Address } from '@/app/types/models';
import type { CreateAddressPayload, UpdateAddressPayload, AddressResponse } from '@/app/types/responses';

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export async function getAddressesApi(): Promise<Address[]> {
  const res = await fetch(`${BASE_URL}/addresses`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch addresses');
  return json.data as Address[];
}

export async function createAddressApi(payload: CreateAddressPayload): Promise<Address> {
  const res = await fetch(`${BASE_URL}/addresses`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create address');
  return json.data as Address;
}

export async function updateAddressApi(addressId: string, payload: UpdateAddressPayload): Promise<Address> {
  const res = await fetch(`${BASE_URL}/addresses/${addressId}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update address');
  return json.data as Address;
}

export async function deleteAddressApi(addressId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/addresses/${addressId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete address');
}