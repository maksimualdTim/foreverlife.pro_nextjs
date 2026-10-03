'use client';

import { useCallback, useEffect, useState } from 'react';

import { getCurrentUser } from '../api/current-user';

import type { CurrentUser } from '../types';

export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<unknown>(null);

  const loadUser = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const currentUser = await getCurrentUser();

      setUser(currentUser);
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  return {
    user,
    isLoading,
    error,

    refetch: loadUser,
  };
}
