import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  changePasswordFormSchema,
  deleteAccountFormSchema,
  deleteOAuthAccountFormSchema,
  extractZodFieldErrors,
  loginFormSchema,
  registerFormSchema,
} from '../../domain/auth_schema';
import { sanitizeProgressPayload } from '../../domain/schema';
import type { UserProgressState } from '../../domain/types';
import {
  apiAuthSubmit,
  apiChangeOwnPassword,
  apiDeleteOwnAccount,
  apiLogout,
  type AuthUser,
  type ThemeMode,
} from '../storage';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          action: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-api-script';

function ensureTurnstileScriptLoaded(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Turnstile load error')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Turnstile load error'));
    document.head.appendChild(script);
  });
}

function countLocalProgressSummary(progress: UserProgressState): {
  hasData: boolean;
  chapters: number;
  cards: number;
  notes: number;
} {
  const chapters = Object.values(progress.lessonStars).filter((r) => r && r.stars >= 1).length;
  const deleted = progress.deletedCardIds ?? {};
  const cards = Object.keys(progress.srsDeck).filter((id) => !deleted[id]).length;
  const notes = Object.values(progress.notes).filter((n) => n && n.text.trim().length > 0).length;
  const exams = Object.keys(progress.mockExams ?? {}).length;
  const katas = Object.keys(progress.dojoKatas ?? {}).length;
  return {
    hasData: chapters > 0 || cards > 0 || notes > 0 || exams > 0 || katas > 0,
    chapters,
    cards,
    notes,
  };
}

interface AuthModalProps {
  user: AuthUser | null;
  initialTab?: 'login' | 'register';
  progress: UserProgressState;
  guestProgress: UserProgressState;
  syncStatus: string;
  theme: ThemeMode;
  turnstileSitekey: string | null;
  googleAuthEnabled?: boolean;
  initialError?: string | null;
  oauthReturnPath?: string;
  onClose: () => void;
  onAuthSuccess: (
    user: AuthUser,
    mergedProgress: UserProgressState,
    consumedGuestProgress: boolean
  ) => void;
  onLoggedOut: () => void;
  onImportProgress: (imported: UserProgressState) => void;
  onOpenAdmin: () => void;
}

