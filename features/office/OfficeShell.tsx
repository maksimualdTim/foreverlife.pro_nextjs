import type { ReactNode } from 'react';

import { OfficeTopbar, type OfficeUser } from './OfficeTopbar';

import { OfficeSidebar } from './OfficeSidebar';

type OfficeShellProps = {
  children: ReactNode;

  user: OfficeUser;

  onLogout?: () => void | Promise<void>;
};

export function OfficeShell({ children, user, onLogout }: OfficeShellProps) {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <OfficeSidebar />

      <div className="min-h-screen lg:pl-[296px]">
        <OfficeTopbar user={user} onLogout={onLogout} />

        <main className="px-4 py-6 sm:px-6 lg:px-7">{children}</main>
      </div>
    </div>
  );
}
