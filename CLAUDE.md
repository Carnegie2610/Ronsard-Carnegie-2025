# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site for DJOUMESSI Ronsard Carnegie, built with Next.js 15 (App Router), React 19, and Tailwind CSS v4.

## Commands

```bash
npm run dev      # start dev server with Turbopack (http://localhost:3000)
npm run build    # production build
npm run start    # run the production build
npm run lint     # next lint (ESLint 9 flat config)
```

There is no test suite configured in this repo.

Note: `next.config.mjs` sets `typescript: { ignoreBuildErrors: true }`, so `npm run build` will succeed even with type errors — don't rely on a successful build as proof of type-correctness; check `tsc`/editor diagnostics separately when it matters.

## Architecture

### Routing & i18n
- Uses `next-intl` with the App Router. All pages live under `src/app/[locale]/` (`about`, `articles`, `contact`, `education`, `projects`, plus the root `page.tsx`). `src/app/page.tsx` is a root-level artifact from `create-next-app`; the real entry point is `src/app/[locale]/page.tsx`.
- `src/i18n/routing.ts` defines supported locales (`en`, `de`, default `en`) and the `pathnames` map (currently all commented out except `/`, so localized path aliases like `/ueber-mich` for `/about` are not active).
- `src/middleware.ts` first short-circuits static asset/API requests, then runs the `next-intl` middleware (`localePrefix: 'as-needed'`, `localeDetection: false`). It has an unused `protectedRoutes` stub with no actual auth check wired in.
- `src/i18n/request.ts` resolves the active locale (param → cookie → default) and manually loads message JSON per namespace from `messages/{locale}/{namespace}.json`. **When adding a new namespace, register it in the `namespaces` array here** — files existing in `messages/` are not picked up automatically. Currently only `projects`, `footer`, `navbar` are active; `about`, `articles`, `education`, `contact` namespaces are commented out even though matching pages exist.
- Translation files live in `messages/{locale}/*.json`, one file per namespace/content area.

### Blog (articles)
- Each post is a Markdown file in `content/articles/`; the filename is the slug (`/articles/{slug}`). Required frontmatter: `title`, `excerpt`, `date` (`YYYY-MM-DD`), `tag`. Optional `draft: true` shows the post in dev only.
- `src/lib/articles.ts` loads and sorts posts and computes read time (server-only, uses `fs`). `ArticleBody` renders the Markdown.
- The home page shows the two newest posts. Posts are English-only; there are no per-locale versions.

### Components — Atomic Design
`src/components/` is organized by atomic design tier:
- `atoms/` — smallest building blocks (e.g. `navItem.tsx`, `footerItems.tsx`)
- `molecules/` — composed pieces (`navbar.tsx`, `Footer.tsx`, `LanguageSwitcher.tsx`, `themeSwitcher.tsx`)
- `organisms/` — larger page sections (currently empty; use for full section-level composites as they're built)
- `ui/` — shadcn/ui primitives only (`button.tsx`, `dropdown-menu.tsx`); managed via `components.json` (style `new-york`, base color `zinc`, icon library `lucide`)

Path alias `@/*` maps to `src/*` (see `tsconfig.json`); shadcn aliases (`@/components`, `@/lib`, `@/components/ui`, `@/lib/utils`) are configured in `components.json`.

### Layout & theming
- `src/app/[locale]/layout.tsx` wraps every page with `ThemeProvider` (`next-themes`, class strategy, system default) and `NextIntlClientProvider`, and renders the shared `Navbar`/`Footer` around a centered glass-panel content shell (`max-w-[1400px]`, blurred translucent background, rounded corners).
- Fonts: `Acme` for headings (`font-heading`) and `Sora` for body text (`font-body`), wired through `@theme inline` in `src/app/globals.css`.
- `cn()` in `src/lib/utils.ts` (clsx + tailwind-merge) is the standard way to merge/condition Tailwind classes.

### Styling conventions (from project skill docs in `.skills/`)
- Mobile-first Tailwind: write unprefixed classes for mobile, add `md:`/`lg:` for larger screens.
- Use `h-dvh` instead of `h-screen` for full-height sections.
- Use fluid typography (`clamp(...)`) over stepped breakpoint font sizes where practical.
- Wrap hover-only effects with `motion-safe:`/`@media (hover: hover)` awareness; respect `prefers-reduced-motion`.
- Prefer logical Tailwind properties (`ps-`/`pe-`/`me-`/`ms-`) over physical ones (`pl-`/`pr-`) since the app is multilingual.
- Standard page container: `max-w-7xl mx-auto px-4`.

## Deployment / build troubleshooting (from `.skills/DEPLOYER.md`)
- If a build fails on a missing module referenced from `next.config.mjs`, check for stale wrapper/plugin imports that aren't in `package.json` and remove them if unused.
- For dependency conflicts: remove `node_modules` and `package-lock.json`, then `npm install` before retrying the build.
- Never ship code that fails `npm run build` locally. If using Turbopack in dev, periodically verify a plain `next build` (Webpack) also succeeds.
