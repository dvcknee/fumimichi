import { Hono } from 'hono';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import { LESSON_OUTLINES } from '../content/manifest';
import {
  buildAdminDashboardReport,
  type AdminRawUserRow,
  type UserRole,
} from '../domain/admin_stats';
import { createEmptyProgress, mergeProgressStates } from '../domain/progress';
import { sanitizeProgressPayload } from '../domain/schema';
import type { UserProgressState } from '../domain/types';
import {
  generateSaltHex,
  generateSessionToken,
  hashPasswordPbkdf2,
  sha256Hex,
  verifyPasswordPbkdf2,
} from './crypto';
import type { SqlDatabase } from './db';

export interface ApiBindings {
  DB: SqlDatabase;
  ADMIN_EMAILS?: string;
}

export interface PublicUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
}

interface UserRow {
  id: string;
  email: string;
  display_name: string;
  role: string;
  password_hash: string;
  password_salt: string;
}

interface SessionJoinRow {
  user_id: string;
  email: string;
  display_name: string;
  role: string;
  expires_at: string;
}

interface AdminJoinRow {
  id: string;
  email: string;
  display_name: string;
  role: string;
  created_at: string;
  payload_json: string | null;
  progress_updated_at: string | null;
  active_sessions: number;
}

interface ProgressRow {
  payload_json: string;
  updated_at: string;
}

interface RateLimitRow {
  hit_count: number;
  reset_at: string;
}

const SESSION_COOKIE_NAME = 'fumimichi_session';
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_SESSIONS_PER_USER = 5;

const AUTH_BODY_MAX_BYTES = 64 * 1024;
const SYNC_BODY_MAX_BYTES = 128 * 1024;

// Constant dummy credentials for anti-enumeration timing equalization when email is absent
const DUMMY_SALT_HEX = '0123456789abcdef0123456789abcdef';
const DUMMY_HASH_HEX = '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918';

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; worker-src 'self'; manifest-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

class PayloadTooLargeError extends Error {
  constructor() {
    super('Payload exceeds maximum byte limit');
  }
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
  return JSON.parse(text) as T;
}

