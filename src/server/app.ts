import { Hono, type Context } from 'hono';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import { CURRICULUM_OUTLINES } from '../content/manifest';
import {
  changePasswordFormSchema,
  deleteAccountFormSchema,
  deleteOAuthAccountFormSchema,
  getFirstZodErrorMessage,
  isValidEmail,
  loginFormSchema,
  normalizeSecretInput,
  registerFormSchema,
} from '../domain/auth_schema';
import {
  buildAdminOverviewMetrics,
  computeProgressCompactSummary,
  parseSafeCompactSummary,
  toAdminReaderSummary,
  type AdminAuditLogEntry,
  type AdminOverviewInputRow,
  type AdminReaderSummary,
  type UserRole,
} from '../domain/admin_stats';
import {
  applyCalibratedPlacementUnlock,
  createEmptyProgress,
  mergeProgressStates,
  recomputeLevelUnlocks,
} from '../domain/progress';
import { gradeMockExam, type MockExamEvaluation } from '../domain/mock_exam';
import {
  decideNextAdaptiveStageTarget,
  evaluateAdaptivePlacementOutcome,
  gradeStratifiedGateExam,
  isPlacementResponseCorrect,
  isValidGateTargetLevel,
  stripGatePaperForClient,
  stripPlacementQuestionForClient,
  type AdaptivePlacementResult,
  type GateExamSessionPaper,
  type GateExamVerdict,
  type PlacementUserResponse,
  type PrerequisiteJlptLevel,
  type StratifiedPlacementQuestion,
} from '../domain/placement_engine';
import { sanitizeProgressPayload } from '../domain/schema';
import {
  LEVEL_ORDER,
  type ExamReviewKeyEntry,
  type LevelId,
  type MockExamLevelId,
  type MockExamMode,
  type MockExamPaper,
  type MockExamRecord,
  type UserProgressState,
} from '../domain/types';
import {
  constantTimeEqualStrings,
  generatePkceVerifier,
  generateSaltHex,
  generateSessionToken,
  hashPasswordPbkdf2,
  sha256Base64Url,
  sha256Hex,
  verifyPasswordPbkdf2,
} from './crypto';
import type { SqlDatabase } from './db';
import {
  assembleServerAdaptiveStage,
  assembleServerExamPaper,
  assembleServerGatePaper,
  extractReviewKey,
  getExamBankMeta,
  isValidMockExamLevel,
  isValidMockExamMode,
  stripPaperForClient,
} from './exam_vault';

export interface TurnstileVerifyResult {
  success: boolean;
  action?: string;
  hostname?: string;
}

export interface GoogleOAuthUserInfo {
  sub: string;
  email: string;
  emailVerified: boolean;
  name?: string;
}

export interface ApiBindings {
  DB: SqlDatabase;
  ADMIN_EMAILS?: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
  TURNSTILE_SITEKEY?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_OAUTH_EXCHANGE_FN?: (args: {
    code: string;
    codeVerifier: string;
    redirectUri: string;
    clientId: string;
    clientSecret: string;
  }) => Promise<GoogleOAuthUserInfo>;
  TURNSTILE_VERIFY_FN?: (args: {
    secret: string;
    token: string;
    remoteip: string;
  }) => Promise<TurnstileVerifyResult>;
}

export type AuthProviderKind = 'password' | 'google' | 'both';

export interface PublicUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  hasPassword: boolean;
  authProvider: AuthProviderKind;
}

interface UserRow {
  id: string;
  email: string;
  display_name: string;
  role: string;
  password_hash: string;
  password_salt: string;
  google_sub?: string | null;
  auth_provider?: string | null;
}

interface SessionJoinRow {
  user_id: string;
  email: string;
  display_name: string;
  role: string;
  auth_provider?: string | null;
  expires_at: string;
  admin_stepup_until: string | null;
}

interface OAuthStateRow {
  state_hash: string;
  code_verifier: string;
  return_to: string;
  expires_at: string;
}

interface AuthenticatedSession {
  user: PublicUser;
  tokenHash: string;
  adminStepupUntil: string | null;
}

interface AdminJoinRow {
  id: string;
  email: string;
  display_name: string;
  role: string;
  created_at: string;
  summary_json: string | null;
  progress_updated_at: string | null;
  active_sessions: number;
}

interface AdminOverviewQueryRow {
  email: string;
  role: string;
  created_at: string;
  summary_json: string | null;
  progress_updated_at: string | null;
}

interface AdminBackfillRow {
  user_id: string;
  summary_json: string | null;
  payload_json: string | null;
}

interface ProgressRow {
  payload_json: string;
  updated_at: string;
  revision?: number;
}

interface RateLimitRow {
  hit_count: number;
  reset_at: string;
}

interface AdminSecurityRow {
  pin_hash: string;
  pin_salt: string;
  updated_at: string;
}

interface AdminAuditLogRow {
  id: number;
  created_at: string;
  actor_email: string;
  client_ip: string;
  action: string;
  target_info: string;
}

const SESSION_COOKIE_HTTP = 'fumimichi_session';
const SESSION_COOKIE_HTTPS_HOST = '__Host-fumimichi_session';
const OAUTH_STATE_COOKIE_HTTP = 'fumimichi_oauth_state';
const OAUTH_STATE_COOKIE_HTTPS_HOST = '__Host-fumimichi_oauth_state';
const OAUTH_STATE_TTL_MS = 10 * 60 * 1000;
const ADMIN_STEPUP_TTL_MS = 30 * 60 * 1000;
const READER_SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const ADMIN_SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_SESSIONS_PER_USER = 5;
const MAX_JSON_NESTING_DEPTH = 24;

const AUTH_BODY_MAX_BYTES = 64 * 1024;
const SYNC_BODY_MAX_BYTES = 512 * 1024;
const EXAM_BODY_MAX_BYTES = 16 * 1024;
const EXAM_ATTEMPT_TTL_MS = 3 * 60 * 60 * 1000;

interface ExamAttemptRow {
  id: string;
  level: string;
  mode: string;
  paper_json: string;
  result_json: string | null;
  expires_at: string;
  submitted_at: string | null;
}

interface AdaptiveAttemptState {
  stage: 1 | 2 | 3 | 4;
  currentLevel: PrerequisiteJlptLevel;
  currentBand: 'full' | 'first_half' | 'second_half';
  questions: StratifiedPlacementQuestion[];
  usedConcepts: string[];
  usedSources: string[];
  recentIds: string[];
  responses: Record<string, PlacementUserResponse>;
}

function stripServerAuthoritativeProgressFields(
  incoming: UserProgressState,
  authoritative: UserProgressState
): UserProgressState {
  return {
    ...incoming,
    unlockedLevels: authoritative.unlockedLevels,
    unlockedUpToUnit: authoritative.unlockedUpToUnit,
    placementPassed: authoritative.placementPassed,
    mockExams: authoritative.mockExams,
    mockExamPapers: authoritative.mockExamPapers,
  };
}

function sanitizePlacementResponses(
  raw: unknown,
  allowedQuestionIds: ReadonlySet<string>
): Record<string, PlacementUserResponse> {
  const clean: Record<string, PlacementUserResponse> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return clean;
  }
  for (const [qId, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!allowedQuestionIds.has(qId) || !val || typeof val !== 'object' || Array.isArray(val)) {
      continue;
    }
    const obj = val as Record<string, unknown>;
    const item: PlacementUserResponse = {};
    if (
      typeof obj.selectedIndex === 'number' &&
      Number.isInteger(obj.selectedIndex) &&
      obj.selectedIndex >= 0 &&
      obj.selectedIndex <= 3
    ) {
      item.selectedIndex = obj.selectedIndex;
    }
    if (typeof obj.clozeText === 'string') {
      const trimmed = obj.clozeText.trim().slice(0, 120);
      if (trimmed.length > 0) {
        item.clozeText = trimmed;
      }
    }
    if (item.selectedIndex !== undefined || item.clozeText !== undefined) {
      clean[qId] = item;
    }
  }
  return clean;
}

function sanitizeRecentIds(raw: unknown): Set<string> {
  const out = new Set<string>();
  if (!Array.isArray(raw)) return out;
  for (const item of raw) {
    if (typeof item === 'string') {
      const clean = item.trim();
      if (clean.length > 0 && clean.length <= 80) {
        out.add(clean);
      }
    }
    if (out.size >= 200) break;
  }
  return out;
}

// Constant dummy credentials for anti-enumeration timing equalization when email is absent
const DUMMY_SALT_HEX = '0123456789abcdef0123456789abcdef';
const DUMMY_HASH_HEX = '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918';

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; worker-src 'self'; manifest-src 'self'; media-src 'self' data: blob:; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

class PayloadTooLargeError extends Error {
  constructor() {
    super('Payload exceeds maximum byte limit');
  }
}

class JsonDepthExceededError extends Error {
  constructor() {
    super('JSON nesting exceeds safe call-stack depth');
  }
}

function assertSafeJsonNestingDepth(rawText: string, maxDepth: number): void {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < rawText.length; i++) {
    const ch = rawText.charCodeAt(i);
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === 92) {
        // '\'
        escaped = true;
      } else if (ch === 34) {
        // '"'
        inString = false;
      }
      continue;
    }

    if (ch === 34) {
      inString = true;
    } else if (ch === 123 || ch === 91) {
      // '{' or '['
      depth += 1;
      if (depth > maxDepth) {
        throw new JsonDepthExceededError();
      }
    } else if (ch === 125 || ch === 93) {
      // '}' or ']'
      depth = Math.max(0, depth - 1);
    }
  }
}

export async function isAuthorizedSessionRequest(
  db: SqlDatabase,
  request: Request,
  nowIso: string
): Promise<boolean> {
  const cookieHeader = request.headers.get('cookie') ?? '';
  if (!cookieHeader) return false;
  let rawToken: string | undefined;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (name === SESSION_COOKIE_HTTPS_HOST && val) {
      rawToken = decodeURIComponent(val);
      break;
    }
    if (name === SESSION_COOKIE_HTTP && val && !rawToken) {
      rawToken = decodeURIComponent(val);
    }
  }
  if (!rawToken || rawToken.length > 128) return false;
  const tokenHash = await sha256Hex(rawToken);
  const row = await db.queryFirst<{ expires_at: string }>(
    'SELECT expires_at FROM sessions WHERE token_hash = ?',
    [tokenHash]
  );
  if (!row) return false;
  return Date.parse(row.expires_at) > Date.parse(nowIso);
}

export async function cleanupExpiredD1State(db: SqlDatabase, nowIso: string): Promise<void> {
  await db.execute('DELETE FROM sessions WHERE expires_at <= ?', [nowIso]);
  await db.execute('DELETE FROM exam_attempts WHERE expires_at <= ?', [nowIso]);
  await db.execute('DELETE FROM rate_limits WHERE reset_at <= ?', [nowIso]);
  await db.execute('DELETE FROM oauth_states WHERE expires_at <= ?', [nowIso]);
}

function applyServerMockExamRecordToProgress(
  prev: UserProgressState,
  level: MockExamLevelId,
  mode: MockExamMode,
  record: MockExamRecord,
  nowIso: string
): UserProgressState {
  const prevRec = prev.mockExams?.[level];
  const keepNew =
    !prevRec ||
    (record.passed && !prevRec.passed) ||
    (record.passed === prevRec.passed && record.totalScore >= prevRec.totalScore);

  const paperKey = `${level}:${mode}`;
  const prevPaper = prev.mockExamPapers?.[paperKey];
  const keepPaper =
    !prevPaper ||
    (record.passed && !prevPaper.passed) ||
    (record.passed === prevPaper.passed && record.totalScore >= prevPaper.totalScore);

  const todayYmd = nowIso.slice(0, 10);
  const studyDays = prev.studyDays.includes(todayYmd)
    ? prev.studyDays
    : [...prev.studyDays, todayYmd].sort();

  return {
    ...prev,
    mockExams: {
      ...(prev.mockExams ?? {}),
      [level]: keepNew ? record : prevRec,
    },
    mockExamPapers: {
      ...(prev.mockExamPapers ?? {}),
      [paperKey]: keepPaper ? record : prevPaper,
    },
    studyDays,
    updatedAt: nowIso,
  };
}

function readSessionCookie(c: Context): string | undefined {
  return getCookie(c, SESSION_COOKIE_HTTPS_HOST) ?? getCookie(c, SESSION_COOKIE_HTTP);
}

function writeSessionCookie(c: Context, rawToken: string, role: UserRole): void {
  const isSecure = new URL(c.req.url).protocol === 'https:';
  const cookieName = isSecure ? SESSION_COOKIE_HTTPS_HOST : SESSION_COOKIE_HTTP;
  const ttlMs = role === 'admin' ? ADMIN_SESSION_TTL_MS : READER_SESSION_TTL_MS;
  setCookie(c, cookieName, rawToken, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: isSecure,
    path: '/',
    maxAge: Math.floor(ttlMs / 1000),
  });
}

function clearSessionCookies(c: Context): void {
  const isSecure = new URL(c.req.url).protocol === 'https:';
  deleteCookie(c, SESSION_COOKIE_HTTP, { path: '/' });
  if (isSecure) {
    deleteCookie(c, SESSION_COOKIE_HTTPS_HOST, { path: '/', secure: true });
  }
}

