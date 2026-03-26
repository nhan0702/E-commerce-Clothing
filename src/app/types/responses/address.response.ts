import type { Address } from '../models';

export interface CreateAddressPayload {
  recipient_name: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  is_default?: boolean;
}

export interface UpdateAddressPayload {
  recipient_name?: string;
  phone?: string;
  address?: string;
  ward?: string;
  district?: string;
  city?: string;
  is_default?: boolean;
}

export interface AddressResponse {
  message: string;
  data: Address | Address[];
}