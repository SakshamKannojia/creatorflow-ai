<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# 🤖 CreatorFlow AI — Agent Context

> **Last Updated:** November 2026 · **Version:** 0.1.0 · **Status:** Active Development
>
> This section is maintained by AI agents. Every agent working on this codebase **must read this entire file** before writing any code. After completing significant work, **update this file** — add your entry to the `## 📝 Agent Work Log` and tick off / add items in "What Has Been Built" and "Known Gaps" — so the next agent can continue from the correct state.

---

## 📍 Project Identity

| Field                  | Value                                                                           |
| ---------------------- | ------------------------------------------------------------------------------- |
| **Project**            | CreatorFlow AI                                                                  |
| **Purpose**            | AI-powered content creation SaaS for solo creators and teams                    |
| **Stack**              | Next.js 16.3.6 · React 19 · TypeScript · Tailwind CSS v4 · Supabase · Gemini AI |
| **Current Version**    | v0.1.0                                                                          |
| **Active Phase**       | Phase 1 — Foundation Hardening (targeting v0.2.0, Q4 2026)                      |
| **Full Roadmap**       | `docs/ROADMAP.md`                                                               |
| **API Spec**           | `docs/openapi.yaml`                                                             |
| **Contributing Guide** | `docs/CONTRIBUTING.md`                                                          |

---

## 🗂️ Repository Layout

```
creatorflow-ai-master/
├── src/
│   ├── app/                         # Next.js App Router pages & API routes
│   │   ├── page.tsx                 # Marketing landing page (/)
│   │   ├── layout.tsx               # Root layout with providers
│   │   ├── globals.css              # Global styles (Tailwind v4 directives)
│   │   ├── error.tsx                # Route-level error boundary
│   │   ├── global-error.tsx         # Global error boundary
│   │   ├── dashboard/page.tsx       # /dashboard — main app shell
│   │   ├── generate/page.tsx        # /generate — AI content generator
│   │   ├── library/page.tsx         # /library — content CRUD + search + filters
│   │   ├── calendar/page.tsx        # /calendar — visual content calendar
│   │   ├── content-dna/page.tsx     # /content-dna — AI voice/style profiler
│   │   ├── settings/page.tsx        # /settings — user preferences
│   │   ├── login/page.tsx           # /login
│   │   ├── signup/page.tsx          # /signup
│   │   ├── privacy/page.tsx         # /privacy
│   │   ├── terms/page.tsx           # /terms
│   │   └── api/
│   │       ├── generate/route.ts    # POST — AI content generation (rate-limited)
│   │       ├── rewrite/route.ts     # POST — 10-mode AI rewrite (rate-limited)
│   │       ├── content-dna/route.ts # POST — Content DNA analysis (rate-limited)
│   │       └── health/route.ts      # GET  — /api/health status check
│   ├── components/
│   │   ├── auth/protected-route.tsx
│   │   ├── generator/
│   │   │   ├── rewrite-modal.tsx    # 10-mode rewrite modal
│   │   │   └── reel-breakdown-view.tsx
│   │   ├── landing/                 # Marketing page 3D components (Three.js)
│   │   │   ├── Hero3DStudio.tsx
│   │   │   ├── Hero3DCanvas.tsx
│   │   │   ├── Bento3DShowcase.tsx
│   │   │   ├── Card3DTilt.tsx
│   │   │   ├── InteractiveWorkflowSimulator.tsx
│   │   │   └── Testimonials3D.tsx
│   │   ├── layout/
│   │   │   ├── app-layout.tsx       # Authenticated app shell wrapper
│   │   │   └── sidebar.tsx          # Navigation sidebar
│   │   ├── library/
│   │   │   └── content-editor-modal.tsx
│   │   └── ui/                      # Primitive UI components (shadcn-style)
│   │       ├── badge.tsx · button.tsx · card.tsx · input.tsx · modal.tsx
│   │       ├── platform-icons.tsx · skeleton.tsx · tabs.tsx · textarea.tsx
│   │       ├── theme-toggle.tsx · toast.tsx
│   ├── context/
│   │   ├── auth-context.tsx         # Supabase auth state + Local Sandbox Mode
│   │   └── theme-context.tsx        # Dark/light theme context
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── generator.ts         # Gemini AI content generation logic
│   │   │   ├── rewrite.ts           # 10-mode rewrite logic
│   │   │   ├── content-dna.ts       # Content DNA analysis logic
│   │   │   └── prompts.ts           # All AI prompt templates (versioned)
│   │   ├── data/
│   │   │   └── content-store.ts     # Content CRUD + DOMPurify sanitization
│   │   ├── supabase/
│   │   │   ├── client.ts            # Browser Supabase client
│   │   │   └── server.ts            # Server-side Supabase client (cookies)
│   │   ├── logger.ts                # Structured logger (JSON prod / ANSI dev)
│   │   ├── rate-limit.ts            # Token-bucket rate limiter (in-memory)
│   │   ├── sanitize.ts              # isomorphic-dompurify wrapper
│   │   └── utils.ts                 # Shared utility functions (cn, etc.)
│   ├── types/
│   │   └── database.ts              # Supabase-generated TypeScript DB types
│   └── env.ts                       # @t3-oss/env-nextjs validated env schema
├── src/__tests__/lib/               # Vitest unit tests (36 passing, 93.6% coverage)
│   ├── logger.test.ts · prompts.test.ts · rate-limit.test.ts
│   ├── sanitize.test.ts · utils.test.ts
│   └── setup.ts
├── e2e/smoke.spec.ts                # Playwright E2E smoke tests
├── supabase/
│   ├── migrations/20261013000000_initial_schema.sql  # Full DB schema + RLS
│   └── schema.sql
├── docs/
│   ├── ROADMAP.md                   # Full phased roadmap v0.1 → v1.0
│   ├── CONTRIBUTING.md              # Branching, PR, and testing conventions
│   └── openapi.yaml                 # OpenAPI 3.1 spec for all API routes
├── .github/workflows/ci.yml         # CI: lint → type-check → audit → unit → E2E
├── next.config.ts                   # CSP headers, image patterns, security config
├── vitest.config.ts                 # ≥80% coverage gate on src/lib/
├── playwright.config.ts             # Playwright E2E config
├── .env.example                     # All required env vars documented
└── package.json                     # v0.1.0
```

