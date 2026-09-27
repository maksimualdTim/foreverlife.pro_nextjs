'use client';

import { ArrowLeft } from 'lucide-react';

import { Button, Checkbox, FieldError, TextField } from '@heroui/react';

import { Controller, useFormContext } from 'react-hook-form';

import { useTranslations } from 'next-intl';

import type { SignUpFormValues } from '../schemas/signup.schema';

import AgreementDocument from './AgreementDocument';

type Props = {
  onBack: () => void;
  onContinue: () => void;
  isLoading?: boolean;
  error?: string | null;
};

export default function AgreementStep({
  onBack,
  onContinue,
  isLoading = false,
  error,
}: Props) {
  const t = useTranslations('auth.signup.agreement');

  const {
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useFormContext<SignUpFormValues>();

  const handleContinue = async () => {
    const isValid = await trigger('agreementAccepted');

    if (!isValid) {
      return;
    }

    onContinue();
  };

  return (
    <div className="w-full max-w-md">
      <button
        type="button"
        onClick={onBack}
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
        "
      >
        <ArrowLeft size={18} />

        {t('back')}
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">{t('title')}</h1>

        <p className="mt-2 text-sm leading-6 text-muted">{t('subtitle')}</p>
      </div>

      <AgreementDocument />

      <div className="mt-5">
        <Controller
          name="agreementAccepted"
          control={control}
          render={({ field }) => (
            <TextField isInvalid={Boolean(errors.agreementAccepted)}>
              <Checkbox
                isSelected={field.value}
                onChange={(value) => {
                  field.onChange(value);

                  if (errors.agreementAccepted) {
                    void trigger('agreementAccepted');
                  }
                }}
              >
                <Checkbox.Content>
                  <Checkbox.Control className="before:bg-brand-action">
                    <Checkbox.Indicator />
                  </Checkbox.Control>

                  <span className="text-sm leading-5">{t('accept')}</span>
                </Checkbox.Content>
              </Checkbox>

              {errors.agreementAccepted && (
                <FieldError className="mt-2">
                  {errors.agreementAccepted.message}
                </FieldError>
              )}
            </TextField>
          )}
        />
      </div>

      <div className="mt-6 flex gap-3">
        <Button
          type="button"
          variant="secondary"
          className="flex-1"
          onPress={onBack}
          isDisabled={isSubmitting}
        >
          {t('back')}
        </Button>

        <Button
          type="button"
          className="
            flex-1
            bg-brand-action
            text-white
            hover:bg-brand-action-hover
            active:bg-brand-action-active
        "
          onPress={() => {
            void handleContinue();
          }}
          isDisabled={isSubmitting || isLoading}
          isPending={isLoading}
        >
          {t('continue')}
        </Button>
      </div>
      {error && (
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
          {error}
        </div>
      )}
    </div>
  );
}
