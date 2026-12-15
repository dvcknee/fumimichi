import { describe, expect, it } from 'vitest';
import {
  changePasswordFormSchema,
  deleteAccountFormSchema,
  extractZodFieldErrors,
  getFirstZodErrorMessage,
  loginFormSchema,
  registerFormSchema,
} from '../src/domain/auth_schema';

describe('Zod shared auth schemas', () => {
  it('validates and normalizes login credentials', () => {
    const ok = loginFormSchema.safeParse({
      email: '  HocVien.JLPT@Example.COM ',
      password: 'Ｐａｓｓｗｏｒｄ１２３',
    });
    expect(ok.success).toBe(true);
    if (ok.success) {
      expect(ok.data.email).toBe('hocvien.jlpt@example.com');
      expect(ok.data.password).toBe('Password123');
    }

    const bad = loginFormSchema.safeParse({
      email: 'not-an-email',
      password: '',
    });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      const fields = extractZodFieldErrors(bad.error);
      expect(fields.email).toBeTruthy();
      expect(fields.password).toBeTruthy();
    }
  });

  it('rejects weak, repeated, or email-matching passwords on register', () => {
    const weak = registerFormSchema.safeParse({
      displayName: 'Minh',
      email: 'minh@example.com',
      password: 'password',
    });
    expect(weak.success).toBe(false);

    const common = registerFormSchema.safeParse({
      displayName: 'Minh',
      email: 'minh@example.com',
      password: 'Password1',
    });
    expect(common.success).toBe(false);

    const sameAsLocal = registerFormSchema.safeParse({
      displayName: 'Minh',
      email: 'tuananh123@example.com',
      password: 'TuanAnh123',
    });
    expect(sameAsLocal.success).toBe(false);

    const valid = registerFormSchema.safeParse({
      displayName: '  Tuan Anh  ',
      email: 'tuananh123@example.com',
      password: 'SakuraRoad2026!',
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.displayName).toBe('Tuan Anh');
    }
  });

  it('validates change-password and delete-account schemas', () => {
    const samePwd = changePasswordFormSchema.safeParse({
      currentPassword: 'StrongPass99!',
      newPassword: 'StrongPass99!',
      email: 'learner@example.com',
    });
    expect(samePwd.success).toBe(false);
    if (!samePwd.success) {
      expect(getFirstZodErrorMessage(samePwd.error, '')).toContain('khác với mật khẩu đang dùng');
    }

    const badDelete = deleteAccountFormSchema.safeParse({
      currentPassword: 'StrongPass99!',
      confirmPhrase: 'xoa nham',
    });
    expect(badDelete.success).toBe(false);
    if (!badDelete.success) {
      const fields = extractZodFieldErrors(badDelete.error);
      expect(fields.confirmPhrase).toBeTruthy();
    }

    const okDelete = deleteAccountFormSchema.safeParse({
      currentPassword: 'StrongPass99!',
      confirmPhrase: '  xoa tai khoan ',
    });
    expect(okDelete.success).toBe(true);
    if (okDelete.success) {
      expect(okDelete.data.confirmPhrase).toBe('XOA TAI KHOAN');
    }
  });
});
