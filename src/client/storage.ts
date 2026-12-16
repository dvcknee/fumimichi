import type { AdminDashboardReport, UserRole } from '../domain/admin_stats';
import type { MockExamEvaluation } from '../domain/mock_exam';
import type {
  AdaptivePlacementResult,
  ClientGateExamSessionPaper,
  ClientPlacementQuestion,
  GateExamVerdict,
  GateTargetLevel,
  PlacementUserResponse,
  PrerequisiteJlptLevel,
} from '../domain/placement_engine';
import { createEmptyProgress } from '../domain/progress';
import { sanitizeProgressPayload } from '../domain/schema';
import type {
  ClientMockExamPaper,
  ExamReviewKeyEntry,
  MockExamBankMeta,
  MockExamLevelId,
  MockExamMode,
  MockExamRecord,
  UserProgressState,
} from '../domain/types';

const LEGACY_PROGRESS_STORAGE_KEY = 'fumimichi_progress_v1';
const LEGACY_DIRTY_SYNC_STORAGE_KEY = 'fumimichi_dirty_sync_v1';
const GUEST_PROGRESS_STORAGE_KEY = 'fumimichi_guest_progress_v2';
const USER_PROGRESS_KEY_PREFIX = 'fumimichi_user_progress_v2:';
const USER_DIRTY_SYNC_KEY_PREFIX = 'fumimichi_user_dirty_v2:';
const ACTIVE_OWNER_STORAGE_KEY = 'fumimichi_active_owner_v2';
const CACHED_AUTH_USER_STORAGE_KEY = 'fumimichi_cached_auth_user_v1';
const THEME_STORAGE_KEY = 'fumimichi_theme_v2';
const LEGACY_ADMIN_PIN_SESSION_KEY = 'fumimichi_admin_pin_session_v1';

export type ThemeMode = 'light' | 'dark';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role?: UserRole;
  hasPassword?: boolean;
  authProvider?: 'password' | 'google' | 'both';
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
  return 'dark';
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

function loadActiveStorageOwner(): string {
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

export function loadCachedAuthUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(CACHED_AUTH_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (
      parsed &&
      typeof parsed.id === 'string' &&
      parsed.id.trim().length > 0 &&
      typeof parsed.email === 'string' &&
      typeof parsed.displayName === 'string'
    ) {
      return {
        id: parsed.id,
        email: parsed.email,
        displayName: parsed.displayName,
        role: parsed.role === 'admin' ? 'admin' : 'reader',
      };
    }
  } catch {
    // Ignore malformed cache
  }
  return null;
}

