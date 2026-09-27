import { z } from 'zod';

type Translate = (key: string) => string;

export const createSignUpSchema = (t: Translate, isPhoneValid: () => boolean) =>
  z
    .object({
      sponsorId: z
        .number({
          message: t('sponsor.required'),
        })
        .int()
        .positive(t('sponsor.required'))
        .optional()
        .refine((value): value is number => value !== undefined, {
          message: t('sponsor.required'),
        }),

      firstName: z.string().trim().min(1, t('firstName.required')).max(100),

      lastName: z.string().trim().min(1, t('lastName.required')).max(100),

      phone: z
        .string()
        .min(1, t('phone.required'))
        .refine(() => isPhoneValid(), t('phone.invalid')),

      password: z.string().min(8, t('password.min')),

      confirmPassword: z.string().min(1, t('confirmPassword.required')),

      agreementAccepted: z.boolean().refine((value) => value === true, {
        message: t('agreement.required'),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ['confirmPassword'],
      message: t('confirmPassword.mismatch'),
    });

export type SignUpFormValues = z.input<ReturnType<typeof createSignUpSchema>>;
