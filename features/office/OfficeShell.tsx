'use client';

import { type ReactNode, useCallback, useState } from 'react';

import { logout } from '@/features/auth/api/auth';

import { OfficeSidebar } from './OfficeSidebar';

import { OfficeTopbar, type OfficeUser } from './OfficeTopbar';

type OfficeShellProps = {
  children: ReactNode;
  user: OfficeUser;
};

export function OfficeShell({
  children,
  user,
}: OfficeShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = useCallback(async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logout();

      /*
       * Full navigation is intentional.
       *
       * It removes all client-side state and ensures
       * protected layouts/pages are rebuilt without
       * the old authenticated session.
       */
      window.location.replace('/signin');
    } catch (error) {
      setIsLoggingOut(false);

      throw error;
    }
  }, [isLoggingOut]);

  return (
    <div className="min-h-screen bg-default-50">
      <OfficeSidebar
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => {
          setIsMobileMenuOpen(false);
        }}
      />

      <div className="min-h-screen lg:pl-[296px]">
        <OfficeTopbar
          user={user}
          isLoggingOut={isLoggingOut}
          onLogout={handleLogout}
          onMenuOpen={() => {
            setIsMobileMenuOpen(true);
          }}
        />

        <main className="px-4 py-6 sm:px-6 lg:px-7">{children}</main>
      </div>
    </div>
  );
}