export function AuthModal({
  user,
  initialTab = 'login',
  progress,
  guestProgress,
  syncStatus,
  theme,
  turnstileSitekey,
  googleAuthEnabled = false,
  initialError = null,
  oauthReturnPath = '/',
  onClose,
  onAuthSuccess,
  onLoggedOut,
  onImportProgress,
  onOpenAdmin,
}: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  // Safe default: OFF on both login and register so every account keeps strictly isolated XP unless guest import is explicitly ticked
  const [mergeLocalOnAuth, setMergeLocalOnAuth] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [backupJson, setBackupJson] = useState('');
  const [showPwdForm, setShowPwdForm] = useState(false);
  const [currentOwnPwd, setCurrentOwnPwd] = useState('');
  const [newOwnPwd, setNewOwnPwd] = useState('');
  const [showDeleteForm, setShowDeleteForm] = useState(false);
  const [deleteOwnPwd, setDeleteOwnPwd] = useState('');
  const [deleteConfirmPhrase, setDeleteConfirmPhrase] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [pwdFieldErrors, setPwdFieldErrors] = useState<Record<string, string>>({});
  const [delFieldErrors, setDelFieldErrors] = useState<Record<string, string>>({});

  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  // Only inspect unauthenticated guest progress (never a previously logged-in user's data)
  const localSummary = useMemo(() => countLocalProgressSummary(guestProgress), [guestProgress]);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (initialError) {
      setError(initialError);
    }
  }, [initialError]);

  useEffect(() => {
    if (user || !turnstileSitekey) {
      setTurnstileToken('');
      return;
    }

    let cancelled = false;
    setTurnstileToken('');

    ensureTurnstileScriptLoaded()
      .then(() => {
        if (cancelled || !turnstileContainerRef.current || !window.turnstile) return;
        if (widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup warning
          }
          widgetIdRef.current = null;
        }
        widgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: turnstileSitekey,
          action: 'auth',
          theme: theme === 'dark' ? 'dark' : 'light',
          callback: (token: string) => {
            if (!cancelled) setTurnstileToken(token);
          },
          'expired-callback': () => {
            if (!cancelled) setTurnstileToken('');
          },
          'error-callback': () => {
            if (!cancelled) {
              setTurnstileToken('');
              setError(
                'Khung kiểm chứng chống bot Turnstile gặp sự cố kết nối. Hãy thử tải lại trang hoặc kiểm tra trình chặn quảng cáo.'
              );
            }
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setError('Không tải được khung chống bot Cloudflare Turnstile. Hãy kiểm tra kết nối mạng.');
        }
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup warning
        }
        widgetIdRef.current = null;
      }
    };
  }, [user, turnstileSitekey, theme]);

  function validateAuthFields(
    targetTab: 'login' | 'register',
    values: { email: string; password: string; displayName: string }
  ): Record<string, string> {
    const parsed =
      targetTab === 'register'
        ? registerFormSchema.safeParse(values)
        : loginFormSchema.safeParse({ email: values.email, password: values.password });
    if (parsed.success) return {};
    return extractZodFieldErrors(parsed.error);
  }

  function validateSingleAuthField(
    field: 'displayName' | 'email' | 'password',
    values: { email: string; password: string; displayName: string }
  ) {
    const allErrors = validateAuthFields(tab, values);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (allErrors[field]) {
        next[field] = allErrors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  }

  function switchAuthTab(nextTab: 'login' | 'register') {
    setTab(nextTab);
    setMergeLocalOnAuth(false);
    setError(null);
    setFieldErrors({});
    setSubmittedOnce(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmittedOnce(true);

    const validationErrors = validateAuthFields(tab, { email, password, displayName });
    setFieldErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (turnstileSitekey && !turnstileToken) {
      setError('Vui lòng chờ khung kiểm chứng chống bot Turnstile hoàn tất.');
      return;
    }

    setBusy(true);
    try {
      const shouldSendGuest = localSummary.hasData && mergeLocalOnAuth;
      const cleanEmail = email.trim().toLowerCase();
      const cleanDisplayName = displayName.trim();
      const result = await apiAuthSubmit(tab, {
        email: cleanEmail,
        password,
        displayName: tab === 'register' ? cleanDisplayName : undefined,
        guestProgress: shouldSendGuest ? guestProgress : undefined,
        turnstileToken: turnstileSitekey ? turnstileToken : undefined,
      });
      onAuthSuccess(result.user, result.progress, shouldSendGuest);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xác thực chưa thành công.');
      // Single-use token lifecycle: reset widget after any consumed attempt
      setTurnstileToken('');
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.reset(widgetIdRef.current);
        } catch {
          // Ignore reset error
        }
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await apiLogout();
      onLoggedOut();
      onClose();
    } finally {
      setBusy(false);
    }
  }

  async function handleChangeOwnPassword(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    const parsed = changePasswordFormSchema.safeParse({
      currentPassword: currentOwnPwd,
      newPassword: newOwnPwd,
      email: user?.email,
    });
    if (!parsed.success) {
      setPwdFieldErrors(extractZodFieldErrors(parsed.error));
      return;
    }
    setPwdFieldErrors({});
    setBusy(true);
    try {
      await apiChangeOwnPassword(parsed.data.currentPassword, parsed.data.newPassword);
      setCurrentOwnPwd('');
      setNewOwnPwd('');
      setShowPwdForm(false);
      setInfo('Đã cập nhật mật khẩu mới và đăng xuất các thiết bị khác.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể đổi mật khẩu lúc này.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteOwnAccount(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    const usesPassword = user?.hasPassword !== false;
    if (usesPassword) {
      const parsed = deleteAccountFormSchema.safeParse({
        currentPassword: deleteOwnPwd,
        confirmPhrase: deleteConfirmPhrase,
      });
      if (!parsed.success) {
        setDelFieldErrors(extractZodFieldErrors(parsed.error));
        return;
      }
      setDelFieldErrors({});
      setBusy(true);
      try {
        await apiDeleteOwnAccount(parsed.data.currentPassword, parsed.data.confirmPhrase);
        setDeleteOwnPwd('');
        setDeleteConfirmPhrase('');
        onLoggedOut();
        onClose();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Không thể xóa tài khoản lúc này.');
      } finally {
        setBusy(false);
      }
      return;
    }

    const parsedOAuth = deleteOAuthAccountFormSchema.safeParse({
      confirmPhrase: deleteConfirmPhrase,
    });
    if (!parsedOAuth.success) {
      setDelFieldErrors(extractZodFieldErrors(parsedOAuth.error));
      return;
    }
    setDelFieldErrors({});
    setBusy(true);
    try {
      await apiDeleteOwnAccount(undefined, parsedOAuth.data.confirmPhrase);
      setDeleteConfirmPhrase('');
      onLoggedOut();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa tài khoản lúc này.');
    } finally {
      setBusy(false);
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fumimichi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setInfo('Đã xuất bản lưu JSON về máy.');
  }

  function handleImportJson() {
    setError(null);
    setInfo(null);
    try {
      const parsed: unknown = JSON.parse(backupJson);
      const clean = sanitizeProgressPayload(parsed);
      if (!clean) {
        setError('Cấu trúc JSON không khớp hoặc vượt quá giới hạn an toàn của Fumimichi.');
        return;
      }
      onImportProgress(clean);
      setBackupJson('');
      setInfo('Đã gộp hồ sơ học tập từ JSON.');
    } catch {
      setError('Định dạng chuỗi JSON chưa hợp lệ.');
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className={`modal-panel ${user ? 'stack-md' : 'auth-gateway-panel'}`}>
        {user ? (
          <>
            <div className="row-between section-divider-bottom">
              <div>
                <div className="kicker">HỒ SƠ HỌC VIÊN</div>
                <h2 id="auth-modal-title" className="title-section mt-xs">
                  Tài khoản & Đồng bộ đám mây
                </h2>
              </div>
              <button type="button" className="btn btn-sm" onClick={onClose}>
                Đóng
              </button>
            </div>

            <div className="stack-md">
              <div className="ruled-callout stack-sm">
                <div className="row-between">
                  <div className="title-item">{user.displayName}</div>
                  {user.role === 'admin' && <span className="brand-seal">管理</span>}
                </div>
                <div className="text-muted text-sm">{user.email}</div>
                {user.authProvider && user.authProvider !== 'password' && (
                  <div className="text-xs text-muted">
                    {user.authProvider === 'google'
                      ? 'Đăng nhập qua Google (được bảo mật bởi tài khoản Google)'
                      : 'Đã liên kết đăng nhập qua Google & mật khẩu email'}
                  </div>
                )}
                <div className="kicker text-success">{syncStatus}</div>
              </div>
              {user.role === 'admin' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                >
                  Mở Bảng Quản trị học viên
                </button>
              )}

              <div className="row-wrap">
                {user.hasPassword !== false && (
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => {
                      setShowPwdForm((v) => !v);
                      setError(null);
                      setInfo(null);
                    }}
                  >
                    {showPwdForm ? 'Ẩn đổi mật khẩu' : 'Đổi mật khẩu cá nhân'}
                  </button>
                )}
                <button type="button" className="btn btn-sm" disabled={busy} onClick={handleLogout}>
                  Đăng xuất về Trang chủ ngoài cổng
                </button>
              </div>

              {showPwdForm && user.hasPassword !== false && (
                <form className="ruled-callout stack-sm" noValidate onSubmit={handleChangeOwnPassword}>
                  <div className="kicker">ĐỔI MẬT KHẨU TÀI KHOẢN</div>
                  <div className="field">
                    <label htmlFor="auth-change-current-password">Mật khẩu hiện tại</label>
                    <input
                      id="auth-change-current-password"
                      className={`input ${pwdFieldErrors.currentPassword ? 'is-invalid' : ''}`}
                      type="password"
                      required
                      autoComplete="current-password"
                      aria-invalid={Boolean(pwdFieldErrors.currentPassword)}
                      aria-describedby={
                        pwdFieldErrors.currentPassword ? 'auth-change-current-error' : undefined
                      }
                      value={currentOwnPwd}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCurrentOwnPwd(val);
                        if (pwdFieldErrors.currentPassword) {
                          const check = changePasswordFormSchema.safeParse({
                            currentPassword: val,
                            newPassword: newOwnPwd,
                            email: user?.email,
                          });
                          setPwdFieldErrors(check.success ? {} : extractZodFieldErrors(check.error));
                        }
                      }}
                    />
                    {pwdFieldErrors.currentPassword && (
                      <div id="auth-change-current-error" className="field-error" role="alert">
                        {pwdFieldErrors.currentPassword}
                      </div>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="auth-change-new-password">
                      Mật khẩu mới (từ 8 ký tự, gồm chữ và số/ký tự)
                    </label>
                    <input
                      id="auth-change-new-password"
                      className={`input ${pwdFieldErrors.newPassword ? 'is-invalid' : ''}`}
                      type="password"
                      required
                      minLength={8}
                      maxLength={128}
                      autoComplete="new-password"
                      aria-invalid={Boolean(pwdFieldErrors.newPassword)}
                      aria-describedby={
                        pwdFieldErrors.newPassword ? 'auth-change-new-error' : undefined
                      }
                      value={newOwnPwd}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNewOwnPwd(val);
                        if (pwdFieldErrors.newPassword) {
                          const check = changePasswordFormSchema.safeParse({
                            currentPassword: currentOwnPwd,
                            newPassword: val,
                            email: user?.email,
                          });
                          setPwdFieldErrors(check.success ? {} : extractZodFieldErrors(check.error));
                        }
                      }}
                    />
                    {pwdFieldErrors.newPassword && (
                      <div id="auth-change-new-error" className="field-error" role="alert">
                        {pwdFieldErrors.newPassword}
                      </div>
                    )}
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
                    {busy ? 'Đang lưu...' : 'Lưu mật khẩu mới'}
                  </button>
                </form>
              )}

              {error && <div className="text-danger text-xs">{error}</div>}
            </div>

            <div className="stack-sm hairline-top">
              <div className="row-between">
                <span className="kicker">SAO LƯU TỆP JSON NGOẠI TUYẾN</span>
                <button type="button" className="link-action" onClick={handleExportJson}>
                  Xuất tệp JSON
                </button>
              </div>
              <div className="field">
                <label htmlFor="backup-json-input">Dán bản sao lưu JSON để khôi phục</label>
                <textarea
                  id="backup-json-input"
                  className="textarea"
                  rows={2}
                  value={backupJson}
                  onChange={(e) => setBackupJson(e.target.value)}
                />
              </div>
              {backupJson.trim().length > 0 && (
                <button type="button" className="btn btn-soft btn-sm" onClick={handleImportJson}>
                  Gộp bản lưu JSON này
                </button>
              )}
              {info && <div className="text-success text-xs">{info}</div>}
            </div>

            {user.role !== 'admin' && (
              <div className="stack-sm hairline-top">
                <div className="row-between">
                  <span className="kicker">QUYỀN RIÊNG TƯ & HỦY HỒ SƠ</span>
                  <button
                    type="button"
                    className="link-action"
                    onClick={() => {
                      setShowDeleteForm((v) => !v);
                      setError(null);
                      setInfo(null);
                    }}
                  >
                    {showDeleteForm ? 'Đóng khung xóa tài khoản' : 'Xóa vĩnh viễn tài khoản'}
                  </button>
                </div>

                {showDeleteForm && (
                  <form className="ruled-callout stack-sm" noValidate onSubmit={handleDeleteOwnAccount}>
                    <p className="text-xs text-danger">
                      Thao tác này xóa vĩnh viễn tài khoản, phiên đăng nhập và toàn bộ tiến độ đám mây. Hãy xuất tệp JSON phía trên trước nếu muốn giữ bản lưu.
                    </p>
                    {user.hasPassword !== false && (
                      <div className="field">
                        <label htmlFor="auth-delete-current-password">Mật khẩu hiện tại</label>
                        <input
                          id="auth-delete-current-password"
                          className={`input ${delFieldErrors.currentPassword ? 'is-invalid' : ''}`}
                          type="password"
                          required
                          autoComplete="current-password"
                          aria-invalid={Boolean(delFieldErrors.currentPassword)}
                          aria-describedby={
                            delFieldErrors.currentPassword ? 'auth-delete-pwd-error' : undefined
                          }
                          value={deleteOwnPwd}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDeleteOwnPwd(val);
                            if (delFieldErrors.currentPassword) {
                              const check = deleteAccountFormSchema.safeParse({
                                currentPassword: val,
                                confirmPhrase: deleteConfirmPhrase,
                              });
                              setDelFieldErrors(
                                check.success ? {} : extractZodFieldErrors(check.error)
                              );
                            }
                          }}
                        />
                        {delFieldErrors.currentPassword && (
                          <div id="auth-delete-pwd-error" className="field-error" role="alert">
                            {delFieldErrors.currentPassword}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="field">
                      <label htmlFor="auth-delete-confirm-phrase">
                        Gõ chính xác cụm XOA TAI KHOAN để xác nhận
                      </label>
                      <input
                        id="auth-delete-confirm-phrase"
                        className={`input ${delFieldErrors.confirmPhrase ? 'is-invalid' : ''}`}
                        type="text"
                        required
                        aria-invalid={Boolean(delFieldErrors.confirmPhrase)}
                        aria-describedby={
                          delFieldErrors.confirmPhrase ? 'auth-delete-phrase-error' : undefined
                        }
                        value={deleteConfirmPhrase}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDeleteConfirmPhrase(val);
                          if (delFieldErrors.confirmPhrase) {
                            const check =
                              user.hasPassword !== false
                                ? deleteAccountFormSchema.safeParse({
                                    currentPassword: deleteOwnPwd,
                                    confirmPhrase: val,
                                  })
                                : deleteOAuthAccountFormSchema.safeParse({
                                    confirmPhrase: val,
                                  });
                            setDelFieldErrors(
                              check.success ? {} : extractZodFieldErrors(check.error)
                            );
                          }
                        }}
                      />
                      {delFieldErrors.confirmPhrase && (
                        <div id="auth-delete-phrase-error" className="field-error" role="alert">
                          {delFieldErrors.confirmPhrase}
                        </div>
                      )}
                    </div>
                    <button type="submit" className="btn btn-sm" disabled={busy}>
                      {busy ? 'Đang xóa...' : 'Xác nhận xóa vĩnh viễn'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="auth-gateway-split">
            <div className="auth-gateway-visual">
              <img
                src="/images/michi_scholar.webp"
                alt="Mèo Tam Thể Đạo Sĩ Michi đón học viên tại thư phòng"
                className="auth-gateway-img"
              />
              <div className="auth-gateway-caption">
                <span className="eyebrow-pill">MÈO ĐẠO SĨ MICHI ĐỒNG HÀNH</span>
                <p className="auth-gateway-quote">
                  Lưu giữ từng nhành hoa Bonsai, chuỗi ngày học và sổ thẻ SRS cá nhân xuyên suốt 6
                  vùng đảo từ Kana tới N1.
                </p>
              </div>
            </div>

            <form className="auth-gateway-form stack-md" noValidate onSubmit={handleSubmit}>
              <div className="row-between">
                <div>
                  <h2 id="auth-modal-title" className="title-section">
                    {tab === 'login' ? 'Đăng nhập tài khoản' : 'Tạo hồ sơ Học viên mới'}
                  </h2>
                  <p className="text-xs text-muted">
                    Đồng bộ tiến độ tự động trên máy tính & điện thoại
                  </p>
                </div>
                <button type="button" className="btn btn-sm" onClick={onClose}>
                  ← Trang chủ
                </button>
              </div>

              <div className="pill-switch-group">
                <button
                  type="button"
                  className={`pill-switch-btn ${tab === 'login' ? 'active' : ''}`}
                  onClick={() => switchAuthTab('login')}
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  className={`pill-switch-btn ${tab === 'register' ? 'active' : ''}`}
                  onClick={() => switchAuthTab('register')}
                >
                  Đăng ký miễn phí
                </button>
              </div>

              {googleAuthEnabled && (
                <>
                  <a
                    className="oauth-google-btn"
                    href={`/api/auth/google?next=${encodeURIComponent(oauthReturnPath)}`}
                  >
                    <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span>Tiếp tục với Google</span>
                  </a>
                  <div className="oauth-divider">
                    <span>hoặc tiếp tục bằng email</span>
                  </div>
                </>
              )}

              {tab === 'register' && (
                <div className="field">
                  <label htmlFor="auth-display-name">Tên hiển thị trên bàn học</label>
                  <input
                    id="auth-display-name"
                    className={`input ${fieldErrors.displayName ? 'is-invalid' : ''}`}
                    type="text"
                    aria-invalid={Boolean(fieldErrors.displayName)}
                    aria-describedby={fieldErrors.displayName ? 'auth-display-name-error' : undefined}
                    value={displayName}
                    onBlur={() => validateSingleAuthField('displayName', { email, password, displayName })}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDisplayName(val);
                      if (submittedOnce || fieldErrors.displayName) {
                        validateSingleAuthField('displayName', {
                          email,
                          password,
                          displayName: val,
                        });
                      }
                    }}
                    autoComplete="name"
                  />
                  {fieldErrors.displayName && (
                    <div id="auth-display-name-error" className="field-error" role="alert">
                      {fieldErrors.displayName}
                    </div>
                  )}
                </div>
              )}

              <div className="field">
                <label htmlFor="auth-email">Địa chỉ Email học viên</label>
                <input
                  id="auth-email"
                  className={`input ${fieldErrors.email ? 'is-invalid' : ''}`}
                  type="email"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'auth-email-error' : undefined}
                  value={email}
                  onBlur={() => validateSingleAuthField('email', { email, password, displayName })}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);
                    if (submittedOnce || fieldErrors.email) {
                      validateSingleAuthField('email', {
                        email: val,
                        password,
                        displayName,
                      });
                    }
                  }}
                  autoComplete="email"
                />
                {fieldErrors.email && (
                  <div id="auth-email-error" className="field-error" role="alert">
                    {fieldErrors.email}
                  </div>
                )}
              </div>

              <div className="field">
                <label htmlFor="auth-password">
                  {tab === 'register'
                    ? 'Mật khẩu bảo mật (từ 8 ký tự, gồm chữ và số)'
                    : 'Mật khẩu bảo mật (từ 8 ký tự)'}
                </label>
                <input
                  id="auth-password"
                  className={`input ${fieldErrors.password ? 'is-invalid' : ''}`}
                  type="password"
                  required
                  minLength={8}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'auth-password-error' : undefined}
                  value={password}
                  onBlur={() => validateSingleAuthField('password', { email, password, displayName })}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPassword(val);
                    if (submittedOnce || fieldErrors.password) {
                      validateSingleAuthField('password', {
                        email,
                        password: val,
                        displayName,
                      });
                    }
                  }}
                  autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                />
                {fieldErrors.password && (
                  <div id="auth-password-error" className="field-error" role="alert">
                    {fieldErrors.password}
                  </div>
                )}
              </div>

              {localSummary.hasData && (
                <div className="auth-checkbox-row">
                  <input
                    id="auth-merge-local-checkbox"
                    className="auth-checkbox-input"
                    type="checkbox"
                    checked={mergeLocalOnAuth}
                    onChange={(e) => setMergeLocalOnAuth(e.target.checked)}
                  />
                  <label htmlFor="auth-merge-local-checkbox" className="text-xs">
                    Gộp dữ liệu cũ trên trình duyệt này ({localSummary.chapters} chương,{' '}
                    {localSummary.cards} thẻ SRS) vào tài khoản.
                  </label>
                </div>
              )}

              {turnstileSitekey && (
                <div className="turnstile-slot" ref={turnstileContainerRef} />
              )}

              {error && <div className="text-danger text-sm">{error}</div>}

              <button
                type="submit"
                className="cta-pill-btn cta-pill-full"
                disabled={busy}
              >
                <span>
                  {busy
                    ? 'Đang mở cổng khóa học...'
                    : tab === 'login'
                      ? 'Đăng nhập & Vào học'
                      : 'Tạo hồ sơ & Bắt đầu hành trình'}
                </span>
                <span className="cta-arrow-orb" aria-hidden="true">
                  ↗
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
