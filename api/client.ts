import { ApiError, type ApiErrorDetails, type ApiErrorResponse } from './error';

import type { ApiRequestOptions, QueryParams, QueryValue } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? '';

const REFRESH_PATH = '/api/v1/auth/refresh';
const LOGOUT_PATH = '/api/v1/auth/logout';
const LOGIN_PATH = '/api/v1/auth/login';

/**
 * Shared refresh request.
 *
 * If multiple API requests receive 401 at the same time,
 * they all wait for the same refresh operation instead of
 * sending multiple refresh requests.
 */
let refreshPromise: Promise<boolean> | null = null;

function buildQuery(params?: QueryParams): string {
  if (!params) {
    return '';
  }

  const searchParams = new URLSearchParams();

  const append = (key: string, value: QueryValue) => {
    if (value === undefined || value === null) {
      return;
    }

    searchParams.append(key, String(value));
  };

  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((item) => {
        append(key, item);
      });

      return;
    }

    append(key, value);
  });

  const query = searchParams.toString();

  return query ? `?${query}` : '';
}

function buildUrl(path: string, query?: QueryParams): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${API_BASE_URL}${normalizedPath}${buildQuery(query)}`;
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204 || response.status === 205) {
    return undefined as T;
  }

  const contentType = response.headers.get('content-type');

  if (contentType?.includes('application/json')) {
    return response.json() as Promise<T>;
  }

  return response.text() as Promise<T>;
}

async function parseError(response: Response): Promise<ApiErrorDetails> {
  const contentType = response.headers.get('content-type');

  if (contentType?.includes('application/json')) {
    try {
      const payload = (await response.json()) as Partial<ApiErrorResponse>;

      if (payload.error && typeof payload.error.code === 'string') {
        return payload.error;
      }
    } catch {
      // Invalid JSON.
    }
  }

  return {
    code: 'HTTP_ERROR',
    message: `Request failed with status ${response.status}`,
  };
}

/**
 * Attempts to create a new access token using the
 * HttpOnly refresh_token cookie.
 *
 * The refresh token itself is never read by JavaScript.
 */
async function refreshAccessToken(): Promise<boolean> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    try {
      const response = await fetch(buildUrl(REFRESH_PATH), {
        method: 'POST',

        credentials: 'include',

        headers: {
          Accept: 'application/json',
        },
      });

      return response.ok;
    } catch {
      return false;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

async function request<T>(
  method: string,
  path: string,
  options: ApiRequestOptions = {},
  allowRefresh = true
): Promise<T> {
  const { query, body, headers, ...requestInit } = options;

  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData;

  const requestHeaders = new Headers(headers);

  requestHeaders.set('Accept', 'application/json');

  if (body !== undefined && body !== null && !isFormData) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  const response = await fetch(buildUrl(path, query), {
    ...requestInit,

    method,

    headers: requestHeaders,

    credentials: requestInit.credentials ?? 'include',

    body:
      body === undefined || body === null
        ? undefined
        : isFormData
          ? body
          : JSON.stringify(body),
  });

  /**
   * Access token may have expired.
   *
   * Try refreshing it once and then repeat the
   * original request.
   */
  if (
    response.status === 401 &&
    allowRefresh &&
    path !== REFRESH_PATH &&
    path !== LOGOUT_PATH && 
    path !== LOGIN_PATH
  ) {
    const refreshed = await refreshAccessToken();

    if (refreshed) {
      return request<T>(method, path, options, false);
    }
  }

  if (!response.ok) {
    const error = await parseError(response);

    throw new ApiError(response.status, error);
  }

  return parseResponse<T>(response);
}

export const api = {
  get<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('GET', path, options);
  },

  post<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('POST', path, options);
  },

  put<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('PUT', path, options);
  },

  patch<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('PATCH', path, options);
  },

  delete<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('DELETE', path, options);
  },
};
