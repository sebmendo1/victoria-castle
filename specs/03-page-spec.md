# Page Spec — Victoria Castle Portfolio Site

Section-by-section specification for the single-page site. Content from [01-content-spec.md](./01-content-spec.md). Visual system from [02-design-spec.md](./02-design-spec.md). Responsive behavior from [07-responsive-spec.md](./07-responsive-spec.md).

**Principle:** Section order follows Victoria's PMM narrative. The Figma reference supplies aesthetic only — see [06-information-architecture.md](./06-information-architecture.md).

---

## Page structure (top → bottom)

```
[Skip to content]              sr-only → #work on focus
[Header]                       Header.tsx        floating icon pill nav + theme toggle
<main class="column">
  [Intro]                      Intro.tsx         #top
  [Selected Work]              SelectedWork.tsx  #work
  [Experience]                 Experience.tsx    #experience
  [Skills]                     Skills.tsx        #skills
  [Contact]                    Contact.tsx       #contact
  [Footer meta]                (in Contact or FooterMeta.tsx)
</main>
```

**Retired sections (implementation pass):** `Stats.tsx`, `About.tsx` (content absorbed into Intro), sticky `Nav.tsx` with hamburger, `EducationHonors.tsx` (see the positioning decision in [01-content-spec.md](./01-content-spec.md)).

**Assembly:** `src/app/page.tsx` — one centered column wrapper.

---

## Global chrome

### Root layout (`layout.tsx`)

| Export | Value |
|--------|-------|
| `viewport` | `device-width`, `initialScale: 1`, `viewportFit: cover` |
| `metadata.title` | Victoria Castle — Product Marketing |
| `metadata.description` | First-person intro + tech PMM positioning |
| `metadata.canonical` | https://victoriacastle.com |
| Font | Seb Sans variable via `--font-seb-sans` |
| Theme script | Inline blocking script: read `localStorage`, apply `.dark` on `<html>` before paint |
| Body | `min-h-full flex flex-col bg-background text-fg-muted font-sans` |
| JSON-LD | `Person` schema via `buildPersonSchema()` in `<head>` |

### Skip link

- Target: `#work`
- Focus style: primary foreground outline, visible on focus (no accent fill)

---

## Section: Header

**Component:** `Header.tsx` (replaces `Nav.tsx`)  
**Position:** Fixed, centered floating pill — not full-width

| Element | Source | Markup / a11y |
|---------|--------|---------------|
| Nav pill | — | `<nav aria-label="Sections">`, rounded pill, `bg-nav-pill-bg`, backdrop blur |
| Intro link | `#top` | Person icon, `aria-label="Intro"`, `aria-current` when active |
| Work link | `#work` | Folder icon, `aria-label="Selected work"` |
| Experience link | `#experience` | Briefcase icon, `aria-label="Experience"` |
| Contact link | `#contact` | Envelope icon, `aria-label="Contact"` |
| Active indicator | scroll-spy | Absolutely positioned recessed pill sliding behind active icon |
| Theme toggle | — | 5th item after hairline divider, sun/moon icon, ≥44px target |

Scroll-spy via `IntersectionObserver` tracks active section. Anchor targets use `scroll-margin-top: 6rem` to clear the pill. No wordmark in chrome — name remains in intro h1.

---

## Section: Intro

**Component:** `Intro.tsx` (replaces `Hero.tsx` + absorbs `About.tsx`)  
**Anchor:** `#top`  
**Semantic:** `<section id="top">`

| Element | Content field | Element type |
|---------|---------------|--------------|
| Portrait | `public/victoria-castle.jpg` | `next/image`, 75% of column width, intrinsic 975×1024, rounded 32px, descriptive alt |
| Greeting (h1) | `intro.greeting` | `<h1>`, body-sized sentence; name span at primary opacity |
| Paragraphs | `intro.paragraphs[]` | `<p>`, muted, 20px gap between |
| Inline links | within paragraph copy | underlined, primary opacity |

