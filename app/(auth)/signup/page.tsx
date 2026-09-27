import SignUpForm from '@/features/auth/components/SignUpForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forever Life - счастье превыше всего!',
  description: 'BAXT',
  // other metadata
};

export default function SignUp() {
  return <SignUpForm />;
}
