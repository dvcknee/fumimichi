# Fumimichi Project Handoff

**Last Updated:** 2026-12-09
**Current Milestone:** v1.2 - Security Hardening & Local Git Repository Ready

## Verified & Working

- **Security Hardening (`src/domain/ruby.ts`, `src/domain/schema.ts`, `src/server/app.ts`, `src/server/worker.ts`):**
  - Replaced all `dangerouslySetInnerHTML` occurrences with a pure React AST renderer (`<RubyText />`) and banned `dangerouslySetInnerHTML` in `scripts/verify.mjs`.
  - Upgraded `sanitizeProgressPayload` to reconstruct clean objects with per-field length bounds (max 4,000 chars/note, bounded collections, integer-validated stars/boxes) and explicit `__proto__`/`constructor` rejection.
  - Added streaming HTTP request byte caps (`64 KB` auth, `128 KB` sync -> `413`), CSRF `Origin` and `Sec-Fetch-Site` enforcement (`403`), JSON `Content-Type` enforcement (`415`), and HTTP security headers (`CSP`, `X-Frame-Options: DENY`, `nosniff`, `Cache-Control: no-store`).
  - Added D1 SQLite sliding-window rate limiting (`rate_limits` table -> `429` + `Retry-After`), PBKDF2 dummy-hash timing equalization on unknown login emails, session token rotation, and a 5-session per-user concurrent device cap.
- **Verification & Build Gate:**
  - `npm run verify` -> `tsc --noEmit` (0 errors) + `vitest run` (4 suites, 17/17 tests passed including `tests/security.test.ts`) + `node scripts/verify.mjs` (26 source files audited, 0 violations).
  - `npm run build` -> Vite production bundle built cleanly in `dist/`.

## In Progress / Blockers

- Local Git repository initialized on `main`; remote GitHub repository has not been created/pushed yet (awaiting user confirmation of visibility and remote push).

## Next Concrete Steps

1. Push repository to GitHub (`dvcknee/fumimichi`) once visibility (`public` or `private`) is confirmed.
2. Add Cloudflare Turnstile widget token verification on `/api/auth/register` when binding a public custom domain on Cloudflare Workers.

## Architectural Decisions (Mini-ADR)

- **2026-12-09 | D1-Backed Rate Limiter Over In-Memory Map:** Stored rate-limit buckets in D1 SQLite (`rate_limits`) rather than Worker module globals so rate limits hold deterministically across stateless Worker isolates without cross-request memory leaks.
- **2026-12-09 | Structural XSS Elimination via `<RubyText />`:** Tokenized `<ruby>/<rt>/<strong>` into React elements instead of HTML string injection so arbitrary tags render as inert text.
