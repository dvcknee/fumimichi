import type { AdminDashboardReport, UserRole } from '../domain/admin_stats';
import { createEmptyProgress } from '../domain/progress';
import { sanitizeProgressPayload } from '../domain/schema';
import type { UserProgressState } from '../domain/types';

const LEGACY_PROGRESS_STORAGE_KEY = 'fumimichi_progress_v1';
const LEGACY_DIRTY_SYNC_STORAGE_KEY = 'fumimichi_dirty_sync_v1';
const GUEST_PROGRESS_STORAGE_KEY = 'fumimichi_guest_progress_v2';
const USER_PROGRESS_KEY_PREFIX = 'fumimichi_user_progress_v2:';
const USER_DIRTY_SYNC_KEY_PREFIX = 'fumimichi_user_dirty_v2:';
const ACTIVE_OWNER_STORAGE_KEY = 'fumimichi_active_owner_v2';
const THEME_STORAGE_KEY = 'fumimichi_theme_v1';
const ADMIN_PIN_SESSION_KEY = 'fumimichi_admin_pin_session_v1';

export type ThemeMode = 'light' | 'dark';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role?: UserRole;
}

export type SpeechOutcome = 'played' | 'missing_voice' | 'unsupported';

export function loadStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage restriction
  }
  return 'light';
}

export function saveStoredTheme(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage restriction
  }
  document.documentElement.setAttribute('data-theme', mode);
}

function getUserProgressKey(userId: string): string {
  return `${USER_PROGRESS_KEY_PREFIX}${userId}`;
}

function getUserDirtyKey(userId: string): string {
  return `${USER_DIRTY_SYNC_KEY_PREFIX}${userId}`;
}

export function clearLegacySharedProgress(): void {
  try {
    window.localStorage.removeItem(LEGACY_PROGRESS_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_DIRTY_SYNC_STORAGE_KEY);
  } catch {
    // Ignore storage restriction
  }
}

export function loadActiveStorageOwner(): string {
  try {
    const owner = window.localStorage.getItem(ACTIVE_OWNER_STORAGE_KEY);
    return owner && owner.trim() ? owner.trim() : 'guest';
  } catch {
    return 'guest';
  }
}

export function saveActiveStorageOwner(owner: string): void {
  try {
    window.localStorage.setItem(ACTIVE_OWNER_STORAGE_KEY, owner.trim() || 'guest');
  } catch {
    // Ignore storage restriction
  }
}

export function loadGuestProgress(): UserProgressState {
  const nowIso = new Date().toISOString();
  try {
    const raw = window.localStorage.getItem(GUEST_PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const clean = sanitizeProgressPayload(parsed);
      if (clean) {
        return clean;
      }
    }
  } catch {
    // Return clean empty progress on corrupted storage
  }
  return createEmptyProgress(nowIso);
}

export function saveGuestProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(GUEST_PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota error
  }
}

export function clearGuestProgress(): void {
  try {
    window.localStorage.removeItem(GUEST_PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage restriction
  }
}

export function loadUserProgressCache(userId: string): UserProgressState | null {
  if (!userId.trim()) return null;
  try {
    const raw = window.localStorage.getItem(getUserProgressKey(userId));
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      return sanitizeProgressPayload(parsed);
    }
  } catch {
    // Return null on corrupted cache
  }
  return null;
}

export function saveUserProgressCache(userId: string, state: UserProgressState): void {
  if (!userId.trim()) return;
  try {
    window.localStorage.setItem(getUserProgressKey(userId), JSON.stringify(state));
  } catch {
    // Ignore quota error
  }
}

export function loadInitialScopedProgress(): UserProgressState {
  const owner = loadActiveStorageOwner();
  if (owner !== 'guest') {
    return loadUserProgressCache(owner) ?? createEmptyProgress(new Date().toISOString());
  }
  return loadGuestProgress();
}

export function isUserSyncDirty(userId: string): boolean {
  if (!userId.trim()) return false;
  try {
    return window.localStorage.getItem(getUserDirtyKey(userId)) === '1';
  } catch {
    return false;
  }
}

export function setUserSyncDirty(userId: string, dirty: boolean): void {
  if (!userId.trim()) return;
  try {
    if (dirty) {
      window.localStorage.setItem(getUserDirtyKey(userId), '1');
    } else {
      window.localStorage.removeItem(getUserDirtyKey(userId));
    }
  } catch {
    // Ignore quota error
  }
}

