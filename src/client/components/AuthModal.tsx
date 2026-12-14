import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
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

  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  // Only inspect unauthenticated guest progress (never a previously logged-in user's data)
  const localSummary = useMemo(() => countLocalProgressSummary(guestProgress), [guestProgress]);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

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
        const actionName = tab === 'register' ? 'signup' : 'login';
        widgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: turnstileSitekey,
          action: actionName,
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
  }, [user, turnstileSitekey, tab, theme]);

  function switchAuthTab(nextTab: 'login' | 'register') {
    setTab(nextTab);
    setMergeLocalOnAuth(false);
    setError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (turnstileSitekey && !turnstileToken) {
      setError('Vui lòng chờ khung kiểm chứng chống bot Turnstile hoàn tất.');
      return;
    }

    setBusy(true);
    try {
      const shouldSendGuest = localSummary.hasData && mergeLocalOnAuth;
      const result = await apiAuthSubmit(tab, {
        email,
        password,
        displayName: tab === 'register' ? displayName : undefined,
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
    setBusy(true);
    try {
      await apiChangeOwnPassword(currentOwnPwd, newOwnPwd);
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
    setBusy(true);
    try {
      await apiDeleteOwnAccount(deleteOwnPwd, deleteConfirmPhrase);
      setDeleteOwnPwd('');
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
                <button type="button" className="btn btn-sm" disabled={busy} onClick={handleLogout}>
                  Đăng xuất về Trang chủ ngoài cổng
                </button>
              </div>

              {showPwdForm && (
                <form className="ruled-callout stack-sm" onSubmit={handleChangeOwnPassword}>
                  <div className="kicker">ĐỔI MẬT KHẨU TÀI KHOẢN</div>
                  <div className="field">
                    <label htmlFor="auth-change-current-password">Mật khẩu hiện tại</label>
                    <input
                      id="auth-change-current-password"
                      className="input"
                      type="password"
                      required
                      autoComplete="current-password"
                      value={currentOwnPwd}
                      onChange={(e) => setCurrentOwnPwd(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="auth-change-new-password">Mật khẩu mới (từ 8 ký tự)</label>
                    <input
                      id="auth-change-new-password"
                      className="input"
                      type="password"
                      required
                      minLength={8}
                      maxLength={128}
                      autoComplete="new-password"
                      value={newOwnPwd}
                      onChange={(e) => setNewOwnPwd(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                    disabled={busy || newOwnPwd.length < 8}
                  >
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
                  <form className="ruled-callout stack-sm" onSubmit={handleDeleteOwnAccount}>
                    <p className="text-xs text-danger">
                      Thao tác này xóa vĩnh viễn tài khoản, phiên đăng nhập và toàn bộ tiến độ đám mây. Hãy xuất tệp JSON phía trên trước nếu muốn giữ bản lưu.
                    </p>
                    <div className="field">
                      <label htmlFor="auth-delete-current-password">Mật khẩu hiện tại</label>
                      <input
                        id="auth-delete-current-password"
                        className="input"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={deleteOwnPwd}
                        onChange={(e) => setDeleteOwnPwd(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="auth-delete-confirm-phrase">
                        Gõ chính xác cụm XOA TAI KHOAN để xác nhận
                      </label>
                      <input
                        id="auth-delete-confirm-phrase"
                        className="input"
                        type="text"
                        required
                        value={deleteConfirmPhrase}
                        onChange={(e) => setDeleteConfirmPhrase(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-sm"
                      disabled={
                        busy ||
                        deleteOwnPwd.length < 1 ||
                        deleteConfirmPhrase.trim().toUpperCase() !== 'XOA TAI KHOAN'
                      }
                    >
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

            <form className="auth-gateway-form stack-md" onSubmit={handleSubmit}>
              <div className="row-between">
                <div>
                  <h2 id="auth-modal-title" className="title-section">
                    {tab === 'login' ? 'Bước vào Home Khóa học' : 'Tạo hồ sơ Học viên mới'}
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

              {tab === 'register' && (
                <div className="field">
                  <label htmlFor="auth-display-name">Tên hiển thị trên bàn học</label>
                  <input
                    id="auth-display-name"
                    className="input"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
              )}

              <div className="field">
                <label htmlFor="auth-email">Địa chỉ Email học viên</label>
                <input
                  id="auth-email"
                  className="input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              <div className="field">
                <label htmlFor="auth-password">Mật khẩu bảo mật (từ 8 ký tự)</label>
                <input
                  id="auth-password"
                  className="input"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                />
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
                      ? 'Đăng nhập & Mở Home Khóa học'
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
