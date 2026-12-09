import { createEmptyProgress } from '../domain/progress';
import { sanitizeProgressPayload } from '../domain/schema';
import type { UserProgressState } from '../domain/types';

const PROGRESS_STORAGE_KEY = 'fumimichi_progress_v1';
const THEME_STORAGE_KEY = 'fumimichi_theme_v1';

export type ThemeMode = 'light' | 'dark';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
}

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

export function loadLocalProgress(): UserProgressState {
  const nowIso = new Date().toISOString();
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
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

export function saveLocalProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota error
  }
}

export async function apiFetchSession(): Promise<{ user: AuthUser | null; progress?: UserProgressState }> {
  const res = await fetch('/api/auth/me', { credentials: 'include' });
  if (!res.ok) {
    return { user: null };
  }
  return (await res.json()) as { user: AuthUser | null; progress?: UserProgressState };
}

export async function apiAuthSubmit(
  mode: 'login' | 'register',
  payload: { email: string; password: string; displayName?: string; guestProgress: UserProgressState }
): Promise<{ user: AuthUser; progress: UserProgressState }> {
  const res = await fetch(`/api/auth/${mode}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as { user?: AuthUser; progress?: UserProgressState; error?: string };
  if (!res.ok || !data.user || !data.progress) {
    throw new Error(data.error ?? 'Xác thực không thành công.');
  }
  return { user: data.user, progress: data.progress };
}

export async function apiLogout(): Promise<void> {
  await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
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

export function speakJapanese(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Speech synthesis not supported on device
  }
}

export function getTodayYmd(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