export function saveCachedAuthUser(user: AuthUser | null): void {
  try {
    if (!user) {
      window.localStorage.removeItem(CACHED_AUTH_USER_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(CACHED_AUTH_USER_STORAGE_KEY, JSON.stringify(user));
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

export function clearLegacySessionAdminPin(): void {
  try {
    window.sessionStorage.removeItem(LEGACY_ADMIN_PIN_SESSION_KEY);
  } catch {
    // Ignore sessionStorage restrictions
  }
}

export class AdminStepUpRequiredError extends Error {
  readonly code: string;

  constructor(message: string, code: string = 'ADMIN_PIN_REQUIRED') {
    super(message);
    this.name = 'AdminStepUpRequiredError';
    this.code = code;
  }
}

export async function apiFetchSession(): Promise<{
  user: AuthUser | null;
  progress?: UserProgressState;
  turnstileSitekey?: string | null;
  googleAuthEnabled?: boolean;
}> {
  const res = await fetch('/api/auth/me', { credentials: 'include' });
  if (!res.ok) {
    return { user: null };
  }
  return (await res.json()) as {
    user: AuthUser | null;
    progress?: UserProgressState;
    turnstileSitekey?: string | null;
    googleAuthEnabled?: boolean;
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

export async function apiDeleteOwnAccount(
  currentPassword: string | undefined,
  confirmPhrase: string
): Promise<void> {
  const body: Record<string, string> = { confirmPhrase };
  if (currentPassword !== undefined) {
    body.currentPassword = currentPassword;
  }
  const res = await fetch('/api/auth/delete-account', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error ?? 'Không thể xóa tài khoản lúc này.');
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

export async function apiFetchExamMeta(level: MockExamLevelId): Promise<MockExamBankMeta> {
  const res = await fetch(`/api/exams/meta?level=${encodeURIComponent(level)}`, {
    credentials: 'include',
  });
  const data = (await res.json()) as { meta?: MockExamBankMeta; error?: string };
  if (!res.ok || !data.meta) {
    throw new Error(data.error ?? 'Không thể tải thông tin ngân hàng đề thi thử.');
  }
  return data.meta;
}

export async function apiStartExamAttempt(
  level: MockExamLevelId,
  mode: MockExamMode
): Promise<{ attemptId: string; paper: ClientMockExamPaper }> {
  const res = await fetch('/api/exams/start', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ level, mode }),
  });
  const data = (await res.json()) as {
    attemptId?: string;
    paper?: ClientMockExamPaper;
    error?: string;
  };
  if (!res.ok || !data.attemptId || !data.paper) {
    throw new Error(data.error ?? 'Không thể mở đề thi thử trên máy chủ.');
  }
  return { attemptId: data.attemptId, paper: data.paper };
}

export async function apiGradeExamAttempt(
  attemptId: string,
  answers: Readonly<Record<string, number | undefined>>
): Promise<{
  evaluation: MockExamEvaluation;
  record: MockExamRecord;
  reviewKey: Record<string, ExamReviewKeyEntry>;
  progress?: UserProgressState;
}> {
  const res = await fetch('/api/exams/grade', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ attemptId, answers }),
  });
  const data = (await res.json()) as {
    evaluation?: MockExamEvaluation;
    record?: MockExamRecord;
    reviewKey?: Record<string, ExamReviewKeyEntry>;
    progress?: UserProgressState;
    error?: string;
  };
  if (!res.ok || !data.evaluation || !data.record || !data.reviewKey) {
    throw new Error(data.error ?? 'Không thể chấm bài thi trên máy chủ.');
  }
  return {
    evaluation: data.evaluation,
    record: data.record,
    reviewKey: data.reviewKey,
    progress: data.progress,
  };
}

export async function apiStartPlacementGate(
  targetLevel: GateTargetLevel,
  recentIds: string[]
): Promise<{ attemptId: string; paper: ClientGateExamSessionPaper }> {
  const res = await fetch('/api/placement/gate/start', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetLevel, recentIds }),
  });
  const data = (await res.json()) as {
    attemptId?: string;
    paper?: ClientGateExamSessionPaper;
    error?: string;
  };
  if (!res.ok || !data.attemptId || !data.paper) {
    throw new Error(data.error ?? 'Không thể khởi tạo bài thi mở cổng từ máy chủ.');
  }
  return { attemptId: data.attemptId, paper: data.paper };
}

export async function apiGradePlacementGate(
  attemptId: string,
  responses: Record<string, PlacementUserResponse>
): Promise<{
  verdict: GateExamVerdict;
  sourceItemIds: string[];
  progress?: UserProgressState;
}> {
  const res = await fetch('/api/placement/gate/grade', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ attemptId, responses }),
  });
  const data = (await res.json()) as {
    verdict?: GateExamVerdict;
    sourceItemIds?: string[];
    progress?: UserProgressState;
    error?: string;
  };
  if (!res.ok || !data.verdict || !data.sourceItemIds) {
    throw new Error(data.error ?? 'Không thể chấm bài thi mở cổng trên máy chủ.');
  }
  return {
    verdict: data.verdict,
    sourceItemIds: data.sourceItemIds,
    progress: data.progress,
  };
}

export async function apiStartPlacementAdaptive(recentIds: string[]): Promise<{
  attemptId: string;
  stage: 1;
  currentLevel: PrerequisiteJlptLevel;
  currentBand: 'full' | 'first_half' | 'second_half';
  durationMinutes: number;
  questions: ClientPlacementQuestion[];
}> {
  const res = await fetch('/api/placement/adaptive/start', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recentIds }),
  });
  const data = (await res.json()) as {
    attemptId?: string;
    stage?: 1;
    currentLevel?: PrerequisiteJlptLevel;
    currentBand?: 'full' | 'first_half' | 'second_half';
    durationMinutes?: number;
    questions?: ClientPlacementQuestion[];
    error?: string;
  };
  if (!res.ok || !data.attemptId || !data.questions || !data.currentLevel || !data.currentBand) {
    throw new Error(data.error ?? 'Không thể khởi tạo bài định vị trình độ từ máy chủ.');
  }
  return {
    attemptId: data.attemptId,
    stage: 1,
    currentLevel: data.currentLevel,
    currentBand: data.currentBand,
    durationMinutes: data.durationMinutes ?? 15,
    questions: data.questions,
  };
}

