# Fumimichi Project Handoff

**Last Updated:** 2026-12-09
**Current Milestone:** v1.5 Live - Phase C Complete & Deployed to Cloudflare Edge (`https://fumimichi.fumimichi.workers.dev`)

## Verified & Working

- **Live Production Deployment (`wrangler.jsonc`, Cloudflare Workers + Static Assets + D1 `fumimichi-db`):**
  - Live URL: `https://fumimichi.fumimichi.workers.dev` (Worker startup: `7 ms`).
  - Remote D1 SQLite database `fumimichi-db` (`8ebd850a-67b8-4ee4-93ee-fe625fea9732`, `APAC / SIN`) provisioned with `migrations/0001_init.sql` (`users`, `sessions`, `user_progress`, `rate_limits`).

- **Phase C Scalable Curriculum & Open-Data Pipeline (`src/content/manifest.ts`, `src/content/loader.ts`, `src/content/volumes/*.ts`, `src/domain/license_gate.ts`, `scripts/import-curriculum.mjs`, `data/open-lexicon-sample.json`):**
  - **Per-Volume Dynamic Code Splitting:** Replaced monolithic curriculum bundles with a lightweight synchronous manifest (`LESSON_OUTLINES` - 23 chapters across 6 volumes) and cached dynamic imports (`kana`, `n5`, `n4`, `n3`, `n2`, `n1`), emitting separate lazy-loaded JS chunks in production (`dist/assets/`).
  - **Expanded Curriculum & Aozora Bunko Literary Texts:** Added contracted Yoon (`kana-03`), Joyo Kanji foundation (`n5-02`), intransitive/transitive Kanji verb pairs (`n4-02`), and 3 Public Domain Japanese literary chapters from **青空文庫 Aozora Bunko** (`n3-04` Miyazawa Kenji *Ame ni mo Makezu*, `n2-04` Fukuzawa Yukichi *Gakumon no Susume*, `n1-04` Natsume Soseki *Kusamakura*).
  - **Commercial-Safe License Gate & Ingestion CLI:** Added `validateOpenLexiconBatch` and `scripts/import-curriculum.mjs` (`npm run curriculum:ingest`) enforcing attribution and allowing only commercial-compatible open licenses (`CC-BY-SA-4.0`, `CC-BY-SA-3.0`, `CC-BY-4.0`, `CC-BY-2.0-FR`, `CC0-1.0`, `Public-Domain`, `Original-Fumimichi`) while mechanically rejecting `NC`/`ND` or unattributed entries.
- **Verification & Build Gate:**
  - `npm run verify` -> `tsc --noEmit` (0 errors) + `vitest run` (7 suites, 28/28 tests passed) + `node scripts/verify.mjs` (38 source files audited, 0 violations) + `node scripts/import-curriculum.mjs --check` (0 errors).
  - `npm run build` -> Vite production bundle with 6 distinct per-volume JS chunks (`kana`, `n5`, `n4`, `n3`, `n2`, `n1`).

## In Progress / Blockers

- All three planned engineering & pedagogical upgrade phases (**Phase A -> Phase B -> Phase C**) are complete and verified.

## Next Concrete Steps

1. **Bulk Open Lexicon Expansion:**
   - Feed larger curated batches from `JMdict`, `KANJIDIC2`, `KanjiVG`, `Tatoeba`, and `Aozora Bunko` through `npm run curriculum:ingest` into `src/content/volumes/*.ts`.
2. **Cloudflare Edge Deployment:**
   - Provision Cloudflare D1 (`npx wrangler d1 create fumimichi-db`), apply `migrations/0001_init.sql`, and deploy live via `npx wrangler deploy`.
