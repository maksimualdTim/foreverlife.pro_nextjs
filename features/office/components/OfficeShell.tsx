'use client';

import { type ReactNode, useCallback, useState } from 'react';

import { logout } from '@/features/auth/api/auth';

import { useCurrentUser } from '../hooks/useCurrentUser';

import { OfficeSidebar } from './OfficeSidebar';

import { OfficeTopbar } from './OfficeTopbar';

import { OfficeMobileNavigation } from './OfficeMobileNavigation';

import type { OfficeRole } from '../types';

type OfficeShellProps = {
  children: ReactNode;
};

export function OfficeShell({ children }: OfficeShellProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const { user, error, isLoading } = useCurrentUser();

  const handleLogout = useCallback(async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logout();

      window.location.replace('/signin');
    } catch (error) {
      setIsLoggingOut(false);

      throw error;
    }
  }, [isLoggingOut]);

  if (isLoading) {
    return null;
  }

  if (error) {
    return null;
  }

  if (!user) {
    return null;
  }

  /**
   * Temporary fallback.
   *
   * Later:
   *
   * const role = user.role;
   */
  const role: OfficeRole = user.role ?? 'partner';

  return (
    <div
      className="
        min-h-screen
        bg-default-50
      "
    >
      <OfficeSidebar role={role} />

      <div
        className="
          min-h-screen
          lg:pl-[296px]
        "
      >
        <OfficeTopbar
          user={user}
          isLoggingOut={isLoggingOut}
          onLogout={handleLogout}
        />

        <main
          className="
            px-4
            py-6

            pb-[calc(96px+env(safe-area-inset-bottom))]

            sm:px-6

            lg:px-7
            lg:pb-7
          "
        >
          {children}
        </main>
      </div>

      <OfficeMobileNavigation
        role={role}
        user={user}
        isLoggingOut={isLoggingOut}
        onLogout={handleLogout}
      />
    </div>
  );
}
