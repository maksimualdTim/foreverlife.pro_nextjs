export type ApiErrorDetails = {
  code: string;
  message?: string;
  [key: string]: unknown;
};

export type ApiErrorResponse = {
  error: ApiErrorDetails;
};

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly data: ApiErrorDetails;

  constructor(status: number, data: ApiErrorDetails) {
    super(data.message ?? data.code ?? `Request failed with status ${status}`);

    this.name = 'ApiError';
    this.status = status;
    this.code = data.code;
    this.data = data;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
