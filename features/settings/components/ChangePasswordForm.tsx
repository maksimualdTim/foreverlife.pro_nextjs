'use client';

import { useState } from 'react';

import { Button, Spinner } from '@heroui/react';

import { CheckCircle2, KeyRound, LockKeyhole } from 'lucide-react';

import { FormProvider, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { ApiError } from '@/api/error';

import { changePassword } from '@/features/auth/api/auth';

import PasswordField from '@/features/auth/components/PasswordField';

import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '../schemas/change-password.schema';
import { useTranslations } from 'next-intl';

export function ChangePasswordForm() {
  const t = useTranslations('office.settings.password');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [requestError, setRequestError] = useState<string | null>(null);

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),

    /*
     * Нам нужно, чтобы isValid обновлялся
     * сразу во время заполнения формы.
     */
    mode: 'onChange',

    defaultValues: {
      currentPassword: '',
      newPassword: '',
      passwordConfirmation: '',
    },
  });

  const {
    formState: { isSubmitting, isValid },
  } = form;

  const onSubmit = async (values: ChangePasswordFormValues) => {
    setRequestError(null);
    setSuccessMessage(null);

    try {
      await changePassword({
        current_password: values.currentPassword,

        new_password: values.newPassword,

        password_confirmation: values.passwordConfirmation,
      });

      form.reset();

      setSuccessMessage('Пароль успешно изменён');
    } catch (error) {
      setRequestError(getChangePasswordErrorMessage(error));
    }
  };

  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border border-default-200
        bg-background
      "
    >
      {/* Header */}
      <div
        className="
          flex items-start gap-4
          border-b border-default-200
          px-5 py-5
          sm:px-6
        "
      >
        <div
          className="
            flex size-11
            shrink-0
            items-center justify-center
            rounded-xl
            bg-brand-action-soft
            text-brand-action
          "
        >
          <KeyRound size={21} strokeWidth={1.8} />
        </div>

        <div>
          <h2
            className="
              text-base
              font-semibold
              text-foreground
              sm:text-lg
            "
          >
            {t('title')}
          </h2>

          <p
            className="
              mt-1
              text-sm
              leading-5
              text-default-500
            "
          >
            {t('description')}
          </p>
        </div>
      </div>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {/* Form content */}
          <div
            className="
              px-5 py-6
              sm:px-6
            "
          >
            <div
              className="
                grid grid-cols-1
                gap-5
                lg:grid-cols-3
              "
            >
              <PasswordField<ChangePasswordFormValues>
                name="currentPassword"
                label={t('current')}
                placeholder={t('currentPlaceholder')}
                autoComplete="current-password"
                showPasswordLabel="Показать пароль"
                hidePasswordLabel="Скрыть пароль"
              />

              <PasswordField<ChangePasswordFormValues>
                name="newPassword"
                label={t('new')}
                placeholder={t('newPlaceholder')}
                autoComplete="new-password"
                showPasswordLabel="Показать пароль"
                hidePasswordLabel="Скрыть пароль"
                minLength={8}
                maxLength={128}
              />

              <PasswordField<ChangePasswordFormValues>
                name="passwordConfirmation"
                label={t('repeat')}
                placeholder={t('repeatPlaceholder')}
                autoComplete="new-password"
                showPasswordLabel="Показать пароль"
                hidePasswordLabel="Скрыть пароль"
                minLength={8}
                maxLength={128}
              />
            </div>

            {requestError && (
              <div
                role="alert"
                className="
                  mt-5
                  flex items-start gap-3
                  rounded-xl
                  border border-danger/20
                  bg-danger/5
                  px-4 py-3
                  text-sm
                  text-danger
                "
              >
                <LockKeyhole
                  size={18}
                  strokeWidth={1.8}
                  className="
                    mt-0.5 shrink-0
                  "
                />

                <span>{requestError}</span>
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="
                  mt-5
                  flex items-start gap-3
                  rounded-xl
                  border border-brand-teal/20
                  bg-brand-teal/5
                  px-4 py-3
                  text-sm
                  text-brand-teal
                "
              >
                <CheckCircle2
                  size={18}
                  strokeWidth={1.8}
                  className="
                    mt-0.5 shrink-0
                  "
                />

                <span>{successMessage}</span>
              </div>
            )}
          </div>

          {/* Footer */}
          <div
            className="
              flex justify-end
              border-t border-default-200
              px-5 py-4
              sm:px-6
            "
          >
            <Button
              type="submit"
              variant="primary"
              isPending={isSubmitting}
              isDisabled={!isValid || isSubmitting}
              className="
                min-w-[170px]
                bg-brand-action
                text-white
                hover:bg-brand-action-hover
                data-[pressed=true]:bg-brand-action-active
              "
            >
              {({ isPending }) => (
                <>
                  {isPending && <Spinner size="sm" color="current" />}

                  {isPending ? 'Сохранение...' : t('change')}
                </>
              )}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

function getChangePasswordErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.code) {
      case 'INVALID_CURRENT_PASSWORD':
        return 'Текущий пароль указан неверно';

      case 'PASSWORD_TOO_WEAK':
        return 'Новый пароль не соответствует требованиям безопасности';

      case 'PASSWORD_SAME_AS_CURRENT':
        return 'Новый пароль должен отличаться от текущего';

      default:
        return error.message || 'Не удалось изменить пароль';
    }
  }

  return 'Не удалось изменить пароль';
}
