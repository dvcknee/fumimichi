# Fumimichi Project Handoff

**Last Updated:** 2026-12-10
**Current Milestone:** v4.0 Live - Curated 6-Volume Core Edition (**100 Chapters · 277 Core Vocab · 36 Grammar Points · 269 KanjiVG Vectors · 180 Exam Items**) + **Turnstile CSP & First-Visit Offline App-Shell Fix + Single-Run Seal Promotion + Grammar/Exam SRS Bridge + Admin Master Unlock**

## Verified & Working

- **v2.3 Sequential Unit Syllabus & Full Kana + N5 Rollout (`src/content/syllabus.ts`, `src/content/volumes/kana.ts`, `src/content/volumes/n5.ts`, `src/client/components/RoadmapView.tsx`):**
  - **6-Level JLPT Benchmark Cards & Unit-Grouped TOC:** Every volume displays transparent JLPT cumulative/incremental benchmarks (`LEVEL_BENCHMARKS`) and groups chapters into sequential pedagogical units (`SYLLABUS_UNITS`, `第〇章`), with planned upcoming spiral units surfaced cleanly for `N4 -> N1`.
  - **Complete 6-Volume Publication (`零..五`, 100 Chapters, 33 Spiral Units):** All six volumes (`Kana` 8 · `JLPT N5` 20 · `JLPT N4` 18 · `JLPT N3` 18 · `JLPT N2` 18 · `JLPT N1` 18 Chapters) are 100% authored with zero unfinished placeholder units, **269 distinct Kanji** with exact **KanjiVG (`CC BY-SA 3.0`)** vector stroke-order parity, and **270+ indexed dictionary terms**.
- **v2.0 Complete Practice, Assessment & Analytics Suite:**
  - **180-Question JLPT Mock Exam Bank & 4-Mode Simulator (`/mock-exam/:level`, `src/domain/mock_exam.ts`, `src/content/exams/n5.ts..n1.ts`, `src/client/components/MockExamView.tsx`):** Per-level lazy-loaded 36-question JEES exam banks (`12 文字・語彙 + 12 文法・読解 + 12 聴解 = 36` per level, `180` total across `N5 -> N1`) featuring `★` sentence-ordering items, `情報検索`, `統合理解`, multi-turn A/B `聴解` dialogues, option-order shuffling (`shuffleQuestionOptions`), 4 selectable modes (`set_a`, `set_b`, `random_18`, `full_36`), official `19/60` section cutoffs, and `合否結果通知書` score certificates.
  - **17-Form Verb & Adjective Conjugation Dojo (`/conjugation`, `src/domain/conjugation.ts`, `src/content/conjugation_bank.ts`, `src/client/components/ConjugationView.tsx`):** 96 curated words (`1,392` prompts) spanning `N5 -> N1` across 17 forms, timed 3-tier ranked Kata trials (`10 / 20 / 30` bouts persisted in `UserProgressState.dojoKatas` awarding `+40..+220 XP`), 24 contextual sentence drills distinguishing 5 homophone Group 1/2 pairs (`帰る/変える`, `切る/着る`, `要る/居る`, `練る/寝る`, `湿る/閉める`) and 16 transitive/intransitive (`が / を`) pairs with wrong-partner diagnostic nudges, full paradigm inspector, and 1-click SRS pinning.
  - **Mastery Analytics & Safe `.tsv` Deck Exporter (`src/domain/analytics.ts`, `src/client/components/ReviewView.tsx`):** Per-volume progress table (`Kana -> N1`), SRS maturity buckets (`newLearning`, `young`, `mature`, `leechCount`), mock exam pass counts, and UTF-8 BOM `.tsv` download compatible with Anki & Excel with spreadsheet formula-injection sanitization.
- **v3.5 - v3.8 Owner Admin Reader Ledger & Converged Security Suite (`/admin`, `migrations/0002..0005`, `src/domain/admin_stats.ts`, `src/domain/schema.ts`, `src/server/app.ts`, `src/client/components/AdminView.tsx`, `src/client/components/AuthModal.tsx`):**
  - Cloudflare Turnstile (`0x4AAAAAAGnabPAbbDCbmt5r`) explicit lifecycle widget + server-side `siteverify` enforcing single-use token, action (`signup` / `login`), and strict production hostname (`fumimichi.fumimichi.workers.dev`), with `reg_global_hourly` circuit breaker placed strictly post-Turnstile.
  - `ADMIN_EMAILS` stored as Cloudflare Worker encrypted `secret_text`, `__Host-fumimichi_session` cookie binding on HTTPS (7-day TTL for `admin`, 30-day TTL for `reader`), self-service reader password rotation (`/api/auth/change-password`), NIST `NFKC` password/PIN normalization, strict wildcard-free email validation, `O(N)` JSON nesting-depth guard (`<= 24`), atomic `ON CONFLICT` rate-limit upserts + expired session GC, bounded 200-entry `admin_audit_logs` security trail, server-authoritative future-timestamp clamping, zero-width OWASP TSV neutralization, ~260-byte `summary_json` paginated Admin queries, and Fail-Closed PBKDF2 Step-Up Admin PIN (`admin_security`).
