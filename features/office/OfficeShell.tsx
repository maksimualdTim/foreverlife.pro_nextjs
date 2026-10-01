'use client';

import { type ReactNode, useState } from 'react';

import { OfficeSidebar } from './OfficeSidebar';

import { OfficeTopbar, type OfficeUser } from './OfficeTopbar';

type OfficeShellProps = {
  children: ReactNode;
  user: OfficeUser;
  onLogout?: () => void | Promise<void>;
};

export function OfficeShell({ children, user, onLogout }: OfficeShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
          onLogout={onLogout}
          onMenuOpen={() => {
            setIsMobileMenuOpen(true);
          }}
        />

        <main className="px-4 py-6 sm:px-6 lg:px-7">{children}</main>
      </div>
    </div>
  );
}