**Content model change:** `hero.*` and `about.summary` + `about.highlights` merge into `intro`. See [01-content-spec.md](./01-content-spec.md).

**Retired fields:** `hero.eyebrow`, `hero.headline`, `hero.subheadline`, `hero.meta`, `hero.ctaPrimary`, `hero.ctaSecondary`, `about.highlights` (metrics woven into prose).

---

## Section: Selected Work

**Component:** `SelectedWork.tsx`  
**Anchor:** `#work`  
**Semantic:** `<section id="work" aria-labelledby="work-heading">`

**Interactive:** `WorkGallery.tsx` (client)

| Element | Source |
|---------|--------|
| h2 label | Static: `selected work` (lowercase) |
| Card strip (×3) | `selectedWork[]` |

Cards sit in a full-bleed horizontal snap strip (`.work-strip`) that spans the viewport rather than the 36rem (`--column-max`) column. Card 1 aligns with the column's text edge and the rest run off toward the right, so the next card peeks and the row reads as scrollable. Each card is a `<button>` that opens that case study's modal.

The heading stays inside `.column`; only the strip escapes it. `<main>` is therefore full width, with `.page-top` carrying the page's top padding and every other section wrapped in its own `.column`.

**Card face:**

| Field | Renders as |
|-------|------------|
| `image` / `imageAlt` | 4:3 visual slot; falls back to a styled empty slot showing `heroArtifact` |
| `title` | Primary text under the visual |
| `company` | Tertiary text under the title |

**Modal** (`<dialog>`, one per card):

| Field | Renders as |
|-------|------------|
| `title` / `company` | Sticky header, `h3` labelled by `aria-labelledby` |
| `image` | Full-width 4:3 visual, same slot fallback |
| `heroArtifact` | Section label above the details |
| `problem` / `approach` / `result` | `<dl>` rows — term primary, copy muted |

**Why one dialog per card rather than one shared dialog:** a shared dialog only holds the copy of whichever case was opened last, which would drop two-thirds of the case study text out of the crawlable HTML. Per-card dialogs keep all of it rendered.

**Why native `<dialog>`:** `showModal()` supplies focus trapping, ESC handling, top-layer stacking, and background inerting from the platform. Only three things are added on top — backdrop-click to close (test `event.target === dialog`), a `body { overflow: hidden }` scroll lock, and the open/close transition.

---

## Section: Experience

**Component:** `Experience.tsx`  
**Anchor:** `#experience`  
**Semantic:** `<section id="experience" aria-labelledby="experience-heading">`

| Element | Source |
|---------|--------|
| h2 label | Static: `experience` (lowercase) |
| Roles (×4) | `experience[]` |

**Per role:**

| Field | Markup |
|-------|--------|
| `dates` | `<time dateTime={startDate}>`, muted, ~96px column |
| `title` | Primary opacity |
| `company` | Tertiary opacity, same line as title |
| `bullets[]` | `<ul>` beneath row, tertiary/muted 13–14px — **retained** |
| `pmmTakeaway` | Optional tertiary line under bullets, or folded into first bullet |
| `featured` | No special card styling; optional subtle weight on Daltile title only |

Hairline divider between roles. No bordered cards.

---

## Section: Skills

**Component:** `Skills.tsx`  
**Anchor:** `#skills`  
**Semantic:** `<section id="skills" aria-labelledby="skills-heading">`

| Element | Source |
|---------|--------|
| h2 label | Static: `skills` (lowercase) |
| Competencies | `competencies[]` flattened or grouped with lowercase sub-labels |
| Per item | One skill per line, muted — no results or metrics |
| Toolkit h2/h3 | Static: `toolkit` (lowercase) |
| Tools | `toolkit[]` — one per line, muted |

No pill tags, no 3-column grid — single column plain list.

---

## Section: Education & Honors — removed

The section, its `#education` anchor, and `EducationHonors.tsx` are gone. Skills now runs straight into Contact. Rationale and the archived copy live in [01-content-spec.md](./01-content-spec.md).

