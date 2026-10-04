import type { Metadata } from 'next';

import { ChangePasswordForm } from '@/features/settings/components/ChangePasswordForm';
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
  title: 'Настройки — Forever Life',
};

export default function SettingsPage() {
  const t = useTranslations('office.settings');
  return (
    <section
      className="
        mx-auto
        w-full
        max-w-6xl
      "
    >
      <div className="mb-6">
        <h1
          className="
            text-2xl
            font-semibold
            text-foreground
          "
        >
          {t('title')}
        </h1>

        <p
          className="
            mt-1
            text-sm
            text-default-500
          "
        >
          {t('description')}
        </p>
      </div>

      <ChangePasswordForm />
    </section>
  );
}
