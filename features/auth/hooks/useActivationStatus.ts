'use client';

import useSWR from 'swr';

import { getActivationStatus } from '../api/auth';

export function useActivationStatus(exchangeToken: string | null) {
  const swr = useSWR(
    exchangeToken ? ['auth', 'activation-status', exchangeToken] : null,

    ([, , token]) => getActivationStatus(token),

    {
      refreshInterval: (data) => {
        if (!data || data.status === 'pending') {
          return 1000;
        }

        return 0;
      },

      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    }
  );

  return swr;
}