function readOAuthStateCookie(c: Context): string | undefined {
  return getCookie(c, OAUTH_STATE_COOKIE_HTTPS_HOST) ?? getCookie(c, OAUTH_STATE_COOKIE_HTTP);
}

function writeOAuthStateCookie(c: Context, rawState: string): void {
  const isSecure = new URL(c.req.url).protocol === 'https:';
  const cookieName = isSecure ? OAUTH_STATE_COOKIE_HTTPS_HOST : OAUTH_STATE_COOKIE_HTTP;
  setCookie(c, cookieName, rawState, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: isSecure,
    path: '/',
    maxAge: Math.floor(OAUTH_STATE_TTL_MS / 1000),
  });
}

function clearOAuthStateCookies(c: Context): void {
  const isSecure = new URL(c.req.url).protocol === 'https:';
  deleteCookie(c, OAUTH_STATE_COOKIE_HTTP, { path: '/' });
  if (isSecure) {
    deleteCookie(c, OAUTH_STATE_COOKIE_HTTPS_HOST, { path: '/', secure: true });
  }
}

function sanitizeOAuthReturnTo(raw: string | undefined): string {
  if (!raw) return '/';
  const trimmed = raw.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.includes('\r') ||
    trimmed.includes('\n') ||
    trimmed.length > 120
  ) {
    return '/';
  }
  return trimmed;
}

function isGoogleOAuthConfigured(env: ApiBindings): boolean {
  const clientId = typeof env.GOOGLE_CLIENT_ID === 'string' ? env.GOOGLE_CLIENT_ID.trim() : '';
  const clientSecret =
    typeof env.GOOGLE_CLIENT_SECRET === 'string' ? env.GOOGLE_CLIENT_SECRET.trim() : '';
  return clientId.length > 0 && clientSecret.length > 0;
}

function normalizeAuthProvider(raw: string | null | undefined): AuthProviderKind {
  if (raw === 'google' || raw === 'both') return raw;
  return 'password';
}

async function exchangeGoogleAuthorizationCode(args: {
  code: string;
  codeVerifier: string;
  redirectUri: string;
  clientId: string;
  clientSecret: string;
}): Promise<GoogleOAuthUserInfo> {
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    signal: AbortSignal.timeout(10_000),
    body: new URLSearchParams({
      code: args.code,
      client_id: args.clientId,
      client_secret: args.clientSecret,
      redirect_uri: args.redirectUri,
      grant_type: 'authorization_code',
      code_verifier: args.codeVerifier,
    }),
  });
  if (!tokenRes.ok) {
    throw new Error('Google token exchange failed');
  }
  const tokenJson = (await tokenRes.json()) as { access_token?: unknown };
  const accessToken =
    typeof tokenJson.access_token === 'string' ? tokenJson.access_token.trim() : '';
  if (!accessToken) {
    throw new Error('Missing Google access_token');
  }

  const userRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(10_000),
  });
  if (!userRes.ok) {
    throw new Error('Google userinfo fetch failed');
  }
  const profile = (await userRes.json()) as {
    sub?: unknown;
    email?: unknown;
    email_verified?: unknown;
    name?: unknown;
  };
  return {
    sub: typeof profile.sub === 'string' ? profile.sub : '',
    email: typeof profile.email === 'string' ? profile.email : '',
    emailVerified: profile.email_verified === true,
    name: typeof profile.name === 'string' ? profile.name : undefined,
  };
}

async function recordAdminAuditLog(
  db: SqlDatabase,
  entry: {
    nowIso: string;
    actorEmail: string;
    clientIp: string;
    action: string;
    targetInfo: string;
  }
): Promise<void> {
  await db.execute(
    `INSERT INTO admin_audit_logs (created_at, actor_email, client_ip, action, target_info)
     VALUES (?, ?, ?, ?, ?)`,
    [
      entry.nowIso,
      entry.actorEmail.slice(0, 160),
      entry.clientIp.slice(0, 64),
      entry.action.slice(0, 48),
      entry.targetInfo.slice(0, 240),
    ]
  );
  await db.execute(
    `DELETE FROM admin_audit_logs
     WHERE id NOT IN (
       SELECT id FROM admin_audit_logs ORDER BY id DESC LIMIT 200
     )`
  );
}

async function readBoundedJson<T>(req: Request, maxBytes: number): Promise<T> {
  const declaredLen = req.headers.get('content-length');
  if (declaredLen !== null) {
    const parsedLen = Number.parseInt(declaredLen, 10);
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      throw new PayloadTooLargeError();
    }
  }

  if (!req.body) {
    throw new Error('Empty request body');
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        throw new PayloadTooLargeError();
      }
      chunks.push(value);
    }
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder().decode(merged);
  assertSafeJsonNestingDepth(text, MAX_JSON_NESTING_DEPTH);
  return JSON.parse(text) as T;
}

function getClientIp(req: Request): string {
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim().slice(0, 64);
  try {
    if (new URL(req.url).protocol === 'https:') {
      return 'edge-https-client';
    }
  } catch {
    // Fall through for local unit test URLs
  }
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim().slice(0, 64);
  return 'local-client';
}

async function checkAndConsumeRateLimit(
  db: SqlDatabase,
  bucketKey: string,
  maxHits: number,
  windowMs: number,
  nowMs: number
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const nowIso = new Date(nowMs).toISOString();
  const resetIso = new Date(nowMs + windowMs).toISOString();

  // Probabilistic background cleanup (~1 in 25 buckets) for expired rate limits & abandoned sessions
  if (Math.random() < 0.04) {
    await db.execute('DELETE FROM rate_limits WHERE reset_at <= ?', [nowIso]);
    await db.execute('DELETE FROM sessions WHERE expires_at <= ?', [nowIso]);
  }

  // Atomic single-statement counter increment & expired-window reset prevents TOCTOU race bursts
  const row = await db.queryFirst<RateLimitRow>(
    `INSERT INTO rate_limits (bucket_key, hit_count, reset_at)
     VALUES (?, 1, ?)
     ON CONFLICT(bucket_key) DO UPDATE SET
       hit_count = CASE
         WHEN rate_limits.reset_at <= ? THEN 1
         WHEN rate_limits.hit_count > ? THEN rate_limits.hit_count
         ELSE rate_limits.hit_count + 1
       END,
       reset_at = CASE
         WHEN rate_limits.reset_at <= ? THEN excluded.reset_at
         ELSE rate_limits.reset_at
       END
     RETURNING hit_count, reset_at`,
    [bucketKey, resetIso, nowIso, maxHits, nowIso]
  );

  if (row && row.hit_count > maxHits) {
    const resetMs = Date.parse(row.reset_at);
    const retryAfterSec = Number.isFinite(resetMs)
      ? Math.max(1, Math.ceil((resetMs - nowMs) / 1000))
      : Math.max(1, Math.ceil(windowMs / 1000));
    return { allowed: false, retryAfterSec };
  }

  return { allowed: true, retryAfterSec: 0 };
}

async function verifyTurnstileIfConfigured(
  env: ApiBindings,
  rawToken: unknown,
  expectedAction: 'signup' | 'login',
  clientIp: string
): Promise<{ ok: boolean; error?: string }> {
  const secret = typeof env.TURNSTILE_SECRET === 'string' ? env.TURNSTILE_SECRET.trim() : '';
  const sitekey = typeof env.TURNSTILE_SITEKEY === 'string' ? env.TURNSTILE_SITEKEY.trim() : '';
  if (!secret) {
    if (sitekey) {
      return {
        ok: false,
        error: 'Cổng xác thực chống bot (Turnstile) chưa được cấu hình đầy đủ trên máy chủ.',
      };
    }
    return { ok: true };
  }

  const expectedHostnames = new Set(
    (env.TURNSTILE_HOSTNAMES ?? '')
      .split(',')
      .map((h) => h.trim().toLowerCase())
      .filter(Boolean)
  );

  if (
    typeof rawToken !== 'string' ||
    rawToken.length === 0 ||
    rawToken.length > 2048 ||
    expectedHostnames.size === 0
  ) {
    return {
      ok: false,
      error: 'Vui lòng hoàn tất bước xác thực chống bot tự động (Turnstile) trước khi gửi.',
    };
  }

  try {
    let result: TurnstileVerifyResult;
    if (env.TURNSTILE_VERIFY_FN) {
      result = await env.TURNSTILE_VERIFY_FN({
        secret,
        token: rawToken,
        remoteip: clientIp,
      });
    } else {
      const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        signal: AbortSignal.timeout(10_000),
        body: new URLSearchParams({
          secret,
          response: rawToken,
          remoteip: clientIp,
        }),
      });
      if (!res.ok) {
        return { ok: false, error: 'Không thể kiểm chứng Turnstile lúc này. Vui lòng thử lại.' };
      }
      result = (await res.json()) as TurnstileVerifyResult;
    }

    const hostname = typeof result.hostname === 'string' ? result.hostname.toLowerCase() : '';
    const actionMatches = result.action === 'auth' || result.action === expectedAction;
    if (!result.success || !actionMatches || !expectedHostnames.has(hostname)) {
      return {
        ok: false,
        error: 'Mã xác thực chống bot (Turnstile) không hợp lệ hoặc đã dùng. Vui lòng thử lại.',
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Không thể kết nối cổng xác thực chống bot. Vui lòng thử lại.',
    };
  }
}

async function verifyAdminSessionStepUp(
  db: SqlDatabase,
  session: AuthenticatedSession,
  nowMs: number
): Promise<
  | { allowed: true }
  | { allowed: false; status: 403; code: 'ADMIN_PIN_SETUP_REQUIRED' | 'ADMIN_PIN_REQUIRED'; error: string }
> {
  const row = await db.queryFirst<{ updated_at: string }>(
    'SELECT updated_at FROM admin_security WHERE singleton_id = 1'
  );
  if (!row) {
    // Fail-closed: block every /api/admin/dashboard and /api/admin/users/* call until owner sets 2nd-factor PIN
    return {
      allowed: false,
      status: 403,
      code: 'ADMIN_PIN_SETUP_REQUIRED',
      error: 'Cần thiết lập Mã khóa ấn Quản trị lớp 2 trước khi truy cập Sổ bộ Quản trị.',
    };
  }

  const untilMs = session.adminStepupUntil ? Date.parse(session.adminStepupUntil) : Number.NaN;
  if (!Number.isFinite(untilMs) || untilMs <= nowMs) {
    return {
      allowed: false,
      status: 403,
      code: 'ADMIN_PIN_REQUIRED',
      error: 'Vui lòng xác thực Mã khóa ấn Quản trị lớp 2 để mở Sổ bộ.',
    };
  }

  return { allowed: true };
}

function escapeSqlLikeLiteral(raw: string): string {
  return raw.replace(/[\\%_]/g, '\\$&');
}

const SAFE_USER_ID = /^[a-zA-Z0-9-]{4,64}$/;

function parseAdminEmailAllowlist(raw: string | undefined): Set<string> {
  const set = new Set<string>();
  if (!raw) return set;
  for (const part of raw.split(',')) {
    const clean = part.trim().toLowerCase();
    if (clean) {
      set.add(clean);
    }
  }
  return set;
}

function normalizeUserRole(raw: string | undefined): UserRole {
  return raw === 'admin' ? 'admin' : 'reader';
}

async function resolveAuthenticatedSession(
  db: SqlDatabase,
  rawToken: string | undefined,
  nowIso: string,
  adminAllowlist: ReadonlySet<string>
): Promise<AuthenticatedSession | null> {
  if (!rawToken || rawToken.length > 128) return null;
  const tokenHash = await sha256Hex(rawToken);
  const row = await db.queryFirst<SessionJoinRow>(
    `SELECT s.user_id, s.expires_at, s.admin_stepup_until, u.email, u.display_name, u.role, u.auth_provider
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ?`,
    [tokenHash]
  );
  if (!row) return null;
  if (Date.parse(row.expires_at) <= Date.parse(nowIso)) {
    await db.execute('DELETE FROM sessions WHERE token_hash = ?', [tokenHash]);
    return null;
  }
  let role = normalizeUserRole(row.role);
  if (adminAllowlist.has(row.email.toLowerCase()) && role !== 'admin') {
    await db.execute("UPDATE users SET role = 'admin' WHERE id = ?", [row.user_id]);
    role = 'admin';
  }
  const authProvider = normalizeAuthProvider(row.auth_provider);
  return {
    user: {
      id: row.user_id,
      email: row.email,
      displayName: row.display_name,
      role,
      hasPassword: authProvider !== 'google',
      authProvider,
    },
    tokenHash,
    adminStepupUntil: row.admin_stepup_until ?? null,
  };
}

async function resolveAuthenticatedUser(
  db: SqlDatabase,
  rawToken: string | undefined,
  nowIso: string,
  adminAllowlist: ReadonlySet<string>
): Promise<PublicUser | null> {
  const session = await resolveAuthenticatedSession(db, rawToken, nowIso, adminAllowlist);
  return session?.user ?? null;
}