---

## 🔑 Key Dependencies

| Package                 | Version  | Purpose                                                              |
| ----------------------- | -------- | -------------------------------------------------------------------- |
| `next`                  | 16.3.6   | App Router, Server Components, API routes                            |
| `react` / `react-dom`   | 19.2.8   | UI runtime                                                           |
| `@google/generative-ai` | ^0.24.1  | Gemini AI SDK                                                        |
| `@supabase/supabase-js` | ^2.117.2 | Database + Auth client                                               |
| `@supabase/ssr`         | ^0.12.7  | Server-side Supabase (cookie-based)                                  |
| `@t3-oss/env-nextjs`    | ^0.13.11 | Type-safe env validation (`src/env.ts`)                              |
| `zod`                   | ^4.6.5   | Runtime schema validation on all API routes                          |
| `tailwindcss`           | ^4       | Utility CSS — use `@import "tailwindcss"` NOT `@tailwind` directives |
| `framer-motion`         | ^14.1.0  | Animations                                                           |
| `three`                 | ^0.186.1 | 3D landing page (Three.js)                                           |
| `isomorphic-dompurify`  | ^3.19.0  | XSS sanitization (SSR-safe)                                          |
| `date-fns`              | ^4.4.0   | Date utilities for calendar                                          |
| `lucide-react`          | ^1.48.0  | Icons                                                                |

---

## ✅ What Has Been Built (v0.1.0 Shipped)

### Product Features

- **AI Content Generator** (`/generate`) — captions, reel scripts (15s/30s/60s), hashtags, hooks, threads
- **Content DNA Engine** (`/content-dna`) — one-time AI voice/style profiler from writing samples
- **10-Mode AI Rewrite** — rewrite any piece in 10 tones/styles via `rewrite-modal.tsx`
- **Content Library** (`/library`) — full CRUD, search, tag filters, platform filters, editor modal
- **Visual Content Calendar** (`/calendar`) — monthly/weekly view of scheduled content
- **Supabase Auth** — email/password with Row Level Security (RLS) on all tables
- **Local Sandbox Mode** — `NEXT_PUBLIC_SANDBOX_MODE=true` bypasses real auth for local dev
- **Dark SaaS UI** — glassmorphic design system, dark-first, with light mode toggle
- **Marketing Landing Page** (`/`) — 3D hero (Three.js), bento showcase, testimonials, interactive workflow simulator
- **Settings Page** (`/settings`) — user profile and preferences

### Infrastructure & DX

