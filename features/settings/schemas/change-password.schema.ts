import { z } from 'zod';

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Введите текущий пароль'),

    newPassword: z
      .string()
      .min(8, 'Новый пароль должен содержать минимум 8 символов')
      .max(128, 'Новый пароль не должен превышать 128 символов'),

    passwordConfirmation: z
      .string()
      .min(1, 'Подтвердите новый пароль')
      .max(128, 'Пароль не должен превышать 128 символов'),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword !== data.passwordConfirmation) {
      ctx.addIssue({
        code: 'custom',
        path: ['passwordConfirmation'],
        message: 'Пароли не совпадают',
      });
    }

    if (data.currentPassword === data.newPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['newPassword'],
        message: 'Новый пароль должен отличаться от текущего',
      });
    }
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