export async function apiAdvancePlacementAdaptive(
  attemptId: string,
  responses: Record<string, PlacementUserResponse>,
  forceFinalize = false
): Promise<
  | {
      done: false;
      stage: 2 | 3 | 4;
      currentLevel: PrerequisiteJlptLevel;
      currentBand: 'full' | 'first_half' | 'second_half';
      newQuestions: ClientPlacementQuestion[];
    }
  | {
      done: true;
      outcome: AdaptivePlacementResult;
      sourceItemIds: string[];
      progress?: UserProgressState;
    }
> {
  const res = await fetch('/api/placement/adaptive/next', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ attemptId, responses, forceFinalize }),
  });
  const data = (await res.json()) as {
    done?: boolean;
    stage?: 2 | 3 | 4;
    currentLevel?: PrerequisiteJlptLevel;
    currentBand?: 'full' | 'first_half' | 'second_half';
    newQuestions?: ClientPlacementQuestion[];
    outcome?: AdaptivePlacementResult;
    sourceItemIds?: string[];
    progress?: UserProgressState;
    error?: string;
  };
  if (!res.ok || typeof data.done !== 'boolean') {
    throw new Error(data.error ?? 'Không thể xử lý bước định vị trình độ trên máy chủ.');
  }
  if (!data.done) {
    if (!data.newQuestions || !data.stage || !data.currentLevel || !data.currentBand) {
      throw new Error('Phản hồi chặng kế tiếp từ máy chủ không đầy đủ.');
    }
    return {
      done: false,
      stage: data.stage,
      currentLevel: data.currentLevel,
      currentBand: data.currentBand,
      newQuestions: data.newQuestions,
    };
  }
  if (!data.outcome || !data.sourceItemIds) {
    throw new Error('Phản hồi kết quả định vị từ máy chủ không đầy đủ.');
  }
  return {
    done: true,
    outcome: data.outcome,
    sourceItemIds: data.sourceItemIds,
    progress: data.progress,
  };
}

export interface AdminPinStatusResponse {
  configured: boolean;
  verified: boolean;
  verifiedUntil?: string | null;
  updatedAt?: string;
  code?: string;
  error?: string;
}

export async function apiFetchAdminPinStatus(): Promise<AdminPinStatusResponse> {
  const res = await fetch('/api/admin/pin-status', {
    credentials: 'include',
  });
  const data = (await res.json()) as AdminPinStatusResponse;
  if (!res.ok && res.status !== 403 && res.status !== 429) {
    throw new Error(data.error ?? 'Không thể kiểm tra trạng thái Khóa ấn Quản trị.');
  }
  return data;
}

export async function apiVerifyAdminPin(pin: string): Promise<AdminPinStatusResponse> {
  const res = await fetch('/api/admin/pin-verify', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  });
  const data = (await res.json()) as AdminPinStatusResponse;
  if (!res.ok) {
    throw new Error(data.error ?? 'Mã khóa ấn Quản trị lớp 2 chưa chính xác.');
  }
  return data;
}

export async function apiLockAdminStepUp(): Promise<void> {
  try {
    await fetch('/api/admin/pin-lock', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
  } catch {
    // Ignore transient network errors when manually locking locally
  }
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

function throwAdminApiError(
  status: number,
  data: { error?: string; code?: string },
  fallbackMsg: string
): never {
  if (status === 403 && (data.code === 'ADMIN_PIN_REQUIRED' || data.code === 'ADMIN_PIN_SETUP_REQUIRED')) {
    throw new AdminStepUpRequiredError(data.error ?? fallbackMsg, data.code);
  }
  throw new Error(data.error ?? fallbackMsg);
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
  });
  const data = (await res.json()) as AdminDashboardReport & { error?: string; code?: string };
  if (!res.ok || !data.overview || !Array.isArray(data.readers)) {
    throwAdminApiError(res.status, data, 'Không thể tải Sổ bộ Quản trị.');
  }
  return data;
}

