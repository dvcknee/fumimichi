import type { ExecutionContext } from 'hono';
import {
  cleanupExpiredD1State,
  createApiApp,
  isAuthorizedSessionRequest,
  SECURITY_HEADERS,
} from './app';
import { wrapD1Database, type D1DatabaseLike } from './db';

export interface AssetsBindingLike {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv {
  DB: D1DatabaseLike;
  ASSETS: AssetsBindingLike;
  ADMIN_EMAILS?: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
  TURNSTILE_SITEKEY?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
}

const apiApp = createApiApp();

const COMMON_ASSET_HEADERS = [
  'Strict-Transport-Security',
  'X-Content-Type-Options',
  'Referrer-Policy',
  'Cross-Origin-Resource-Policy',
] as const;

const HTML_ONLY_HEADERS = [
  'Content-Security-Policy',
  'X-Frame-Options',
  'X-Permitted-Cross-Domain-Policies',
  'Cross-Origin-Opener-Policy',
  'Permissions-Policy',
] as const;

export async function handleWorkerFetch(
  request: Request,
  env: WorkerEnv,
  ctx: ExecutionContext
): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) {
    return apiApp.fetch(
      request,
      {
        DB: wrapD1Database(env.DB),
        ADMIN_EMAILS: env.ADMIN_EMAILS,
        TURNSTILE_SECRET: env.TURNSTILE_SECRET,
        TURNSTILE_HOSTNAMES: env.TURNSTILE_HOSTNAMES,
        TURNSTILE_SITEKEY: env.TURNSTILE_SITEKEY,
        GOOGLE_CLIENT_ID: env.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET: env.GOOGLE_CLIENT_SECRET,
      },
      ctx
    );
  }

  if (url.pathname.startsWith('/audio/exams/')) {
    const db = wrapD1Database(env.DB);
    const authorized = await isAuthorizedSessionRequest(db, request, new Date().toISOString());
    if (!authorized) {
      return new Response('Unauthorized', {
        status: 401,
        headers: {
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
          'Strict-Transport-Security': SECURITY_HEADERS['Strict-Transport-Security'],
        },
      });
    }

    const audioRes = await env.ASSETS.fetch(request);
    const headers = new Headers(audioRes.headers);
    headers.set('Cache-Control', 'private, no-store');
    for (const key of COMMON_ASSET_HEADERS) {
      headers.set(key, SECURITY_HEADERS[key]);
    }
    return new Response(audioRes.body, {
      status: audioRes.status,
      statusText: audioRes.statusText,
      headers,
    });
  }

  const assetRes = await env.ASSETS.fetch(request);
  const headers = new Headers(assetRes.headers);
  for (const key of COMMON_ASSET_HEADERS) {
    headers.set(key, SECURITY_HEADERS[key]);
  }
  const contentType = (assetRes.headers.get('content-type') ?? '').toLowerCase();
  if (contentType.includes('text/html')) {
    for (const key of HTML_ONLY_HEADERS) {
      headers.set(key, SECURITY_HEADERS[key]);
    }
  }
  return new Response(assetRes.body, {
    status: assetRes.status,
    statusText: assetRes.statusText,
    headers,
  });
}

export default {
  fetch: handleWorkerFetch,
  async scheduled(_controller: unknown, env: WorkerEnv, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(cleanupExpiredD1State(wrapD1Database(env.DB), new Date().toISOString()));
  },
};