---

## Section: Contact + Footer meta

**Component:** `Contact.tsx`  
**Anchor:** `#contact`  
**Semantic:** `<footer id="contact">` or `<section>` + footer row

| Element | Source |
|---------|--------|
| h2 label | Static: `contact` (lowercase) |
| Email | `personal.email` — underlined link, `mailto:` |
| Phone | `personal.phone` — underlined link, `tel:` |
| LinkedIn | `personal.linkedin` — underlined link, external |
| Footer left | `footer.locationLine` — e.g. "Currently in Dallas, TX · UTC-6" |
| Footer right | `footer.version` — e.g. "1.0.0" in version badge pill |

**Retired:** centered heading "Let's connect", subtext paragraph, copyright block (optional: fold name into footer meta).

---

## Content model deltas (`site-content.ts`)

| Change | Detail |
|--------|--------|
| **Add** | `intro: { greeting: string; paragraphs: string[] }` |
| **Add** | `footer: { locationLine: string; version: string }` |
| **Remove / deprecate** | `stats[]` — metrics live in intro + work copy |
| **Remove / deprecate** | `hero.*`, `about.*`, `contact.heading`, `contact.subtext` |
| **Remove / deprecate** | `education`, `honors[]`, `activities[]` — positioning decision |
| **Keep** | `selectedWork[]`, `experience[]`, `competencies[]`, `toolkit[]`, `personal` |
| **Keep** | ISO dates on experience, `featured` flag (styling only) |

Implementation of model changes is a **separate pass** — this spec documents the target.

---

## Machine-readable layer (unchanged)

| Output | Route / location | Generator |
|--------|------------------|-----------|
| JSON-LD Person | `<head>` in layout | `buildPersonSchema()` |
| Plain-text resume | `/llms.txt` | `buildPlainTextResume()` |
| Sitemap | `/sitemap.xml` | `sitemap.ts` |
| Robots | `/robots.txt` | `robots.ts` |
| OG image | `/opengraph-image` | `opengraph-image.tsx` — restyle to match minimal aesthetic |

**Rule:** All resume facts *that the site presents* remain in rendered HTML text, and stats metrics must still appear in the DOM via intro/work/experience copy. Education, honors, and activities are the deliberate exception — they are excluded from every generator, not just the page.

---

## SEO metadata

| Field | Value |
|-------|-------|
| title | Victoria Castle — Product Marketing |
| description | Intro paragraph one + open to tech PMM roles |
| keywords | product marketing, PMM, marketing associate, GTM, Victoria Castle |
| og:image | Generated minimal OG |
| canonical | https://victoriacastle.com |

---

## Heading hierarchy

```
h1  Hey, I'm Victoria Castle…     (Intro greeting)
h2  selected work
h2  experience
  (bullets are list items, not h3)
h2  skills
h2  contact
```

Exactly one `h1`. Role titles are not h3 — they are list row primary text.

---

## Component file map (target)

| Component | File | Status |
|-----------|------|--------|
| Header | `src/components/Header.tsx` | new |
| Intro | `src/components/Intro.tsx` | new (replaces Hero + About) |
| SelectedWork | `src/components/SelectedWork.tsx` | restyle |
| Experience | `src/components/Experience.tsx` | restyle |
| Skills | `src/components/Skills.tsx` | restyle |
| Contact | `src/components/Contact.tsx` | restyle + footer meta |
| Reveal | `src/components/Reveal.tsx` | markup only; timing owned by RevealController |
| RevealController | `src/components/RevealController.tsx` | new — entrance orchestration |
| ~~EducationHonors~~ | ~~EducationHonors.tsx~~ | retire |
| ~~Nav~~ | ~~Nav.tsx~~ | retire |
| ~~Hero~~ | ~~Hero.tsx~~ | retire |
| ~~About~~ | ~~About.tsx~~ | retire |
| ~~Stats~~ | ~~Stats.tsx~~ | retire |
