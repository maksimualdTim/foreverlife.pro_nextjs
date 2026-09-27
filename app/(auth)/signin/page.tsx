// app/(auth)/login/page.tsx

import type { Metadata } from 'next';

import SignInForm from '@/features/auth/components/SignInForm';

export const metadata: Metadata = {
  title: 'Forever Life - счастье превыше всего!',
  description: 'BAXT',
};

export default function LoginPage() {
  return <SignInForm />;
}
