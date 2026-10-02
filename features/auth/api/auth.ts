import { api } from '@/api/client';

const AUTH_BASE = '/api/v1/auth';

export type RegisterRequest = {
  phone: string;
  first_name: string;
  last_name: string;
  sponsor_id: number;
  password: string;
  password_confirmation: string;
};

export type RegisterResponse = {
  user_id: number;
  public_id: string;
  status: 'pending';
  activation_url: string;
  exchange_token: string;
  expires_at: string;
};

export function register(payload: RegisterRequest) {
  return api.post<RegisterResponse>(`${AUTH_BASE}/register`, {
    body: payload,
  });
}

export type ActivationStatus = 'pending' | 'verified' | 'expired';

export type ActivationStatusResponse = {
  status: ActivationStatus;
};

export function getActivationStatus(exchangeToken: string) {
  return api.get<ActivationStatusResponse>(`${AUTH_BASE}/activation/status`, {
    headers: {
      Authorization: `Bearer ${exchangeToken}`,
    },
  });
}

export function exchangeActivation(exchangeToken: string) {
  return api.post<void>(`${AUTH_BASE}/activation/exchange`, {
    headers: {
      Authorization: `Bearer ${exchangeToken}`,
    },
  });
}

export type LoginRequest = {
  phone: string;
  password: string;
  remember: boolean;
};

export type LoginErrorCode =
  'INVALID_CREDENTIALS' | 'ACCOUNT_NOT_ACTIVE' | 'ACCOUNT_BLOCKED';

export function login(payload: LoginRequest) {
  return api.post<void>('/api/v1/auth/login', {
    body: payload,
  });
}

export async function logout(): Promise<void> {
  await api.post<void>('/api/v1/auth/logout');
}

export type ChangePasswordRequest = {
  current_password: string;
  new_password: string;
  password_confirmation: string;
};

export async function changePassword(
  payload: ChangePasswordRequest
): Promise<void> {
  await api.post<void>('/api/v1/auth/change-password', {
    body: payload,
  });
}
