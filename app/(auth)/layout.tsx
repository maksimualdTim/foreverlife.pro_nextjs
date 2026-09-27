import GridShape from '@/features/auth/components/GridShape';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  const t = useTranslations('auth.login');
  return (
    <main className="min-h-screen bg-white">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        {/* Left side */}
        <section className="flex w-full flex-1 flex-col lg:w-1/2">
          <div className="mx-auto flex w-full max-w-md flex-1 items-center px-6 py-10">
            {children}
          </div>
        </section>

        {/* Right side */}
        <section className="relative hidden min-h-screen w-1/2 items-center overflow-hidden bg-brand-purple lg:grid">
          <div className="relative z-10 flex items-center justify-center">
            <GridShape />

            <div className="flex max-w-xs flex-col items-center">
              <Link href="/" className="mb-4 block">
                <Image
                  width={231}
                  height={48}
                  src="/logo/auth-logo.svg"
                  alt="Forever Life"
                  priority
                />
              </Link>

              <p className="text-center text-white/70">{t('slogan')}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
