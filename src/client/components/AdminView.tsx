import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { LEVEL_METAS } from '../../content/index';
import type { AdminDashboardReport, AdminReaderSummary } from '../../domain/admin_stats';
import type { LevelId } from '../../domain/types';
import {
  AdminStepUpRequiredError,
  apiAdminCheckCloudHealth,
  apiAdminDeleteUser,
  apiAdminResetPassword,
  apiAdminRevokeSessions,
  apiFetchAdminDashboard,
  apiFetchAdminPinStatus,
  apiLockAdminStepUp,
  apiSetupAdminPin,
  apiVerifyAdminPin,
  clearLegacySessionAdminPin,
  type AdminCloudHealthReport,
  type AuthUser,
} from '../storage';

interface AdminViewProps {
  user: AuthUser | null;
  onOpenAuth: () => void;
  onReturnHome: () => void;
}

function formatDateVi(iso: string | null): string {
  if (!iso) return 'Chưa đồng bộ';
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return iso.slice(0, 10);
  const d = new Date(ts);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${mi}`;
}

export function AdminView({ user, onOpenAuth, onReturnHome }: AdminViewProps) {
  const [pinChecking, setPinChecking] = useState<boolean>(false);
  const [pinConfigured, setPinConfigured] = useState<boolean | null>(null);
  const [pinVerified, setPinVerified] = useState<boolean>(false);
  const [unlockPinInput, setUnlockPinInput] = useState<string>('');
  const [setupAcctPass, setSetupAcctPass] = useState<string>('');
  const [setupCurrentPin, setSetupCurrentPin] = useState<string>('');
  const [setupNewPin, setSetupNewPin] = useState<string>('');
  const [showPinRotateForm, setShowPinRotateForm] = useState<boolean>(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [pinBusy, setPinBusy] = useState<boolean>(false);

  const [report, setReport] = useState<AdminDashboardReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<'all' | LevelId>('all');
  const [page, setPage] = useState<number>(1);

  const [selectedReaderId, setSelectedReaderId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmDeleteEmail, setConfirmDeleteEmail] = useState<string>('');
  const [actionBusy, setActionBusy] = useState<boolean>(false);
  const [actionFeedback, setActionFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [healthReport, setHealthReport] = useState<AdminCloudHealthReport | null>(null);
  const [healthBusy, setHealthBusy] = useState<boolean>(false);
  const [healthError, setHealthError] = useState<string | null>(null);

  const isAdmin = user?.role === 'admin';

  const reloadDashboard = useCallback(
    async (override?: { q?: string; level?: 'all' | LevelId; page?: number }) => {
      setLoading(true);
      setLoadError(null);
      try {
        const data = await apiFetchAdminDashboard({
          q: override?.q ?? searchQuery,
          level: override?.level ?? levelFilter,
          page: override?.page ?? page,
          pageSize: 50,
        });
        setReport(data);
      } catch (err) {
        if (err instanceof AdminStepUpRequiredError) {
          setPinVerified(false);
          setPinError(err.message);
        } else {
          setLoadError(err instanceof Error ? err.message : 'Không thể tải Sổ bộ Quản trị.');
        }
      } finally {
        setLoading(false);
      }
    },
    [searchQuery, levelFilter, page]
  );

  useEffect(() => {
    if (!isAdmin) {
      setReport(null);
      setPinConfigured(null);
      setPinVerified(false);
      return;
    }

    let cancelled = false;
    setPinChecking(true);
    setPinError(null);
    clearLegacySessionAdminPin();

    apiFetchAdminPinStatus()
      .then((status) => {
        if (cancelled) return;
        setPinConfigured(status.configured);
        setPinVerified(status.verified);
      })
      .catch((err) => {
        if (!cancelled) {
          setPinError(err instanceof Error ? err.message : 'Không thể kiểm tra Khóa ấn Quản trị.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setPinChecking(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin || !pinConfigured || !pinVerified) return;
    const timer = window.setTimeout(() => {
      void reloadDashboard();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [isAdmin, pinConfigured, pinVerified, reloadDashboard]);

  async function handleInitialOrRotatePin(e: FormEvent) {
    e.preventDefault();
    setPinBusy(true);
    setPinError(null);
    try {
      await apiSetupAdminPin({
        currentAccountPassword: setupAcctPass,
        newPin: setupNewPin,
        currentPin: pinConfigured ? setupCurrentPin : undefined,
      });
      setSetupAcctPass('');
      setSetupCurrentPin('');
      setSetupNewPin('');
      setShowPinRotateForm(false);
      setPinConfigured(true);
      setPinVerified(true);
      setActionFeedback({
        kind: 'ok',
        text: 'Đã kích hoạt Mã khóa ấn Quản trị lớp 2 (PBKDF2) cho toàn bộ Sổ bộ.',
      });
      await reloadDashboard();
    } catch (err) {
      setPinError(err instanceof Error ? err.message : 'Thiết lập Mã khóa ấn chưa thành công.');
    } finally {
      setPinBusy(false);
    }
  }

  async function handleUnlockWithPin(e: FormEvent) {
    e.preventDefault();
    setPinBusy(true);
    setPinError(null);
    try {
      const candidate = unlockPinInput.trim();
      const status = await apiVerifyAdminPin(candidate);
      if (!status.verified) {
        setPinError(status.error ?? 'Mã khóa ấn lớp 2 chưa chính xác.');
        return;
      }
      setUnlockPinInput('');
      setPinVerified(true);
      await reloadDashboard();
    } catch (err) {
      setPinError(err instanceof Error ? err.message : 'Không thể xác thực Mã khóa ấn.');
    } finally {
      setPinBusy(false);
    }
  }

  function handleLockLedgerSession() {
    clearLegacySessionAdminPin();
    void apiLockAdminStepUp();
    setPinVerified(false);
    setReport(null);
    setHealthReport(null);
    setHealthError(null);
    setSelectedReaderId(null);
    setShowPinRotateForm(false);
  }

  async function handleCheckCloudHealth() {
    setHealthBusy(true);
    setHealthError(null);
    try {
      const probe = await apiAdminCheckCloudHealth();
      setHealthReport(probe);
    } catch (err) {
      if (err instanceof AdminStepUpRequiredError) {
        setPinVerified(false);
        setPinError(err.message);
      } else {
        setHealthError(err instanceof Error ? err.message : 'Kiểm tra kết nối Đám mây D1 chưa thành công.');
      }
    } finally {
      setHealthBusy(false);
    }
  }

  const filteredReaders = useMemo<AdminReaderSummary[]>(() => {
    if (!report) return [];
    const q = searchQuery.trim().toLowerCase();
    return report.readers.filter((reader) => {
      if (levelFilter !== 'all' && reader.highestUnlockedLevel !== levelFilter) {
        return false;
      }
      if (!q) return true;
      return (
        reader.email.toLowerCase().includes(q) ||
        reader.displayName.toLowerCase().includes(q) ||
        reader.id.toLowerCase().includes(q)
      );
    });
  }, [report, searchQuery, levelFilter]);

  const selectedReader = useMemo<AdminReaderSummary | null>(() => {
    if (!report || !selectedReaderId) return null;
    return report.readers.find((r) => r.id === selectedReaderId) ?? null;
  }, [report, selectedReaderId]);

  function handleSelectReader(reader: AdminReaderSummary) {
    setSelectedReaderId((prev) => (prev === reader.id ? null : reader.id));
    setNewPassword('');
    setConfirmDeleteEmail('');
    setActionFeedback(null);
  }

  async function handleResetPassword(e: FormEvent) {
    e.preventDefault();
    if (!selectedReader) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      await apiAdminResetPassword(selectedReader.id, newPassword);
      setNewPassword('');
      setActionFeedback({
        kind: 'ok',
        text: `Đã cập nhật mật khẩu mới cho ${selectedReader.email} và thu hồi các phiên đăng nhập cũ.`,
      });
      await reloadDashboard();
    } catch (err) {
      if (err instanceof AdminStepUpRequiredError) {
        setPinVerified(false);
        setPinError(err.message);
      } else {
        setActionFeedback({
          kind: 'err',
          text: err instanceof Error ? err.message : 'Đặt lại mật khẩu chưa thành công.',
        });
      }
    } finally {
      setActionBusy(false);
    }
  }

  async function handleRevokeSessions() {
    if (!selectedReader) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      await apiAdminRevokeSessions(selectedReader.id);
      setActionFeedback({
        kind: 'ok',
        text: `Đã đăng xuất toàn bộ thiết bị đang mở của ${selectedReader.email}.`,
      });
      await reloadDashboard();
    } catch (err) {
      if (err instanceof AdminStepUpRequiredError) {
        setPinVerified(false);
        setPinError(err.message);
      } else {
        setActionFeedback({
          kind: 'err',
          text: err instanceof Error ? err.message : 'Thu hồi phiên chưa thành công.',
        });
      }
    } finally {
      setActionBusy(false);
    }
  }

  async function handleDeleteAccount(e: FormEvent) {
    e.preventDefault();
    if (!selectedReader) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const deletedEmail = selectedReader.email;
      await apiAdminDeleteUser(selectedReader.id, confirmDeleteEmail);
      setSelectedReaderId(null);
      setConfirmDeleteEmail('');
      setActionFeedback({
        kind: 'ok',
        text: `Đã xóa vĩnh viễn hồ sơ độc giả ${deletedEmail}.`,
      });
      await reloadDashboard();
    } catch (err) {
      if (err instanceof AdminStepUpRequiredError) {
        setPinVerified(false);
        setPinError(err.message);
      } else {
        setActionFeedback({
          kind: 'err',
          text: err instanceof Error ? err.message : 'Xóa tài khoản chưa thành công.',
        });
      }
    } finally {
      setActionBusy(false);
    }
  }

  if (!user || !isAdmin) {
    return (
      <div className="book-spread">
        <aside className="book-spine" aria-hidden="true">
          <span>文道・管理台帳</span>
          <span className="book-spine-accent">権限確認</span>
        </aside>

        <section className="paper-sheet stack-md">
          <span className="kicker">管理台帳 · KHU VỰC QUẢN TRỊ ẤN PHẨM</span>
          <h1 className="title-section">
            {user
              ? 'Tài khoản đang đăng nhập không có quyền mở Sổ bộ Quản trị.'
              : 'Vui lòng đăng nhập tài khoản Quản trị viên chủ sở hữu.'}
          </h1>
          <p className="text-muted prose-measure text-sm">
            Sổ bộ Quản trị chỉ mở cho tài khoản chủ sở hữu đã khai báo trong Secret máy chủ để theo dõi thống kê đóng ấn 6 quyển và hỗ trợ cấp lại mật khẩu cho độc giả.
          </p>
          <div className="row-wrap">
            {!user && (
              <button type="button" className="btn btn-primary" onClick={onOpenAuth}>
                Đăng nhập tài khoản Quản trị
              </button>
            )}
            <button type="button" className="btn" onClick={onReturnHome}>
              Về trang Tổng mục lục
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (pinChecking || pinConfigured === null) {
    return (
      <div className="book-spread">
        <aside className="book-spine" aria-hidden="true">
          <span>文道・管理暗証</span>
          <span className="book-spine-accent">二段階認証</span>
        </aside>
        <section className="paper-sheet stack-sm">
          <span className="kicker">管理暗証 · KIỂM TRA KHÓA ẤN QUẢN TRỊ</span>
          <h1 className="title-section">Đang xác minh trạng thái bảo mật lớp 2...</h1>
        </section>
      </div>
    );
  }

  if (!pinConfigured) {
    return (
      <div className="book-spread">
        <aside className="book-spine" aria-hidden="true">
          <span>文道・管理暗証</span>
          <span className="book-spine-accent">初回設定</span>
        </aside>

        <section className="paper-sheet stack-md">
          <div className="row-between hairline-bottom">
            <div>
              <span className="kicker">管理暗証 · KHỞI TẠO XÁC THỰC LỚP 2 LẦN ĐẦU</span>
              <h1 className="title-section mt-xs">Thiết lập Mã khóa ấn Quản trị (Step-Up PIN)</h1>
            </div>
            <span className="brand-seal">二重印</span>
          </div>
          <p className="text-muted prose-measure text-sm">
            Mã khóa ấn này là lớp bảo vệ thứ hai độc lập với mật khẩu đăng nhập email, được băm PBKDF2 100,000 vòng trên cơ sở dữ liệu. Sau khi kích hoạt, mọi truy cập vào danh bạ độc giả hoặc thao tác đặt lại mật khẩu đều bắt buộc có mã này.
          </p>

          <form className="stack-md" onSubmit={handleInitialOrRotatePin}>
            <div className="field">
              <label htmlFor="admin-setup-account-password">
                Nhập lại mật khẩu đăng nhập hiện tại của {user.email}
              </label>
              <input
                id="admin-setup-account-password"
                className="input"
                type="password"
                required
                autoComplete="current-password"
                value={setupAcctPass}
                onChange={(e) => setSetupAcctPass(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="admin-setup-new-pin">
                Tạo Mã khóa ấn Quản trị lớp 2 mới (từ 6 đến 64 ký tự, khác mật khẩu email)
              </label>
              <input
                id="admin-setup-new-pin"
                className="input"
                type="password"
                required
                minLength={6}
                maxLength={64}
                autoComplete="new-password"
                value={setupNewPin}
                onChange={(e) => setSetupNewPin(e.target.value)}
              />
            </div>

            {pinError && <div className="text-danger text-sm">{pinError}</div>}

            <div className="row-wrap">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={pinBusy || setupNewPin.trim().length < 6}
              >
                {pinBusy ? 'Đang băm & lưu khóa...' : 'Kích hoạt Khóa ấn lớp 2 & Mở Sổ bộ'}
              </button>
              <button type="button" className="btn" onClick={onReturnHome}>
                Về trang Tổng mục lục
              </button>
            </div>
          </form>
        </section>
      </div>
    );
  }

  if (!pinVerified) {
    return (
      <div className="book-spread">
        <aside className="book-spine" aria-hidden="true">
          <span>文道・管理暗証</span>
          <span className="book-spine-accent">解錠確認</span>
        </aside>

        <section className="paper-sheet stack-md">
          <div className="row-between hairline-bottom">
            <div>
              <span className="kicker">管理暗証 · XÁC THỰC QUẢN TRỊ LỚP 2</span>
              <h1 className="title-section mt-xs">Mở niêm phong Sổ bộ Quản trị</h1>
            </div>
            <span className="brand-seal">管理印</span>
          </div>
          <p className="text-muted prose-measure text-sm">
            Nhập Mã khóa ấn lớp 2 cho phiên làm việc hiện tại. Mã chỉ giữ trong tab trình duyệt đang mở và tự động xóa ngay khi bạn đóng tab.
          </p>

          <form className="stack-md" onSubmit={handleUnlockWithPin}>
            <div className="field">
              <label htmlFor="admin-unlock-pin-input">Mã khóa ấn Quản trị lớp 2</label>
              <input
                id="admin-unlock-pin-input"
                className="input"
                type="password"
                required
                minLength={6}
                maxLength={64}
                autoComplete="off"
                value={unlockPinInput}
                onChange={(e) => setUnlockPinInput(e.target.value)}
              />
            </div>

            {pinError && <div className="text-danger text-sm">{pinError}</div>}

            <div className="row-wrap">
              <button type="submit" className="btn btn-primary" disabled={pinBusy}>
                {pinBusy ? 'Đang đối chiếu...' : 'Mở Sổ bộ Quản trị'}
              </button>
              <button type="button" className="btn" onClick={onReturnHome}>
                Về Tổng mục lục
              </button>
            </div>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・管理台帳</span>
        <span className="book-spine-accent">読者統計・印章率</span>
      </aside>

      <div className="stack-xl">
        <header className="section-divider-bottom row-between">
          <div className="stack-xs">
            <span className="kicker">管理台帳 · SỔ BỘ QUẢN TRỊ ĐỘC GIẢ (ĐÃ MỞ KHÓA LỚP 2)</span>
            <h1 className="title-section">Thống kê phát hành, Tỷ lệ đóng ấn & Quản lý tài khoản</h1>
            <p className="text-muted prose-measure text-sm">
              Chủ sở hữu đang mở sổ: <strong>{user.email}</strong>
              {report ? ` · Cập nhật lúc ${formatDateVi(report.generatedAt)}` : ''}
            </p>
          </div>
          <div className="row-wrap">
            <button
              type="button"
              className="btn btn-soft btn-sm"
              disabled={healthBusy}
              onClick={() => void handleCheckCloudHealth()}
            >
              {healthBusy ? 'Đang dò D1...' : 'Kiểm tra Đám mây D1'}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              disabled={loading}
              onClick={() => void reloadDashboard()}
            >
              {loading ? 'Đang tải sổ...' : 'Làm mới số liệu'}
            </button>
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => {
                setShowPinRotateForm((v) => !v);
                setPinError(null);
              }}
            >
              {showPinRotateForm ? 'Ẩn đổi mã PIN' : 'Đổi mã PIN lớp 2'}
            </button>
            <button type="button" className="btn btn-sm" onClick={handleLockLedgerSession}>
              Khóa sổ ngay
            </button>
          </div>
        </header>

        {healthError && (
          <div className="ruled-callout text-danger text-sm" role="alert">
            {healthError}
          </div>
        )}

        {healthReport && (
          <section className="ruled-callout stack-sm" aria-label="Kết quả chẩn đoán Đám mây D1 và Đồng bộ">
            <div className="row-between">
              <span className="kicker">クラウド診断 · TRẠNG THÁI ĐÁM MÂY D1 SQLITE & ĐỒNG BỘ TIẾN ĐỘ</span>
              <button
                type="button"
                className="link-action text-xs"
                onClick={() => setHealthReport(null)}
              >
                Đóng bảng chẩn đoán
              </button>
            </div>
            <div className="row-wrap text-sm">
              <strong className={healthReport.d1ReadWriteOk ? 'text-success' : 'text-danger'}>
                {healthReport.d1ReadWriteOk
                  ? 'Đọc / Ghi D1 SQLite: Thông suốt (2 chiều)'
                  : 'Đọc / Ghi D1 SQLite: Có lỗi đối chiếu'}
              </strong>
              <span className="mono-folio text-muted">
                · Độ trễ vòng lặp: {healthReport.latencyMs} ms
              </span>
              <span className="text-muted">
                · Kiểm tra lúc {formatDateVi(healthReport.checkedAt)}
              </span>
            </div>
            <div className="row-wrap text-xs text-muted">
              <span>Tổng hồ sơ lưu trữ: <strong>{healthReport.counts.totalUsers}</strong></span>
              <span>· Bản ghi tiến độ đồng bộ: <strong>{healthReport.counts.progressRecords}</strong></span>
              <span>· Phiên đăng nhập còn hạn: <strong>{healthReport.counts.activeSessions}</strong></span>
              <span>· Lần đồng bộ gần nhất: <strong>{formatDateVi(healthReport.latestSyncAt)}</strong></span>
              <span>
                · Khiên chống bot Turnstile:{' '}
                <strong className={healthReport.turnstileConfigured ? 'text-success' : 'text-muted'}>
                  {healthReport.turnstileConfigured ? 'Đang kích hoạt' : 'Chế độ cục bộ'}
                </strong>
              </span>
            </div>
          </section>
        )}

        {showPinRotateForm && (
          <form className="ruled-callout stack-md" onSubmit={handleInitialOrRotatePin}>
            <div className="kicker">ĐỔI MÃ KHÓA ẤN QUẢN TRỊ LỚP 2</div>
            <div className="split-2">
              <div className="field">
                <label htmlFor="admin-rotate-account-password">
                  Mật khẩu đăng nhập tài khoản hiện tại
                </label>
                <input
                  id="admin-rotate-account-password"
                  className="input"
                  type="password"
                  required
                  value={setupAcctPass}
                  onChange={(e) => setSetupAcctPass(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="admin-rotate-current-pin">Mã khóa ấn lớp 2 hiện tại</label>
                <input
                  id="admin-rotate-current-pin"
                  className="input"
                  type="password"
                  required
                  value={setupCurrentPin}
                  onChange={(e) => setSetupCurrentPin(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="admin-rotate-new-pin">Mã khóa ấn lớp 2 mới (từ 6 ký tự)</label>
              <input
                id="admin-rotate-new-pin"
                className="input"
                type="password"
                required
                minLength={6}
                maxLength={64}
                value={setupNewPin}
                onChange={(e) => setSetupNewPin(e.target.value)}
              />
            </div>
            {pinError && <div className="text-danger text-sm">{pinError}</div>}
            <div className="row-wrap">
              <button type="submit" className="btn btn-primary btn-sm" disabled={pinBusy}>
                {pinBusy ? 'Đang lưu...' : 'Cập nhật Mã khóa ấn mới'}
              </button>
            </div>
          </form>
        )}

        {loadError && <div className="ruled-callout text-danger text-sm">{loadError}</div>}

        {actionFeedback && !selectedReader && (
          <div
            className={`ruled-callout text-sm ${
              actionFeedback.kind === 'ok' ? 'text-success' : 'text-danger'
            }`}
          >
            {actionFeedback.text}
          </div>
        )}

        {report && (
          <>
            <section className="stack-sm" aria-label="Tổng quan độc giả">
              <div className="kicker">発行概況 · TỔNG QUAN ĐỘC GIẢ TOÀN HỆ THỐNG</div>
              <div className="admin-kpi-grid">
                <div className="admin-kpi-cell">
                  <span className="kicker">TỔNG ĐỘC GIẢ</span>
                  <span className="admin-kpi-value mono-folio">{report.overview.totalUsers}</span>
                  <span className="text-muted text-xs">
                    Gồm {report.overview.adminCount} tài khoản quản trị
                  </span>
                </div>
                <div className="admin-kpi-cell">
                  <span className="kicker">HOẠT ĐỘNG 7 / 30 NGÀY</span>
                  <span className="admin-kpi-value mono-folio">
                    {report.overview.active7dUsers} / {report.overview.active30dUsers}
                  </span>
                  <span className="text-muted text-xs">Độc giả có đồng bộ hoặc điểm danh</span>
                </div>
                <div className="admin-kpi-cell">
                  <span className="kicker">ẤN CHƯƠNG ĐÃ ĐÓNG</span>
                  <span className="admin-kpi-value mono-folio">
                    {report.overview.totalStampedChapters}
                  </span>
                  <span className="text-muted text-xs">
                    {report.overview.totalThreeStarChapters} ấn 極 (100%) ·{' '}
                    {report.overview.totalSrsCards} thẻ SRS
                  </span>
                </div>
                <div className="admin-kpi-cell">
                  <span className="kicker">ĐỖ THI THỬ JLPT</span>
                  <span className="admin-kpi-value mono-folio">
                    {report.overview.totalMockExamsPassed}
                  </span>
                  <span className="text-muted text-xs">Tổng lượt đạt ấn 合格 từ N5 đến N1</span>
                </div>
              </div>
            </section>

            <section className="okuzuke-frame stack-md">
              <div className="row-between hairline-bottom">
                <div>
                  <div className="kicker">巻別進捗 · PHỄU ĐÓNG ẤN THEO 6 QUYỂN (KANA ĐẾN JLPT N1)</div>
                  <h2 className="title-item mt-xs">Tỷ lệ mở khóa và hoàn thành từng quyển</h2>
                </div>
                <span className="brand-seal">印章統計</span>
              </div>

              <div className="kana-table-scroll">
                <table className="okuzuke-table">
                  <thead>
                    <tr>
                      <th>Quyển</th>
                      <th>Đã mở khóa</th>
                      <th>Đã đóng &gt;= 1 ấn</th>
                      <th>Xong trọn quyển</th>
                      <th>Trọn ấn 極</th>
                      <th>Tiến độ TB</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.overview.volumeFunnel.map((vol) => {
                      const meta = LEVEL_METAS.find((m) => m.id === vol.level);
                      return (
                        <tr key={vol.level}>
                          <th>
                            {meta
                              ? `${meta.code} (${vol.totalChapters} chương)`
                              : vol.level.toUpperCase()}
                          </th>
                          <td className="mono-folio">
                            {vol.unlockedCount} ({vol.unlockedPct}%)
                          </td>
                          <td className="mono-folio">
                            {vol.startedCount} ({vol.startedPct}%)
                          </td>
                          <td className="mono-folio">
                            {vol.completedCount} ({vol.completedPct}%)
                          </td>
                          <td className="mono-folio">{vol.masteredCount} độc giả</td>
                          <td className="mono-folio">
                            <div className="admin-meter-wrap">
                              <progress
                                className="admin-meter"
                                value={vol.avgCompletionPct}
                                max={100}
                              />
                              <span>{vol.avgCompletionPct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="paper-sheet stack-md">
              <div className="row-between section-divider-bottom">
                <div>
                  <div className="kicker">読者名簿 · DANH BẠ ĐỘC GIẢ & HỖ TRỢ TÀI KHOẢN</div>
                  <h2 className="title-item mt-xs">
                    Tra cứu hồ sơ, đặt lại mật khẩu và quản lý phiên (
                    {report.pagination.totalMatchedReaders} kết quả · Trang {report.pagination.page}
                    /{report.pagination.totalPages})
                  </h2>
                </div>
              </div>

              <div className="admin-filter-grid">
                <div className="field">
                  <label htmlFor="admin-search-input">
                    Tìm theo Email, Danh xưng hoặc Mã tài khoản
                  </label>
                  <input
                    id="admin-search-input"
                    className="input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setPage(1);
                    }}
                  />
                </div>
                <div className="field">
                  <label htmlFor="admin-level-filter">Lọc theo Quyển cao nhất đã mở</label>
                  <select
                    id="admin-level-filter"
                    className="input"
                    value={levelFilter}
                    onChange={(e) => {
                      setLevelFilter(e.target.value as 'all' | LevelId);
                      setPage(1);
                    }}
                  >
                    <option value="all">Tất cả các bậc (Kana - N1)</option>
                    <option value="kana">Quyển 零 · Kana</option>
                    <option value="n5">Quyển 一 · JLPT N5</option>
                    <option value="n4">Quyển 二 · JLPT N4</option>
                    <option value="n3">Quyển 三 · JLPT N3</option>
                    <option value="n2">Quyển 四 · JLPT N2</option>
                    <option value="n1">Quyển 五 · JLPT N1</option>
                  </select>
                </div>
              </div>

              {selectedReader && (
                <div className="ruled-callout stack-md">
                  <div className="row-between hairline-bottom">
                    <div>
                      <span className="kicker">
                        HỒ SƠ ĐANG CHỌN XỬ LÝ ·{' '}
                        {selectedReader.role === 'admin' ? 'QUẢN TRỊ VIÊN' : 'ĐỘC GIẢ'}
                      </span>
                      <div className="title-item mt-xs">
                        {selectedReader.displayName} ({selectedReader.email})
                      </div>
                      <div className="text-muted text-xs mono-folio">
                        Lập hồ sơ: {formatDateVi(selectedReader.createdAt)} · Phiên đang mở:{' '}
                        {selectedReader.activeSessions} · Đã đóng ấn:{' '}
                        {selectedReader.completedChapters}/100 chương ({selectedReader.totalXp} XP)
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setSelectedReaderId(null);
                        setActionFeedback(null);
                      }}
                    >
                      Đóng khung xử lý
                    </button>
                  </div>

                  {actionFeedback && (
                    <div
                      className={`text-sm ${
                        actionFeedback.kind === 'ok' ? 'text-success' : 'text-danger'
                      }`}
                    >
                      {actionFeedback.text}
                    </div>
                  )}

                  <div className="split-2">
                    <form className="stack-sm" onSubmit={handleResetPassword}>
                      <div className="kicker">CẤP LẠI MẬT KHẨU ĐĂNG NHẬP</div>
                      <div className="field">
                        <label htmlFor="admin-reset-password-input">
                          Mật khẩu mới cho {selectedReader.email} (từ 8 ký tự)
                        </label>
                        <input
                          id="admin-reset-password-input"
                          className="input"
                          type="password"
                          required
                          minLength={8}
                          maxLength={128}
                          autoComplete="new-password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                        />
                      </div>
                      <div className="row-wrap">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm"
                          disabled={actionBusy || newPassword.length < 8}
                        >
                          {actionBusy ? 'Đang cập nhật...' : 'Lưu mật khẩu mới & Hủy phiên cũ'}
                        </button>
                        {selectedReader.id !== user.id && selectedReader.activeSessions > 0 && (
                          <button
                            type="button"
                            className="btn btn-soft btn-sm"
                            disabled={actionBusy}
                            onClick={() => void handleRevokeSessions()}
                          >
                            Thu hồi {selectedReader.activeSessions} phiên đang mở
                          </button>
                        )}
                      </div>
                    </form>

                    {selectedReader.role !== 'admin' && selectedReader.id !== user.id ? (
                      <form className="admin-danger-zone stack-sm" onSubmit={handleDeleteAccount}>
                        <div className="kicker text-danger">XÓA TÀI KHOẢN RÁC / THỬ NGHIỆM</div>
                        <div className="field">
                          <label htmlFor="admin-delete-confirm-email">
                            Nhập lại chính xác email "{selectedReader.email}" để xác nhận xóa
                          </label>
                          <input
                            id="admin-delete-confirm-email"
                            className="input"
                            type="email"
                            required
                            value={confirmDeleteEmail}
                            onChange={(e) => setConfirmDeleteEmail(e.target.value)}
                          />
                        </div>
                        <button
                          type="submit"
                          className="btn btn-sm text-danger"
                          disabled={
                            actionBusy ||
                            confirmDeleteEmail.trim().toLowerCase() !==
                              selectedReader.email.toLowerCase()
                          }
                        >
                          Xóa vĩnh viễn hồ sơ này
                        </button>
                      </form>
                    ) : (
                      <div className="stack-xs">
                        <div className="kicker">BẢO VỆ TÀI KHOẢN CHỦ SỞ HỮU</div>
                        <p className="text-muted text-xs">
                          Tài khoản Quản trị viên được khóa bảo vệ chống xóa nhầm trên bảng điều khiển.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="kana-table-scroll">
                <table className="okuzuke-table">
                  <thead>
                    <tr>
                      <th>Độc giả</th>
                      <th>Bậc mở cao nhất</th>
                      <th>Tiến độ học</th>
                      <th>Hoạt động gần nhất</th>
                      <th>Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReaders.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-muted text-sm">
                          Không có hồ sơ độc giả nào khớp bộ lọc hiện tại.
                        </td>
                      </tr>
                    ) : (
                      filteredReaders.map((reader) => {
                        const isSelected = reader.id === selectedReaderId;
                        return (
                          <tr
                            key={reader.id}
                            className={isSelected ? 'admin-row-selected' : undefined}
                          >
                            <td>
                              <div className="title-item">
                                {reader.displayName}{' '}
                                {reader.role === 'admin' && (
                                  <span className="brand-seal">管理</span>
                                )}
                              </div>
                              <div className="text-muted text-xs mono-folio">{reader.email}</div>
                            </td>
                            <td className="mono-folio">
                              {reader.highestUnlockedLevel.toUpperCase()}
                            </td>
                            <td className="mono-folio">
                              {reader.completedChapters}/100 chương · {reader.totalXp} XP ·{' '}
                              {reader.srsCardCount} thẻ SRS
                            </td>
                            <td className="mono-folio text-xs">
                              <div>{formatDateVi(reader.lastSyncedAt)}</div>
                              <div className="text-muted">
                                {reader.activeSessions} phiên đăng nhập
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-soft'}`}
                                onClick={() => handleSelectReader(reader)}
                              >
                                {isSelected ? 'Đang mở' : 'Quản lý'}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {report.pagination.totalPages > 1 && (
                <div className="row-between hairline-top pt-xs">
                  <span className="text-muted text-xs mono-folio">
                    Trang {report.pagination.page} / {report.pagination.totalPages} (Tổng{' '}
                    {report.pagination.totalMatchedReaders} hồ sơ khớp)
                  </span>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      disabled={loading || report.pagination.page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Trang trước
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      disabled={loading || report.pagination.page >= report.pagination.totalPages}
                      onClick={() =>
                        setPage((p) => Math.min(report.pagination.totalPages, p + 1))
                      }
                    >
                      Trang sau
                    </button>
                  </div>
                </div>
              )}
            </section>

            <section className="okuzuke-frame stack-md">
              <div className="row-between hairline-bottom">
                <div>
                  <div className="kicker">監査記録 · NHẬT KÝ AN NINH QUẢN TRỊ (25 SỰ KIỆN MỚI NHẤT)</div>
                  <h2 className="title-item mt-xs">Truy vết mở khóa PIN, đặt lại mật khẩu và xóa tài khoản</h2>
                </div>
                <span className="brand-seal">監査印</span>
              </div>

              <div className="kana-table-scroll">
                <table className="okuzuke-table">
                  <thead>
                    <tr>
                      <th>Thời điểm</th>
                      <th>Mã sự kiện</th>
                      <th>IP nguồn</th>
                      <th>Nội dung chi tiết</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!report.auditLogs || report.auditLogs.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-muted text-sm">
                          Chưa có sự kiện quản trị nào được ghi nhận.
                        </td>
                      </tr>
                    ) : (
                      report.auditLogs.map((entry) => (
                        <tr key={entry.id}>
                          <td className="mono-folio text-xs">{formatDateVi(entry.createdAt)}</td>
                          <td className="mono-folio text-xs">{entry.action}</td>
                          <td className="mono-folio text-xs">{entry.clientIp}</td>
                          <td className="text-xs">{entry.targetInfo}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
