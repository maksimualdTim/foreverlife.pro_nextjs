import { z } from 'zod';

type Translate = (key: string) => string;

export const createLoginSchema = (t: Translate, isPhoneValid: () => boolean) =>
  z.object({
    phone: z
      .string()
      .min(1, t('required.phone'))
      .refine(() => isPhoneValid(), t('phone.invalid')),

    password: z.string().min(1, t('required.password')),

    remember: z.boolean(),
  });

export type LoginFormValues = {
  phone: string;
  password: string;
  remember: boolean;
};
