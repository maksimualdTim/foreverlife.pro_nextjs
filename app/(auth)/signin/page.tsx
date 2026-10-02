// app/(auth)/login/page.tsx

import type { Metadata } from 'next';

import SignInForm from '@/features/auth/components/SignInForm';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Forever Life - счастье превыше всего!',
  description: 'BAXT',
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading sign in...</div>}>
      <SignInForm />
    </Suspense>
  );
}
