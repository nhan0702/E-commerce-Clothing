export interface User {
  user_id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  avatar_url: string | null;
  gender?: 'MALE' | 'FEMALE' | 'OTHER' | null;
  date_of_birth?: string | null;
  preferences?: Record<string, unknown> | null;
  role: 'CUSTOMER' | 'ADMIN' | 'STAFF';
  status: 'ACTIVE' | 'BANNED' | 'PENDING';
  loyalty_points: number;
  tier_level: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
  is_email_verified: boolean;
  auth_provider: string;
  auth_provider_id?: string | null;
  last_login_at?: string | null;
  updated_at: string;
  created_at: string;
}

export interface ServerUser {
  user_id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  avatar_url: string | null;
  gender?: 'MALE' | 'FEMALE' | 'OTHER' | null;
  date_of_birth?: string | null;
  preferences?: Record<string, unknown> | null;
  auth_provider: string;
  auth_provider_id?: string | null;
  loyalty_points: number;
  tier_level: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
  role: 'CUSTOMER' | 'ADMIN' | 'STAFF';
  status: 'ACTIVE' | 'BANNED' | 'PENDING';
  is_email_verified: boolean;
  last_login_at?: string | null;
  updated_at: string;
  created_at: string;
}
