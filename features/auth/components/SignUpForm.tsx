'use client';

import { useMemo, useRef, useState } from 'react';

import { useTranslations } from 'next-intl';

import { FormProvider, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import {
  createSignUpSchema,
  type SignUpFormValues,
} from '../schemas/signup.schema';

import { register, RegisterResponse } from '../api/auth';

import { isApiError } from '@/api/error';

import RegistrationFields from './RegistrationFields';
import AgreementStep from './AgreementStep';
import TelegramActivationStep from './TelegramActivationStep';

type SignUpStage = 'details' | 'agreement' | 'activation';

export default function SignUpForm() {
  const validation = useTranslations('validation.signup');

  const [stage, setStage] = useState<SignUpStage>('details');

  const [registration, setRegistration] = useState<RegisterResponse | null>(
    null
  );

  const [registrationError, setRegistrationError] = useState<string | null>(
    null
  );

  const [isRegistering, setIsRegistering] = useState(false);

  const phoneValidRef = useRef(false);

  const schema = useMemo(
    () => createSignUpSchema(validation, () => phoneValidRef.current),
    [validation]
  );

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(schema),

    defaultValues: {
      sponsorId: undefined,
      firstName: '',
      lastName: '',
      phone: '',
      password: '',
      confirmPassword: '',
      agreementAccepted: false,
    },
  });

  const handleRegister = async () => {
    if (isRegistering) {
      return;
    }

    setRegistrationError(null);
    setIsRegistering(true);

    try {
      const values = form.getValues();

      /*
       * sponsorId has already passed
       * registration-step validation.
       */
      if (values.sponsorId === undefined) {
        setStage('details');
        return;
      }

      const response = await register({
        phone: values.phone,
        first_name: values.firstName,
        last_name: values.lastName,
        sponsor_id: values.sponsorId,
        password: values.password,
        password_confirmation: values.confirmPassword,
      });

      setRegistration(response);

      setStage('activation');
    } catch (error) {
      if (isApiError(error)) {
        setRegistrationError(error.code);
        return;
      }

      setRegistrationError('Unexpected error');
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <FormProvider {...form}>
      {stage === 'details' && (
        <RegistrationFields
          onPhoneValidityChange={(valid) => {
            phoneValidRef.current = valid;
          }}
          onContinue={() => setStage('agreement')}
        />
      )}

      {stage === 'agreement' && (
        <AgreementStep
          onBack={() => setStage('details')}
          onContinue={() => {
            void handleRegister();
          }}
          isLoading={isRegistering}
          error={registrationError}
        />
      )}

      {stage === 'activation' && registration && (
        <TelegramActivationStep
          telegramUrl={registration.activation_url}
          exchangeToken={registration.exchange_token}
          expiresAt={registration.expires_at}
        />
      )}
    </FormProvider>
  );
}
