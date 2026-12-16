import { z } from 'zod';

export const SAFE_EMAIL_REGEX = /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,24}$/;

export const WEAK_PASSWORD_DENYLIST = new Set([
  '12345678',
  '123456789',
  '1234567890',
  'qwerty123',
  'abc12345',
  'abcd1234',
  'admin123',
  'fumimichi123',
  'password1',
  '00000000',
  '11111111',
]);

export function normalizeSecretInput(raw: string): string {
  return raw.normalize('NFKC');
}

export function isValidEmail(email: string): boolean {
  return (
    email.length >= 5 &&
    email.length <= 160 &&
    !email.includes('..') &&
    SAFE_EMAIL_REGEX.test(email)
  );
}

export function validateNewPasswordStrength(password: string, email?: string): string | null {
  if (password.length < 8 || password.length > 128) {
    return 'Mật khẩu cần từ 8 đến 128 ký tự.';
  }
  if (/^(.)\1+$/u.test(password)) {
    return 'Mật khẩu không được lặp cùng một ký tự.';
  }
  if (!/\p{L}/u.test(password) || !/[0-9\p{P}\p{S}]/u.test(password)) {
    return 'Mật khẩu cần kết hợp cả chữ cái và chữ số hoặc ký tự đặc biệt.';
  }
  const lower = password.toLowerCase();
  if (WEAK_PASSWORD_DENYLIST.has(lower)) {
    return 'Mật khẩu quá phổ biến và dễ đoán. Vui lòng chọn mật khẩu an toàn hơn.';
  }
  if (email) {
    const localPart = email.split('@')[0]?.trim().toLowerCase() ?? '';
    if (localPart.length >= 4 && lower === localPart) {
      return 'Mật khẩu không được trùng với tên tài khoản email.';
    }
  }
  return null;
}

export const emailSchema = z
  .string({ error: 'Vui lòng nhập địa chỉ email.' })
  .trim()
  .toLowerCase()
  .min(1, 'Vui lòng nhập địa chỉ email.')
  .refine(isValidEmail, 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@example.com).');

export const displayNameSchema = z
  .string({ error: 'Tên hiển thị phải là chuỗi ký tự.' })
  .trim()
  .max(60, 'Tên hiển thị tối đa 60 ký tự.')
  .optional()
  .default('');

export const loginFormSchema = z.object({
  email: emailSchema,
  password: z
    .string({ error: 'Vui lòng nhập mật khẩu.' })
    .transform(normalizeSecretInput)
    .pipe(
      z
        .string()
        .min(1, 'Vui lòng nhập mật khẩu.')
        .max(128, 'Mật khẩu tối đa 128 ký tự.')
    ),
});

export const registerFormSchema = z
  .object({
    displayName: displayNameSchema,
    email: emailSchema,
    password: z
      .string({ error: 'Vui lòng nhập mật khẩu.' })
      .transform(normalizeSecretInput),
  })
  .superRefine((data, ctx) => {
    const pwdErr = validateNewPasswordStrength(data.password, data.email);
    if (pwdErr) {
      ctx.addIssue({
        code: 'custom',
        path: ['password'],
        message: pwdErr,
      });
    }
  });

export const changePasswordFormSchema = z
  .object({
    currentPassword: z
      .string({ error: 'Vui lòng nhập mật khẩu hiện tại.' })
      .transform(normalizeSecretInput)
      .pipe(
        z
          .string()
          .min(1, 'Vui lòng nhập mật khẩu hiện tại.')
          .max(128, 'Mật khẩu hiện tại tối đa 128 ký tự.')
      ),
    newPassword: z
      .string({ error: 'Vui lòng nhập mật khẩu mới.' })
      .transform(normalizeSecretInput),
    email: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const pwdErr = validateNewPasswordStrength(data.newPassword, data.email);
    if (pwdErr) {
      ctx.addIssue({
        code: 'custom',
        path: ['newPassword'],
        message: pwdErr,
      });
      return;
    }
    if (data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['newPassword'],
        message: 'Mật khẩu mới cần khác với mật khẩu đang dùng.',
      });
    }
  });

export const deleteAccountFormSchema = z
  .object({
    currentPassword: z
      .string({ error: 'Vui lòng nhập mật khẩu hiện tại để xác nhận xóa.' })
      .transform(normalizeSecretInput)
      .pipe(
        z
          .string()
          .min(1, 'Vui lòng nhập mật khẩu hiện tại để xác nhận xóa.')
          .max(128, 'Mật khẩu hiện tại tối đa 128 ký tự.')
      ),
    confirmPhrase: z
      .string({ error: 'Vui lòng nhập chính xác cụm XOA TAI KHOAN để xác nhận.' })
      .transform((val) => val.trim().toUpperCase()),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPhrase !== 'XOA TAI KHOAN') {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPhrase'],
        message: 'Vui lòng gõ chính xác cụm XOA TAI KHOAN để xác nhận.',
      });
    }
  });

export const deleteOAuthAccountFormSchema = z
  .object({
    confirmPhrase: z
      .string({ error: 'Vui lòng nhập chính xác cụm XOA TAI KHOAN để xác nhận.' })
      .transform((val) => val.trim().toUpperCase()),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPhrase !== 'XOA TAI KHOAN') {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPhrase'],
        message: 'Vui lòng gõ chính xác cụm XOA TAI KHOAN để xác nhận.',
      });
    }
  });

export function extractZodFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = typeof issue.path[0] === 'string' ? issue.path[0] : '_form';
    if (!out[key]) {
      out[key] = issue.message;
    }
  }
  return out;
}

export function getFirstZodErrorMessage(error: z.ZodError, fallback: string): string {
  return error.issues[0]?.message ?? fallback;
}
