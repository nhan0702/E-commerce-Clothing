import type { ServerUser } from '@/app/types/models/user.model';

// ── Payloads ──────────────────────────────────────────

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  date_of_birth?: string;
  preferences?: Record<string, unknown>;
}

// ── Responses ─────────────────────────────────────────

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: ServerUser;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: ServerUser;
    token: string;
  };
}
