# Fumimichi Project Handoff

**Last Updated:** 2026-12-09
**Current Milestone:** v2.5 Live - Complete Sequential Rollout of `Kana` (8 Chapters), `JLPT N5` (20 Chapters) & `JLPT N4` (18 Chapters · 67 Chapters Total · 182 KanjiVG Vectors)

## Verified & Working

- **v2.3 Sequential Unit Syllabus & Full Kana + N5 Rollout (`src/content/syllabus.ts`, `src/content/volumes/kana.ts`, `src/content/volumes/n5.ts`, `src/client/components/RoadmapView.tsx`):**
  - **6-Level JLPT Benchmark Cards & Unit-Grouped TOC:** Every volume displays transparent JLPT cumulative/incremental benchmarks (`LEVEL_BENCHMARKS`) and groups chapters into sequential pedagogical units (`SYLLABUS_UNITS`, `第〇章`), with planned upcoming spiral units surfaced cleanly for `N4 -> N1`.
  - **Complete Volume 零 Kana (3 Units · 8 Chapters), Volume 一 JLPT N5 (6 Spiral Units · 20 Chapters) & Volume 二 JLPT N4 (6 Spiral Units · 18 Chapters):** Covers the entire Elementary I & II curriculum (equivalent to *Minna no Nihongo I & II* Lessons 1-50 / *Genki I & II*), expanding the course to **67 chapters**, **182 distinct Kanji** with exact **KanjiVG (`CC BY-SA 3.0`)** vector stroke-order parity, and **180+ indexed dictionary terms**.
- **v2.0 Complete Practice, Assessment & Analytics Suite:**
  - **Timed 180-Point JLPT Mock Exam Simulator (`/mock-exam/:level`, `src/domain/mock_exam.ts`, `src/content/mock_exams.ts`, `src/client/components/MockExamView.tsx`):** Full 3-section (`文字・語彙`, `文法・読解`, `聴解`) timed mock exam papers across `N5 -> N1` with official JEES section cutoff (`19/60`), level pass thresholds, question flagging palette, `合否結果通知書` score certificate, and cloud/local persistence (`UserProgressState.mockExams`).
  - **Verb & Adjective Conjugation Dojo (`/conjugation`, `src/domain/conjugation.ts`, `src/content/conjugation_bank.ts`, `src/client/components/ConjugationView.tsx`):** Active Romaji/Hiragana typing drills across Godan (`五段` + `行く` and `買う` exceptions), Ichidan (`一段` + colloquial `ら抜き言葉` gentle nudge), Irregular (`する`, `来る`), `i`-adjectives (`いい -> よ-`), and `na`-adjectives (`じゃない / ではない`) covering 8 core N5/N4 forms.
  - **Mastery Analytics & Safe `.tsv` Deck Exporter (`src/domain/analytics.ts`, `src/client/components/ReviewView.tsx`):** Per-volume progress table (`Kana -> N1`), SRS maturity buckets (`newLearning`, `young`, `mature`, `leechCount`), mock exam pass counts, and UTF-8 BOM `.tsv` download compatible with Anki & Excel with spreadsheet formula-injection sanitization.
- **v1.6 - v1.9 Study & Offline Foundation:**
  - **Interactive Gojuon Kana Table (`/kana-chart`):** Seion (46), Dakuten/Handakuten (25), Yoon (24), 6 confusable Katakana pairs, and 5-character quick recall drill.
  - **KanjiVG Stroke Order (`src/content/kanji_strokes.ts`, `src/client/components/KanjiStrokeViewer.tsx`):** Lazy-loaded vector stroke paths (`CC BY-SA 3.0`) for all 85 course Kanji.
  - **JLPT Choukai Multi-Turn Listening (`n5-07..n1-07`):** 40 total chapters across 6 volumes with `0.8x / 1.0x` dialogue playback and hidden transcripts (`台本`).
  - **Offline PWA Bookcase (`public/sw.js`, `preloadAllOfflineVolumes`):** Cache-first immutable chunks + network-first SPA shell fallback (strictly bypassing `/api/*`) and one-click offline preloader.
- **Live Production Deployment (`wrangler.jsonc`, Cloudflare Workers + Static Assets + D1 `fumimichi-db`):**
  - Live URL: `https://fumimichi.fumimichi.workers.dev`.
  - Remote D1 SQLite database `fumimichi-db` (`8ebd850a-67b8-4ee4-93ee-fe625fea9732`, `APAC / SIN`) provisioned with `migrations/0001_init.sql`.
- **Verification & Build Gate:**
  - `npm run verify` -> `tsc --noEmit` (0 errors) + `vitest run` (11 suites, 38/38 tests passed) + `node scripts/verify.mjs` (49 source files audited, 0 violations) + `node scripts/import-curriculum.mjs --check` (0 errors).

## In Progress / Blockers

- **In Progress / Sequential Rollout Queue:**
  - `Kana` (3/3 Units), `JLPT N5` (6/6 Units), and `JLPT N4` (6/6 Units) are 100% authored and live; next sequential waves expand `JLPT N3` (Intermediate Bridge), followed by `N2` and `N1`.

## Next Concrete Steps

1. **Curriculum Scaling via Open Lexicon Pipeline:**
   - Expand `data/` batches from `JMdict`, `KANJIDIC2`, `KanjiVG`, `Tatoeba`, and `Aozora Bunko` through `npm run curriculum:ingest` into `src/content/volumes/*.ts` and `src/content/mock_exams.ts`.
2. **Custom Domain Binding (Optional):**
   - When ready for a custom brand domain, attach a Cloudflare Custom Domain in `wrangler.jsonc` without changing application or D1 code.
