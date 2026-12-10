# Contributing to CreatorFlow AI

> Thank you for taking the time to contribute! Please read this guide before opening a PR.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Workflow](#development-workflow)
3. [Documentation & Change Tracking Rule](#documentation--change-tracking-rule)
4. [Code Standards](#code-standards)
5. [Testing Requirements](#testing-requirements)
6. [PR Process](#pr-process)
7. [Commit Messages](#commit-messages)
8. [Change Log & Contribution History](#change-log--contribution-history)

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/your-org/creatorflow-ai.git
cd creatorflow-ai

# Install dependencies
npm install --legacy-peer-deps

# Copy env template and fill in your values
cp .env.example .env.local

# Start development server
npm run dev
```

The app runs in **sandbox/demo mode** without any real API keys — all generations use high-quality fallback content. Set `GEMINI_API_KEY` in `.env.local` to enable real AI generation.

---

## Development Workflow

### Branching

```
main          → Production-ready, protected. Requires PR + review.
dev           → Integration branch. All feature PRs target here.
feat/<name>   → Feature branches (e.g. feat/command-palette)
fix/<name>    → Bug/hotfix branches (e.g. fix/calendar-timezone)
```

### Making Changes

1. Branch from `dev`:

   ```bash
   git checkout dev && git pull
   git checkout -b feat/your-feature
   ```

2. Make your changes following the [Code Standards](#code-standards) below.

3. Add/update tests:

   ```bash
   npm run test:watch           # unit tests in watch mode
   npm run test:e2e:ui          # E2E with Playwright UI
   ```

4. Ensure CI passes locally:

   ```bash
   npm run lint && npm run type-check && npm run test:ci
   ```

5. Open a PR targeting `dev`.

---

## Documentation & Change Tracking Rule

> ⚠️ **MANDATORY FOR ALL CONTRIBUTORS & AI AGENTS:**
> **Every single change — whether a new feature, bug fix, UI tweak, text copy adjustment, or minor cleanup — MUST be documented immediately in this file (`docs/CONTRIBUTING.md`) under [Change Log & Contribution History](#change-log--contribution-history).**

### Why this rule exists:

- Keeps a transparent, human-readable record of how the project evolves across different sessions, contributors, and AI agents.
- Ensures zero context loss between agent handoffs or developer shifts.
- Eliminates mystery regressions by mapping every commit/PR directly to an entry in the log.

### What to record for every change:

1. **Date & Author / Agent**
2. **Scope / File(s) affected**
3. **Exact summary of what was added, modified, or removed**
4. **Reason / context for the change**

_AI Agents must also update `AGENTS.md` (Agent Work Log) concurrently._

---

## Documentation & Change Tracking Rule

> ⚠️ **MANDATORY FOR ALL CONTRIBUTORS & AI AGENTS:**
> **Every single change — whether a new feature, bug fix, UI tweak, text copy adjustment, or minor cleanup — MUST be documented immediately in this file (`docs/CONTRIBUTING.md`) under [Change Log & Contribution History](#change-log--contribution-history).**

### Why this rule exists:

- Keeps a transparent, human-readable record of how the project evolves across different sessions, contributors, and AI agents.
- Ensures zero context loss between agent handoffs or developer shifts.
- Eliminates mystery regressions by mapping every commit/PR directly to an entry in the log.

### What to record for every change:

1. **Date & Author / Agent**
2. **Scope / File(s) affected**
3. **Exact summary of what was added, modified, or removed**
4. **Reason / context for the change**

_AI Agents must also update `AGENTS.md` (Agent Work Log) concurrently._

---

## Code Standards

### TypeScript

- **Strict mode** — no `any` types; use `unknown` and narrow safely.
- Prefer `const` assertions over loose types where possible.
- Export types from `@/types/database.ts` for shared domain types.

### File Structure

```
src/
├── app/            → Next.js App Router pages and API routes
│   └── api/        → Route handlers (one file per route)
├── components/
│   ├── ui/         → Primitive components (Button, Card, Input, etc.)
│   ├── layout/     → Sidebar, Navbar, wrappers
│   └── <feature>/  → Feature-specific components
├── lib/
│   ├── ai/         → AI generation and rewrite logic
│   ├── data/       → Data access layer (Supabase queries)
│   └── utils.ts    → Shared utilities
├── context/        → React context providers
├── types/          → TypeScript types and Zod schemas
└── __tests__/      → Unit tests (mirrors src/lib/ structure)
e2e/                → Playwright E2E tests
```

### Styling

- Use the **glassmorphism design system** from `globals.css` (`.glass-panel`, `.glow-subtle`, etc.)
- Add Tailwind utility classes; avoid inline `style` props.
- Use `cn()` from `@/lib/utils` for conditional class merging.
- Do not add ad-hoc colours — use the CSS custom properties from `:root`.

### API Routes

- Always validate input with **Zod** schemas.
- Always apply **rate limiting** via `@/lib/rate-limit`.
- Always use **logger** from `@/lib/logger` instead of `console.log`.
- Return structured `{ success, data }` on success, `{ error, details? }` on failure.

---

## Testing Requirements

| Layer             | Tool                            | Coverage Gate                     |
| ----------------- | ------------------------------- | --------------------------------- |
| Unit              | Vitest + Testing Library        | ≥ 80% on `src/lib/`               |
| Integration       | Vitest + MSW                    | API route mocking                 |
| E2E               | Playwright                      | Auth, generate, library, calendar |
| Visual Regression | _Planned (Phase 1.3 Chromatic)_ | —                                 |

Every new `src/lib/` file **must** have a corresponding test in `src/__tests__/lib/`.

Run all tests:

```bash
npm run test:ci       # unit + coverage
npm run test:e2e      # E2E
```

---

## PR Process

1. **Title format:** `feat: add command palette` / `fix: calendar timezone bug` / `chore: update deps`
2. **Link the GitHub Issue** in the PR description.
3. **Screenshots/videos** required for UI changes.
4. **CI must pass** — all jobs green before merge.
5. **One approval** required from a maintainer.
6. Squash merge into `dev`; merge commits into `main` for releases.

---

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat:     New feature
fix:      Bug fix
chore:    Maintenance (deps, config)
docs:     Documentation only
test:     Adding or updating tests
refactor: Code restructuring without behaviour change
style:    Formatting only
perf:     Performance improvements
ci:       CI/CD configuration
```

Examples:

```
feat: add token-bucket rate limiting to AI routes
fix: resolve calendar timezone offset on DST change
chore: upgrade lucide-react to v1.48
test: add unit tests for rate-limit utility
```

---

## Change Log & Contribution History

> All historical and ongoing contributions are tracked here chronologically (newest entries first). Every contributor or agent must add a row before finalizing their work.

| Date       | Contributor / Agent | Scope / Target                                                                                                                                                                                                                                                                                                                | Summary of Changes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Reason / Impact                                                                                                                          |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-10 | Antigravity (AI)    | React Bits Motion & 3D Photo Tunnel (`src/components/landing/ReactBits.tsx`, `src/components/landing/StudioVisuals.tsx`, `src/app/globals.css`, `src/app/page.tsx`) | Added React Bits-style `BlurText`, `ShinyText`, and `Magnet` interactive components plus `@keyframes shiny-sweep`; wired `PhotoTunnel` with 5 content-creation/learning photos and applied `BlurText` + `Magnet` + `ShinyText` to Hero. | Deliver tactile magnetic & typographic polish inspired by React Bits alongside the 3D photo tunnel. |
| 2026-12-01 | Antigravity (AI)    | Creative Visuals, Bespoke Motion & Streamlined Landing (`src/components/landing/StudioVisuals.tsx`, `src/components/landing/ScrollMotion.tsx`, `src/components/landing/Bento3DShowcase.tsx`, `src/app/page.tsx`) | Created bespoke animated SVG & parallax studio visuals (`HeroStudioVisual`, `VoiceWaveVisual`, `StoryboardVisual`) with curtain-wipe reveals (`CurtainImageReveal`), scroll-drawn SVG wave (`ScrollDrawnWave`), and parallax drift (`ParallaxFloat`); eliminated repetitive landing sections and trimmed copy down to 4 focused visual-first sections. | Deliver higher visual creativity with custom from-scratch animations while cutting repetitive text walls. |
| 2026-12-01 | Antigravity (AI)    | Motion Polish & AI-Slop Cleanup (`src/components/landing/ScrollMotion.tsx`, `src/app/page.tsx`, `src/app/generate/`, `src/app/content-dna/`, `src/app/dashboard/`, `src/app/login/`, `src/app/signup/`, `src/app/settings/`, `src/components/generator/rewrite-modal.tsx`, `src/components/library/content-editor-modal.tsx`) | Added cursor-tracking `SpotlightCard`, 3D `rotateX` scroll-perspective tilt in `ScrollScaleSection`, animated hero scroll cue, and `whileHover` script block micro-interactions; replaced remaining AI-slop labels across workspace pages (`Draft Studio`, `Learn My Writing Style`, `Rewrite Draft`, `Your Voice Profile`).                                                                                                                                                                                                       | Deliver richer tactile motion across landing & workspace while keeping all copy natural, grounded, and human.                            |
| 2026-12-01 | Antigravity (AI)    | Industry-Standard Color System (`src/app/globals.css`, `src/app/`, `src/components/`)                                                                                                                                                                                                                                         | Replaced ad-hoc beige/orange tokens with a cohesive 60-30-10 color theory palette: 60% neutral Porcelain (`#fafafc`) / Studio Carbon (`#09090b`), 30% layered Slate/Zinc surfaces + `.bg-grid-masked` architectural grid depth, and 10% Electric Violet (`#7c3aed` / `#8b5cf6`) brand accent harmonized with the official `#a78bfa` logo (plus restrained `amber-500` micro-accents for warnings & ratings).                                                                                                                       | Establish an industry-standard, balanced SaaS palette that feels rich and architectural without excess or visual fatigue.                |
| 2026-12-01 | Antigravity (AI)    | UI/UX Pro Max Polish (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/calendar/`, `src/app/generate/`, `src/app/content-dna/`, `src/app/library/`, `src/app/settings/`, `src/app/login/`, `src/app/signup/`, `src/components/ui/`)                                                                                         | Wrapped app root in `<MotionConfig reducedMotion="user">` for OS motion accessibility; removed all remaining `bg-gradient-*` classes and redundant auth blur orbs; normalized navbar height to `h-16`; made 7-column calendar horizontally scrollable on mobile (`min-w-[640px]`); added `cursor-pointer`, `aria-expanded`, and unified `orange-600` focus/active states on `Button`, `Tabs`, `Modal`, and FAQ accordions.                                                                                                         | Ensure full accessibility, mobile responsiveness, consistent orange/obsidian visual tokens, and zero unnecessary gradients.              |
| 2026-12-01 | Antigravity (AI)    | Theme, Page Transitions & Scroll Motion (`src/app/template.tsx`, `src/components/landing/ScrollMotion.tsx`, `src/app/`, `src/components/`)                                                                                                                                                                                    | Upgraded dark mode to matte obsidian/carbon (`#09090b`, `#121215`, `zinc-*`) so orange/amber accents pop cleanly; added global Next.js App Router page transitions (`src/app/template.tsx` + `AppLayout` `AnimatePresence` + `Sidebar` `layoutId` spring nav pill); built scroll progress bar, scroll-linked 3D perspective studio tilt (`Hero3DStudio`), scroll-reactive scaling sections (`ScrollScaleSection`), masked typography reveals (`MaskedReveal`), parallax orange glow, and directional blur+scale slide transitions. | Deliver high-contrast matte dark mode matching orange accents plus fluid page-to-page and scroll-choreographed animations.               |
| 2026-12-01 | Antigravity (AI)    | Theme, Animations & Copy (`src/app/globals.css`, `src/app/`, `src/components/landing/`, `src/components/ui/`)                                                                                                                                                                                                                 | Replaced cold navy/slate dark mode backgrounds (`#090d16`, `#0f172a`, `slate-*`) with warm obsidian/espresso palette (`#120d0a`, `#1b1410`, `stone-*`) tailored to the orange/amber secondary color; removed all green (`emerald-*`) UI badges/dots and robotic AI labels; added slide transitions and scroll-reveal Framer Motion animations across Hero3DStudio, InteractiveWorkflowSimulator, Bento3DShowcase, Testimonials3D, and landing sections; humanized all landing and studio copy.                                     | Unify dark mode visually with warm amber/orange accents, deliver fluid slide transitions, and establish an authentic creator-first tone. |
| 2026-11-23 | Antigravity (AI)    | UI / UX (`src/app/`, `src/components/ui/button.tsx`, `src/components/landing/`)                                                                                                                                                                                                                                               | Polished UI/UX for a clean, cohesive look: unified landing section badges into minimalist pills; harmonized button border radiuses to `rounded-xl`; fixed Bento showcase active card contrast in light mode; removed pulsing green dot in simulator; flattened dashboard banner gradients; replaced error page gradient & raw emoji with crisp SVG alert icon.                                                                                                                                                                     | Deliver an ultra-clean, consistent, modern SaaS design system with zero visual clutter.                                                  |
| 2026-11-23 | Antigravity (AI)    | Branding & UI (`src/components/ui/logo.tsx`, `public/logo.png`, `src/app/`, `src/components/layout/sidebar.tsx`)                                                                                                                                                                                                              | Integrated new official brand logo (phone frame with dynamic lavender flow mark): added `/public/logo.png`, `/public/logo.jpg`, and `/src/app/icon.png`; created unified `<Logo />` & `<LogoIcon />` components; updated Navbar, Footer, Sidebar, Login, Signup, Privacy, and Terms pages.                                                                                                                                                                                                                                         | Establish cohesive, distinctive visual identity across entire platform.                                                                  |
| 2026-11-23 | Antigravity (AI)    | `docs/CONTRIBUTING.md`, `AGENTS.md`                                                                                                                                                                                                                                                                                           | Established strict mandatory documentation rule: all changes (even minor ones) must be recorded concurrently in `docs/CONTRIBUTING.md` and `AGENTS.md`.                                                                                                                                                                                                                                                                                                                                                                            | Maintain seamless continuity and zero context loss across all contributors and AI agents.                                                |
| 2026-11-03 | Antigravity (AI)    | `src/app/page.tsx`                                                                                                                                                                                                                                                                                                            | Cleaned up marketing landing page: removed all gradients, emojis, 4-card metric section, comparison table section, platform ticker section, trust badges, and green status dots. Humanized copy across headers, CTA, and FAQ.                                                                                                                                                                                                                                                                                                      | Shift landing page aesthetic to an uncluttered, distraction-free, and natural conversational tone to boost conversion and user focus.    |
| 2026-11-03 | Antigravity (AI)    | `AGENTS.md`                                                                                                                                                                                                                                                                                                                   | Populated full agent context file including project identity, architecture gotchas, directory tree, testing commands, known gaps, and handoff protocols.                                                                                                                                                                                                                                                                                                                                                                           | Provide incoming AI agents with complete architecture and operational ground truth.                                                      |
| 2026-10-13 | Team                | Core Application                                                                                                                                                                                                                                                                                                              | Shipped v0.1.0 MVP: AI generator, Content DNA, Library, Calendar, Supabase Auth + RLS, and initial testing setup.                                                                                                                                                                                                                                                                                                                                                                                                                  | Initial project release.                                                                                                                 |

---

> See [ROADMAP.md](./ROADMAP.md) for upcoming features and [docs/openapi.yaml](./openapi.yaml) for the API specification.
