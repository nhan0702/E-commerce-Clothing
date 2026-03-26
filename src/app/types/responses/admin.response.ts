import type { ServerUser } from '@/app/types/models';

export interface AdminUsersQuery {
  page?: number;
  limit?: number;
  search?: string;
  role?: 'CUSTOMER' | 'ADMIN' | 'STAFF';
  status?: 'ACTIVE' | 'BANNED' | 'PENDING';
}

export interface AdminUsersResponse {
  success: boolean;
  data: {
    users: ServerUser[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface UpdateUserPayload {
  status?: 'ACTIVE' | 'BANNED' | 'PENDING';
  role?: 'CUSTOMER' | 'ADMIN' | 'STAFF';
}
