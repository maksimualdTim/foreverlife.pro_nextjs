export type QueryValue = string | number | boolean | null | undefined;

export type QueryParams = Record<string, QueryValue | QueryValue[]>;

export type ApiRequestOptions = Omit<RequestInit, 'body' | 'method'> & {
  query?: QueryParams;

  body?: unknown | FormData | null;
};
