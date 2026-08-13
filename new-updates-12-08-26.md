# Updates — 12-08-26

Log of requested updates. Add new items under "Pending". I'll execute them once you give the go-ahead, then move them to "Done".

## Pending

-

## Done

- **Fix scrollbar appearing on header when language switcher dropdown opens.**
  Root cause: the `LanguageSwitcher` dropdown was a plain absolutely-positioned `<div>` inside a header wrapper with `overflow-auto` — when it opened and extended past the row, the CSS `overflow-x`/`overflow-y` coupling rule forced `overflow-y` to `auto` too, clipping/scrolling the panel. Fixed by portaling the dropdown to `document.body` via `createPortal`, positioned with `getBoundingClientRect()` off the trigger button ([LanguageSwitcher.tsx](src/components/molecules/LanguageSwitcher.tsx)). `navbar.tsx`'s `overflow-auto` left as-is since it's no longer involved.

- **Add two floating badges on the hero image.**
  Added "Available for work" (green pulsing dot, top-right) and "Engineer" (sparkle icon, bottom-left) floating pills on the hero image ([page.tsx](src/app/[locale]/page.tsx)).

- **Fix broken trusted-logos image references after logo swap.**
  Updated `src` paths to `/trusted companies/nextise.png` and `/trusted companies/Logo Kodschul.png`.
  Note: the 4 untracked `hero-nobg*` images were repurposed as placeholder screenshots for the Featured Projects cards (see below) — swap for real project screenshots when available.

- **Restructure "About Me" section.**
  "About Me" label restyled to the "Hello, I'm" eyebrow format; kept "AI Engineer & Full Stack Developer" subtitle; added new bio paragraph; existing "Passionate about technological innovation..." paragraph moved below it. Skills Grid cards left untouched.

- **Add brand icons to the Tools & Technology pills.**
  Added via `react-icons` (`react-icons/si` for most, `react-icons/fa` for AWS since `simple-icons` has no AWS mark).

- **Restructure "What I Do" section.**
  "What I Do" eyebrow label added; heading changed to "My Services" with a "View My Services" button beside it linking to a new `/services` page; services now render as full-width stacked rows instead of a card grid. New `/services` page created listing all 5 services.

- **Restructure "Featured Projects" section.**
  Added "Portfolio" eyebrow label. New project cards: image on top with category (top-left) and role (top-right) badges, description below, non-clickable tool pills, whole card links to a project detail page. Created a shared `src/lib/projects-data.ts` data file, a reusable `ProjectCard` component, a `/projects/[slug]` detail route (statically generated for all 4 projects), and wired real content into the previously-empty `/projects` listing page. "View All Projects" button moved below the grid.

- **Convert "Client Reviews" / Testimonials section to a swiper/carousel.**
  Implemented with Embla Carousel (`embla-carousel-react`) — prev/next arrow buttons plus dot navigation, in a new `TestimonialsCarousel` component.

- **Redesign "Let's Connect" contact CTA section.**
  Matches the reference screenshot: two-sided eyebrow line around "Let's Connect", new headline "Ready to Get Started?", shorter subtitle, calendar icon on the button, and a new trust-indicator row (Response within 24h / NDA available / Remote worldwide).

Verified: `tsc --noEmit`, `npm run lint`, and `npm run build` all pass clean; visually checked all changed sections plus the language-dropdown fix, project detail page, and services page via a headless-browser screenshot pass — no console errors.
