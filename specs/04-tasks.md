# Implementation Tasks — Victoria Castle Portfolio Site

Ordered checklist. Each task maps to a spec file and a code artifact.

---

## Phase 1: Specs (complete before coding)

- [x] **T1** — Write `specs/00-constitution.md` (purpose, audience, tone, non-goals)
- [x] **T2** — Write `specs/01-content-spec.md` (all resume content + PMM reframing)
- [x] **T3** — Write `specs/02-design-spec.md` (colors, typography, components, motion)
- [x] **T4** — Write `specs/03-page-spec.md` (section wireframes)
- [x] **T5** — Write `specs/04-tasks.md` (this file)

## Phase 2: Foundation

- [ ] **T6** — Extend `@theme` tokens in `src/app/globals.css` per design spec
- [ ] **T7** — Create `src/content/site-content.ts` with typed data mirroring content spec
- [ ] **T8** — Update `src/app/layout.tsx` metadata (title, description, keywords)
- [ ] **T9** — Add `src/app/sitemap.ts`
- [ ] **T10** — Add `src/app/robots.ts`
- [ ] **T11** — Add `src/app/opengraph-image.tsx`

## Phase 3: Components

- [ ] **T12** — Build `src/components/Nav.tsx` (sticky, anchor links, mobile menu)
- [ ] **T13** — Build `src/components/Hero.tsx` (name, headline, CTAs)
- [ ] **T14** — Build `src/components/About.tsx` (summary, highlight badges)
- [ ] **T15** — Build `src/components/Experience.tsx` (timeline cards)
- [ ] **T16** — Build `src/components/Skills.tsx` (grouped skill pills)
- [x] **T17** — ~~Build `src/components/EducationHonors.tsx`~~ — cut; education excluded by positioning decision (see 01-content-spec.md)
- [ ] **T18** — Build `src/components/Contact.tsx` (links, footer, copyright)

## Phase 4: Assembly & Verification

- [ ] **T19** — Compose all sections in `src/app/page.tsx`
- [ ] **T20** — Run `npm run lint` — fix any issues
- [ ] **T21** — Run `npm run build` — confirm zero errors
- [ ] **T22** — Spot-check responsive layout in browser

---

## Traceability

| Task | Spec reference | Code artifact |
|------|---------------|---------------|
| T6 | 02-design-spec § Color Palette | `globals.css` |
| T7 | 01-content-spec (all sections) | `site-content.ts` |
| T8–T11 | 03-page-spec § Metadata/SEO | `layout.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` |
| T12–T18 | 03-page-spec § each section | `src/components/*.tsx` |
| T19 | 03-page-spec § Page Structure | `page.tsx` |
