# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal portfolio site built with Next.js (App Router), React 19, and Tailwind CSS 4. Package manager is pnpm.

## Commands

```bash
pnpm dev      # start dev server (http://localhost:3000)
pnpm build    # production build
pnpm start    # run production build
pnpm test     # run the Vitest suite
```

There is no lint script or CI configured in this repo. The only test suite (Vitest) covers `resolveExperienceMode` — see [app/lib/experience-mode.ts](app/lib/experience-mode.ts).

## Architecture

- The site is being rebuilt into two parallel presentations — see [CONTEXT.md](CONTEXT.md) and [docs/adr/](docs/adr/) for the **3D Experience** / **2D Fallback** glossary and the architectural decisions behind the split. [app/page.tsx](app/page.tsx) renders [ExperienceRoot.tsx](app/components/ExperienceRoot.tsx), a client component that calls the `useExperienceMode()` hook ([app/hooks/useExperienceMode.ts](app/hooks/useExperienceMode.ts)) to resolve `"3d"` or `"2d"` (via `resolveExperienceMode` in [app/lib/experience-mode.ts](app/lib/experience-mode.ts)) and renders either the 3D Experience tree or the 2D Fallback's section stack accordingly.
- The 3D Experience ([ThreeDExperience.tsx](app/components/ThreeDExperience.tsx), dynamically imported with `ssr: false` so its bundle never reaches 2D Fallback visitors) is a Canvas with drei's `ScrollControls` driving [CameraRig.tsx](app/three/CameraRig.tsx) through a fixed sequence of Scenes positioned via [sceneLayout.ts](app/three/sceneLayout.ts) — the durable module holding scene count/depth/arrival-offset math that all Scene and camera code depends on (never depend on a specific Scene file for this math, since Scene content is expected to change). Each Scene (see [app/three/scenes/HeroScene.tsx](app/three/scenes/HeroScene.tsx) for the first) pairs procedurally-generated geometry with a `<Scroll html>` DOM-content component faded in/out via [useScrollFade.ts](app/three/useScrollFade.ts) — this is the one deliberate exception to framer-motion being the sole animation library (see ADR-0002), since framer-motion's `useInView` can't observe drei's virtual scroll offset. Reuse `useScrollFade` for new Scenes rather than reaching for framer-motion or a third mechanism inside the 3D Experience.
- The 2D Fallback's section stack is Hero → Skills → TechnicalSkills → Projects → Experience → Testimonials → Contact, rendered inside `ExperienceRoot`. Sections are commented out with `{/* ... */}` rather than deleted when disabled (see `ProjectsSection`/`TestimonialsSection`).
- All section components live flat in [app/components/](app/components/), one file per section, and are all client components (`"use client"`). There is no shared layout/UI component library — each section owns its own markup and styling.
- Scroll-triggered animations in the 2D Fallback follow one consistent pattern: `useRef` + framer-motion's `useInView` (`margin: "-50px", amount: 0.2`) gates an `animate={isInView ? {...} : {}}` transition on a `motion.div`. Follow this pattern for new 2D Fallback sections; the 3D Experience's Scenes use `useScrollFade` instead (see above).
- Contact form flow: [ContactSection.tsx](app/components/ContactSection.tsx) POSTs `{ email, message }` to [app/api/send/route.ts](app/api/send/route.ts), a Next.js Route Handler that sends an email via the `resend` package using `RESEND_API_KEY` (set in `.env.local`, gitignored). There is no database — this is the only server-side logic in the app.
- Styling is Tailwind CSS 4 using the `@theme inline` syntax in [app/globals.css](app/globals.css) (no `tailwind.config.js`). Design tokens (background/foreground/primary/secondary/muted/card colors, font families) are defined as CSS custom properties in `:root` and mapped into Tailwind theme vars there. Custom utility classes for the site's visual identity (glow effects, glass morphism, gradient text, float/pulse/scroll animations) are hand-written in this file rather than via Tailwind plugins — reuse them instead of redefining similar effects inline.
- Path alias `@/*` maps to the repo root (see [tsconfig.json](tsconfig.json)).

## Agent skills

### Issue tracker

Issues live in [GitHub Issues](https://github.com/ThoaDuong/gsap-portfolio/issues). See [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).

### Triage labels

Five canonical labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See [docs/agents/triage-labels.md](docs/agents/triage-labels.md).

### Domain docs

Single-context layout: [CONTEXT.md](CONTEXT.md) + [docs/adr/](docs/adr/). See [docs/agents/domain.md](docs/agents/domain.md).