export async function apiAdminResetPassword(userId: string, newPassword: string): Promise<void> {
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/reset-password`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ newPassword }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string; code?: string };
  if (!res.ok || !data.ok) {
    throwAdminApiError(res.status, data, 'Đặt lại mật khẩu chưa thành công.');
  }
}

export async function apiAdminRevokeSessions(userId: string): Promise<void> {
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/revoke-sessions`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ revoke: true }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string; code?: string };
  if (!res.ok || !data.ok) {
    throwAdminApiError(res.status, data, 'Thu hồi phiên đăng nhập chưa thành công.');
  }
}

export async function apiAdminDeleteUser(userId: string, confirmEmail: string): Promise<void> {
  const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/delete`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ confirmEmail }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string; code?: string };
  if (!res.ok || !data.ok) {
    throwAdminApiError(res.status, data, 'Xóa tài khoản chưa thành công.');
  }
}

export interface AdminCloudHealthReport {
  ok: boolean;
  checkedAt: string;
  d1ReadWriteOk: boolean;
  latencyMs: number;
  counts: {
    totalUsers: number;
    progressRecords: number;
    activeSessions: number;
  };
  latestSyncAt: string | null;
  turnstileConfigured: boolean;
}

export async function apiAdminCheckCloudHealth(): Promise<AdminCloudHealthReport> {
  const res = await fetch('/api/admin/health', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ probe: true }),
  });
  const data = (await res.json()) as AdminCloudHealthReport & { error?: string; code?: string };
  if (!res.ok || typeof data.d1ReadWriteOk !== 'boolean') {
    throwAdminApiError(res.status, data, 'Không thể kiểm tra sức khỏe Đám mây D1.');
  }
  return data;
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

function detectVoiceGender(v: SpeechSynthesisVoice): 'female' | 'male' | 'unknown' {
  const name = v.name.toLowerCase();
  if (
    name.includes('keita') ||
    name.includes('ichiro') ||
    name.includes('otoya') ||
    name.includes('hattori') ||
    name.includes('naoki') ||
    /\bmale\b/.test(name)
  ) {
    return 'male';
  }
  if (
    name.includes('nanami') ||
    name.includes('haruka') ||
    name.includes('ayumi') ||
    name.includes('sayaka') ||
    name.includes('kyoko') ||
    name.includes('o-ren') ||
    name.includes('female')
  ) {
    return 'female';
  }
  return 'unknown';
}

function pickRoleJapaneseVoice(
  jaVoices: ReadonlyArray<SpeechSynthesisVoice>,
  role: 'A' | 'B'
): SpeechSynthesisVoice | undefined {
  if (jaVoices.length === 0) return undefined;
  const preferredGender = role === 'A' ? 'female' : 'male';
  const matched = jaVoices.find((v) => detectVoiceGender(v) === preferredGender);
  if (matched) return matched;
  if (jaVoices.length >= 2) {
    return role === 'A' ? jaVoices[0] : jaVoices[1];
  }
  return jaVoices[0];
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
let activeHtmlAudio: HTMLAudioElement | null = null;
let activePauseTimer: number | null = null;

function cleanupActiveHtmlAudio(): void {
  if (!activeHtmlAudio) return;
  try {
    activeHtmlAudio.onended = null;
    activeHtmlAudio.onerror = null;
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
  } catch {
    // Ignore media cleanup errors
  }
  activeHtmlAudio = null;
}

export function stopJapaneseSpeech(): void {
  activeDialogueRunId += 1;
  if (activePauseTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activePauseTimer);
    activePauseTimer = null;
  }
  cleanupActiveHtmlAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }
  }
}

function playJlptOpeningChime(runId: number, onDone: () => void): void {
  if (typeof window === 'undefined') {
    onDone();
    return;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    onDone();
    return;
  }
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq: number, startOffset: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.linearRampToValueAtTime(0.07, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration);
    };

    // Classic two-tone JLPT listening bell: G5 -> E5
    playTone(783.99, 0, 0.13);
    playTone(659.25, 0.13, 0.22);

    activePauseTimer = window.setTimeout(() => {
      activePauseTimer = null;
      void ctx.close().catch(() => {});
      if (runId === activeDialogueRunId) {
        onDone();
      }
    }, 410);
  } catch {
    onDone();
  }
}

export interface DialogueTurnInput {
  text: string;
  role: 'A' | 'B';
  audioUrl?: string;
}

export function speakDialogueTurns(
  turns: ReadonlyArray<DialogueTurnInput>,
  rate: number,
  callbacks: {
    onTurnStart: (idx: number) => void;
    onComplete: () => void;
    onVoiceMissing?: () => void;
  },
  options?: { playChime?: boolean }
): SpeechOutcome {
  if (typeof window === 'undefined') {
    return 'unsupported';
  }
  const hasAnyAudioUrl = turns.some((t) => Boolean(t.audioUrl));
  const hasSpeechSynth = 'speechSynthesis' in window;

  if (!hasAnyAudioUrl && !hasSpeechSynth) {
    return 'unsupported';
  }

  try {
    const synth = hasSpeechSynth ? window.speechSynthesis : null;
    const allVoices = synth ? synth.getVoices() : [];
    const jaVoices = synth ? getRankedJapaneseVoices(synth) : [];

    if (!hasAnyAudioUrl && allVoices.length > 0 && jaVoices.length === 0) {
      return 'missing_voice';
    }

    stopJapaneseSpeech();
    const runId = activeDialogueRunId;

    const advanceAfterPause = (nextIdx: number) => {
      if (runId !== activeDialogueRunId) return;
      if (nextIdx >= turns.length) {
        callbacks.onComplete();
        return;
      }
      // Natural 680ms conversational pause (ma) between turns
      activePauseTimer = window.setTimeout(() => {
        activePauseTimer = null;
        speakAt(nextIdx);
      }, 680);
    };

    const speakViaTtsFallback = (idx: number, turn: DialogueTurnInput) => {
      if (runId !== activeDialogueRunId) return;
      if (!synth) {
        callbacks.onVoiceMissing?.();
        callbacks.onComplete();
        return;
      }
      const currentAll = synth.getVoices();
      const currentJa = getRankedJapaneseVoices(synth);
      if (currentAll.length > 0 && currentJa.length === 0) {
        callbacks.onVoiceMissing?.();
        callbacks.onComplete();
        return;
      }
      const u = new SpeechSynthesisUtterance(turn.text);
      u.lang = 'ja-JP';
      const chosenVoice = pickRoleJapaneseVoice(currentJa, turn.role);
      if (chosenVoice) {
        u.voice = chosenVoice;
      }
      if (currentJa.length <= 1) {
        u.pitch = turn.role === 'A' ? 1.08 : 0.86;
      }
      u.rate = rate;
      u.onend = () => {
        if (runId === activeDialogueRunId) {
          advanceAfterPause(idx + 1);
        }
      };
      u.onerror = () => {
        if (runId === activeDialogueRunId) {
          callbacks.onComplete();
        }
      };
      synth.speak(u);
    };

    const speakAt = (idx: number) => {
      if (runId !== activeDialogueRunId) return;
      if (idx >= turns.length) {
        callbacks.onComplete();
        return;
      }
      const turn = turns[idx];
      callbacks.onTurnStart(idx);

      if (turn.audioUrl && typeof Audio !== 'undefined') {
        try {
          cleanupActiveHtmlAudio();
          const audio = new Audio(turn.audioUrl);
          audio.preload = 'auto';
          audio.defaultPlaybackRate = rate;
          audio.playbackRate = rate;
          activeHtmlAudio = audio;

          let fellBack = false;
          const fallbackOnce = () => {
            if (fellBack || runId !== activeDialogueRunId) return;
            fellBack = true;
            cleanupActiveHtmlAudio();
            speakViaTtsFallback(idx, turn);
          };

          audio.onended = () => {
            if (runId !== activeDialogueRunId) return;
            cleanupActiveHtmlAudio();
            advanceAfterPause(idx + 1);
          };
          audio.onerror = fallbackOnce;

          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(fallbackOnce);
          }
          return;
        } catch {
          cleanupActiveHtmlAudio();
        }
      }

      speakViaTtsFallback(idx, turn);
    };

    if (options?.playChime) {
      playJlptOpeningChime(runId, () => speakAt(0));
    } else {
      speakAt(0);
    }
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
