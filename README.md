# 文道 Fumimichi

**Live:** [fumimichi.fumimichi.workers.dev](https://fumimichi.fumimichi.workers.dev)

Japanese self-study web application covering Kana to JLPT N1 across six progression levels, with Vietnamese explanations and cloud progress sync.

## Core Features

- **Structured Curriculum (`Kana` to `JLPT N1`):** Sequential units covering vocabulary, animated KanjiVG stroke order with interactive stroke-order drawing evaluation, grammar with nuance notes, and reading/listening exercises.
- **Adaptive Review:** SM-2 spaced repetition flashcards, unit-scoped drills, JLPT star sentence assembly, and verb/adjective conjugation practice.
- **Placement & Mock Exams:** Adaptive placement check, level-gate assessments, and 50 Mini-JLPT mock exams (N5 to N1) with server-side grading and dual-voice MP3 listening tracks.
- **Reference & Offline Support:** Full-course lookup handbook, Anki `.tsv` import/export, and PWA offline caching.

## Tech Stack & Local Setup

- **Stack:** React 18, TypeScript, Vite, Hono, Cloudflare Workers, Cloudflare D1 (SQLite), Vitest.
- **Local development:**
  ```bash
  npm install
  npm run dev
  npm run verify
  ```

## Data & Licensing Note

Underlying linguistic datasets are credited in-app (`JMdict`, `KANJIDIC2`, `KanjiVG`, `Tatoeba`, `Joyo Kanji`, `Aozora Bunko`). Original lessons, mock exams, and illustrations belong to this project.
