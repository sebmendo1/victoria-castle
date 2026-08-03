# Victoria Castle Portfolio — Spec Index

Spec-Driven Development (SDD) for this project. **Specs are the source of truth.** Code in `src/` implements these documents; content in `src/content/site-content.ts` mirrors `01-content-spec.md`.

**Aesthetic reference:** [Figma — Portfolio 2026, node 769-64632](https://www.figma.com/design/aGVqt9L6HPYZE9eiVAUuOy/Portfolio-2026?node-id=769-64632&m=dev) (jib.design page) — opacity hierarchy, narrow column, lowercase labels, hairline lists, theme toggle.

**Content rule:** The Figma supplies the **visual system only**. Section order, case-study detail, experience bullets, and competency evidence follow Victoria's PMM narrative. When aesthetic and content conflict, content wins.

---

## Spec files

| File | Purpose |
|------|---------|
| [00-constitution.md](./00-constitution.md) | Purpose, audience, voice, content-first principle, theme toggle, non-goals |
| [01-content-spec.md](./01-content-spec.md) | Canonical copy, intro model, metric rehoming, content model deltas |
| [02-design-spec.md](./02-design-spec.md) | Minimal visual system: opacity tokens, typography, components, themes |
| [03-page-spec.md](./03-page-spec.md) | Page structure, section wireframes, field mappings, retired components |
| [06-information-architecture.md](./06-information-architecture.md) | Narrative arc, section inventory, Figma vs Victoria content |
| [07-responsive-spec.md](./07-responsive-spec.md) | Single-column layout at all breakpoints |
| [04-tasks.md](./04-tasks.md) | Implementation checklist (historical — v1) |
| [05-portfolio-skills.md](./05-portfolio-skills.md) | Cursor agent skills index for PMM portfolio work |

---

## Change protocol

1. Edit the relevant spec first.
2. If copy or data model changes, update `01-content-spec.md` then `src/content/site-content.ts`.
3. Update components to match `02-design-spec.md` and `03-page-spec.md`.
4. Run `npm run lint` and `npm run build`.

**Content-first check:** Before removing any user-facing fact for aesthetic reasons, document where it moves in `01-content-spec.md`.

Never let specs drift from shipped code without an explicit update pass.

---

## Code map (current → target)

| Spec section | Current code | Target (v2 aesthetic) |
|--------------|--------------|------------------------|
| Content | `src/content/site-content.ts` | Add `intro`, `footer`; drop `stats`, `hero`, `about` |
| Design tokens | `src/app/globals.css` | Opacity tokens, light/dark, retire accent-blue |
| Page assembly | `src/app/page.tsx` | Header → Intro → Work → Experience → Skills → Contact |
| Sections | `src/components/*.tsx` | Header, Intro; restyle lists; retire Nav, Hero, About, Stats |
| Machine-readable | `src/lib/person-schema.ts`, `llms.txt` | Unchanged structure |
| SEO | `layout.tsx`, sitemap, robots, OG | OG restyle only |

Implementation of target code is a **separate pass** after specs are approved.
