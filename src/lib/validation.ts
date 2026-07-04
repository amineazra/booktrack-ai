import { z } from 'zod';

export const emailSchema = z.string().email('Geçerli bir e-posta adresi girin');

export const passwordSchema = z
  .string()
  .min(8, 'Şifre en az 8 karakter olmalıdır');

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export type LoginInput = z.infer<typeof loginSchema>;