- **Rate limiting** — token-bucket on `/api/generate`, `/api/rewrite`, `/api/content-dna`
- **Error boundaries** — `global-error.tsx` (global) and `error.tsx` (route-level)
- **Structured logger** — `src/lib/logger.ts` (JSON in prod, ANSI pretty-print in dev)
- **Health check** — `GET /api/health` checking Supabase + Gemini connectivity
- **CSP + security headers** — configured in `next.config.ts` (HSTS, X-Frame-Options, Permissions-Policy)
- **Input sanitization** — DOMPurify in `src/lib/sanitize.ts` and `content-store.ts`
- **RLS audit** — all tables verified in `supabase/migrations/20261013000000_initial_schema.sql`
- **CORS** — API routes scoped to `NEXT_PUBLIC_APP_URL`
- **Env validation** — `@t3-oss/env-nextjs` schema in `src/env.ts` + `.env.example`
- **Husky + lint-staged** — pre-commit hooks (ESLint + Prettier)
- **Database migrations** — versioned in `supabase/migrations/`
- **OpenAPI 3.1 spec** — `docs/openapi.yaml`
- **Contributing guide** — `docs/CONTRIBUTING.md`

### Testing

- **36 unit tests** (Vitest) — `src/__tests__/lib/`, 93.6% coverage on `src/lib/`
- **Coverage gate** — ≥80% enforced in `vitest.config.ts`
- **Playwright E2E** — `e2e/smoke.spec.ts`
- **GitHub Actions CI** — `lint → type-check → npm audit → unit tests → E2E`

---

## 🚧 Known Gaps (Not Built Yet)

| Gap                                                        | Target Phase            |
| ---------------------------------------------------------- | ----------------------- |
| No direct social media publishing (manual copy-paste only) | Phase 3                 |
| No analytics — performance data doesn't loop back into AI  | Phase 2                 |
| No subscription/billing layer — app is fully ungated       | Phase 4                 |
| Content DNA is static (one-time snapshot, not continuous)  | Phase 2                 |
| Single-user only — no teams or collaboration               | Phase 4                 |
| Mobile UX is responsive but not native-app quality         | Phase 5                 |
| No webhook / Zapier integration                            | Phase 3                 |
| No Sentry error tracking                                   | Phase 1 (next priority) |
| No OpenTelemetry tracing                                   | Phase 1                 |
| No request deduplication (SWR / React Query)               | Phase 1                 |
| Edge Runtime not used for AI routes yet                    | Phase 1                 |
| No Storybook component documentation                       | Phase 1                 |
| No visual regression testing (Chromatic / Percy)           | Phase 1                 |
| No integration tests with MSW mocking                      | Phase 1                 |
| No onboarding flow                                         | Phase 2                 |
| No command palette (⌘K)                                    | Phase 2                 |

---

## 🏗️ Architecture Decisions & Gotchas

| Decision                      | Detail                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Tailwind v4**               | Use `@import "tailwindcss"` in `globals.css` — NOT `@tailwind base/components/utilities`                 |
| **Zod v4 on API routes**      | Breaking changes from v3 — check Zod v4 docs before writing schemas                                      |
| **Rate limiter**              | In-memory token-bucket — good for MVP; replace with Upstash Redis at Phase 2                             |
| **Sandbox Mode**              | `auth-context.tsx` exposes a `SANDBOX_USER` when `NEXT_PUBLIC_SANDBOX_MODE=true`; no Supabase calls made |
| **Server Components default** | Only add `"use client"` when you need event handlers, hooks, or browser APIs                             |
| **isomorphic-dompurify**      | Works on both server (JSDOM) and browser — always use `src/lib/sanitize.ts`, not raw DOMPurify           |
| **Logging**                   | Use `logger.info/warn/error()` from `src/lib/logger.ts` — never `console.log` in production paths        |
| **RLS first**                 | Every new Supabase table must have RLS policies before shipping                                          |

---

## 🔧 Environment Variables

See `.env.example` for the full list. Critical vars:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_SANDBOX_MODE=   # "true" to skip real auth in local dev
```

---

## 🧪 Running the Project

```bash
# Install dependencies
pnpm install   # or: npm install

# Start dev server
pnpm dev       # http://localhost:3000

# Unit tests
pnpm test               # watch mode
pnpm test:ci            # single run + coverage report

# E2E tests
pnpm test:e2e

