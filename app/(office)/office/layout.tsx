import { OfficeShell } from '@/features/office/OfficeShell';
import type { ReactNode } from 'react';

export default async function CabinetLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Later replace this with actual auth/session user.
  const user = {
    firstName: 'Рано',
    lastName: 'Хамроева',
    publicId: '533733',
    phone: '998881410012',
    balance: 0,
    avatarUrl: null,
  };

  return <OfficeShell user={user}>{children}</OfficeShell>;
}
