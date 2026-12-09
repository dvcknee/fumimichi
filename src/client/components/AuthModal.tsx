import { useState, type FormEvent } from 'react';
import { sanitizeProgressPayload } from '../../domain/schema';
import type { UserProgressState } from '../../domain/types';
import { apiAuthSubmit, apiLogout, type AuthUser } from '../storage';

interface AuthModalProps {
  user: AuthUser | null;
  progress: UserProgressState;
  syncStatus: string;
  onClose: () => void;
  onAuthSuccess: (user: AuthUser, mergedProgress: UserProgressState) => void;
  onLoggedOut: () => void;
  onImportProgress: (imported: UserProgressState) => void;
  onOpenAdmin: () => void;
}

export function AuthModal({
  user,
  progress,
  syncStatus,
  onClose,
  onAuthSuccess,
  onLoggedOut,
  onImportProgress,
  onOpenAdmin,
}: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [backupJson, setBackupJson] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const result = await apiAuthSubmit(tab, {
        email,
        password,
        displayName: tab === 'register' ? displayName : undefined,
        guestProgress: progress,
      });
      onAuthSuccess(result.user, result.progress);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xác thực chưa thành công.');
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
      <div className="modal-panel stack-md">
        <div className="row-between section-divider-bottom">
          <div>
            <div className="kicker">蔵書印 · HỒ SƠ ĐỘC GIẢ</div>
            <h2 id="auth-modal-title" className="title-section mt-xs">
              {user ? 'Tài khoản & Đồng bộ sách' : 'Đăng nhập / Lưu sổ đa thiết bị'}
            </h2>
          </div>
          <button type="button" className="btn btn-sm" onClick={onClose}>
            Đóng
          </button>
        </div>

        {user ? (
          <div className="stack-md">
            <div className="ruled-callout stack-sm">
              <div className="row-between">
                <div className="title-item">{user.displayName}</div>
                {user.role === 'admin' && <span className="brand-seal">管理印</span>}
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
                管理台帳 · Mở Sổ bộ Quản trị độc giả
              </button>
            )}
            <button type="button" className="btn" disabled={busy} onClick={handleLogout}>
              Đăng xuất khỏi thiết bị này
            </button>
          </div>
        ) : (
          <form className="stack-md" onSubmit={handleSubmit}>
            <p className="text-muted prose-measure text-sm">
              Các dấu ấn hoàn thành, điểm XP, sổ thẻ ôn tập và ghi chú bạn đang học thử trên máy sẽ tự động gộp vào tài khoản ngay khi xác thực.
            </p>

            <div className="volume-strip">
              <button
                type="button"
                className={`volume-tab ${tab === 'login' ? 'active' : ''}`}
                onClick={() => { setTab('login'); setError(null); }}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                className={`volume-tab ${tab === 'register' ? 'active' : ''}`}
                onClick={() => { setTab('register'); setError(null); }}
              >
                Lập hồ sơ mới
              </button>
            </div>

            {tab === 'register' && (
              <div className="field">
                <label htmlFor="auth-display-name">Danh xưng độc giả</label>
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
              <label htmlFor="auth-email">Địa chỉ Email</label>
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
              <label htmlFor="auth-password">Mật khẩu (từ 8 ký tự)</label>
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

            {error && <div className="text-danger text-sm">{error}</div>}

            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Đang đồng bộ...' : tab === 'login' ? 'Đăng nhập & Gộp sổ học' : 'Tạo hồ sơ & Lưu lên đám mây'}
            </button>
          </form>
        )}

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
      </div>
    </div>
  );
}
