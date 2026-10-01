'use client';

import { useMemo, useRef, useState } from 'react';

import Link from 'next/link';

import { useRouter, useSearchParams } from 'next/navigation';

import { useTranslations } from 'next-intl';

import { Button, Checkbox } from '@heroui/react';

import { Controller, FormProvider, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import {
  createLoginSchema,
  type LoginFormValues,
} from '../schemas/signin.schema';

import { login, type LoginErrorCode } from '../api/auth';

import { isApiError } from '@/api/error';

import PhoneField from './PhoneField';
import PasswordField from './PasswordField';

type SubmitErrorCode = LoginErrorCode | 'NETWORK_ERROR' | 'UNKNOWN_ERROR';

export default function SignInForm() {
  const t = useTranslations('auth.login');

  const validation = useTranslations('validation');

  const router = useRouter();

  const searchParams = useSearchParams();

  const isPhoneValidRef = useRef(false);

  const [submitError, setSubmitError] = useState<SubmitErrorCode | null>(null);

  const loginSchema = useMemo(
    () => createLoginSchema(validation, () => isPhoneValidRef.current),
    [validation]
  );

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      phone: '',
      password: '',
      remember: false,
    },
  });

  const {
    control,
    handleSubmit,
    trigger,

    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (data: LoginFormValues) => {
    setSubmitError(null);

    try {
      await login({
        phone: data.phone,
        password: data.password,
        remember: data.remember,
      });

      const next = searchParams.get('next');

      const destination =
        next === '/office' || next?.startsWith('/office/') ? next : '/office';

      router.replace(destination);

      router.refresh();
    } catch (error) {
      if (!isApiError(error)) {
        setSubmitError('NETWORK_ERROR');

        return;
      }

      switch (error.code) {
        case 'INVALID_CREDENTIALS':
        case 'ACCOUNT_NOT_ACTIVE':
        case 'ACCOUNT_BLOCKED':
          setSubmitError(error.code);
          return;

        default:
          setSubmitError('UNKNOWN_ERROR');
      }
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">{t('title')}</h1>

        <p className="mt-2 text-sm text-muted">{t('subtitle')}</p>
      </div>

      <FormProvider {...form}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneField
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                onValidityChange={(isValid) => {
                  isPhoneValidRef.current = isValid;

                  if (errors.phone) {
                    void trigger('phone');
                  }
                }}
                error={errors.phone?.message}
                isRequired
              />
            )}
          />

          <PasswordField<LoginFormValues>
            name="password"
            label={t('password')}
            placeholder={t('passwordPlaceholder')}
            autoComplete="current-password"
            showPasswordLabel={t('showPassword')}
            hidePasswordLabel={t('hidePassword')}
          />

          <div className="flex items-center justify-between gap-4">
            <Controller
              name="remember"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="remember"
                  isSelected={field.value}
                  onChange={field.onChange}
                >
                  <Checkbox.Content>
                    <Checkbox.Control className="before:bg-brand-action">
                      <Checkbox.Indicator />
                    </Checkbox.Control>

                    {t('remember')}
                  </Checkbox.Content>
                </Checkbox>
              )}
            />

            <Link
              href="/reset-password"
              className="
                text-sm
                font-medium
                text-brand-action
                hover:text-brand-action-hover
                hover:underline
              "
            >
              {t('forgotPassword')}
            </Link>
          </div>

          {submitError && <LoginError code={submitError} />}

          <Button
            type="submit"
            isDisabled={isSubmitting}
            className="
              w-full
              bg-brand-action
              text-white
              hover:bg-brand-action-hover
              active:bg-brand-action-active
            "
          >
            {isSubmitting ? t('submitting') : t('submit')}
          </Button>
        </form>
      </FormProvider>

      <p className="mt-6 text-center text-sm text-muted">
        {t('noAccount')}{' '}
        <Link
          href="/signup"
          className="
            font-medium
            text-brand-action
            hover:text-brand-action-hover
            hover:underline
          "
        >
          {t('signup')}
        </Link>
      </p>
    </div>
  );
}

function LoginError({ code }: { code: SubmitErrorCode }) {
  const t = useTranslations('auth.login.errors');

  const messages: Record<SubmitErrorCode, string> = {
    INVALID_CREDENTIALS: t('invalidCredentials'),

    ACCOUNT_NOT_ACTIVE: t('accountNotActive'),

    ACCOUNT_BLOCKED: t('accountBlocked'),

    NETWORK_ERROR: t('network'),

    UNKNOWN_ERROR: t('unknown'),
  };

  return (
    <div
      role="alert"
      className="
        rounded-lg
        bg-danger-50
        px-4
        py-3
        text-sm
        text-danger
      "
    >
      {messages[code]}
    </div>
  );
}
