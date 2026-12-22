# zec-ramp

Vite + React 19 + Tailwind v4 scaffold built with Caide.

## Run

- `bun install` then `bun run dev` (preview), `bun run build` (typecheck + build)
- Tests: `bun run test` (unit), `bun run test:e2e` (Playwright, needs `bunx playwright install`)
- Lint/typecheck: `bun run lint`

## Map

- `src/pages/` — routes (Home, NotFound), wired in `src/App.tsx` (HashRouter: static-preview safe)
- `src/components/ui/` — Button, Input, Card, Dialog, Badge, Tabs, Switch, Avatar, Skeleton, EmptyState, PageHeader, StatRow, DataList, SettingsGroup, AppShell
- `src/components/` — Layout (navbar), ThemeToggle, ErrorBoundary
- `src/store/` — zustand slices (theme persisted)
- `src/lib/api.ts` — fetch wrapper for backend calls
- `src/design/` + `.caide/design-spec.json` — theme tokens (single source of truth)
- `.caide/app-spec.json` + `.caide/spec.md` — product contract: routes, data entities, acceptance criteria. Keep it current; run `verify_spec` against it.

## Rules

See `AI_RULES.md`. Client-only app: no server secrets in `src/`.

---

<sub>Made with [Caide](https://caide.us) — the AI app builder.</sub>