async function issueRotatedSession(
  db: SqlDatabase,
  userId: string,
  previousRawToken: string | undefined,
  nowMs: number,
  role: UserRole = 'reader',
  adminStepupUntil: string | null = null
): Promise<string> {
  const nowIso = new Date(nowMs).toISOString();

  if (previousRawToken && previousRawToken.length <= 128) {
    const prevHash = await sha256Hex(previousRawToken);
    await db.execute('DELETE FROM sessions WHERE token_hash = ?', [prevHash]);
  }

  await db.execute('DELETE FROM sessions WHERE user_id = ? AND expires_at <= ?', [userId, nowIso]);
  await db.execute(
    `DELETE FROM sessions
     WHERE user_id = ?
       AND token_hash NOT IN (
         SELECT token_hash FROM sessions
         WHERE user_id = ?
         ORDER BY created_at DESC
         LIMIT ?
       )`,
    [userId, userId, MAX_SESSIONS_PER_USER - 1]
  );

  const rawToken = generateSessionToken();
  const tokenHash = await sha256Hex(rawToken);
  const ttlMs = role === 'admin' ? ADMIN_SESSION_TTL_MS : READER_SESSION_TTL_MS;
  const expiresIso = new Date(nowMs + ttlMs).toISOString();

  await db.execute(
    'INSERT INTO sessions (token_hash, user_id, expires_at, created_at, admin_stepup_until) VALUES (?, ?, ?, ?, ?)',
    [tokenHash, userId, expiresIso, nowIso, adminStepupUntil]
  );

  return rawToken;
}

async function loadUserProgressWithRevision(
  db: SqlDatabase,
  userId: string,
  nowIso: string
): Promise<{ progress: UserProgressState; revision: number; existed: boolean }> {
  const nowMs = Date.parse(nowIso);
  const safeNowMs = Number.isFinite(nowMs) ? nowMs : Date.now();
  const row = await db.queryFirst<ProgressRow>(
    'SELECT payload_json, updated_at, revision FROM user_progress WHERE user_id = ?',
    [userId]
  );
  if (!row) {
    return {
      progress: createEmptyProgress(nowIso),
      revision: 0,
      existed: false,
    };
  }
  const rev = typeof row.revision === 'number' && Number.isFinite(row.revision) ? row.revision : 1;
  try {
    const parsed: unknown = JSON.parse(row.payload_json);
    const clean = sanitizeProgressPayload(parsed, safeNowMs);
    if (clean) {
      clean.unlockedLevels = recomputeLevelUnlocks(clean, CURRICULUM_OUTLINES);
      return { progress: clean, revision: rev, existed: true };
    }
  } catch {
    // Fall back cleanly if corrupted JSON encountered
  }
  return {
    progress: createEmptyProgress(nowIso),
    revision: rev,
    existed: true,
  };
}

async function loadOrInitUserProgress(
  db: SqlDatabase,
  userId: string,
  nowIso: string
): Promise<UserProgressState> {
  const loaded = await loadUserProgressWithRevision(db, userId, nowIso);
  if (!loaded.existed) {
    const summary = computeProgressCompactSummary(loaded.progress, CURRICULUM_OUTLINES);
    await db.execute(
      `INSERT INTO user_progress (
         user_id, payload_json, summary_json, highest_level, total_xp, completed_chapters, updated_at, revision
       ) VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [
        userId,
        JSON.stringify(loaded.progress),
        JSON.stringify(summary),
        summary.highestUnlockedLevel,
        summary.totalXp,
        summary.completedChapters,
        nowIso,
      ]
    );
  }
  return loaded.progress;
}

async function saveUserProgress(
  db: SqlDatabase,
  userId: string,
  progress: UserProgressState,
  nowIso: string
): Promise<void> {
  const summary = computeProgressCompactSummary(progress, CURRICULUM_OUTLINES);
  await db.execute(
    `INSERT INTO user_progress (
       user_id, payload_json, summary_json, highest_level, total_xp, completed_chapters, updated_at, revision
     ) VALUES (?, ?, ?, ?, ?, ?, ?, 1)
     ON CONFLICT(user_id) DO UPDATE SET
       payload_json = excluded.payload_json,
       summary_json = excluded.summary_json,
       highest_level = excluded.highest_level,
       total_xp = excluded.total_xp,
       completed_chapters = excluded.completed_chapters,
       updated_at = excluded.updated_at,
       revision = user_progress.revision + 1`,
    [
      userId,
      JSON.stringify(progress),
      JSON.stringify(summary),
      summary.highestUnlockedLevel,
      summary.totalXp,
      summary.completedChapters,
      nowIso,
    ]
  );
}

async function persistServerProgressUpdate(
  db: SqlDatabase,
  userId: string,
  nowIso: string,
  mutator: (prev: UserProgressState) => UserProgressState
): Promise<UserProgressState> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const current = await loadUserProgressWithRevision(db, userId, nowIso);
    const nextProgress = mutator(current.progress);
    const summary = computeProgressCompactSummary(nextProgress, CURRICULUM_OUTLINES);
    const payloadText = JSON.stringify(nextProgress);
    const summaryText = JSON.stringify(summary);

    if (!current.existed) {
      try {
        await db.execute(
          `INSERT INTO user_progress (
             user_id, payload_json, summary_json, highest_level, total_xp, completed_chapters, updated_at, revision
           ) VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
          [
            userId,
            payloadText,
            summaryText,
            summary.highestUnlockedLevel,
            summary.totalXp,
            summary.completedChapters,
            nowIso,
          ]
        );
        return nextProgress;
      } catch {
        continue;
      }
    }

    const updated = await db.queryFirst<{ revision: number }>(
      `UPDATE user_progress
       SET payload_json = ?,
           summary_json = ?,
           highest_level = ?,
           total_xp = ?,
           completed_chapters = ?,
           updated_at = ?,
           revision = revision + 1
       WHERE user_id = ? AND revision = ?
       RETURNING revision`,
      [
        payloadText,
        summaryText,
        summary.highestUnlockedLevel,
        summary.totalXp,
        summary.completedChapters,
        nowIso,
        userId,
        current.revision,
      ]
    );
    if (updated) {
      return nextProgress;
    }
  }
  return loadOrInitUserProgress(db, userId, nowIso);
}