# Lint & type-check
pnpm lint
pnpm type-check
```

---

## 🤝 Agent Handoff Protocol

When you (an AI agent) finish a task on this codebase:

1. **Update `## ✅ What Has Been Built`** — tick off completed items or add new ones.
2. **Update `## 🚧 Known Gaps`** — remove gaps that were closed; add new ones discovered.
3. **Add a row to `## 📝 Agent Work Log`** describing what you changed and why.
4. **Update `docs/CONTRIBUTING.md`** — add an entry under `## Change Log & Contribution History` for **every change, even minor ones** (mandatory rule).
5. **Document any new architecture decisions** in `## 🏗️ Architecture Decisions & Gotchas` if you deviated from existing patterns.
6. Keep the `<!-- BEGIN:nextjs-agent-rules --> … <!-- END:nextjs-agent-rules -->` block at the top **intact** — it is auto-regenerated by `next dev`.

---

## 📝 Agent Work Log

> Most recent entries first.

| Date       | Agent       | Task Summary                                                      | Key Changes                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------- | ----------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-01 | Antigravity | Industry-standard 60-30-10 Porcelain/Obsidian + Violet theme      | Applied 60-30-10 color theory across all routes and components: 60% `#fafafc` (light) / `#09090b` (dark), 30% layered `#ffffff`/`#111115` surfaces + `.bg-grid-masked` hero architectural grid, 10% Electric Violet (`#7c3aed`/`#8b5cf6`) primary accent matching the official `#a78bfa` logo + restrained `amber-500` micro-accents.                                                                                                                                                   |
| 2026-12-01 | Antigravity | Matte obsidian dark mode, route transitions & scroll choreography | Updated dark mode to matte obsidian (`#09090b`, `#121215`, `zinc-*`) for crisp contrast with orange (`#f97316`) across `globals.css` and all routes; added `src/app/template.tsx` route sweep + transition across every page, `AppLayout` `AnimatePresence` + `Sidebar` spring `layoutId` nav pill, `src/components/landing/ScrollMotion.tsx` (`ScrollProgressBar`, `ScrollScaleSection`, `MaskedReveal`, `ScrollParallaxGlow`), and scroll-linked 3D `rotateX` tilt on `Hero3DStudio`. |
| 2026-12-01 | Antigravity | Warm dark mode, slide transitions, animations & human copy        | Switched dark mode from cool navy/slate (`#090d16`, `#0f172a`, `slate-*`) to warm obsidian/espresso (`#120d0a`, `#1b1410`, `stone-*`) matching orange/amber accents across `globals.css`, pages, and components; removed all green (`emerald-*`) UI badges/dots and AI-hype text; added Framer Motion slide transitions, tab `layoutId` spring indicators, progress animations, and scroll-reveal animations across landing components; humanized studio and simulator copy.            |
| 2026-11-23 | Antigravity | Refine minor UI/UX for clean & cohesive aesthetic                 | Standardized section badges as minimalist pills; harmonized button radiuses to `rounded-xl`; refined Bento showcase active contrast in light mode; removed stray pulse dot in simulator; flattened dashboard banner gradients; replaced error page gradients and raw emoji with clean SVG alert icon.                                                                                                                                                                                   |
| 2026-11-23 | Antigravity | Add new official brand logo across app & site                     | Added `public/logo.png`, `public/logo.jpg`, and `src/app/icon.png`; created `<Logo />` & `<LogoIcon />` component (`src/components/ui/logo.tsx`); integrated logo in navbar, footer, sidebar, login, signup, privacy, and terms pages.                                                                                                                                                                                                                                                  |
| 2026-11-23 | Antigravity | Enforce continuous docs tracking in CONTRIBUTING.md & AGENTS      | Added mandatory continuous change tracking policy and history log to `docs/CONTRIBUTING.md`; updated agent protocol in `AGENTS.md` to guarantee all changes (even minor) are documented concurrently.                                                                                                                                                                                                                                                                                   |
| 2026-11-03 | Antigravity | Clean up & humanize marketing landing page                        | Cleaned up `src/app/page.tsx`: removed gradients, emojis, 4-metric cards, comparison table, platform ticker, trust badges, green pulse dots; humanized all copy to be conversational and clean.                                                                                                                                                                                                                                                                                         |
| 2026-11-03 | Antigravity | Initial AGENTS.md context setup                                   | Populated AGENTS.md with full project context: repo layout, all built features, known gaps, architecture decisions, env vars, dev commands, and handoff protocol so future agents can continue from the right state                                                                                                                                                                                                                                                                     |
