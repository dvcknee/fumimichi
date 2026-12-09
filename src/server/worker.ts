import type { ExecutionContext } from 'hono';
import { createApiApp, SECURITY_HEADERS } from './app';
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
}

const apiApp = createApiApp();

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext): Promise<Response> {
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
        },
        ctx
      );
    }

    const assetRes = await env.ASSETS.fetch(request);
    const headers = new Headers(assetRes.headers);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
      headers.set(k, v);
    }
    return new Response(assetRes.body, {
      status: assetRes.status,
      statusText: assetRes.statusText,
      headers,
    });
  },
};