export function loadSessionAdminPin(): string {
  try {
    return window.sessionStorage.getItem(ADMIN_PIN_SESSION_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveSessionAdminPin(pin: string | null): void {
  try {
    if (pin && pin.trim()) {
      window.sessionStorage.setItem(ADMIN_PIN_SESSION_KEY, pin.trim());
    } else {
      window.sessionStorage.removeItem(ADMIN_PIN_SESSION_KEY);
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
}

function buildAdminHeaders(json: boolean = false, overridePin?: string): Record<string, string> {
  const headers: Record<string, string> = {};
  if (json) {
    headers['Content-Type'] = 'application/json';
  }
  const pin = overridePin !== undefined ? overridePin : loadSessionAdminPin();
  if (pin) {
    headers['X-Fumimichi-Admin-Pin'] = pin;
  }
  return headers;
}

export async function apiFetchSession(): Promise<{
  user: AuthUser | null;
  progress?: UserProgressState;
  turnstileSitekey?: string | null;
}> {
  const res = await fetch('/api/auth/me', { credentials: 'include' });
  if (!res.ok) {
    return { user: null };
  }
  return (await res.json()) as {
    user: AuthUser | null;
    progress?: UserProgressState;
    turnstileSitekey?: string | null;
  };
}

export async function apiAuthSubmit(
  mode: 'login' | 'register',
  payload: {
    email: string;
    password: string;
    displayName?: string;
    guestProgress?: UserProgressState;
    turnstileToken?: string;
  }
): Promise<{ user: AuthUser; progress: UserProgressState }> {
  const wireBody: Record<string, unknown> = {
    email: payload.email,
    password: payload.password,
  };
  if (payload.displayName !== undefined) {
    wireBody.displayName = payload.displayName;
  }
  if (payload.guestProgress !== undefined) {
    wireBody.guestProgress = payload.guestProgress;
  }
  if (payload.turnstileToken) {
    wireBody['cf-turnstile-response'] = payload.turnstileToken;
  }

  const res = await fetch(`/api/auth/${mode}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(wireBody),
  });
  const data = (await res.json()) as { user?: AuthUser; progress?: UserProgressState; error?: string };
  if (!res.ok || !data.user || !data.progress) {
    throw new Error(data.error ?? 'Xác thực chưa thành công.');
  }
  return { user: data.user, progress: data.progress };
}

export async function apiLogout(): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
  });
}

export async function apiChangeOwnPassword(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const res = await fetch('/api/auth/change-password', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error ?? 'Không thể đổi mật khẩu lúc này.');
  }
}

export async function apiSyncProgress(progress: UserProgressState): Promise<UserProgressState> {
  const res = await fetch('/api/progress/sync', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ progress }),
  });
  const data = (await res.json()) as { progress?: UserProgressState; error?: string };
  if (!res.ok || !data.progress) {
    throw new Error(data.error ?? 'Đồng bộ chưa thành công.');
  }
  return data.progress;
}

export interface AdminPinStatusResponse {
  configured: boolean;
  verified: boolean;
  updatedAt?: string;
  code?: string;
  error?: string;
}

export async function apiFetchAdminPinStatus(candidatePin?: string): Promise<AdminPinStatusResponse> {
  const res = await fetch('/api/admin/pin-status', {
    credentials: 'include',
    headers: buildAdminHeaders(false, candidatePin),
  });
  const data = (await res.json()) as AdminPinStatusResponse;
  if (!res.ok && res.status !== 403 && res.status !== 429) {
    throw new Error(data.error ?? 'Không thể kiểm tra trạng thái Khóa ấn Quản trị.');
  }
  return data;
}

export async function apiSetupAdminPin(payload: {
  currentAccountPassword: string;
  newPin: string;
  currentPin?: string;
}): Promise<void> {
  const res = await fetch('/api/admin/pin-setup', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error ?? 'Không thể thiết lập Mã khóa ấn Quản trị.');
  }
}

export async function apiFetchAdminDashboard(params?: {
  q?: string;
  level?: string;
  page?: number;
  pageSize?: number;
}): Promise<AdminDashboardReport> {
  const qs = new URLSearchParams();
  if (params?.q && params.q.trim()) qs.set('q', params.q.trim());
  if (params?.level && params.level !== 'all') qs.set('level', params.level);
  if (params?.page && params.page > 1) qs.set('page', String(params.page));
  if (params?.pageSize) qs.set('pageSize', String(params.pageSize));
  const querySuffix = qs.toString() ? `?${qs.toString()}` : '';

  const res = await fetch(`/api/admin/dashboard${querySuffix}`, {
    credentials: 'include',
    headers: buildAdminHeaders(false),
  });
  const data = (await res.json()) as AdminDashboardReport & { error?: string };
  if (!res.ok || !data.overview || !Array.isArray(data.readers)) {
    throw new Error(data.error ?? 'Không thể tải Sổ bộ Quản trị.');
  }
  return data;
}

export async function apiAdminResetPassword(userId: string, newPassword: string): Promise<void> {
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/reset-password`, {
    method: 'POST',
    credentials: 'include',
    headers: buildAdminHeaders(true),
    body: JSON.stringify({ newPassword }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error ?? 'Đặt lại mật khẩu chưa thành công.');
  }
}

export async function apiAdminRevokeSessions(userId: string): Promise<void> {
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/revoke-sessions`, {
    method: 'POST',
    credentials: 'include',
    headers: buildAdminHeaders(true),
    body: JSON.stringify({ revoke: true }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error ?? 'Thu hồi phiên đăng nhập chưa thành công.');
  }
}

export async function apiAdminDeleteUser(userId: string, confirmEmail: string): Promise<void> {
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/delete`, {
    method: 'POST',
    credentials: 'include',
    headers: buildAdminHeaders(true),
    body: JSON.stringify({ confirmEmail }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error ?? 'Xóa tài khoản chưa thành công.');
  }
}

function scoreJapaneseVoiceQuality(v: SpeechSynthesisVoice): number {
  let score = 0;
  const name = v.name.toLowerCase();
  const lang = v.lang.toLowerCase();
  if (lang === 'ja-jp' || lang === 'ja_jp') score += 10;
  if (name.includes('natural') || name.includes('neural')) score += 45;
  if (name.includes('online') || name.includes('enhanced') || name.includes('premium')) score += 30;
  if (
    name.includes('nanami') ||
    name.includes('keita') ||
    name.includes('google') ||
    name.includes('kyoko') ||
    name.includes('o-ren') ||
    name.includes('hattori')
  ) {
    score += 25;
  }
  if (name.includes('desktop') || name.includes('compact')) score -= 12;
  return score;
}

function getRankedJapaneseVoices(synth: SpeechSynthesis): SpeechSynthesisVoice[] {
  const all = synth.getVoices();
  return all
    .filter((v) => v.lang.toLowerCase().startsWith('ja'))
    .sort((a, b) => scoreJapaneseVoiceQuality(b) - scoreJapaneseVoiceQuality(a));
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
  } catch {
    // Ignore early voice warmup errors
  }
}

export function speakJapanese(text: string, audioUrl?: string, rate: number = 0.92): SpeechOutcome {
  if (typeof window === 'undefined') return 'unsupported';

  if (audioUrl) {
    try {
      const audio = new Audio(audioUrl);
      audio.playbackRate = rate;
      void audio.play();
      return 'played';
    } catch {
      // Fall back to SpeechSynthesis
    }
  }

  if (!('speechSynthesis' in window)) {
    return 'unsupported';
  }

  try {
    const synth = window.speechSynthesis;
    const allVoices = synth.getVoices();
    const jaVoices = getRankedJapaneseVoices(synth);
    const jaVoice = jaVoices[0];

    if (allVoices.length > 0 && !jaVoice) {
      return 'missing_voice';
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    if (jaVoice) {
      utterance.voice = jaVoice;
    }
    utterance.rate = rate;
    synth.speak(utterance);
    return 'played';
  } catch {
    return 'unsupported';
  }
}

let activeDialogueRunId = 0;

export function stopJapaneseSpeech(): void {
  activeDialogueRunId += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }
  }
}

export function speakDialogueTurns(
  turns: ReadonlyArray<{ text: string; role: 'A' | 'B' }>,
  rate: number,
  callbacks: { onTurnStart: (idx: number) => void; onComplete: () => void }
): SpeechOutcome {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return 'unsupported';
  }
  try {
    const synth = window.speechSynthesis;
    const allVoices = synth.getVoices();
    const jaVoices = getRankedJapaneseVoices(synth);

    if (allVoices.length > 0 && jaVoices.length === 0) {
      return 'missing_voice';
    }

    activeDialogueRunId += 1;
    const runId = activeDialogueRunId;
    synth.cancel();

    const speakAt = (idx: number) => {
      if (runId !== activeDialogueRunId) return;
      if (idx >= turns.length) {
        callbacks.onComplete();
        return;
      }
      const turn = turns[idx];
      callbacks.onTurnStart(idx);
      const u = new SpeechSynthesisUtterance(turn.text);
      u.lang = 'ja-JP';
      if (jaVoices.length >= 2) {
        u.voice = turn.role === 'A' ? jaVoices[0] : jaVoices[1];
      } else if (jaVoices.length === 1) {
        u.voice = jaVoices[0];
        u.pitch = turn.role === 'A' ? 1.06 : 0.88;
      } else {
        u.pitch = turn.role === 'A' ? 1.06 : 0.88;
      }
      u.rate = rate;
      u.onend = () => {
        if (runId === activeDialogueRunId) {
          window.setTimeout(() => speakAt(idx + 1), 260);
        }
      };
      u.onerror = () => {
        if (runId === activeDialogueRunId) {
          callbacks.onComplete();
        }
      };
      synth.speak(u);
    };

    speakAt(0);
    return 'played';
  } catch {
    return 'unsupported';
  }
}

export function getTodayYmd(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
