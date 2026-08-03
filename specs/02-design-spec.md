# Design Spec — Victoria Castle Portfolio Site

Minimal visual system adapted from the reference aesthetic in [Figma — Portfolio 2026, node 769-64632](https://www.figma.com/design/aGVqt9L6HPYZE9eiVAUuOy/Portfolio-2026?node-id=769-64632&m=dev). The Figma supplies the **aesthetic**; the page structure follows Victoria's content (see [00-constitution.md](./00-constitution.md) and [06-information-architecture.md](./06-information-architecture.md)).

**Implementation targets:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/*.tsx`

---

## Design intent

| Principle | Expression |
|-----------|------------|
| Quiet | Narrow reading column, no cards, no filled buttons, no accent color |
| Hierarchy by opacity | One foreground color at three opacities, not a gray ramp |
| Content-dense | Small body type, hairline dividers, generous section rhythm |
| Two themes | Light default, dark via header toggle |

---

## Color tokens

One foreground color per theme, applied at three opacity levels. No accent hue anywhere.

### Light theme (default)

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#ffffff` | Page canvas |
| `--fg-primary` | `rgba(10, 10, 10, 0.93)` | Names, role titles, links, greeting |
| `--fg-muted` | `rgba(10, 10, 10, 0.60)` | Body copy, dates, section labels |
| `--fg-tertiary` | `rgba(10, 10, 10, 0.38)` | Company names, evidence strings, version badge |
| `--hairline` | `rgba(10, 10, 10, 0.08)` | List row dividers |
| `--badge-bg` | `rgba(10, 10, 10, 0.05)` | Version badge pill |

### Dark theme (`.dark` on `html`)

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#121212` | Page canvas |
| `--fg-primary` | `rgba(255, 255, 255, 0.93)` | Same roles as light |
| `--fg-muted` | `rgba(255, 255, 255, 0.60)` | — |
| `--fg-tertiary` | `rgba(255, 255, 255, 0.33)` | — |
| `--hairline` | `rgba(255, 255, 255, 0.08)` | — |
| `--badge-bg` | `rgba(255, 255, 255, 0.05)` | — |

### Theme mechanics

- Light is default; `.dark` class on `html` switches token values
- Toggle button in header; choice persisted (`localStorage`), applied before paint to avoid flash
- `color-scheme` updates with theme (`light` / `dark`)
- Retired tokens: `--accent`, `--accent-hover`, `--accent-subtle`, `--surface`, `--border` (accent-blue system removed)

---

## Typography

**One family:** Seb Sans Variable (`SebSansVar.woff2`, `next/font/local`). The Figma uses Geist; Seb Sans is this project's equivalent and stays.

| Role | Size / line height | Weight | Color | Case |
|------|--------------------|--------|-------|------|
| Body / intro paragraphs | 14px / 20px | 400 | muted | Sentence |
| Greeting (h1) | 14px / 20px | 400 | muted, name in primary | Sentence |
| Section label (h2) | 12px / 16px | 500 | muted | **lowercase** |
| Row primary (role, case title) | 14px / 20px | 400–500 | primary | Sentence |
| Row secondary (company, dates) | 14px / 20px | 400 | muted (dates) / tertiary (company) | Sentence |
| Evidence / detail | 13–14px / 20px | 400 | tertiary | Sentence |
| Footer meta | 12px / 16px | 400 | muted | Sentence |
| Version badge | 10px mono-style | 500 | tertiary + muted | — |

- Body tracking: about `-0.01em` (Figma: -0.15px at 14px)
- Label tracking: about `+0.01em`
- No display sizes. The page has no large headline — identity is carried by the greeting sentence
- `max-w-prose` is replaced by the column itself (the column is the measure)

---

## Layout

### Column

| Property | Value |
|----------|-------|
| Content column | ~400px ideal, `max-width: 30rem` (480px) ceiling |
| Behavior | Centered at all viewports; fluid below 480px with gutters |
| Gutters | 20px minimum, safe-area aware |
| Page top padding | ~112px above header content block (per Figma) — compressed on small phones |

### Section rhythm

| Property | Value |
|----------|-------|
| Section spacing | `padding-top: 64px` per section; no bottom padding, no borders between sections |
| Label → content gap | 16px |
| No cards | Sections are open text on the canvas; elevation and boxed surfaces are retired |

---

## Components

### Header

| Property | Spec |
|----------|------|
| Layout | Row, space-between: name left, theme toggle right |
| Name | "Victoria Castle", 14px, primary, links to `#top` |
| Position | Static (not sticky) — the page is one quiet column |
| Toggle | Icon button (sun/moon), 32px visual, ≥44px touch target, `aria-label="Switch to dark theme"` / light equivalent |

### Intro (identity block)

| Property | Spec |
|----------|------|
| Portrait | 50% of column width at its intrinsic 852×1024 ratio, subtle rounding (8px), sits above the greeting |
| Greeting | `<h1>` full sentence: "Hey, I'm Victoria Castle, a product marketer." — body-sized, name at primary opacity |
| Paragraphs | 2–3 first-person paragraphs, muted, 20px spacing between |
| Inline links | Underlined, primary opacity (see Links) |

### Links

| Property | Spec |
|----------|------|
| Style | Primary-opacity text with underline (`text-decoration-color` at reduced opacity) |
| Hover | Underline opacity strengthens |
| No pill buttons, no filled CTAs anywhere |

### Section label (h2)

```
lowercase, 12px, weight 500, muted, tracking +0.01em
Examples: "selected work", "experience", "skills", "contact"
```

### Case study card (Selected Work)

Card strip with a visual slot; full detail lives in a modal.

| Element | Style |
|---------|-------|
| Visual | 4:3, 8px radius, hairline border, `badge-bg` fill; lifts 2px on hover |
| Empty visual slot | Same box with a centred image glyph + `heroArtifact` label, both tertiary |
| Title / company | Under the visual — title primary, company tertiary, stacked |
| Modal shell | 14px radius, hairline border, `background` fill, 55% black backdrop |
| Problem / Approach / Result | In-modal `<dl>`, term primary, copy muted |

### Line-row list (Experience)

| Element | Style |
|---------|-------|
| Row | Hairline bottom border, 12–13px vertical padding, last row borderless |
| Date column | Fixed ~96px, muted |
| Primary text | Role / degree, primary opacity |
| Secondary text | Company / school, tertiary opacity, same line |
| Bullets (Experience) | Retained under the row — 13–14px, tertiary→muted, 4px spacing; her proof stays in the DOM |

### Plain list (Skills, Toolkit)

| Element | Style |
|---------|-------|
| Competency item | Name (muted) + evidence (tertiary) on the same line or stacked, 6px row spacing |
| Toolkit item | One per line, muted, 6px spacing |

### Contact list

Stacked underlined links (Email, Phone, LinkedIn), 6px spacing, primary opacity.

### Footer meta

| Element | Style |
|---------|-------|
| Layout | Row, space-between, 64px top padding |
| Left | "Currently in Dallas, TX · UTC-6" — 12px muted |
| Right | Version badge: pill (`--badge-bg`), `v.` tertiary + number muted, 10px |

---

## Motion & interaction

- Anchor scroll: `scroll-behavior: smooth`
- Reveal-on-scroll: retained but subtler (8px translate, 400ms) — optional per section
- Theme switch: instant token swap; no transition on `background` longer than 150ms
- Hover states: underline/opacity shifts only
- `prefers-reduced-motion: reduce` disables all of the above

---

## Imagery

| Asset | Spec |
|-------|------|
| Portrait | `public/victoria-castle.jpg`, rendered small in intro (see Intro), descriptive alt |
| OG image | Regenerated to match: white bg, small type, lowercase label aesthetic |
| Favicon | Generated "V" mark, adapts to theme if feasible |

No copy baked into raster images.

---

## Accessibility

- One `<h1>` (the intro greeting containing her name)
- `<h2>` per section — visually lowercase 12px, semantically headings; `aria-labelledby` retained
- Contrast: muted (60% black on white ≈ #666) passes AA at 14px only if ≥ 4.5:1 — verify final values; bump opacity if needed. Same check for dark theme
- Theme toggle: `aria-label`, `aria-pressed` or label swap, keyboard operable, ≥44px target
- Focus-visible: 2px outline in `--fg-primary`, 2px offset
- Skip link retained
- External links: `rel="noopener noreferrer"`

---

## Files

| Concern | File |
|---------|------|
| Tokens + theme classes | `src/app/globals.css` |
| Theme toggle + persistence | header component + inline script in `layout.tsx` |
| Font | `src/app/fonts/SebSansVar.woff2` |
| Components | `src/components/*.tsx` |

See [07-responsive-spec.md](./07-responsive-spec.md) for breakpoint behavior.
