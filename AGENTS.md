# Fumimichi Agent Guidelines

Keep this file concise and focused on repository rules, routing, and verification commands.
Read linked documents in `docs/` only when your current task touches that domain.

## Project Map

- `src/domain/`: Pure TypeScript business logic (Romaji, SRS, XP, Merge, Schemas)
- `src/content/`: Six-level Japanese curriculum data (`kana`, `n5`, `n4`, `n3`, `n2`, `n1`)
- `src/server/`: Hono API on Cloudflare Workers and D1 SQLite data layer
- `src/client/`: React SPA, Washi/Sumi CSS token theme, and offline-first sync client
- `migrations/`: Cloudflare D1 SQL schema migrations
- `tests/`: Automated unit and full-stack API integration tests
- `scripts/`: Mechanical verification gates (`scripts/verify.mjs`)

## Routing Table (Read On Demand)

- Product scope and acceptance criteria: `docs/SPEC.md`
- Visual / architectural standards and banned patterns: `docs/DESIGN.md`
- Current progress, verified state, and next tasks: `docs/HANDOFF.md`

## Human-Owned Files (Mandatory)

Agents must NEVER edit, rename, move, or delete the following files autonomously once created:
- `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`
- `docs/SPEC.md` and `.github/workflows/*`
If a change is needed in these files, propose the exact diff in chat and wait for explicit human approval.

## Development Workflow

1. Check `docs/HANDOFF.md` first when starting a new session.
2. Outline approaches and trade-offs for non-trivial changes before editing.
3. Write or update tests (at least 1 happy path and 1 failure path) alongside implementation.
4. Run the full verification suite before reporting completion:
   - Typecheck: `npm run typecheck`
   - Tests: `npm test`
   - Mechanical gate: `npm run verify`

## Non-Negotiable Rules & Negative Constraints

- NEVER bypass hooks or CI checks (`--no-verify`) or claim a check passed without running it.
- NEVER violate module boundaries (`domain` has zero UI/server imports; `client` and `server` do not cross-import).
- NEVER omit explicit `<label htmlFor="...">` above `<input>`, `<select>`, or `<textarea>`, or add floating corner pills.
- NEVER introduce U+2014 em-dashes, AI marketing clichés, or unused CSS custom properties.

## Common Agent Pitfalls

- Adding new CSS variables in `src/client/styles.css` without referencing them (blocked by `scripts/verify.mjs`).
- Adding new curriculum lessons in `src/content/` without registering them in `src/content/index.ts`.
