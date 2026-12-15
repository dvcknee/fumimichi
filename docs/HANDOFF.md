# Fumimichi Project Handoff

**Live URL:** https://fumimichi.fumimichi.workers.dev

## 1. Product Scope
Fumimichi is a Japanese self-study web application spanning 6 progression levels (`Kana` through `JLPT N1`):
- **Guided Curriculum:** 100 core chapters, 305 vocabulary/kanji unit sets organized into 33 spiral units, 827 grammar patterns, and 2,137 KanjiVG stroke-order vectors.
- **Practice & Review:** Spaced Repetition (SRS) review queues, unit checkpoint mastery, and a 17-form Conjugation Dojo.
- **Assessment:** 50 independent Mini-JLPT mock exams (900 questions across N5-N1) plus stratified Gate and Adaptive CAT placement exams.

## 2. Architecture & Security
- **Frontend:** React 18, TypeScript, and Vite SPA served via Cloudflare Workers Static Assets with Service Worker offline app-shell caching.
- **Backend & Storage:** Hono API on Cloudflare Workers backed by Cloudflare D1 (SQLite) for accounts, sessions, and server-verified progress.
- **Security Controls:** Cloudflare Turnstile bot verification, PBKDF2 password hashing, strict Content Security Policy (CSP), stealth handling for protected endpoints, server-graded placement and mock exams, and server-validated level unlocks.

## 3. Verification Gates
- `npm run typecheck`: TypeScript type check (`tsc --noEmit`).
- `npm test`: Vitest suite (16 test files, 70 tests covering domain logic, curriculum integrity, placement, mock exams, SRS, and security).
- `npm run verify:gate`: Runs `scripts/verify.mjs` and `scripts/import-curriculum.mjs --check`.
- `npm run verify`: Executes all typecheck, test, and verification gates together.