- **v3.4 Complete Reference Compendium, Extended Kana Dictation & 50-Question Placement Suite:**
  - **4-Tab Reference Compendium (`/notebook`, `src/content/loader.ts`, `src/client/components/NotebookView.tsx`):** Unified lookup across Vocabulary (`loadCourseDictionary` with direct chapter jump), N5-N1 Grammar Index (`loadCourseGrammarIndex` with formulas, audio examples, and exam traps), 269-Kanji Stroke Compendium (`loadCourseKanjiIndex` with Sino-Viet, stroke count, components, inline `<KanjiStrokeViewer />`, and compound links), and Personal Margin Notes.
  - **Interactive Gojuon Kana Table & Audio Dictation (`/kana-chart`, `src/content/kana_chart.ts`, `src/client/components/KanaChartView.tsx`):** Seion (46), Dakuten/Handakuten (25), Yoon (24), Extended Foreign Katakana Digraphs (19 across 5 rows), 12 confusable pairs (6 Katakana + 6 Hiragana), and selectable `5 / 10 / 15` drills in both visual recall and `聴き取り` audio dictation modes.
  - **50-Question Placement Skip Tests (`src/content/placements.ts`, `src/client/components/LessonPlayer.tsx`):** 10 questions per level (`50` total across `N5 -> N1`, 8 multiple-choice + 2 active Cloze typing items per test).
- **v1.6 - v1.9 Study & Offline Foundation:**
  - **KanjiVG Stroke Order (`src/content/kanji_strokes.ts`, `src/client/components/KanjiStrokeViewer.tsx`):** Lazy-loaded vector stroke paths (`CC BY-SA 3.0`) for all 269 course Kanji.
  - **JLPT Choukai Multi-Turn Listening (`kana-08`, `n5-07..n1-17`):** Multi-turn dialogues across all 6 volumes with `0.8x / 1.0x` playback and hidden transcripts (`台本`).
  - **Offline PWA Bookcase (`public/sw.js`, `preloadAllOfflineVolumes`):** Cache-first immutable chunks + network-first SPA shell fallback (strictly bypassing `/api/*`) and one-click offline preloader.
- **Live Production Deployment (`wrangler.jsonc`, Cloudflare Workers + Static Assets + D1 `fumimichi-db`):**
  - Live URL: `https://fumimichi.fumimichi.workers.dev`.
  - Remote D1 SQLite database `fumimichi-db` (`8ebd850a-67b8-4ee4-93ee-fe625fea9732`, `APAC / SIN`) provisioned with `migrations/0001_init.sql`.
- **v3.9 Full Pedagogical, UX, Responsive & Neural TTS Polish Suite (`src/domain/progress.ts`, `src/domain/mock_exam.ts`, `src/client/storage.ts`, `src/client/components/LessonPlayer.tsx`, `KanaChartView.tsx`, `MockExamView.tsx`, `ConjugationView.tsx`, `ReviewView.tsx`, `RoadmapView.tsx`, `src/client/styles.css`):**
  - Teach-first two-phase card study (`1. Đọc mặt chữ & nghĩa` vs `2. Tự gõ nhẩm Active Recall`) for new chapters, full post-quiz question-by-question answer review table, fair `3/4 (75%)` Tier-1 `可` unlock on 3-or-4-question quizzes, and non-spoiler Kana Quiz `kana-01-q4`.
  - Ranked Neural/Natural Japanese TTS voice selector (`scoreJapaneseVoiceQuality`), true 4-choice Kana glyph recognition in `聴き取り` audio dictation with auto-reset on mode switch and dynamic `.genko-box-lg` digraph width.
  - Mock Exam early-submit & mid-exam tab-switch confirmation guards, multi-section `19/60` cutoff diagnosis, `0.8x / 1.0x` audio speed & post-exam replay, wrong/flagged review filters, and symmetric option parity across all 180 JLPT items (`optsWithParens === 0 || 4` enforced in Vitest).
  - Anti-spoiler verb-group & transitivity hiding during Conjugation Dojo timed Kata & Pair-Trap challenges, exact SRS next-interval labels + searchable full SRS deck browser, and responsive header/scrollbar/mobile bottom-nav polish.
- **Verification & Build Gate:**
  - `npm run verify` -> `tsc --noEmit` (0 errors) + `vitest run` (12 suites, 42/42 tests passed) + `node scripts/verify.mjs` (57 source files audited, 0 violations) + `node scripts/import-curriculum.mjs --check` (0 errors).

## In Progress / Blockers

- **In Progress / Sequential Rollout Queue:**
  - None. All 6 volumes (`Kana -> JLPT N1`, 33/33 Spiral Units, 100/100 Chapters) are completely authored, mechanically verified, and deployed live.

## Next Concrete Steps

1. **Curriculum Scaling via Open Lexicon Pipeline:**
   - Expand `data/` batches from `JMdict`, `KANJIDIC2`, `KanjiVG`, `Tatoeba`, and `Aozora Bunko` through `npm run curriculum:ingest` into `src/content/volumes/*.ts` and `src/content/mock_exams.ts`.
2. **Custom Domain Binding (Optional):**
   - When ready for a custom brand domain, attach a Cloudflare Custom Domain in `wrangler.jsonc` without changing application or D1 code.
