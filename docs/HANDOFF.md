# Fumimichi Project Handoff

**Last Updated:** 2026-12-09
**Current Milestone:** v1.3 - Phase A Complete (URL Routing, Tombstone Sync, Zero Inline Styles & Okuzuke Colophon)

## Verified & Working

- **Phase A Production Foundation (`src/domain/router.ts`, `src/domain/progress.ts`, `src/client/`):**
  - Full History API routing (`/`, `/roadmap/:level`, `/lesson/:id`, `/lesson/:id/quiz/:tier`, `/placement/:level`, `/review`, `/notebook`, `/colophon`, plus branded Bunkobon 404 and locked-chapter guard) supporting F5 reload, browser Back/Forward, and direct deep links.
  - Tombstone card deletion (`deletedCardIds` + `deleteCardFromProgress`) preventing deleted custom cards or unbookmarked SRS cards from resurrecting across multi-device sync, plus persistent `fumimichi_dirty_sync_v1` offline recovery queue on reload and `online` event.
  - 100% zero inline `style={{ ... }}` across all React `.tsx` components (mechanically enforced by `scripts/verify.mjs`), subtle `180ms` Hanko ink-press animation, 40-item dictionary pagination, `ja-JP` TTS voice detection notice, and `奥付 (Okuzuke)` commercial-safe open licensing colophon (`ColophonView.tsx`).
- **Security & Core Verification Gate:**
  - `npm run verify` -> `tsc --noEmit` (0 errors) + `vitest run` (5 suites, 20/20 tests passed) + `node scripts/verify.mjs` (28 source files audited, 0 violations).
  - `npm run build` -> Vite production bundle built cleanly in `dist/`.

## In Progress / Blockers

- Phase A complete. Ready to proceed sequentially into **Phase B** (Japanese Pedagogical Engine Upgrades).

## Next Concrete Steps

1. **Phase B (Japanese Pedagogical Upgrades):**
   - Add Sino-Vietnamese readings (`Âm Hán Việt`), Pitch Accent notation (`ꜛꜜ`), and SVG stroke-order diagrams (`KanjiVG`-compatible) to Kanji/Vocabulary slips.
   - Upgrade `romaji.ts` for loanword long-vowel equivalence (`koohii <-> こーひー`), extended Katakana digraphs (`ti/di/she/che/je`), and WaniKani-style gentle warning when Kanji is typed into a Hiragana reading prompt.
   - Add Bunpro-style Cloze Grammar typing questions, option shuffling, SRS Leech detection (`lapses >= 3`), and Satori-style inline clickable Dokkai glosses + Known-Kanji adaptive Furigana mode.
2. **Phase C (Commercial-Safe Open Data Pipeline):**
   - Split curriculum into lazy-loaded per-volume chunks and create `scripts/import-curriculum.mjs` for `JMdict` / `KANJIDIC2` / `KanjiVG` / `Tatoeba` / `Aozora Bunko` (`CC BY-SA` & `Public Domain`).

## Architectural Decisions (Mini-ADR)

- **2026-12-09 | Commercial-Safe Open Data Policy:** Restricted curriculum pipeline exclusively to commercial-compatible licenses (`JMdict`/`KANJIDIC2` CC BY-SA 4.0, `KanjiVG` CC BY-SA 3.0, `Tatoeba` CC BY 2.0 FR/CC0, `Joyo Kanji` & `Aozora Bunko` Public Domain) documented in `/colophon`.
- **2026-12-09 | Pure Domain Router & Zero Inline Styles:** Kept route parsing pure in `src/domain/router.ts` for unit testability and banned inline JSX styles in `scripts/verify.mjs` to preserve typographic discipline.
