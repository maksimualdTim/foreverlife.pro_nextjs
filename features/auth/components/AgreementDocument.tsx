'use client';

import { ExternalLink } from 'lucide-react';

import { useLocale, useTranslations } from 'next-intl';

export default function AgreementDocument() {
  const locale = useLocale();

  const t = useTranslations('auth.signup.agreement');

  const documentUrl =
    locale === 'uz'
      ? '/documents/foreverlife_public_offer_uz.pdf'
      : '/documents/foreverlife_public_offer_ru.pdf';

  return (
    <div
      className="
        overflow-hidden
        rounded-xl
        border
        border-default-200
        bg-white
      "
    >
      <iframe
        key={documentUrl}
        src={documentUrl}
        title={t('documentTitle')}
        className="
          h-[420px]
          w-full
          border-0
        "
      />

      <a
        href={documentUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex
          items-center
          justify-center
          gap-2
          border-t
          border-default-200
          px-4
          py-3
          text-sm
          font-medium
          text-brand-action
          transition-colors
          hover:bg-default-50
        "
      >
        {t('openDocument')}

        <ExternalLink size={16} />
      </a>
    </div>
  );
}
