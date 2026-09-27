'use client';

import { useEffect, useRef, useState } from 'react';

import { exchangeActivation } from '../api/auth';

import { useActivationStatus } from './useActivationStatus';

import { isApiError } from '@/api/error';

type ActivationState =
  'waiting' | 'exchanging' | 'authenticated' | 'expired' | 'error';

export function useTelegramActivation(exchangeToken: string) {
  const { data, error: pollingError } = useActivationStatus(exchangeToken);

  const [state, setState] = useState<ActivationState>('waiting');

  const [errorCode, setErrorCode] = useState<string | null>(null);

  const exchangingRef = useRef(false);

  useEffect(() => {
    if (data?.status === 'expired') {
      setState('expired');
      return;
    }

    if (data?.status !== 'verified' || exchangingRef.current) {
      return;
    }

    exchangingRef.current = true;
    setState('exchanging');

    const run = async () => {
      try {
        await exchangeActivation(exchangeToken);

        setState('authenticated');
      } catch (error) {
        exchangingRef.current = false;

        setState('error');

        setErrorCode(isApiError(error) ? error.code : 'NETWORK_ERROR');
      }
    };

    void run();
  }, [data?.status, exchangeToken]);

  useEffect(() => {
    if (!pollingError) {
      return;
    }

    setState('error');

    setErrorCode(
      isApiError(pollingError) ? pollingError.code : 'NETWORK_ERROR'
    );
  }, [pollingError]);

  return {
    state,
    status: data?.status ?? 'pending',
    errorCode,
  };
}
