'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { Button, FieldError, Input, Label, TextField } from '@heroui/react';

import { Controller, useFormContext } from 'react-hook-form';

import type { SignUpFormValues } from '../schemas/signup.schema';

import PasswordField from './PasswordField';
import PhoneField from './PhoneField';
import SponsorField from './SponsorField';

type Props = {
  onPhoneValidityChange: (valid: boolean) => void;

  onContinue: () => void;
};

export default function RegistrationFields({
  onPhoneValidityChange,
  onContinue,
}: Props) {
  const t = useTranslations('auth.signup');

  const {
    register,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useFormContext<SignUpFormValues>();

  const handleContinue = async () => {
    /*
     * Validate only fields belonging to this step.
     *
     * agreementAccepted is intentionally not
     * validated here because it belongs to the
     * next registration step.
     */
    const isValid = await trigger([
      'sponsorId',
      'firstName',
      'lastName',
      'phone',
      'password',
      'confirmPassword',
    ]);

    if (!isValid) {
      return;
    }

    onContinue();
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">{t('title')}</h1>

        <p className="mt-2 text-sm text-muted">{t('subtitle')}</p>
      </div>

      <form
        className="space-y-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();

          void handleContinue();
        }}
      >
        <Controller
          name="sponsorId"
          control={control}
          render={({ field }) => (
            <SponsorField
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.sponsorId?.message}
              isRequired
            />
          )}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField
            isRequired
            isInvalid={Boolean(errors.firstName)}
            className="w-full"
          >
            <Label>{t('firstName')}</Label>

            <Input
              {...register('firstName')}
              type="text"
              autoComplete="given-name"
              placeholder={t('firstNamePlaceholder')}
              className="border-default-200 focus:border-brand-action focus:ring-brand-action"
            />

            {errors.firstName?.message && (
              <FieldError>{errors.firstName.message}</FieldError>
            )}
          </TextField>

          <TextField
            isRequired
            isInvalid={Boolean(errors.lastName)}
            className="w-full"
          >
            <Label>{t('lastName')}</Label>

            <Input
              {...register('lastName')}
              type="text"
              autoComplete="family-name"
              className="border-default-200 focus:border-brand-action focus:ring-brand-action"
              placeholder={t('lastNamePlaceholder')}
            />

            {errors.lastName?.message && (
              <FieldError>{errors.lastName.message}</FieldError>
            )}
          </TextField>
        </div>

        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneField
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              onValidityChange={(isValid) => {
                onPhoneValidityChange(isValid);

                /*
                 * If validation previously failed,
                 * immediately revalidate after
                 * intl-tel-input reports a change.
                 */
                if (errors.phone) {
                  void trigger('phone');
                }
              }}
              label={t('phone')}
              error={errors.phone?.message}
              isRequired
            />
          )}
        />

        <PasswordField<SignUpFormValues>
          name="password"
          label={t('password')}
          placeholder={t('passwordPlaceholder')}
          autoComplete="new-password"
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />

        <PasswordField<SignUpFormValues>
          name="confirmPassword"
          label={t('confirmPassword')}
          placeholder={t('confirmPasswordPlaceholder')}
          autoComplete="new-password"
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />

        <Button
          type="submit"
          className="
            w-full
            bg-brand-action
            text-white
            hover:bg-brand-action-hover
            active:bg-brand-action-active
          "
          isDisabled={isSubmitting}
        >
          {t('continue')}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        {t('alreadyHaveAccount')}{' '}
        <Link
          href="/signin"
          className="
            font-medium
            text-brand-action
            hover:text-brand-action-hover
            hover:underline
          "
        >
          {t('login')}
        </Link>
      </p>
    </div>
  );
}
