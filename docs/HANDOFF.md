# Fumimichi Project Handoff

**Last Updated:** 2026-12-09
**Current Milestone:** v1.9 Live - KanjiVG Stroke Order (`筆順`), JLPT Choukai Listening (`聴解`), & Full Offline PWA Bookcase

## Verified & Working

- **v1.7 - v1.9 Complete JLPT Learning Suite:**
  - **KanjiVG Stroke Order (`v1.7`, `src/content/kanji_strokes.ts`, `src/client/components/KanjiStrokeViewer.tsx`):** Lazy-loaded vector stroke paths and stroke-number coordinates (`CC BY-SA 3.0`) for all 85 course Kanji, featuring auto-drawing animation, manual stepping, and cumulative miniature stroke strips.
  - **JLPT Choukai Multi-Turn Listening (`v1.8`, `n5-07..n1-07`, `LessonPlayer.tsx`, `storage.ts`):** Added 5 multi-turn dialogue chapters across `N5 -> N1` (40 total chapters) with `0.8x / 1.0x` playback speed, A/B speaker timbre differentiation, default hidden transcript mode (`台本`), and inline clickable glosses.
  - **Offline PWA Service Worker (`v1.9`, `public/sw.js`, `preloadAllOfflineVolumes`):** Cache-first immutable chunk delivery + network-first SPA shell fallback (strictly bypassing `/api/*`), one-click 6-volume offline bookcase preloader on `HomeView`, and live online/offline status indicator.
- **v1.6 Gojuon Reference & 35-Chapter Expansion (`src/content/kana_chart.ts`, `src/client/components/KanaChartView.tsx`, `src/content/volumes/*.ts`, `src/content/manifest.ts`):**
  - **Interactive Gojuon Kana Table (`/kana-chart`):** Lazy-loaded reference matrix covering Seion (46), Dakuten/Handakuten (25), Yoon (24), and 6 confusable Katakana pairs (`シ/ツ`, `ソ/ン`, `ウ/ワ`, `ク/ケ`, `マ/ム`, `コ/ロ`), with parallel/Hiragana/Katakana display toggles, Genkouyoushi inspection boxes, TTS audio, SRS word bookmarking, and a 5-character active-recall quick drill.
  - **Expanded 35-Chapter Curriculum across 6 Volumes:** Added 12 new chapters (`kana-04..05`, `n5-05..06`, `n4-05..06`, `n3-05..06`, `n2-05..06` including Akutagawa Ryunosuke's *Kumo no Ito* `蜘蛛の糸`, and `n1-05..06`), expanding the course dictionary to 80+ indexed terms with Sino-Vietnamese readings, pitch accents, Kanji decompositions, and active Cloze typing prompts.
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
