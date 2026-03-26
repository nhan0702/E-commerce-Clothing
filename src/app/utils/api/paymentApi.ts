const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
  };
}

export interface PaymentCreateUrlPayload {
  orderId: string;
  paymentMethod: 'COD' | 'VNPAY' | 'MOMO' | 'ZALOPAY' | 'CREDIT_CARD' | 'STRIPE';
  callback_url?: string;
}

export interface PaymentCreateUrlResponse {
  paymentUrl?: string;
  payUrl?: string;
  deeplink?: string;
  [key: string]: unknown;
}

export interface PaymentVerifyResponse {
  [key: string]: unknown;
}

export interface PaymentStatus {
  payment_status: string;
  payment_method?: string;
  transaction_code?: string;
  payment_time?: string;
  [key: string]: unknown;
}

export async function createPaymentUrlApi(payload: PaymentCreateUrlPayload): Promise<PaymentCreateUrlResponse> {
  const res = await fetch(`${BASE_URL}/payments/create-url`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create payment URL');
  return (json.data || json) as PaymentCreateUrlResponse;
}

export async function verifyPaymentApi(orderId: string, paymentMethod?: string): Promise<PaymentVerifyResponse> {
  const params = new URLSearchParams();
  if (paymentMethod) params.set('paymentMethod', paymentMethod);

  const query = params.toString();
  const res = await fetch(`${BASE_URL}/payments/verify/${orderId}${query ? `?${query}` : ''}`, {
    headers: authHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to verify payment');
  return (json.payment || json.data || json) as PaymentVerifyResponse;
}

export async function getPaymentStatusApi(orderId: string): Promise<PaymentStatus> {
  const res = await fetch(`${BASE_URL}/payments/order/${orderId}`, { headers: authHeaders() });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to get payment status');
  return (json.payment || json.data || json) as PaymentStatus;
}
