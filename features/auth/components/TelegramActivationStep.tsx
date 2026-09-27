'use client';

import { ArrowLeft, ExternalLink, LoaderCircle, Send } from 'lucide-react';

import { Button } from '@heroui/react';

import { useTranslations } from 'next-intl';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { useTelegramActivation } from '../hooks/useTelegramActivation';

type Props = {
  telegramUrl: string;
  exchangeToken: string;
  expiresAt: string;
  onBack?: () => void;
};

export default function TelegramActivationStep({
  telegramUrl,
  exchangeToken,
  expiresAt: _expiresAt,
  onBack,
}: Props) {
  const t = useTranslations('auth.signup.telegram');

  const router = useRouter();

  const { state, errorCode } = useTelegramActivation(exchangeToken);

  useEffect(() => {
    if (state !== 'authenticated') {
      return;
    }

    router.replace('/office');
    router.refresh();
  }, [state, router]);

  const handleOpenTelegram = () => {
    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
  };

  const isProcessing = state === 'exchanging';

  return (
    <div className="w-full max-w-md">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          disabled={isProcessing}
          className="
            mb-6
            inline-flex
            items-center
            gap-2
            text-sm
            font-medium
            text-muted
            transition-colors
            hover:text-foreground
            disabled:pointer-events-none
            disabled:opacity-50
          "
        >
          <ArrowLeft size={18} />

          {t('back')}
        </button>
      )}

      <div className="mb-8">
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
            mt-2
            text-sm
            leading-6
            text-muted
          "
        >
          {t('subtitle')}
        </p>
      </div>

      <div
        className="
          rounded-xl
          border
          border-default-200
          bg-default-50
          p-5
        "
      >
        <ol className="space-y-4">
          <li className="flex gap-3">
            <StepNumber>1</StepNumber>

            <div>
              <p className="text-sm font-medium text-foreground">
                {t('step1Title')}
              </p>

              <p className="mt-1 text-sm leading-5 text-muted">
                {t('step1Description')}
              </p>
            </div>
          </li>

          <li className="flex gap-3">
            <StepNumber>2</StepNumber>

            <div>
              <p className="text-sm font-medium text-foreground">
                {t('step2Title')}
              </p>

              <p className="mt-1 text-sm leading-5 text-muted">
                {t('step2Description')}
              </p>
            </div>
          </li>

          <li className="flex gap-3">
            <StepNumber>3</StepNumber>

            <div>
              <p className="text-sm font-medium text-foreground">
                {t('step3Title')}
              </p>

              <p className="mt-1 text-sm leading-5 text-muted">
                {t('step3Description')}
              </p>
            </div>
          </li>
        </ol>
      </div>

      <Button
        type="button"
        onPress={handleOpenTelegram}
        isDisabled={!telegramUrl || isProcessing}
        className="
          mt-6
          w-full
          bg-brand-action
          text-white
          hover:bg-brand-action-hover
          active:bg-brand-action-active
        "
      >
        <Send size={18} />

        {t('openTelegram')}

        <ExternalLink size={16} className="opacity-70" />
      </Button>

      <ActivationState state={state} errorCode={errorCode} />

      <p
        className="
          mt-4
          text-center
          text-xs
          leading-5
          text-muted
        "
      >
        {t('hint')}
      </p>
    </div>
  );
}

type ActivationStateProps = {
  state: 'waiting' | 'exchanging' | 'authenticated' | 'expired' | 'error';

  errorCode: string | null;
};

function ActivationState({ state, errorCode }: ActivationStateProps) {
  const t = useTranslations('auth.signup.telegram');

  if (state === 'waiting') {
    return (
      <div
        className="
          mt-4
          flex
          items-center
          justify-center
          gap-2
          text-sm
          text-muted
        "
      >
        <LoaderCircle size={16} className="animate-spin" />

        {t('waiting')}
      </div>
    );
  }

  if (state === 'exchanging' || state === 'authenticated') {
    return (
      <div
        className="
          mt-4
          flex
          items-center
          justify-center
          gap-2
          text-sm
          text-muted
        "
      >
        <LoaderCircle size={16} className="animate-spin" />

        {t('completing')}
      </div>
    );
  }

  if (state === 'expired') {
    return (
      <div
        className="
          mt-4
          rounded-lg
          bg-danger-50
          px-4
          py-3
          text-sm
          text-danger
        "
      >
        {t('expired')}
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div
        className="
          mt-4
          rounded-lg
          bg-danger-50
          px-4
          py-3
          text-sm
          text-danger
        "
      >
        {t('error')}

        {process.env.NODE_ENV === 'development' && errorCode && (
          <span className="ml-1">({errorCode})</span>
        )}
      </div>
    );
  }

  return null;
}

function StepNumber({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="
        flex
        size-7
        shrink-0
        items-center
        justify-center
        rounded-full
        bg-brand-action-soft
        text-xs
        font-semibold
        text-brand-action
      "
    >
      {children}
    </span>
  );
}