function getClientIp(req: Request): string {
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim().slice(0, 64);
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
  await db.execute('DELETE FROM rate_limits WHERE reset_at <= ?', [nowIso]);

  const existing = await db.queryFirst<RateLimitRow>(
    'SELECT hit_count, reset_at FROM rate_limits WHERE bucket_key = ?',
    [bucketKey]
  );

  if (!existing) {
    const resetIso = new Date(nowMs + windowMs).toISOString();
    await db.execute(
      'INSERT INTO rate_limits (bucket_key, hit_count, reset_at) VALUES (?, 1, ?)',
      [bucketKey, resetIso]
    );
    return { allowed: true, retryAfterSec: 0 };
  }

  const resetMs = Date.parse(existing.reset_at);
  const retryAfterSec = Math.max(1, Math.ceil((resetMs - nowMs) / 1000));

  if (existing.hit_count >= maxHits) {
    return { allowed: false, retryAfterSec };
  }

  await db.execute(
    'UPDATE rate_limits SET hit_count = hit_count + 1 WHERE bucket_key = ?',
    [bucketKey]
  );
  return { allowed: true, retryAfterSec: 0 };
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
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

async function resolveAuthenticatedUser(
  db: SqlDatabase,
  rawToken: string | undefined,
  nowIso: string,
  adminAllowlist: ReadonlySet<string>
): Promise<PublicUser | null> {
  if (!rawToken || rawToken.length > 128) return null;
  const tokenHash = await sha256Hex(rawToken);
  const row = await db.queryFirst<SessionJoinRow>(
    `SELECT s.user_id, s.expires_at, u.email, u.display_name, u.role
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
  return {
    id: row.user_id,
    email: row.email,
    displayName: row.display_name,
    role,
  };
}

async function issueRotatedSession(
  db: SqlDatabase,
  userId: string,
  previousRawToken: string | undefined,
  nowMs: number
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
  const expiresIso = new Date(nowMs + SESSION_TTL_MS).toISOString();

  await db.execute(
    'INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)',
    [tokenHash, userId, expiresIso, nowIso]
  );

  return rawToken;
}

async function loadOrInitUserProgress(
  db: SqlDatabase,
  userId: string,
  nowIso: string
): Promise<UserProgressState> {
  const row = await db.queryFirst<ProgressRow>(
    'SELECT payload_json, updated_at FROM user_progress WHERE user_id = ?',
    [userId]
  );
  if (!row) {
    const empty = createEmptyProgress(nowIso);
    await db.execute(
      'INSERT INTO user_progress (user_id, payload_json, updated_at) VALUES (?, ?, ?)',
      [userId, JSON.stringify(empty), nowIso]
    );
    return empty;
  }
  try {
    const parsed: unknown = JSON.parse(row.payload_json);
    const clean = sanitizeProgressPayload(parsed);
    if (clean) {
      return clean;
    }
  } catch {
    // Fall back cleanly if corrupted JSON encountered
  }
  return createEmptyProgress(nowIso);
}

async function saveUserProgress(
  db: SqlDatabase,
  userId: string,
  progress: UserProgressState,
  nowIso: string
): Promise<void> {
  await db.execute(
    `INSERT INTO user_progress (user_id, payload_json, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       payload_json = excluded.payload_json,
       updated_at = excluded.updated_at`,
    [userId, JSON.stringify(progress), nowIso]
  );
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

      if (c.req.path !== '/api/auth/logout') {
        const contentType = c.req.header('content-type') ?? '';
        if (!contentType.toLowerCase().includes('application/json')) {
          return c.json({ error: 'Định dạng yêu cầu bắt buộc là application/json.' }, 415);
        }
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
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const password = typeof body.password === 'string' ? body.password : '';
      const rawName = typeof body.displayName === 'string' ? body.displayName.trim() : '';
      const displayName = (rawName || email.split('@')[0] || 'Học viên').replace(/[<>]/g, '').slice(0, 60);

      if (!isValidEmail(email)) {
        return c.json({ error: 'Địa chỉ email không hợp lệ.' }, 400);
      }
      if (password.length < 8 || password.length > 128) {
        return c.json({ error: 'Mật khẩu cần từ 8 đến 128 ký tự.' }, 400);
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
        const cleanGuest = sanitizeProgressPayload(body.guestProgress);
        if (cleanGuest) {
          initialProgress = mergeProgressStates(cleanGuest, initialProgress, nowIso);
        }
      }
      await saveUserProgress(c.env.DB, userId, initialProgress, nowIso);

      const prevToken = getCookie(c, SESSION_COOKIE_NAME);
      const rawToken = await issueRotatedSession(c.env.DB, userId, prevToken, nowMs);

      const isSecure = new URL(c.req.url).protocol === 'https:';
      setCookie(c, SESSION_COOKIE_NAME, rawToken, {
        httpOnly: true,
        sameSite: 'Lax',
        secure: isSecure,
        path: '/',
        maxAge: Math.floor(SESSION_TTL_MS / 1000),
      });

      return c.json(
        {
          user: { id: userId, email, displayName, role },
          progress: initialProgress,
        },
        201
      );
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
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
      }>(c.req.raw, AUTH_BODY_MAX_BYTES);

      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const password = typeof body.password === 'string' ? body.password : '';

      if (!email || !password || password.length > 128 || email.length > 160) {
        return c.json({ error: 'Vui lòng nhập đầy đủ email và mật khẩu hợp lệ.' }, 400);
      }

      const acctLimit = await checkAndConsumeRateLimit(c.env.DB, `login_acct:${email}`, 6, 5 * 60 * 1000, nowMs);
      if (!acctLimit.allowed) {
        c.header('Retry-After', String(acctLimit.retryAfterSec));
        return c.json({ error: 'Tài khoản tạm khóa đăng nhập vài phút do sai quá nhiều lần.' }, 429);
      }

      const row = await c.env.DB.queryFirst<UserRow>(
        'SELECT id, email, display_name, role, password_hash, password_salt FROM users WHERE email = ?',
        [email]
      );

      if (!row) {
        // Equalize PBKDF2 work against timing-based account enumeration
        await verifyPasswordPbkdf2(password, DUMMY_SALT_HEX, DUMMY_HASH_HEX);
        return c.json({ error: 'Email hoặc mật khẩu chưa chính xác.' }, 401);
      }

      const ok = await verifyPasswordPbkdf2(password, row.password_salt, row.password_hash);
      if (!ok) {
        return c.json({ error: 'Email hoặc mật khẩu chưa chính xác.' }, 401);
      }

      // Reset failed-login bucket on valid authentication
      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [`login_acct:${email}`]);

      const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
      let role = normalizeUserRole(row.role);
      if (adminAllowlist.has(row.email.toLowerCase()) && role !== 'admin') {
        await c.env.DB.execute("UPDATE users SET role = 'admin' WHERE id = ?", [row.id]);
        role = 'admin';
      }

      const nowIso = new Date(nowMs).toISOString();
      let progress = await loadOrInitUserProgress(c.env.DB, row.id, nowIso);
      if (body.guestProgress !== undefined) {
        const cleanGuest = sanitizeProgressPayload(body.guestProgress);
        if (cleanGuest) {
          progress = mergeProgressStates(cleanGuest, progress, nowIso);
          await saveUserProgress(c.env.DB, row.id, progress, nowIso);
        }
      }

      const prevToken = getCookie(c, SESSION_COOKIE_NAME);
      const rawToken = await issueRotatedSession(c.env.DB, row.id, prevToken, nowMs);

      const isSecure = new URL(c.req.url).protocol === 'https:';
      setCookie(c, SESSION_COOKIE_NAME, rawToken, {
        httpOnly: true,
        sameSite: 'Lax',
        secure: isSecure,
        path: '/',
        maxAge: Math.floor(SESSION_TTL_MS / 1000),
      });

      return c.json({
        user: { id: row.id, email: row.email, displayName: row.display_name, role },
        progress,
      });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      return c.json({ error: 'Không thể xử lý yêu cầu đăng nhập.' }, 400);
    }
  });

  app.post('/api/auth/logout', async (c) => {
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
    if (rawToken && rawToken.length <= 128) {
      const tokenHash = await sha256Hex(rawToken);
      await c.env.DB.execute('DELETE FROM sessions WHERE token_hash = ?', [tokenHash]);
    }
    deleteCookie(c, SESSION_COOKIE_NAME, { path: '/' });
    return c.json({ ok: true });
  });

  app.get('/api/auth/me', async (c) => {
    const nowIso = new Date().toISOString();
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ user: null });
    }
    const progress = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
    return c.json({ user, progress });
  });

  app.post('/api/progress/sync', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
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
      const sanitizedIncoming = sanitizeProgressPayload(body.progress);
      if (!sanitizedIncoming) {
        return c.json({ error: 'Dữ liệu tiến độ gửi lên không hợp lệ hoặc vượt quá giới hạn trường.' }, 400);
      }
      const currentRemote = await loadOrInitUserProgress(c.env.DB, user.id, nowIso);
      const merged = mergeProgressStates(sanitizedIncoming, currentRemote, nowIso);
      await saveUserProgress(c.env.DB, user.id, merged, nowIso);
      return c.json({ progress: merged });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Gói dữ liệu đồng bộ vượt quá dung lượng tối đa (128 KB).' }, 413);
      }
      return c.json({ error: 'Không thể đồng bộ dữ liệu.' }, 400);
    }
  });

  app.get('/api/admin/dashboard', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const user = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!user) {
      return c.json({ error: 'Vui lòng đăng nhập để tiếp tục.' }, 401);
    }
    if (user.role !== 'admin') {
      return c.json({ error: 'Tài khoản này không có quyền truy cập Sổ bộ Quản trị.' }, 403);
    }

    const readLimit = await checkAndConsumeRateLimit(c.env.DB, `admin_read:${user.id}`, 60, 60 * 1000, nowMs);
    if (!readLimit.allowed) {
      c.header('Retry-After', String(readLimit.retryAfterSec));
      return c.json({ error: 'Tần suất làm mới sổ quản trị quá nhanh. Vui lòng chờ ít giây.' }, 429);
    }

    const rows = await c.env.DB.queryAll<AdminJoinRow>(
      `SELECT u.id, u.email, u.display_name, u.role, u.created_at,
              p.payload_json, p.updated_at AS progress_updated_at,
              (SELECT COUNT(*) FROM sessions s WHERE s.user_id = u.id AND s.expires_at > ?) AS active_sessions
       FROM users u
       LEFT JOIN user_progress p ON p.user_id = u.id
       ORDER BY u.created_at DESC
       LIMIT 500`,
      [nowIso]
    );

    const mapped: AdminRawUserRow[] = rows.map((r) => ({
      id: r.id,
      email: r.email,
      displayName: r.display_name,
      role: adminAllowlist.has(r.email.toLowerCase()) ? 'admin' : normalizeUserRole(r.role),
      createdAt: r.created_at,
      payloadJson: r.payload_json ?? null,
      progressUpdatedAt: r.progress_updated_at ?? null,
      activeSessions: Number(r.active_sessions ?? 0),
    }));

    const report = buildAdminDashboardReport(mapped, LESSON_OUTLINES, nowIso);
    return c.json(report);
  });

  app.post('/api/admin/users/:userId/reset-password', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const adminUser = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!adminUser) {
      return c.json({ error: 'Vui lòng đăng nhập để tiếp tục.' }, 401);
    }
    if (adminUser.role !== 'admin') {
      return c.json({ error: 'Tài khoản này không có quyền quản trị.' }, 403);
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
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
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
      await c.env.DB.execute('DELETE FROM rate_limits WHERE bucket_key = ?', [
        `login_acct:${target.email.toLowerCase()}`,
      ]);
      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [target.id]);

      if (target.id === adminUser.id) {
        const rotated = await issueRotatedSession(c.env.DB, adminUser.id, undefined, nowMs);
        const isSecure = new URL(c.req.url).protocol === 'https:';
        setCookie(c, SESSION_COOKIE_NAME, rotated, {
          httpOnly: true,
          sameSite: 'Lax',
          secure: isSecure,
          path: '/',
          maxAge: Math.floor(SESSION_TTL_MS / 1000),
        });
      }

      return c.json({ ok: true, userId: target.id });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      return c.json({ error: 'Không thể đặt lại mật khẩu cho tài khoản này.' }, 400);
    }
  });

  app.post('/api/admin/users/:userId/revoke-sessions', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const adminUser = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!adminUser) {
      return c.json({ error: 'Vui lòng đăng nhập để tiếp tục.' }, 401);
    }
    if (adminUser.role !== 'admin') {
      return c.json({ error: 'Tài khoản này không có quyền quản trị.' }, 403);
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
      const target = await c.env.DB.queryFirst<{ id: string }>(
        'SELECT id FROM users WHERE id = ?',
        [targetId]
      );
      if (!target) {
        return c.json({ error: 'Không tìm thấy hồ sơ độc giả này.' }, 404);
      }
      await c.env.DB.execute('DELETE FROM sessions WHERE user_id = ?', [target.id]);
      return c.json({ ok: true, userId: target.id });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      return c.json({ error: 'Không thể thu hồi phiên đăng nhập.' }, 400);
    }
  });

  app.post('/api/admin/users/:userId/delete', async (c) => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const rawToken = getCookie(c, SESSION_COOKIE_NAME);
    const adminAllowlist = parseAdminEmailAllowlist(c.env.ADMIN_EMAILS);
    const adminUser = await resolveAuthenticatedUser(c.env.DB, rawToken, nowIso, adminAllowlist);
    if (!adminUser) {
      return c.json({ error: 'Vui lòng đăng nhập để tiếp tục.' }, 401);
    }
    if (adminUser.role !== 'admin') {
      return c.json({ error: 'Tài khoản này không có quyền quản trị.' }, 403);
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

      return c.json({ ok: true, deletedUserId: target.id });
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return c.json({ error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' }, 413);
      }
      return c.json({ error: 'Không thể xóa hồ sơ độc giả này.' }, 400);
    }
  });

  return app;
}
