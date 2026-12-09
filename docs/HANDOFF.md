# Fumimichi Project Handoff

**Last Updated:** 2026-12-09
**Current Milestone:** v1.4 - Phase B Complete (Sino-Vietnamese, Pitch Accent, Kanji Breakdown, Cloze Drills & Interactive Dokkai)

## Verified & Working

- **Phase B Japanese Pedagogical Engine (`src/domain/pitch.ts`, `src/domain/quiz.ts`, `src/domain/romaji.ts`, `src/domain/srs.ts`, `src/content/`, `src/client/`):**
  - **Sino-Vietnamese & Kanji Genkouyoushi Breakdown:** Added `sinoViet` readings (`[TÍCH TRÙNG]`, `[MÂU THUẪN]`, `[VÕNG LA]`, etc.) searchable with or without Vietnamese tone marks, plus 4-quadrant `原稿用紙` calligraphy boxes showing stroke counts and radical/component decompositions.
  - **Tokyo Pitch Accent Contours:** Mora-accurate Yoon glide splitter (`べ・ん・きょ・う`) and visual high-low pitch contour diagrams (`平板 [0]`, `頭高 [1]`, `中高 [n]`, `尾高`) across cards, Dokkai glosses, SRS reviews, and the course index.
  - **Smart Romaji & WaniKani-Style Mistype Guard:** Added loanword long-vowel equivalence (`koohii` / `kouhii` / `ko-hi-` -> `こーひー`), modern foreign digraphs (`thi`, `dhi`, `she`, `che`, `je`), and gentle non-penalizing nudges when a learner enters Kanji or Vietnamese text into a Hiragana prompt.
  - **Bunpro-Style Cloze Typing & SRS Leech Throttling:** Added active Japanese typing cloze questions alongside deterministically shuffled multiple-choice options, plus SRS Leech tagging (`lapses >= 3`) with 50% interval throttling.
  - **Satori-Style Dokkai Reader:** Added clickable inline dotted-underline word glosses (`傍注`) right inside reading paragraphs and a 3-mode Furigana toggle (`Bật` / `Ẩn chữ thuộc` for SRS `box >= 2` / `Ẩn`).
- **Verification & Build Gate:**
  - `npm run verify` -> `tsc --noEmit` (0 errors) + `vitest run` (6 suites, 25/25 tests passed) + `node scripts/verify.mjs` (31 source files audited, 0 violations).
  - `npm run build` -> Vite production bundle built cleanly in `dist/`.

## In Progress / Blockers

- Phase A and Phase B complete. Ready to proceed into **Phase C** (Lazy-Loaded Per-Volume Architecture & Commercial-Safe Open Data Import Pipeline).

## Next Concrete Steps

1. **Phase C (Scalable Curriculum & Open Dataset Importer):**
   - Split curriculum volumes (`kana..n1`) into lazy-loaded chunks and build `scripts/import-curriculum.mjs` to expand lessons from `JMdict`, `KANJIDIC2`, `KanjiVG`, `Tatoeba`, and `Aozora Bunko`.
2. **Cloudflare Live Deployment:**
   - Provision Cloudflare D1 (`npx wrangler d1 create fumimichi-db`), apply `migrations/0001_init.sql`, and deploy via `npx wrangler deploy`.