export function createApiApp(): Hono<{ Bindings: ApiBindings }> {
  const app = new Hono<{ Bindings: ApiBindings }>();

  // 1. Global HTTP Security Headers & Anti-Cache for API
  app.use('/api/*', async (c, next) => {
    await next();
    for (const [header, value] of Object.entries(SECURITY_HEADERS)) {
      c.header(header, value);
    }
    c.header('Cache-Control', 'no-store');
  });

  // 2. CSRF Origin / Sec-Fetch-Site Guard on state-changing requests
  app.use('/api/*', async (c, next) => {
    const method = c.req.method;
    if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
      const fetchSite = c.req.header('sec-fetch-site');
      if (fetchSite && fetchSite.toLowerCase() === 'cross-site') {
        return c.json({ error: 'Yêu cầu liên trang (cross-site) bị từ chối.' }, 403);
      }

      const origin = c.req.header('origin');
      let isHttps = false;
      try {
        isHttps = new URL(c.req.url).protocol === 'https:';
      } catch {
        isHttps = false;
      }
      if (isHttps && !origin && !fetchSite && Boolean(readSessionCookie(c))) {
        return c.json({ error: 'Thiếu thông tin xác minh nguồn gốc yêu cầu (Origin).' }, 403);
      }
      if (origin) {
        try {
          const originHost = new URL(origin).host;
          const targetHost = new URL(c.req.url).host;
          if (originHost !== targetHost) {
            return c.json({ error: 'Nguồn gửi yêu cầu (Origin) không hợp lệ.' }, 403);
          }
        } catch {
          return c.json({ error: 'Header Origin không hợp lệ.' }, 403);
        }
      }

      const contentType = c.req.header('content-type') ?? '';
      if (!contentType.toLowerCase().includes('application/json')) {
        return c.json({ error: 'Định dạng yêu cầu bắt buộc là application/json.' }, 415);
      }
    }
    return next();
  });

  app.get('/api/health', (c) => c.json({ ok: true }));

  app.post('/api/auth/register', async (c) => {
    const nowMs = Date.now();
    const clientIp = getClientIp(c.req.raw);
    const rl = await checkAndConsumeRateLimit(c.env.DB, `reg_ip:${clientIp}`, 5, 10 * 60 * 1000, nowMs);
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Quá nhiều lượt tạo tài khoản. Vui lòng thử lại sau ít phút.' }, 429);
    }

    try {
      const body = await readBoundedJson<{
        email?: unknown;
        password?: unknown;
        displayName?: unknown;
        guestProgress?: unknown;
        'cf-turnstile-response'?: unknown;
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const parsedReg = registerFormSchema.safeParse({
        email: body.email,
        password: body.password,
        displayName: body.displayName,
      });
      if (!parsedReg.success) {
        return c.json(
          { error: getFirstZodErrorMessage(parsedReg.error, 'Thông tin đăng ký chưa hợp lệ.') },
          400
        );
      }
      const { email, password } = parsedReg.data;
      const displayName = (parsedReg.data.displayName || email.split('@')[0] || 'Học viên')
        .replace(/[<>]/g, '')
        .slice(0, 60);

      const tsCheck = await verifyTurnstileIfConfigured(
        c.env,
        body['cf-turnstile-response'],
        'signup',
        clientIp
      );
      if (!tsCheck.ok) {
        return c.json({ error: tsCheck.error ?? 'Xác thực chống bot chưa thành công.' }, 403);
      }

      // Global circuit breaker runs ONLY AFTER input validation + Turnstile verification succeed
      const globalRl = await checkAndConsumeRateLimit(
        c.env.DB,
        'reg_global_hourly',
        60,
        60 * 60 * 1000,
        nowMs
      );
      if (!globalRl.allowed) {
        c.header('Retry-After', String(globalRl.retryAfterSec));
        return c.json(
          { error: 'Hệ thống đang tạm giới hạn mở hồ sơ mới do lưu lượng đột biến. Vui lòng thử lại sau.' },
          429
        );
      }

      const existing = await c.env.DB.queryFirst<{ id: string }>(
        'SELECT id FROM users WHERE email = ?',
        [email]
      );
      if (existing) {
        return c.json({ error: 'Không thể đăng ký với thông tin này. Nếu đã có tài khoản, hãy Đăng nhập.' }, 409);
      }

      const nowIso = new Date(nowMs).toISOString();
      const userId = crypto.randomUUID();
      const salt = generateSaltHex();
      const passwordHash = await hashPasswordPbkdf2(password, salt);
      const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
      const role: UserRole = adminAllowlist.has(email) ? 'admin' : 'reader';

      await c.env.DB.execute(
        `INSERT INTO users (id, email, display_name, role, password_hash, password_salt, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, email, displayName, role, passwordHash, salt, nowIso]
      );

      let initialProgress = createEmptyProgress(nowIso);
      if (body.guestProgress !== undefined) {
        const cleanGuest = sanitizeProgressPayload(body.guestProgress, nowMs);
        if (cleanGuest) {
          const guardedGuest = stripServerAuthoritativeProgressFields(cleanGuest, initialProgress);
          initialProgress = mergeProgressStates(guardedGuest, initialProgress, nowIso);
          initialProgress.unlockedLevels = recomputeLevelUnlocks(initialProgress, CURRICULUM_OUTLINES);
        }
      }
      await saveUserProgress(c.env.DB, userId, initialProgress, nowIso);

      const prevToken = readSessionCookie(c);
      const rawToken = await issueRotatedSession(c.env.DB, userId, prevToken, nowMs, role);
      writeSessionCookie(c, rawToken, role);

      return c.json(
        {
          user: {
            id: userId,
            email,
            displayName,
            role,
            hasPassword: true,
            authProvider: 'password' as AuthProviderKind,
          },
          progress: initialProgress,
        },
        201
      );
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể xử lý yêu cầu đăng ký.' }, 400);
    }
  });

  app.post('/api/auth/login', async (c) => {
    const nowMs = Date.now();
    const clientIp = getClientIp(c.req.raw);
    const ipLimit = await checkAndConsumeRateLimit(c.env.DB, `login_ip:${clientIp}`, 10, 5 * 60 * 1000, nowMs);
    if (!ipLimit.allowed) {
      c.header('Retry-After', String(ipLimit.retryAfterSec));
      return c.json({ error: 'Quá nhiều lần thử đăng nhập. Vui lòng chờ ít phút.' }, 429);
    }

    try {
      const body = await readBoundedJson<{
        email?: unknown;
        password?: unknown;
        guestProgress?: unknown;
        'cf-turnstile-response'?: unknown;
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const tsCheck = await verifyTurnstileIfConfigured(
        c.env,
        body['cf-turnstile-response'],
        'login',
        clientIp
      );
      if (!tsCheck.ok) {
        return c.json({ error: tsCheck.error ?? 'Xác thực chống bot chưa thành công.' }, 403);
      }

      const parsedLogin = loginFormSchema.safeParse({
        email: body.email,
        password: body.password,
      });
      if (!parsedLogin.success) {
        return c.json(
          {
            error: getFirstZodErrorMessage(
              parsedLogin.error,
              'Vui lòng nhập đầy đủ email và mật khẩu hợp lệ.'
            ),
          },
          400
        );
      }
      const { email, password } = parsedLogin.data;

      const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
      const isConfiguredAdmin = adminAllowlist.has(email);

      // Pairwise IP + Email rate limit blocks an attacker's IP without locking out the owner's own IP
      const pairLimit = await checkAndConsumeRateLimit(
        c.env.DB,
        `login_pair:${clientIp}:${email}`,
        5,
        10 * 60 * 1000,
        nowMs
      );
      if (!pairLimit.allowed) {
        c.header('Retry-After', String(pairLimit.retryAfterSec));
        return c.json({ error: 'Tài khoản tạm khóa đăng nhập từ địa chỉ mạng này vài phút do sai quá nhiều lần.' }, 429);
      }

      if (isConfiguredAdmin) {
        const adminAcctLimit = await checkAndConsumeRateLimit(
          c.env.DB,
          `login_acct:${email}`,
          20,
          15 * 60 * 1000,
          nowMs
        );
        if (!adminAcctLimit.allowed) {
          await recordAdminAuditLog(c.env.DB, {
            nowIso: new Date(nowMs).toISOString(),
            actorEmail: email,
            clientIp,
            action: 'ADMIN_LOGIN_LOCKED_OUT',
            targetInfo: 'Tạm khóa đăng nhập Admin 15 phút do vượt ngưỡng 20 lần sai phân tán',
          });
          c.header('Retry-After', String(adminAcctLimit.retryAfterSec));
          return c.json(
            { error: 'Tài khoản Quản trị tạm khóa đăng nhập 15 phút do vượt ngưỡng an toàn.' },
            429
          );
        }
      } else {
        const acctLimit = await checkAndConsumeRateLimit(
          c.env.DB,
          `login_acct:${email}`,
          6,
          5 * 60 * 1000,
          nowMs
        );
        if (!acctLimit.allowed) {
          c.header('Retry-After', String(acctLimit.retryAfterSec));
          return c.json({ error: 'Tài khoản tạm khóa đăng nhập vài phút do sai quá nhiều lần.' }, 429);
        }
      }

      const row = await c.env.DB.queryFirst<UserRow>(
        'SELECT id, email, display_name, role, password_hash, password_salt, auth_provider FROM users WHERE email = ?',
        [email]
      );

      if (!row) {
        // Equalize PBKDF2 work against timing-based account enumeration
        await verifyPasswordPbkdf2(password, DUMMY_SALT_HEX, DUMMY_HASH_HEX);
        return c.json({ error: 'Email hoặc mật khẩu chưa chính xác.' }, 401);
      }

      const authProvider = normalizeAuthProvider(row.auth_provider);
      if (authProvider === 'google') {
        await verifyPasswordPbkdf2(password, DUMMY_SALT_HEX, DUMMY_HASH_HEX);
        return c.json({ error: 'Email hoặc mật khẩu chưa chính xác.' }, 401);
      }

      const ok = await verifyPasswordPbkdf2(password, row.password_salt, row.password_hash);
      if (!ok) {
        return c.json({ error: 'Email hoặc mật khẩu chưa chính xác.' }, 401);
      }

      // Reset failed-login buckets on valid authentication
      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key IN (?, ?)', [
        `login_pair:${clientIp}:${email}`,
        `login_acct:${email}`,
      ]);

      let role = normalizeUserRole(row.role);
      if (adminAllowlist.has(row.email.toLowerCase()) && role !== 'admin') {
        await c.env.DB.execute("UPDATE users SET role = 'admin' WHERE id = ?", [row.id]);
        role = 'admin';
      }

      const nowIso = new Date(nowMs).toISOString();
      let progress = await loadOrInitUserProgress(c.env.DB, row.id, nowIso);
      if (body.guestProgress !== undefined) {
        const cleanGuest = sanitizeProgressPayload(body.guestProgress, nowMs);
        if (cleanGuest) {
          const guardedGuest = stripServerAuthoritativeProgressFields(cleanGuest, progress);
          progress = mergeProgressStates(guardedGuest, progress, nowIso);
          progress.unlockedLevels = recomputeLevelUnlocks(progress, CURRICULUM_OUTLINES);
          await saveUserProgress(c.env.DB, row.id, progress, nowIso);
        }
      }

      const prevToken = readSessionCookie(c);
      const rawToken = await issueRotatedSession(c.env.DB, row.id, prevToken, nowMs, role);
      writeSessionCookie(c, rawToken, role);

      return c.json({
        user: {
          id: row.id,
          email: row.email,
          displayName: row.display_name,
          role,
          hasPassword: true,
          authProvider,
        },
        progress,
      });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể xử lý yêu cầu đăng nhập.' }, 400);
    }
  });

  app.post('/api/auth/logout', async (c) => {
    const rawToken = readSessionCookie(c);
    if (rawToken && rawToken.length <= 128) {
      const tokenHash = await sha256Hex(rawToken);
      await c.env.DB.execute('DELETE FROM sessions WHERE token_hash = ?', [tokenHash]);
    }
    clearSessionCookies(c);
    return c.json({ ok: true });
  });

  app.post('/api/auth/change-password', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' }, 401);
    }

    const chgLimit = await checkAndConsumeRateLimit(
      c.env.DB,
      `pwd_chg:${user.id}`,
      5,
      15 * 60 * 1000,
      nowMs
    );
    if (!chgLimit.allowed) {
      c.header('Retry-After', String(chgLimit.retryAfterSec));
      return c.json({ error: 'Thử đổi mật khẩu quá nhiều lần. Vui lòng chờ ít phút.' }, 429);
    }

    try {
      const body = await readBoundedJson<{
        currentPassword?: unknown;
        newPassword?: unknown;
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const parsedChg = changePasswordFormSchema.safeParse({
        currentPassword: body.currentPassword,
        newPassword: body.newPassword,
        email: user.email,
      });
      if (!parsedChg.success) {
        return c.json(
          { error: getFirstZodErrorMessage(parsedChg.error, 'Thông tin đổi mật khẩu chưa hợp lệ.') },
          400
        );
      }
      const { currentPassword, newPassword } = parsedChg.data;

      const row = await c.env.DB.queryFirst<UserRow>(
        'SELECT id, email, display_name, role, password_hash, password_salt, auth_provider FROM users WHERE id = ?',
        [user.id]
      );
      if (!row) {
        return c.json({ error: 'Không tìm thấy tài khoản.' }, 404);
      }
      if (normalizeAuthProvider(row.auth_provider) === 'google') {
        return c.json({ error: 'Tài khoản đăng nhập bằng Google không dùng mật khẩu cục bộ.' }, 400);
      }

      const ok = await verifyPasswordPbkdf2(currentPassword, row.password_salt, row.password_hash);
      if (!ok) {
        return c.json({ error: 'Mật khẩu hiện tại chưa chính xác.' }, 401);
      }

      const salt = generateSaltHex();
      const passwordHash = await hashPasswordPbkdf2(newPassword, salt);
      await c.env.DB.execute(
        'UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?',
        [passwordHash, salt, user.id]
      );

      // Evict all other devices and rotate session cookie for current browser
      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [user.id]);
      const freshToken = await issueRotatedSession(c.env.DB, user.id, undefined, nowMs, user.role);
      writeSessionCookie(c, freshToken, user.role);

      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [
        `pwd_chg:${user.id}`,
      ]);

      return c.json({ ok: true });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể cập nhật mật khẩu lúc này.' }, 400);
    }
  });

  app.post('/api/auth/delete-account', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' }, 401);
    }
    if (user.role === 'admin') {
      return c.json(
        { error: 'Tài khoản Quản trị không thể tự xóa để tránh mất quyền điều hành hệ thống.' },
        403
      );
    }

    const delLimit = await checkAndConsumeRateLimit(
      c.env.DB,
      `del_acct:${user.id}`,
      5,
      15 * 60 * 1000,
      nowMs
    );
    if (!delLimit.allowed) {
      c.header('Retry-After', String(delLimit.retryAfterSec));
      return c.json({ error: 'Thao tác quá nhiều lần. Vui lòng chờ ít phút.' }, 429);
    }

    try {
      const body = await readBoundedJson<{
        currentPassword?: unknown;
        confirmPhrase?: unknown;
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const row = await c.env.DB.queryFirst<UserRow>(
        'SELECT id, email, display_name, role, password_hash, password_salt, auth_provider FROM users WHERE id = ?',
        [user.id]
      );
      if (!row) {
        return c.json({ error: 'Không tìm thấy tài khoản.' }, 404);
      }

      if (normalizeAuthProvider(row.auth_provider) === 'google') {
        const parsedOAuthDel = deleteOAuthAccountFormSchema.safeParse({
          confirmPhrase: body.confirmPhrase,
        });
        if (!parsedOAuthDel.success) {
          return c.json(
            {
              error: getFirstZodErrorMessage(
                parsedOAuthDel.error,
                'Vui lòng nhập chính xác cụm XOA TAI KHOAN.'
              ),
            },
            400
          );
        }
      } else {
        const parsedDel = deleteAccountFormSchema.safeParse({
          currentPassword: body.currentPassword,
          confirmPhrase: body.confirmPhrase,
        });
        if (!parsedDel.success) {
          return c.json(
            {
              error: getFirstZodErrorMessage(
                parsedDel.error,
                'Vui lòng nhập đúng mật khẩu hiện tại và cụm XOA TAI KHOAN.'
              ),
            },
            400
          );
        }
        const ok = await verifyPasswordPbkdf2(
          parsedDel.data.currentPassword,
          row.password_salt,
          row.password_hash
        );
        if (!ok) {
          return c.json({ error: 'Mật khẩu hiện tại chưa chính xác.' }, 401);
        }
      }

      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [user.id]);
      await c.env.DB.execute('DELETE FROM exam_attempts WHERE user_id = ?', [user.id]);
      await c.env.DB.execute('DELETE FROM user_progress WHERE user_id = ?', [user.id]);
      await c.env.DB.execute('DELETE FROM users WHERE id = ?', [user.id]);
      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [
        `del_acct:${user.id}`,
      ]);
      clearSessionCookies(c);
      return c.json({ ok: true });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể xóa tài khoản lúc này.' }, 400);
    }
  });

  app.get('/api/auth/me', async (c) => {
    const nowIso = new Date().toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const turnstileSitekey =
      typeof c.env.TURNSTILE_SITEKEY === 'string' && c.env.TURNSTILE_SITEKEY.trim()
        ? c.env.TURNSTILE_SITEKEY.trim()
        : null;
    const googleAuthEnabled = isGoogleOAuthConfigured(c.env);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ user: null, turnstileSitekey, googleAuthEnabled });
    }
    const progress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
    return c.json({ user, progress, turnstileSitekey, googleAuthEnabled });
  });

  app.get('/api/auth/google', async (c) => {
    const nowMs = Date.now();
    const clientIp = getClientIp(c.req.raw);
    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `oauth_start_ip:${clientIp}`,
      15,
      10 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.redirect('/?auth_error=google_rate_limited', 302);
    }

    if (!isGoogleOAuthConfigured(c.env)) {
      return c.redirect('/?auth_error=google_not_configured', 302);
    }

    const clientId = c.env.GOOGLE_CLIENT_ID!.trim();
    const returnTo = sanitizeOAuthReturnTo(c.req.query('next'));
    const rawState = generateSessionToken();
    const stateHash = await sha256Hex(rawState);
    const codeVerifier = generatePkceVerifier();
    const codeChallenge = await sha256Base64Url(codeVerifier);
    const nowIso = new Date(nowMs).toISOString();
    const expiresIso = new Date(nowMs + OAUTH_STATE_TTL_MS).toISOString();

    await c.env.DB.execute('DELETE FROM oauth_states WHERE expires_at <= ?', [nowIso]);
    await c.env.DB.execute(
      `INSERT INTO oauth_states (state_hash, code_verifier, return_to, expires_at, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      [stateHash, codeVerifier, returnTo, expiresIso, nowIso]
    );

    writeOAuthStateCookie(c, rawState);
    const redirectUri = `${new URL(c.req.url).origin}/api/auth/google/callback`;
    const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authUrl.searchParams.set('client_id', clientId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', 'openid email profile');
    authUrl.searchParams.set('state', rawState);
    authUrl.searchParams.set('code_challenge', codeChallenge);
    authUrl.searchParams.set('code_challenge_method', 'S256');
    authUrl.searchParams.set('prompt', 'select_account');

    return c.redirect(authUrl.toString(), 302);
  });

  app.get('/api/auth/google/callback', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const clientIp = getClientIp(c.req.raw);
    clearOAuthStateCookies(c);

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `oauth_cb_ip:${clientIp}`,
      15,
      10 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.redirect('/?auth_error=google_rate_limited', 302);
    }

    if (!isGoogleOAuthConfigured(c.env)) {
      return c.redirect('/?auth_error=google_not_configured', 302);
    }

    if (c.req.query('error')) {
      return c.redirect('/?auth_error=google_cancelled', 302);
    }

    const code = c.req.query('code') ?? '';
    const state = c.req.query('state') ?? '';
    const cookieState = readOAuthStateCookie(c) ?? '';

    if (
      !code ||
      code.length > 2048 ||
      !state ||
      state.length > 256 ||
      !cookieState ||
      !constantTimeEqualStrings(state, cookieState)
    ) {
      return c.redirect('/?auth_error=google_state_invalid', 302);
    }

    const stateHash = await sha256Hex(state);
    const stateRow = await c.env.DB.queryFirst<OAuthStateRow>(
      'SELECT state_hash, code_verifier, return_to, expires_at FROM oauth_states WHERE state_hash = ?',
      [stateHash]
    );
    await c.env.DB.execute('DELETE FROM oauth_states WHERE state_hash = ?', [stateHash]);

    if (!stateRow || !Number.isFinite(Date.parse(stateRow.expires_at)) || Date.parse(stateRow.expires_at) <= nowMs) {
      return c.redirect('/?auth_error=google_state_invalid', 302);
    }

    const clientId = c.env.GOOGLE_CLIENT_ID!.trim();
    const clientSecret = c.env.GOOGLE_CLIENT_SECRET!.trim();
    const redirectUri = `${new URL(c.req.url).origin}/api/auth/google/callback`;

    let profile: GoogleOAuthUserInfo;
    try {
      const exchangeFn = c.env.GOOGLE_OAUTH_EXCHANGE_FN ?? exchangeGoogleAuthorizationCode;
      profile = await exchangeFn({
        code,
        codeVerifier: stateRow.code_verifier,
        redirectUri,
        clientId,
        clientSecret,
      });
    } catch {
      return c.redirect('/?auth_error=google_exchange_failed', 302);
    }

    const googleSub = typeof profile.sub === 'string' ? profile.sub.trim() : '';
    const email = typeof profile.email === 'string' ? profile.email.trim().toLowerCase() : '';
    if (!googleSub || googleSub.length > 128 || !isValidEmail(email)) {
      return c.redirect('/?auth_error=google_exchange_failed', 302);
    }
    if (!profile.emailVerified) {
      return c.redirect('/?auth_error=google_email_unverified', 302);
    }

    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    let userRow = await c.env.DB.queryFirst<UserRow>(
      'SELECT id, email, display_name, role, password_hash, password_salt, google_sub, auth_provider FROM users WHERE google_sub = ?',
      [googleSub]
    );

    if (!userRow) {
      const byEmail = await c.env.DB.queryFirst<UserRow>(
        'SELECT id, email, display_name, role, password_hash, password_salt, google_sub, auth_provider FROM users WHERE email = ?',
        [email]
      );
      if (byEmail) {
        if (byEmail.google_sub && byEmail.google_sub !== googleSub) {
          return c.redirect('/?auth_error=google_conflict', 302);
        }
        await c.env.DB.execute(
          `UPDATE users
           SET google_sub = ?,
               email_verified = 1,
               auth_provider = CASE WHEN auth_provider = 'password' THEN 'both' ELSE auth_provider END
           WHERE id = ?`,
          [googleSub, byEmail.id]
        );
        userRow = byEmail;
      }
    }

    let userId: string;
    let role: UserRole;

    if (!userRow) {
      const globalRl = await checkAndConsumeRateLimit(
        c.env.DB,
        'reg_global_hourly',
        60,
        60 * 60 * 1000,
        nowMs
      );
      if (!globalRl.allowed) {
        c.header('Retry-After', String(globalRl.retryAfterSec));
        return c.redirect('/?auth_error=google_rate_limited', 302);
      }

      userId = crypto.randomUUID();
      role = adminAllowlist.has(email) ? 'admin' : 'reader';
      const displayName = ((profile.name ?? '').trim() || email.split('@')[0] || 'Học viên')
        .replace(/[<>]/g, '')
        .slice(0, 60);
      const dummySalt = generateSaltHex();
      const dummyHash = generateSessionToken();

      await c.env.DB.execute(
        `INSERT INTO users (id, email, display_name, role, password_hash, password_salt, created_at, google_sub, email_verified, auth_provider)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 'google')`,
        [userId, email, displayName, role, dummyHash, dummySalt, nowIso, googleSub]
      );
      await saveUserProgress(c.env.DB, userId, createEmptyProgress(nowIso), nowIso);
    } else {
      userId = userRow.id;
      role = normalizeUserRole(userRow.role);
      if (adminAllowlist.has(email) && role !== 'admin') {
        await c.env.DB.execute("UPDATE users SET role = 'admin' WHERE id = ?", [userId]);
        role = 'admin';
      }
    }

    const prevToken = readSessionCookie(c);
    const rawSessionToken = await issueRotatedSession(c.env.DB, userId, prevToken, nowMs, role);
    writeSessionCookie(c, rawSessionToken, role);

    return c.redirect(sanitizeOAuthReturnTo(stateRow.return_to), 302);
  });

  app.post('/api/progress/sync', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' }, 401);
    }

    const syncLimit = await checkAndConsumeRateLimit(c.env.DB, `sync_user:${user.id}`, 40, 60 * 1000, nowMs);
    if (!syncLimit.allowed) {
      c.header('Retry-After', String(syncLimit.retryAfterSec));
      return c.json({ error: 'Tần suất đồng bộ quá nhanh. Vui lòng chờ giây lát.' }, 429);
    }

    try {
      const body = await readBoundedJson<{ progress?: unknown }>(c.req.raw, SYNC_BODY_MAX_BYTES);
      const sanitizedIncoming = sanitizeProgressPayload(body.progress, nowMs);
      if (!sanitizedIncoming) {
        return c.json({ error: 'Dữ liệu tiến độ gửi lên không hợp lệ hoặc vượt quá giới hạn trường.' }, 400);
      }
      for (let attempt = 0; attempt < 3; attempt++) {
        const current = await loadUserProgressWithRevision(c.env.DB, user.id, nowIso);
        const guardedIncoming = stripServerAuthoritativeProgressFields(
          sanitizedIncoming,
          current.progress
        );
        const merged = mergeProgressStates(guardedIncoming, current.progress, nowIso);
        merged.unlockedLevels = recomputeLevelUnlocks(merged, CURRICULUM_OUTLINES);
        const summary = computeProgressCompactSummary(merged, CURRICULUM_OUTLINES);
        const payloadText = JSON.stringify(merged);
        const summaryText = JSON.stringify(summary);

        if (!current.existed) {
          try {
            await c.env.DB.execute(
              `INSERT INTO user_progress (
                 user_id, payload_json, summary_json, highest_level, total_xp, completed_chapters, updated_at, revision
               ) VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
              [
                user.id,
                payloadText,
                summaryText,
                summary.highestUnlockedLevel,
                summary.totalXp,
                summary.completedChapters,
                nowIso,
              ]
            );
            return c.json({ progress: merged, revision: 1 });
          } catch {
            continue;
          }
        }

        const updated = await c.env.DB.queryFirst<{ revision: number }>(
          `UPDATE user_progress
           SET payload_json = ?,
               summary_json = ?,
               highest_level = ?,
               total_xp = ?,
               completed_chapters = ?,
               updated_at = ?,
               revision = revision + 1
           WHERE user_id = ? AND revision = ?
           RETURNING revision`,
          [
            payloadText,
            summaryText,
            summary.highestUnlockedLevel,
            summary.totalXp,
            summary.completedChapters,
            nowIso,
            user.id,
            current.revision,
          ]
        );
        if (updated) {
          return c.json({ progress: merged, revision: updated.revision });
        }
      }
      return c.json(
        { error: 'Dữ liệu tiến độ đang được đồng bộ đồng thời từ thiết bị khác. Vui lòng thử lại sau giây lát.' },
        409
      );
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Gói dữ liệu đồng bộ vượt quá dung lượng tối đa (512 KB).' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể đồng bộ dữ liệu.' }, 400);
    }
  });

  app.get('/api/exams/meta', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Vui lòng đăng nhập để mở kho đề thi thử.' }, 401);
    }

    const metaLimit = await checkAndConsumeRateLimit(c.env.DB, `exam_meta:${user.id}`, 60, 60 * 1000, nowMs);
    if (!metaLimit.allowed) {
      c.header('Retry-After', String(metaLimit.retryAfterSec));
      return c.json({ error: 'Tần suất tải thông tin kho đề quá nhanh. Vui lòng chờ giây lát.' }, 429);
    }

    const level = c.req.query('level');
    if (!isValidMockExamLevel(level)) {
      return c.json({ error: 'Cấp độ đề thi không hợp lệ (chấp nhận n5 - n1).' }, 400);
    }

    return c.json({ meta: getExamBankMeta(level) });
  });

  app.post('/api/exams/start', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Vui lòng đăng nhập để bắt đầu lượt thi thử.' }, 401);
    }

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `exam_start:${user.id}`,
      20,
      60 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Bạn đã mở quá nhiều lượt thi trong giờ qua. Vui lòng thử lại sau.' }, 429);
    }

    try {
      const body = await readBoundedJson<{ level?: unknown; mode?: unknown }>(
        c.req.raw,
        EXAM_BODY_MAX_BYTES
      );
      if (!isValidMockExamLevel(body.level)) {
        return c.json({ error: 'Cấp độ đề thi không hợp lệ.' }, 400);
      }
      if (!isValidMockExamMode(body.mode)) {
        return c.json({ error: 'Hình thức đề thi không hợp lệ.' }, 400);
      }

      const paper = assembleServerExamPaper(body.level, body.mode);
      const attemptId = crypto.randomUUID();
      const expiresIso = new Date(nowMs + EXAM_ATTEMPT_TTL_MS).toISOString();

      if (Math.random() < 0.15) {
        await c.env.DB.execute('DELETE FROM exam_attempts WHERE expires_at <= ?', [nowIso]);
      }

      await c.env.DB.execute(
        `INSERT INTO exam_attempts (
           id, user_id, level, mode, paper_json, result_json, created_at, expires_at, submitted_at
         ) VALUES (?, ?, ?, ?, ?, NULL, ?, ?, NULL)`,
        [attemptId, user.id, body.level, body.mode, JSON.stringify(paper), nowIso, expiresIso]
      );

      return c.json({ attemptId, paper: stripPaperForClient(paper) });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Yêu cầu vượt quá dung lượng cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc JSON không hợp lệ.' }, 400);
      }
      return c.json({ error: 'Không thể khởi tạo đề thi thử lúc này.' }, 400);
    }
  });

  app.post('/api/exams/grade', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' }, 401);
    }

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `exam_grade:${user.id}`,
      30,
      60 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Bạn đã nộp bài quá nhiều lần trong giờ qua. Vui lòng chờ giây lát.' }, 429);
    }

    try {
      const body = await readBoundedJson<{ attemptId?: unknown; answers?: unknown }>(
        c.req.raw,
        EXAM_BODY_MAX_BYTES
      );
      const attemptId = typeof body.attemptId === 'string' ? body.attemptId.trim() : '';
      if (attemptId.length < 8 || attemptId.length > 80) {
        return c.json({ error: 'Mã lượt thi không hợp lệ.' }, 400);
      }

      const row = await c.env.DB.queryFirst<ExamAttemptRow>(
        `SELECT id, level, mode, paper_json, result_json, expires_at, submitted_at
         FROM exam_attempts
         WHERE id = ? AND user_id = ?`,
        [attemptId, user.id]
      );
      if (!row) {
        return c.json({ error: 'Không tìm thấy lượt thi hợp lệ thuộc tài khoản này.' }, 404);
      }

      if (row.submitted_at && row.result_json) {
        const saved = JSON.parse(row.result_json) as {
          evaluation: MockExamEvaluation;
          record: MockExamRecord;
          reviewKey: Record<string, ExamReviewKeyEntry>;
        };
        const currentProgress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
        return c.json({ ...saved, progress: currentProgress });
      }

      if (row.expires_at <= nowIso) {
        return c.json(
          { error: 'Phiên làm bài thi thử đã quá hạn lưu trữ (3 giờ). Vui lòng mở lượt thi mới.' },
          410
        );
      }

      const storedPaper = JSON.parse(row.paper_json) as MockExamPaper;
      const optionCounts = new Map<string, number>();
      for (const q of storedPaper.questions) {
        optionCounts.set(q.id, q.options.length);
      }

      const cleanAnswers: Record<string, number | undefined> = {};
      if (body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)) {
        for (const [qId, rawVal] of Object.entries(body.answers as Record<string, unknown>)) {
          const optLen = optionCounts.get(qId);
          if (optLen === undefined) continue;
          if (typeof rawVal === 'number' && Number.isInteger(rawVal) && rawVal >= 0 && rawVal < optLen) {
            cleanAnswers[qId] = rawVal;
          }
        }
      }

      const { evaluation, record } = gradeMockExam(storedPaper, cleanAnswers, nowIso);
      const reviewKey = extractReviewKey(storedPaper);
      const responsePayload = { evaluation, record, reviewKey };
      const serializedResult = JSON.stringify(responsePayload);

      const updated = await c.env.DB.queryFirst<{ id: string }>(
        `UPDATE exam_attempts
         SET submitted_at = ?, result_json = ?
         WHERE id = ? AND user_id = ? AND submitted_at IS NULL
         RETURNING id`,
        [nowIso, serializedResult, attemptId, user.id]
      );

      if (!updated) {
        const raceRow = await c.env.DB.queryFirst<{ result_json: string | null }>(
          'SELECT result_json FROM exam_attempts WHERE id = ? AND user_id = ?',
          [attemptId, user.id]
        );
        if (raceRow?.result_json) {
          const currentProgress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
          return c.json({ ...JSON.parse(raceRow.result_json), progress: currentProgress });
        }
      }

      const attemptLevel = isValidMockExamLevel(row.level) ? row.level : storedPaper.level;
      const attemptMode = isValidMockExamMode(row.mode) ? row.mode : 'set_a';
      const persistedProgress = await persistServerProgressUpdate(
        c.env.DB,
        user.id,
        nowIso,
        (prev) => applyServerMockExamRecordToProgress(prev, attemptLevel, attemptMode, record, nowIso)
      );

      return c.json({
        ...responsePayload,
        progress: persistedProgress,
      });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu nộp bài vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc JSON không hợp lệ.' }, 400);
      }
      return c.json({ error: 'Không thể chấm bài thi lúc này.' }, 400);
    }
  });

  app.post('/api/placement/gate/start', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Vui lòng đăng nhập để mở bài thi vượt cấp.' }, 401);
    }

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `placement_start:${user.id}`,
      20,
      60 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Bạn đã tạo quá nhiều lượt thi vượt cấp trong giờ qua. Vui lòng thử lại sau.' }, 429);
    }

    try {
      const body = await readBoundedJson<{ targetLevel?: unknown; recentIds?: unknown }>(
        c.req.raw,
        EXAM_BODY_MAX_BYTES
      );
      if (!isValidGateTargetLevel(body.targetLevel)) {
        return c.json({ error: 'Cấp độ thi mở cổng không hợp lệ (n4 - n1).' }, 400);
      }

      const recentIds = sanitizeRecentIds(body.recentIds);
      const paper = await assembleServerGatePaper(body.targetLevel, recentIds);
      const attemptId = crypto.randomUUID();
      const expiresIso = new Date(nowMs + EXAM_ATTEMPT_TTL_MS).toISOString();

      await c.env.DB.execute(
        `INSERT INTO exam_attempts (
           id, user_id, level, mode, paper_json, result_json, created_at, expires_at, submitted_at
         ) VALUES (?, ?, ?, 'placement_gate', ?, NULL, ?, ?, NULL)`,
        [attemptId, user.id, body.targetLevel, JSON.stringify(paper), nowIso, expiresIso]
      );

      return c.json({ attemptId, paper: stripGatePaperForClient(paper) });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Yêu cầu vượt quá dung lượng cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc JSON không hợp lệ.' }, 400);
      }
      return c.json({ error: 'Không thể khởi tạo bài thi mở cổng lúc này.' }, 400);
    }
  });

  app.post('/api/placement/gate/grade', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' }, 401);
    }

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `placement_grade:${user.id}`,
      30,
      60 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Bạn đã nộp bài quá nhiều lần trong giờ qua. Vui lòng chờ giây lát.' }, 429);
    }

    try {
      const body = await readBoundedJson<{ attemptId?: unknown; responses?: unknown }>(
        c.req.raw,
        EXAM_BODY_MAX_BYTES
      );
      const attemptId = typeof body.attemptId === 'string' ? body.attemptId.trim() : '';
      if (attemptId.length < 8 || attemptId.length > 80) {
        return c.json({ error: 'Mã lượt thi vượt cấp không hợp lệ.' }, 400);
      }

      const row = await c.env.DB.queryFirst<ExamAttemptRow>(
        `SELECT id, level, mode, paper_json, result_json, expires_at, submitted_at
         FROM exam_attempts
         WHERE id = ? AND user_id = ? AND mode = 'placement_gate'`,
        [attemptId, user.id]
      );
      if (!row) {
        return c.json({ error: 'Không tìm thấy lượt thi vượt cấp hợp lệ thuộc tài khoản này.' }, 404);
      }

      if (row.submitted_at && row.result_json) {
        const saved = JSON.parse(row.result_json) as {
          verdict: GateExamVerdict;
          sourceItemIds: string[];
        };
        const currentProgress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
        return c.json({ ...saved, progress: currentProgress });
      }

      if (row.expires_at <= nowIso) {
        return c.json(
          { error: 'Phiên thi mở cổng đã quá hạn (3 giờ). Vui lòng bắt đầu lượt thi mới.' },
          410
        );
      }

      const storedPaper = JSON.parse(row.paper_json) as GateExamSessionPaper;
      const allowedIds = new Set(storedPaper.questions.map((q) => q.id));
      const cleanResponses = sanitizePlacementResponses(body.responses, allowedIds);
      const verdict = gradeStratifiedGateExam(storedPaper, cleanResponses);
      const sourceItemIds = storedPaper.questions.map((q) => q.sourceItemId);
      const responsePayload = { verdict, sourceItemIds };

      const updated = await c.env.DB.queryFirst<{ id: string }>(
        `UPDATE exam_attempts
         SET submitted_at = ?, result_json = ?
         WHERE id = ? AND user_id = ? AND mode = 'placement_gate' AND submitted_at IS NULL
         RETURNING id`,
        [nowIso, JSON.stringify(responsePayload), attemptId, user.id]
      );

      if (!updated) {
        const raceRow = await c.env.DB.queryFirst<{ result_json: string | null }>(
          'SELECT result_json FROM exam_attempts WHERE id = ? AND user_id = ?',
          [attemptId, user.id]
        );
        if (raceRow?.result_json) {
          const currentProgress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
          return c.json({ ...JSON.parse(raceRow.result_json), progress: currentProgress });
        }
      }

      const persistedProgress = verdict.passed
        ? await persistServerProgressUpdate(c.env.DB, user.id, nowIso, (prev) =>
            applyCalibratedPlacementUnlock(
              prev,
              storedPaper.targetLevel,
              0,
              verdict.scorePercent,
              CURRICULUM_OUTLINES,
              nowIso
            )
          )
        : await loadOrInitUserProgress(c.env.DB, user.id, nowIso);

      return c.json({ ...responsePayload, progress: persistedProgress });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu nộp bài vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc JSON không hợp lệ.' }, 400);
      }
      return c.json({ error: 'Không thể chấm bài thi mở cổng lúc này.' }, 400);
    }
  });

  app.post('/api/placement/adaptive/start', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Vui lòng đăng nhập để mở bài định vị trình độ.' }, 401);
    }

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `placement_start:${user.id}`,
      20,
      60 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Bạn đã tạo quá nhiều lượt định vị trong giờ qua. Vui lòng thử lại sau.' }, 429);
    }

    try {
      const body = await readBoundedJson<{ recentIds?: unknown }>(c.req.raw, EXAM_BODY_MAX_BYTES);
      const recentIds = sanitizeRecentIds(body.recentIds);
      const usedConcepts = new Set<string>();
      const usedSources = new Set<string>();
      const stage1 = await assembleServerAdaptiveStage(
        1,
        'n5',
        'full',
        usedConcepts,
        usedSources,
        recentIds
      );

      const attemptId = crypto.randomUUID();
      const expiresIso = new Date(nowMs + EXAM_ATTEMPT_TTL_MS).toISOString();
      const state: AdaptiveAttemptState = {
        stage: 1,
        currentLevel: 'n5',
        currentBand: 'full',
        questions: stage1.questions,
        usedConcepts: Array.from(usedConcepts),
        usedSources: Array.from(usedSources),
        recentIds: Array.from(recentIds),
        responses: {},
      };

      await c.env.DB.execute(
        `INSERT INTO exam_attempts (
           id, user_id, level, mode, paper_json, result_json, created_at, expires_at, submitted_at
         ) VALUES (?, ?, 'n5', 'placement_adaptive', ?, NULL, ?, ?, NULL)`,
        [attemptId, user.id, JSON.stringify(state), nowIso, expiresIso]
      );

      return c.json({
        attemptId,
        stage: 1 as const,
        currentLevel: 'n5' as const,
        currentBand: 'full' as const,
        durationMinutes: 15,
        questions: stage1.questions.map(stripPlacementQuestionForClient),
      });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Yêu cầu vượt quá dung lượng cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc JSON không hợp lệ.' }, 400);
      }
      return c.json({ error: 'Không thể khởi tạo bài định vị trình độ lúc này.' }, 400);
    }
  });

  app.post('/api/placement/adaptive/next', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' }, 401);
    }

    const rl = await checkAndConsumeRateLimit(
      c.env.DB,
      `placement_grade:${user.id}`,
      60,
      60 * 60 * 1000,
      nowMs
    );
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSec));
      return c.json({ error: 'Tần suất gửi bài định vị quá nhanh. Vui lòng chờ giây lát.' }, 429);
    }

    try {
      const body = await readBoundedJson<{
        attemptId?: unknown;
        responses?: unknown;
        forceFinalize?: unknown;
      }>(c.req.raw, EXAM_BODY_MAX_BYTES);
      const attemptId = typeof body.attemptId === 'string' ? body.attemptId.trim() : '';
      if (attemptId.length < 8 || attemptId.length > 80) {
        return c.json({ error: 'Mã lượt định vị trình độ không hợp lệ.' }, 400);
      }

      const row = await c.env.DB.queryFirst<ExamAttemptRow>(
        `SELECT id, level, mode, paper_json, result_json, expires_at, submitted_at
         FROM exam_attempts
         WHERE id = ? AND user_id = ? AND mode = 'placement_adaptive'`,
        [attemptId, user.id]
      );
      if (!row) {
        return c.json({ error: 'Không tìm thấy lượt định vị hợp lệ thuộc tài khoản này.' }, 404);
      }

      if (row.submitted_at && row.result_json) {
        const saved = JSON.parse(row.result_json) as {
          outcome: AdaptivePlacementResult;
          sourceItemIds: string[];
        };
        const currentProgress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
        return c.json({ done: true as const, ...saved, progress: currentProgress });
      }

      if (row.expires_at <= nowIso) {
        return c.json(
          { error: 'Phiên định vị trình độ đã quá hạn (3 giờ). Vui lòng mở lượt mới.' },
          410
        );
      }

      const state = JSON.parse(row.paper_json) as AdaptiveAttemptState;
      const allowedIds = new Set(state.questions.map((q) => q.id));
      const incomingResp = sanitizePlacementResponses(body.responses, allowedIds);
      const mergedResponses: Record<string, PlacementUserResponse> = {
        ...state.responses,
        ...incomingResp,
      };
      const forceFinalize = body.forceFinalize === true;

      if (!forceFinalize && state.stage < 4) {
        const stageSlice = state.questions.slice(-4);
        const stageCorrect = stageSlice.filter((q) =>
          isPlacementResponseCorrect(q, mergedResponses[q.id])
        ).length;
        const decision = decideNextAdaptiveStageTarget(
          state.currentLevel,
          state.currentBand,
          stageCorrect
        );
        const nextStage = (state.stage + 1) as 2 | 3 | 4;
        const usedConcepts = new Set(state.usedConcepts);
        const usedSources = new Set(state.usedSources);
        const recentIds = new Set(state.recentIds);
        const nextBatch = await assembleServerAdaptiveStage(
          nextStage,
          decision.nextLevel,
          decision.nextBand,
          usedConcepts,
          usedSources,
          recentIds
        );

        const nextState: AdaptiveAttemptState = {
          stage: nextStage,
          currentLevel: decision.nextLevel,
          currentBand: decision.nextBand,
          questions: [...state.questions, ...nextBatch.questions],
          usedConcepts: Array.from(usedConcepts),
          usedSources: Array.from(usedSources),
          recentIds: state.recentIds,
          responses: mergedResponses,
        };

        await c.env.DB.execute(
          `UPDATE exam_attempts
           SET paper_json = ?
           WHERE id = ? AND user_id = ? AND mode = 'placement_adaptive' AND submitted_at IS NULL`,
          [JSON.stringify(nextState), attemptId, user.id]
        );

        return c.json({
          done: false as const,
          stage: nextStage,
          currentLevel: decision.nextLevel,
          currentBand: decision.nextBand,
          newQuestions: nextBatch.questions.map(stripPlacementQuestionForClient),
        });
      }

      const outcome = evaluateAdaptivePlacementOutcome(state.questions, mergedResponses);
      const sourceItemIds = state.questions.map((q) => q.sourceItemId);
      const finalPayload = { outcome, sourceItemIds };

      const updated = await c.env.DB.queryFirst<{ id: string }>(
        `UPDATE exam_attempts
         SET submitted_at = ?, result_json = ?
         WHERE id = ? AND user_id = ? AND mode = 'placement_adaptive' AND submitted_at IS NULL
         RETURNING id`,
        [nowIso, JSON.stringify(finalPayload), attemptId, user.id]
      );

      if (!updated) {
        const raceRow = await c.env.DB.queryFirst<{ result_json: string | null }>(
          'SELECT result_json FROM exam_attempts WHERE id = ? AND user_id = ?',
          [attemptId, user.id]
        );
        if (raceRow?.result_json) {
          const currentProgress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
          return c.json({ done: true as const, ...JSON.parse(raceRow.result_json), progress: currentProgress });
        }
      }

      const persistedProgress = await persistServerProgressUpdate(c.env.DB, user.id, nowIso, (prev) =>
        applyCalibratedPlacementUnlock(
          prev,
          outcome.recommendedLevel,
          outcome.clearedUnitsInRecommendedLevel,
          outcome.overallPercent,
          CURRICULUM_OUTLINES,
          nowIso
        )
      );

      return c.json({ done: true as const, ...finalPayload, progress: persistedProgress });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc JSON không hợp lệ.' }, 400);
      }
      return c.json({ error: 'Không thể xử lý bài định vị trình độ lúc này.' }, 400);
    }
  });

  app.get('/api/admin/pin-status', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }

    const statusLimit = await checkAndConsumeRateLimit(
      c.env.DB,
      `admin_pin_status:${session.user.id}`,
      60,
      60 * 1000,
      nowMs
    );
    if (!statusLimit.allowed) {
      c.header('Retry-After', String(statusLimit.retryAfterSec));
      return c.json({ error: 'Tần suất kiểm tra trạng thái quản trị quá nhanh. Vui lòng chờ giây lát.' }, 429);
    }

    const row = await c.env.DB.queryFirst<{ updated_at: string }>(
      'SELECT updated_at FROM admin_security WHERE singleton_id = 1'
    );
    if (!row) {
      return c.json({ configured: false, verified: false });
    }

    const untilMs = session.adminStepupUntil ? Date.parse(session.adminStepupUntil) : Number.NaN;
    const verified = Number.isFinite(untilMs) && untilMs > nowMs;
    return c.json({
      configured: true,
      verified,
      verifiedUntil: verified ? session.adminStepupUntil : null,
      updatedAt: row.updated_at,
    });
  });

  app.post('/api/admin/pin-verify', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const clientIp = getClientIp(c.req.raw);
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }

    const row = await c.env.DB.queryFirst<AdminSecurityRow>(
      'SELECT pin_hash, pin_salt, updated_at FROM admin_security WHERE singleton_id = 1'
    );
    if (!row) {
      return c.json(
        {
          error: 'Cần thiết lập Mã khóa ấn Quản trị lớp 2 trước khi truy cập Sổ bộ Quản trị.',
          code: 'ADMIN_PIN_SETUP_REQUIRED',
        },
        403
      );
    }

    try {
      const body = await readBoundedJson<{ pin?: unknown }>(c.req.raw, AUTH_BODY_MAX_BYTES);
      const candidate =
        typeof body.pin === 'string' ? normalizeSecretInput(body.pin.trim()) : '';
      if (!candidate || candidate.length > 64) {
        return c.json(
          {
            error: 'Vui lòng nhập Mã khóa ấn Quản trị lớp 2 hợp lệ.',
            code: 'ADMIN_PIN_REQUIRED',
          },
          400
        );
      }

      const pinLimit = await checkAndConsumeRateLimit(
        c.env.DB,
        `admin_pin_try:${session.user.id}`,
        5,
        15 * 60 * 1000,
        nowMs
      );
      if (!pinLimit.allowed) {
        await recordAdminAuditLog(c.env.DB, {
          nowIso,
          actorEmail: session.user.email,
          clientIp,
          action: 'PIN_LOCKED_OUT',
          targetInfo: 'Tạm khóa xác thực lớp 2 (15 phút) do sai PIN quá 5 lần',
        });
        c.header('Retry-After', String(pinLimit.retryAfterSec));
        return c.json(
          {
            error: 'Nhập sai Mã khóa ấn quá 5 lần. Tạm khóa xác thực lớp 2 trong 15 phút.',
            code: 'ADMIN_PIN_LOCKED',
          },
          429
        );
      }

      const ok = await verifyPasswordPbkdf2(candidate, row.pin_salt, row.pin_hash);
      if (!ok) {
        await recordAdminAuditLog(c.env.DB, {
          nowIso,
          actorEmail: session.user.email,
          clientIp,
          action: 'PIN_VERIFY_FAILED',
          targetInfo: 'Nhập sai Mã khóa ấn Quản trị lớp 2',
        });
        return c.json(
          {
            error: 'Mã khóa ấn Quản trị lớp 2 chưa chính xác.',
            code: 'ADMIN_PIN_INVALID',
          },
          403
        );
      }

      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [
        `admin_pin_try:${session.user.id}`,
      ]);
      const verifiedUntil = new Date(nowMs + ADMIN_STEPUP_TTL_MS).toISOString();
      await c.env.DB.execute(
        'UPDATE sessions SET admin_stepup_until = ? WHERE token_hash = ?',
        [verifiedUntil, session.tokenHash]
      );

      return c.json({
        ok: true,
        configured: true,
        verified: true,
        verifiedUntil,
        updatedAt: row.updated_at,
      });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể xác thực Mã khóa ấn Quản trị.' }, 400);
    }
  });

  app.post('/api/admin/pin-lock', async (c) => {
    const nowIso = new Date().toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    await c.env.DB.execute(
      'UPDATE sessions SET admin_stepup_until = NULL WHERE token_hash = ?',
      [session.tokenHash]
    );
    return c.json({ ok: true, verified: false });
  });

  app.post('/api/admin/pin-setup', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const clientIp = getClientIp(c.req.raw);
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    const adminUser = session.user;

    const setupLimit = await checkAndConsumeRateLimit(
      c.env.DB,
      `admin_pin_try:${adminUser.id}`,
      5,
      15 * 60 * 1000,
      nowMs
    );
    if (!setupLimit.allowed) {
      c.header('Retry-After', String(setupLimit.retryAfterSec));
      return c.json(
        { error: 'Thử xác thực quá nhiều lần. Vui lòng chờ 15 phút trước khi thiết lập lại.' },
        429
      );
    }

    try {
      const body = await readBoundedJson<{
        currentAccountPassword?: unknown;
        currentPin?: unknown;
        newPin?: unknown;
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const currentAccountPassword =
        typeof body.currentAccountPassword === 'string'
          ? normalizeSecretInput(body.currentAccountPassword)
          : '';
      const currentPin =
        typeof body.currentPin === 'string' ? normalizeSecretInput(body.currentPin.trim()) : '';
      const newPin =
        typeof body.newPin === 'string' ? normalizeSecretInput(body.newPin.trim()) : '';

      if (!currentAccountPassword || currentAccountPassword.length > 128) {
        return c.json({ error: 'Vui lòng nhập mật khẩu tài khoản chủ sở hữu hiện tại.' }, 400);
      }
      if (newPin.length < 6 || newPin.length > 64) {
        return c.json({ error: 'Mã khóa ấn Quản trị lớp 2 cần từ 6 đến 64 ký tự.' }, 400);
      }

      const ownerRow = await c.env.DB.queryFirst<UserRow>(
        'SELECT id, email, display_name, role, password_hash, password_salt FROM users WHERE id = ?',
        [adminUser.id]
      );
      if (!ownerRow) {
        return c.json({ error: 'Không tìm thấy tài khoản quản trị.' }, 404);
      }

      const accountPassOk = await verifyPasswordPbkdf2(
        currentAccountPassword,
        ownerRow.password_salt,
        ownerRow.password_hash
      );
      if (!accountPassOk) {
        return c.json({ error: 'Mật khẩu đăng nhập tài khoản chưa chính xác.' }, 401);
      }

      const existingPin = await c.env.DB.queryFirst<AdminSecurityRow>(
        'SELECT pin_hash, pin_salt, updated_at FROM admin_security WHERE singleton_id = 1'
      );
      if (existingPin) {
        if (!currentPin || currentPin.length > 64) {
          return c.json({ error: 'Cần nhập Mã khóa ấn hiện tại để đổi sang mã mới.' }, 403);
        }
        const pinOk = await verifyPasswordPbkdf2(currentPin, existingPin.pin_salt, existingPin.pin_hash);
        if (!pinOk) {
          return c.json({ error: 'Mã khóa ấn hiện tại chưa chính xác.' }, 403);
        }
      }

      const pinSalt = generateSaltHex();
      const pinHash = await hashPasswordPbkdf2(newPin, pinSalt);

      await c.env.DB.execute(
        `INSERT INTO admin_security (singleton_id, pin_hash, pin_salt, updated_at)
         VALUES (1, ?, ?, ?)
         ON CONFLICT(singleton_id) DO UPDATE SET
           pin_hash = excluded.pin_hash,
           pin_salt = excluded.pin_salt,
           updated_at = excluded.updated_at`,
        [pinHash, pinSalt, nowIso]
      );

      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [
        `admin_pin_try:${adminUser.id}`,
      ]);

      await recordAdminAuditLog(c.env.DB, {
        nowIso,
        actorEmail: adminUser.email,
        clientIp,
        action: existingPin ? 'PIN_ROTATED' : 'PIN_INITIALIZED',
        targetInfo: existingPin
          ? 'Đổi Mã khóa ấn Quản trị lớp 2 & thu hồi phiên cũ'
          : 'Khởi tạo Mã khóa ấn Quản trị lớp 2 lần đầu',
      });

      // Evict all other sessions of this admin account and rotate cookie on current browser (marked verified for 30m)
      const verifiedUntil = new Date(nowMs + ADMIN_STEPUP_TTL_MS).toISOString();
      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [adminUser.id]);
      const rotated = await issueRotatedSession(
        c.env.DB,
        adminUser.id,
        undefined,
        nowMs,
        'admin',
        verifiedUntil
      );
      writeSessionCookie(c, rotated, 'admin');

      return c.json({ ok: true, updatedAt: nowIso, verified: true, verifiedUntil });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể lưu Mã khóa ấn Quản trị.' }, 400);
    }
  });

  app.get('/api/admin/dashboard', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    const user = session.user;

    const pinGate = await verifyAdminSessionStepUp(c.env.DB, session, nowMs);
    if (!pinGate.allowed) {
      return c.json({ error: pinGate.error, code: pinGate.code }, pinGate.status);
    }

    const readLimit = await checkAndConsumeRateLimit(c.env.DB, `admin_read:${user.id}`, 60, 60 * 1000, nowMs);
    if (!readLimit.allowed) {
      c.header('Retry-After', String(readLimit.retryAfterSec));
      return c.json({ error: 'Tần suất làm mới sổ quản trị quá nhanh. Vui lòng chờ ít giây.' }, 429);
    }

    // Step A: Backfill legacy summary_json or newly added indexed columns when missing
    const backfillRows = await c.env.DB.queryAll<AdminBackfillRow>(
      `SELECT user_id, summary_json, payload_json
       FROM user_progress
       WHERE summary_json IS NULL
          OR (total_xp = 0 AND summary_json NOT LIKE '%"totalXp":0%')
          OR (highest_level = 'n5' AND summary_json NOT LIKE '%"highestUnlockedLevel":"n5"%')
       LIMIT 500`
    );
    for (const bf of backfillRows) {
      let parsedSummary = parseSafeCompactSummary(bf.summary_json);
      let summaryJson = bf.summary_json;
      if (!parsedSummary && bf.payload_json) {
        try {
          const parsed: unknown = JSON.parse(bf.payload_json);
          const clean = sanitizeProgressPayload(parsed, nowMs);
          if (clean) {
            parsedSummary = computeProgressCompactSummary(clean, CURRICULUM_OUTLINES);
            summaryJson = JSON.stringify(parsedSummary);
          }
        } catch {
          // Ignore malformed legacy row
        }
      }
      if (parsedSummary && summaryJson) {
        await c.env.DB.execute(
          `UPDATE user_progress
           SET summary_json = ?, highest_level = ?, total_xp = ?, completed_chapters = ?
           WHERE user_id = ?`,
          [
            summaryJson,
            parsedSummary.highestUnlockedLevel,
            parsedSummary.totalXp,
            parsedSummary.completedChapters,
            bf.user_id,
          ]
        );
      }
    }

    const searchQuery = (c.req.query('q') ?? '').trim().slice(0, 120);
    const rawLevel = c.req.query('level') ?? 'all';
    const levelFilter: 'all' | LevelId =
      rawLevel !== 'all' && (LEVEL_ORDER as readonly string[]).includes(rawLevel)
        ? (rawLevel as LevelId)
        : 'all';
    const rawPage = Number.parseInt(c.req.query('page') ?? '1', 10);
    const rawPageSize = Number.parseInt(c.req.query('pageSize') ?? '50', 10);
    const pageSize = Math.min(100, Math.max(1, Number.isFinite(rawPageSize) ? Math.trunc(rawPageSize) : 50));
    const requestedPage = Math.max(1, Number.isFinite(rawPage) ? Math.trunc(rawPage) : 1);

    // Step B: Lightweight overview scan (zero per-user session subquery across all accounts)
    const overviewRawRows = await c.env.DB.queryAll<AdminOverviewQueryRow>(
      `SELECT u.email, u.role, u.created_at, p.summary_json, p.updated_at AS progress_updated_at
       FROM users u
       LEFT JOIN user_progress p ON p.user_id = u.id`
    );
    const overviewInput: AdminOverviewInputRow[] = overviewRawRows.map((r) => ({
      role: adminAllowlist.has(r.email.toLowerCase()) ? 'admin' : normalizeUserRole(r.role),
      createdAt: r.created_at,
      summaryJson: r.summary_json ?? null,
      progressUpdatedAt: r.progress_updated_at ?? null,
    }));
    const overview = buildAdminOverviewMetrics(overviewInput, CURRICULUM_OUTLINES, nowIso);

    // Step C: SQL-level filter, count, and pagination (active_sessions subquery runs ONLY for current page)
    const whereClauses: string[] = [];
    const whereParams: Array<string | number> = [];

    if (levelFilter !== 'all') {
      whereClauses.push("COALESCE(p.highest_level, 'n5') = ?");
      whereParams.push(levelFilter);
    }
    if (searchQuery) {
      const likeTerm = `%${escapeSqlLikeLiteral(searchQuery.toLowerCase())}%`;
      whereClauses.push(
        "(LOWER(u.email) LIKE ? ESCAPE '\\' OR LOWER(u.display_name) LIKE ? ESCAPE '\\' OR LOWER(u.id) LIKE ? ESCAPE '\\')"
      );
      whereParams.push(likeTerm, likeTerm, likeTerm);
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
    const countRow = await c.env.DB.queryFirst<{ total: number }>(
      `SELECT COUNT(*) AS total
       FROM users u
       LEFT JOIN user_progress p ON p.user_id = u.id
       ${whereSql}`,
      whereParams
    );
    const totalMatchedReaders = Number(countRow?.total ?? 0);
    const totalPages = Math.max(1, Math.ceil(totalMatchedReaders / pageSize));
    const safePage = Math.min(requestedPage, totalPages);
    const offset = (safePage - 1) * pageSize;

    const pagedRows = await c.env.DB.queryAll<AdminJoinRow>(
      `SELECT u.id, u.email, u.display_name, u.role, u.created_at,
              p.summary_json,
              p.updated_at AS progress_updated_at,
              (SELECT COUNT(*) FROM sessions s WHERE s.user_id = u.id AND s.expires_at > ?) AS active_sessions
       FROM users u
       LEFT JOIN user_progress p ON p.user_id = u.id
       ${whereSql}
       ORDER BY u.created_at DESC
       LIMIT ? OFFSET ?`,
      [nowIso, ...whereParams, pageSize, offset]
    );

    const readers: AdminReaderSummary[] = pagedRows.map((r) =>
      toAdminReaderSummary(
        {
          id: r.id,
          email: r.email,
          displayName: r.display_name,
          role: adminAllowlist.has(r.email.toLowerCase()) ? 'admin' : normalizeUserRole(r.role),
          createdAt: r.created_at,
          summaryJson: r.summary_json ?? null,
          payloadJson: null,
          progressUpdatedAt: r.progress_updated_at ?? null,
          activeSessions: Number(r.active_sessions ?? 0),
        },
        CURRICULUM_OUTLINES,
        nowMs
      )
    );

    const auditRows = await c.env.DB.queryAll<AdminAuditLogRow>(
      `SELECT id, created_at, actor_email, client_ip, action, target_info
       FROM admin_audit_logs
       ORDER BY id DESC
       LIMIT 25`
    );
    const auditLogs: AdminAuditLogEntry[] = auditRows.map((a) => ({
      id: Number(a.id),
      createdAt: a.created_at,
      actorEmail: a.actor_email,
      clientIp: a.client_ip,
      action: a.action,
      targetInfo: a.target_info,
    }));

    return c.json({
      generatedAt: nowIso,
      overview,
      readers,
      pagination: {
        page: safePage,
        pageSize,
        totalMatchedReaders,
        totalPages,
      },
      auditLogs,
    });
  });

  app.post('/api/admin/health', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    const adminUser = session.user;

    const pinGate = await verifyAdminSessionStepUp(c.env.DB, session, nowMs);
    if (!pinGate.allowed) {
      return c.json({ error: pinGate.error, code: pinGate.code }, pinGate.status);
    }

    const probeLimit = await checkAndConsumeRateLimit(
      c.env.DB,
      `admin_health:${adminUser.id}`,
      20,
      60 * 1000,
      nowMs
    );
    if (!probeLimit.allowed) {
      c.header('Retry-After', String(probeLimit.retryAfterSec));
      return c.json({ error: 'Tần suất kiểm tra kết nối quá nhanh. Vui lòng chờ ít giây.' }, 429);
    }

    const probeStartMs = Date.now();
    const probeToken = `ok_${crypto.randomUUID().slice(0, 12)}`;
    const probeKey = `health_probe:${adminUser.id}`;

    await c.env.DB.execute(
      `INSERT INTO rate_limits (bucket_key, hit_count, reset_at)
       VALUES (?, 1, ?)
       ON CONFLICT(bucket_key) DO UPDATE SET
         hit_count = 1,
         reset_at = excluded.reset_at`,
      [probeKey, probeToken]
    );

    const verifyRow = await c.env.DB.queryFirst<{ reset_at: string }>(
      'SELECT reset_at FROM rate_limits WHERE bucket_key = ?',
      [probeKey]
    );

    await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [probeKey]);

    const statsRow = await c.env.DB.queryFirst<{
      total_users: number;
      progress_records: number;
      active_sessions: number;
      latest_sync_at: string | null;
    }>(
      `SELECT
         (SELECT COUNT(*) FROM users) AS total_users,
         (SELECT COUNT(*) FROM user_progress) AS progress_records,
         (SELECT COUNT(*) FROM sessions WHERE expires_at > ?) AS active_sessions,
         (SELECT MAX(updated_at) FROM user_progress) AS latest_sync_at`,
      [nowIso]
    );

    const latencyMs = Math.max(1, Date.now() - probeStartMs);
    const d1ReadWriteOk = verifyRow?.reset_at === probeToken;

    return c.json({
      ok: d1ReadWriteOk,
      checkedAt: nowIso,
      d1ReadWriteOk,
      latencyMs,
      counts: {
        totalUsers: Number(statsRow?.total_users ?? 0),
        progressRecords: Number(statsRow?.progress_records ?? 0),
        activeSessions: Number(statsRow?.active_sessions ?? 0),
      },
      latestSyncAt: statsRow?.latest_sync_at ?? null,
      turnstileConfigured: Boolean(c.env.TURNSTILE_SECRET && c.env.TURNSTILE_SITEKEY),
    });
  });

  app.post('/api/admin/users/:userId/reset-password', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const clientIp = getClientIp(c.req.raw);
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    const adminUser = session.user;

    const resetPinGate = await verifyAdminSessionStepUp(c.env.DB, session, nowMs);
    if (!resetPinGate.allowed) {
      return c.json({ error: resetPinGate.error, code: resetPinGate.code }, resetPinGate.status);
    }

    const mutLimit = await checkAndConsumeRateLimit(c.env.DB, `admin_mut:${adminUser.id}`, 25, 60 * 1000, nowMs);
    if (!mutLimit.allowed) {
      c.header('Retry-After', String(mutLimit.retryAfterSec));
      return c.json({ error: 'Quá nhiều thao tác quản trị liên tiếp. Vui lòng chờ giây lát.' }, 429);
    }

    const targetId = c.req.param('userId') ?? '';
    if (!SAFE_USER_ID.test(targetId)) {
      return c.json({ error: 'Mã tài khoản độc giả không hợp lệ.' }, 400);
    }

    try {
      const body = await readBoundedJson<{ newPassword?: unknown }>(c.req.raw, AUTH_BODY_MAX_BYTES);
      const newPassword =
        typeof body.newPassword === 'string' ? normalizeSecretInput(body.newPassword) : '';
      if (newPassword.length < 8 || newPassword.length > 128) {
        return c.json({ error: 'Mật khẩu mới cần từ 8 đến 128 ký tự.' }, 400);
      }

      const target = await c.env.DB.queryFirst<{ id: string; email: string }>(
        'SELECT id, email FROM users WHERE id = ?',
        [targetId]
      );
      if (!target) {
        return c.json({ error: 'Không tìm thấy hồ sơ độc giả này.' }, 404);
      }

      const salt = generateSaltHex();
      const passwordHash = await hashPasswordPbkdf2(newPassword, salt);

      await c.env.DB.execute(
        'UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?',
        [passwordHash, salt, target.id]
      );
      const safeLikeEmail = escapeSqlLikeLiteral(target.email.toLowerCase());
      await c.env.DB.execute(
        "DELETE FROM rate_limits WHERE bucket_key = ? OR bucket_key LIKE ? ESCAPE '\\'",
        [`login_acct:${target.email.toLowerCase()}`, `login_pair:%:${safeLikeEmail}`]
      );
      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [target.id]);

      await recordAdminAuditLog(c.env.DB, {
        nowIso,
        actorEmail: adminUser.email,
        clientIp,
        action: 'USER_PASSWORD_RESET',
        targetInfo: `Đặt lại mật khẩu đăng nhập cho ${target.email}`,
      });

      if (target.id === adminUser.id) {
        const rotated = await issueRotatedSession(
          c.env.DB,
          adminUser.id,
          undefined,
          nowMs,
          'admin',
          session.adminStepupUntil
        );
        writeSessionCookie(c, rotated, 'admin');
      }

      return c.json({ ok: true, userId: target.id });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể đặt lại mật khẩu cho tài khoản này.' }, 400);
    }
  });

  app.post('/api/admin/users/:userId/revoke-sessions', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const clientIp = getClientIp(c.req.raw);
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    const adminUser = session.user;

    const resetPinGate = await verifyAdminSessionStepUp(c.env.DB, session, nowMs);
    if (!resetPinGate.allowed) {
      return c.json({ error: resetPinGate.error, code: resetPinGate.code }, resetPinGate.status);
    }

    const mutLimit = await checkAndConsumeRateLimit(c.env.DB, `admin_mut:${adminUser.id}`, 25, 60 * 1000, nowMs);
    if (!mutLimit.allowed) {
      c.header('Retry-After', String(mutLimit.retryAfterSec));
      return c.json({ error: 'Quá nhiều thao tác quản trị liên tiếp. Vui lòng chờ giây lát.' }, 429);
    }

    const targetId = c.req.param('userId') ?? '';
    if (!SAFE_USER_ID.test(targetId)) {
      return c.json({ error: 'Mã tài khoản độc giả không hợp lệ.' }, 400);
    }
    if (targetId === adminUser.id) {
      return c.json({ error: 'Không thể tự hủy phiên quản trị đang dùng tại đây. Hãy dùng nút Đăng xuất.' }, 400);
    }

    try {
      await readBoundedJson<Record<string, unknown>>(c.req.raw, AUTH_BODY_MAX_BYTES);
      const target = await c.env.DB.queryFirst<{ id: string; email: string }>(
        'SELECT id, email FROM users WHERE id = ?',
        [targetId]
      );
      if (!target) {
        return c.json({ error: 'Không tìm thấy hồ sơ độc giả này.' }, 404);
      }
      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [target.id]);
      await recordAdminAuditLog(c.env.DB, {
        nowIso,
        actorEmail: adminUser.email,
        clientIp,
        action: 'USER_SESSIONS_REVOKED',
        targetInfo: `Thu hồi toàn bộ phiên đăng nhập của ${target.email}`,
      });
      return c.json({ ok: true, userId: target.id });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể thu hồi phiên đăng nhập.' }, 400);
    }
  });

  app.post('/api/admin/users/:userId/delete', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const clientIp = getClientIp(c.req.raw);
    const rawToken = readSessionCookie(c);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const session = await resolveAuthenticatedSession(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!session || session.user.role !== 'admin') {
      return c.json({ error: 'Not found.' }, 404);
    }
    const adminUser = session.user;

    const resetPinGate = await verifyAdminSessionStepUp(c.env.DB, session, nowMs);
    if (!resetPinGate.allowed) {
      return c.json({ error: resetPinGate.error, code: resetPinGate.code }, resetPinGate.status);
    }

    const mutLimit = await checkAndConsumeRateLimit(c.env.DB, `admin_mut:${adminUser.id}`, 25, 60 * 1000, nowMs);
    if (!mutLimit.allowed) {
      c.header('Retry-After', String(mutLimit.retryAfterSec));
      return c.json({ error: 'Quá nhiều thao tác quản trị liên tiếp. Vui lòng chờ giây lát.' }, 429);
    }

    const targetId = c.req.param('userId') ?? '';
    if (!SAFE_USER_ID.test(targetId)) {
      return c.json({ error: 'Mã tài khoản độc giả không hợp lệ.' }, 400);
    }
    if (targetId === adminUser.id) {
      return c.json({ error: 'Không thể tự xóa tài khoản Quản trị viên đang đăng nhập.' }, 400);
    }

    try {
      const body = await readBoundedJson<{ confirmEmail?: unknown }>(c.req.raw, AUTH_BODY_MAX_BYTES);
      const confirmEmail =
        typeof body.confirmEmail === 'string' ? body.confirmEmail.trim().toLowerCase() : '';

      const target = await c.env.DB.queryFirst<{ id: string; email: string; role: string }>(
        'SELECT id, email, role FROM users WHERE id = ?',
        [targetId]
      );
      if (!target) {
        return c.json({ error: 'Không tìm thấy hồ sơ độc giả này.' }, 404);
      }
      if (adminAllowlist.has(target.email.toLowerCase()) || normalizeUserRole(target.role) === 'admin') {
        return c.json({ error: 'Không thể xóa tài khoản có quyền Quản trị viên.' }, 403);
      }
      if (confirmEmail !== target.email.toLowerCase()) {
        return c.json({ error: 'Địa chỉ email xác nhận chưa khớp với tài khoản cần xóa.' }, 400);
      }

      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [target.id]);
      await c.env.DB.execute('DELETE FROM user_progress WHERE user_id = ?', [target.id]);
      await c.env.DB.execute('DELETE FROM users WHERE id = ?', [target.id]);

      await recordAdminAuditLog(c.env.DB, {
        nowIso,
        actorEmail: adminUser.email,
        clientIp,
        action: 'USER_DELETED',
        targetInfo: `Đã xóa vĩnh viễn hồ sơ độc giả ${target.email}`,
      });

      return c.json({ ok: true, deletedUserId: target.id });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      if (err instanceof JsonDepthExceededError) {
        return c.json({ error: 'Cấu trúc dữ liệu JSON lồng nhau vượt quá độ sâu an toàn.' }, 400);
      }
      return c.json({ error: 'Không thể xóa hồ sơ độc giả này.' }, 400);
    }
  });

  app.notFound((c) => c.json({ error: 'Not found.' }, 404));

  return app;
}
