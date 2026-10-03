import { OfficeShell } from '@/features/office/components/OfficeShell';
import type { ReactNode } from 'react';

export default function OfficeLayout({ children }: { children: ReactNode }) {
  return <OfficeShell>{children}</OfficeShell>;
}
