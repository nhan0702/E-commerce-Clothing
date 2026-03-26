import type { Notification } from '../models';

export interface NotificationsResponse {
  message: string;
  data: Notification[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export interface UnreadCountResponse {
  count: number;
}