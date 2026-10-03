'use client';

import useSWR from 'swr';

import { CURRENT_USER_KEY, getCurrentUser } from '../api/current-user';

import type { CurrentUser } from '../types';

export function useCurrentUser() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<CurrentUser>(
    CURRENT_USER_KEY,
    () => getCurrentUser(),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,

      /*
       * 401 уже обрабатывает api/client.
       * Не нужно, чтобы SWR самостоятельно
       * бесконечно повторял запрос.
       */
      shouldRetryOnError: false,
    }
  );

  return {
    user: data ?? null,

    isLoading,
    isValidating,

    error,

    mutate,
  };
}
