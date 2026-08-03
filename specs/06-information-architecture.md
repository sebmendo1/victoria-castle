# Information Architecture — Victoria Castle Portfolio

How the site is structured, why sections appear in this order, and how the [Figma aesthetic reference](https://www.figma.com/design/aGVqt9L6HPYZE9eiVAUuOy/Portfolio-2026?node-id=769-64632&m=dev) applies without overriding Victoria's content.

---

## Design principle

**Content first, aesthetic second.** The Figma file (jib.design page) supplies typography, spacing, opacity hierarchy, and list patterns — not section inventory. Where the reference would drop PMM proof (stats strip, case-study detail, experience bullets, evidence strings), Victoria's substance stays and gets restyled.

---

## Site type

**Single-page marketing portfolio** — one URL, linear scroll, utility routes only (`/llms.txt`, `/robots.txt`, `/sitemap.xml`).

Victoria is positioned as a **Product Marketing Associate** candidate for tech. Three questions under 30 seconds:

1. Who is she and what does she do?
2. What proof does she have?
3. How do I reach her?

---

## Narrative arc (scroll order)

```
Identity → Proof → Credentials → Contact
```

| # | Section | Role in narrative | Figma parallel |
|---|---------|-------------------|----------------|
| 1 | **Header** | Floating icon pill nav + theme toggle | tilljanek.com nav pill |
| 2 | **Intro** | Greeting, portrait, positioning prose | Bio paragraphs |
| 3 | **Selected Work** | Case-study proof (Problem/Approach/Result) | `selected work` |
| 4 | **Experience** | Full timeline + achievement bullets | `experiences` |
| 5 | **Skills** | Competencies + evidence, then toolkit | `services` + `stack` |
| 6 | **Contact + footer** | Links + location/version | `contact` + footer meta |

### Retired layers

| Removed | Reason | Where content went |
|---------|--------|-------------------|
| **Stats strip** | Not in Figma aesthetic; redundant with prose | Intro + Selected Work + Experience + Skills |
| **About section** | Merged into intro for one voice block | `intro.paragraphs[]` |
| **Sticky text nav + hamburger** | Replaced by floating icon pill | Icon pill with scroll-spy; skip link to `#work` retained |
| **Education & Honors** | GPA, Latin honors, and student societies read early-career and undercut the operator positioning | Nowhere — dropped from page, JSON-LD, and `/llms.txt`; copy archived in 01-content-spec.md |

### Why Selected Work precedes Experience

Curated narrative (problem → approach → result) before chronological list — same instinct as jib's work-before-jobs, but Victoria keeps **bullets under each role** because they are her measurable proof.

---

## Section inventory

| Section ID | Component | In header nav? | Heading |
|------------|-----------|----------------|---------|
| `#top` | `Intro.tsx` | intro icon | h1 (greeting) |
| `#work` | `SelectedWork.tsx` | work icon | h2 `selected work` |
| `#experience` | `Experience.tsx` | experience icon | h2 `experience` |
| `#skills` | `Skills.tsx` | — | h2 `skills` / `toolkit` |
| `#contact` | `Contact.tsx` | contact icon | h2 `contact` |

Floating icon pill nav (tilljanek.com pattern): fixed, centered, 4 icon links + theme toggle, scroll-spy active indicator. Skip link targets `#work` for keyboard users.

---

## Content layers

```
specs/01-content-spec.md  →  site-content.ts  →  React UI
                                              ↘  JSON-LD, llms.txt
```

No copy in images. OG duplicates text that exists in the DOM.

---

## Navigation model

**Pattern:** Fixed floating icon pill (4 section icons + theme toggle) + linear scroll. Scroll-spy highlights active section.

| Mechanism | Purpose |
|-----------|---------|
| Icon pill nav | Jump to intro, work, experience, contact |
| Scroll-spy | Active indicator tracks visible section |
| Scroll | Primary wayfinding for skills/education |
| Skip link | `#work` for keyboard/a11y |
| Underlined links | Inline (intro) and contact list |
| Theme toggle | 5th item in pill; light default, dark optional, persisted |

---

## Visual hierarchy (aesthetic from Figma)

1. **One typeface** — Seb Sans; hierarchy via opacity, not size jumps
2. **Narrow column** — ~400px reading measure, centered
3. **No accent color** — primary / muted / tertiary opacity only
4. **No cards or pills** — hairline dividers and plain lists
5. **Small portrait** — in intro, not hero-scale split layout
6. **Two themes** — light default, dark via toggle

---

## Audience reading paths

| Reader | Likely path |
|--------|-------------|
| Recruiter (10 s) | Intro → Contact |
| Hiring manager (60 s) | Intro → Selected Work → Experience (Daltile) |
| PMM interviewer (3 min) | Full scroll + Skills evidence |
| ATS / LLM | JSON-LD + `/llms.txt` + DOM text |

---

## Explicit exclusions (IA)

- No `/work/[slug]` case study pages (v1) — case detail opens in a modal instead, so there is no routed URL per case study and no deep link into one
- No blog, tags, or filters
- No stats section (metrics in prose)
- No contact form (mailto / tel / LinkedIn only)
- No pixel-perfect jib section list — aesthetic only
