import type { Review } from '../models';

export interface CreateReviewPayload {
  product_id: string;
  rating: number;
  comment?: string;
  images?: File[];
}

export interface UpdateReviewPayload {
  rating?: number;
  comment?: string;
  images?: File[];
}

export interface ReviewsResponse {
  message: string;
  data: Review | Review[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}