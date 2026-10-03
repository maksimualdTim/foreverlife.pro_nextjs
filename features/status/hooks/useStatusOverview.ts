'use client';

import useSWR from 'swr';

import { getStatusOverview } from '../api/status';

import type { StatusOverview } from '../types';

export const STATUS_OVERVIEW_KEY = '/api/v1/status';

export function useStatusOverview() {
  const { data, error, isLoading, isValidating, mutate } =
    useSWR<StatusOverview>(STATUS_OVERVIEW_KEY, getStatusOverview, {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    });

  return {
    status: data ?? null,

    isLoading,
    isValidating,

    error,

    mutate,
  };
}
