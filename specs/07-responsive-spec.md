# Responsive Spec — Victoria Castle Portfolio

Layout behavior for the narrow single-column aesthetic. Test viewports: **390**, **768**, **1024**, **1440**.

The column layout is **the same at all breakpoints** — only gutters and top padding compress on small phones.

---

## Global layout

| Property | Value |
|----------|-------|
| Column max-width | `36rem` (576px) via `--column-max`; widened 20% from the original `30rem` (480px) because it read tight |
| Alignment | `margin-inline: auto`, centered |
| Gutters | `max(1.25rem, safe-area-inset)` — 20px minimum |
| Page top | ~112px above header block (Figma); reduce to ~80px on phones |
| Overflow | `overflow-x: clip` on `html`, `body` |
| Viewport | `device-width`, `viewportFit: cover` |

No multi-column grids. No hero split. No stats grid. No work card grid.

---

## Breakpoint behavior

| Viewport | Column | Gutters | Notes |
|----------|--------|---------|-------|
| 320–399 | Fluid, max 576px | 20px + safe-area | Experience date stacks above content |
| 400–576 | Fluid, max 576px | 20px + safe-area | Two-column Experience returns; column fills the viewport |
| 768 | Centered 576px max | 20–32px | Same single column |
| 1024+ | Centered 576px max | 32px | Whitespace grows on sides |
| 1440–2560 | Centered 576px max | 32px | No widening of content |

**Rule:** Content width does not increase past the column token. Extra viewport space is margin.

### Height-based behavior

Short viewports (landscape phones) are treated as their own axis, independent of width.

| Condition | Behavior |
|-----------|----------|
| All heights | `.page-top` uses `--nav-clearance` = nav top + nav height + **32px** gap, so the portrait never sits under the pill |
| `max-height: 560px` and landscape | Portrait width becomes `min(75%, 42vh)` so the greeting stays above the fold |

Cap the portrait by **width**, not `max-height` — the image keeps its intrinsic ratio and would otherwise overflow its box and collide with the h1.

---

## Section: Header

| Viewport | Behavior |
|----------|----------|
| All | Row: name left, toggle right; static (not sticky) |
| All | Toggle ≥44×44px touch target |
| All | Safe-area top on header if needed |

---

## Section: Intro

| Element | All viewports |
|---------|---------------|
| Portrait | 75% of column width, 975×1024 (~19:20), left-aligned above greeting |
| Greeting (h1) | Full column width, wraps naturally |
| Paragraphs | Full column width, 20px vertical rhythm |
| Image `sizes` | `(max-width: 576px) 75vw, 402px` — px only; `rem` in `sizes` picks oversized candidates |

---

## Section: Selected Work

Full-bleed horizontal snap strip at all breakpoints. This is the one section that escapes the `--column-max` (36rem) column: the heading stays in the column, the strip spans the viewport.

| Property | Value |
|----------|-------|
| Card width | `min(27rem, 78vw)` — 432px from 554px up, 78vw below |
| Gap | `1rem` |
| Scroll | Continuous horizontal — no scroll-snap |
| Leading inset | `calc((100% - min(var(--column-max), 100%)) / 2 + gutter)` — aligns card 1 with the column text edge |
| Trailing spacer | `::after` flex item `calc(100% - card width - leading inset + gutter)` so the last card scrolls fully into view |
| Wheel scroll | Trackpad horizontal swipe scrolls the strip; vertical wheel scrolls the strip when it can absorb the gesture and chains to the page at horizontal edges; shift + wheel for mouse fallback |
| Drag scroll | Click-drag on the strip (6px threshold, pointer capture) so card clicks still register |
| Keyboard | Left / right arrows when the strip is focused |
| Scrollbar | Hidden (`scrollbar-width: none`) — the peeking next card signals scrollability |

### Why the strip sits outside `.column`

`<main>` is full width and each other section wraps itself in `.column`; the page's top padding moved onto `.page-top` so full-bleed siblings don't inherit a second top gap.

The alternative — keeping the strip inside the column and breaking out with `margin-inline: calc(50% - 50vw)` — is off by half the scrollbar width wherever scrollbars are classic rather than overlay, which visibly misaligns card 1 against the heading above it. As a sibling of `.column`, the strip's `100%` already resolves to the usable viewport width, so the alignment math is exact with no JavaScript measurement.

Asymmetric insets are deliberate. With symmetric padding, wide viewports where all three cards already fit would still scroll into an empty trailing gap.

The strip owns its own `overflow-x`, so it never contributes to page-level horizontal overflow.

### Case study modal

| Property | Value |
|----------|-------|
| Width | `min(72vw, 52rem)`; mobile `100vw - 1.5rem` |
| Height | Max `90dvh` — no inner scroll; content fits in one view |
| Layout | Vertical stack: full-bleed image on top, title / company / details below |
| Image | Edge-to-edge under the dialog radius; desktop height `min(58dvh, 32rem)` |
| Close | Overlay on the image (top-right), plus ESC and backdrop click |

`dvh` rather than `vh` so mobile browser chrome does not clip the modal.

---

## Section: Experience

| Element | Behavior |
|---------|----------|
| Date column | `5.5rem` fixed at ≥400px; stacks above content below 400px via `.experience-row` |
| Date alignment | `self-start` so the `<time>` does not stretch to the row height |
| Title + company | Same line when space allows; wrap otherwise |
| Bullets | Full width below row, wrap freely |
| Dividers | Full column width hairlines |

Below 400px the fixed date column left only ~176px for bullet text; stacking restores the full ~280px measure.

---

## Section: Skills / Contact

Single column at all sizes. Toolkit list wraps naturally. Email may use `break-all` below 360px.

---

## Footer meta

Row with `flex-wrap`: location left, version badge right. The badge wraps to its own line only if the location line grows past the available width, so there is no hard breakpoint to maintain.

Bottom padding: `max(4rem, safe-area-inset-bottom)`.

---

## Touch & accessibility targets

| Element | Minimum size |
|---------|--------------|
| Nav pill icons + theme toggle | 44×44px at every viewport |
| Contact links (`.tap-target`) | 24px tall by default; 44px under `@media (pointer: coarse)` |
| Inline prose links | Exempt from target sizing (WCAG 2.5.8 inline exception) |
| Skip link | Visible on focus |
| Focus ring | 2px primary outline, 2px offset |

`.tap-target` keeps the tight desktop rhythm while giving touch devices the full 44px, and 24px still satisfies WCAG 2.5.8 AA for mouse users.

---

## Reduced motion

When `prefers-reduced-motion: reduce`:

- No scroll-behavior smooth
- Reveal animations off
- Theme switch: no long background transitions

---

## Verification checklist

- [x] No horizontal overflow at 320, 390, 401, 768, 1440, 2560
- [x] No horizontal overflow in landscape (844×390)
- [x] Column stays ≤576px wide and stays centered at all sizes
- [x] Nav pill (239px) fits and stays centered down to 320px
- [x] Portrait loads an appropriately sized candidate (`w=384` at 320px/DPR2)
- [x] Portrait does not overlap the h1 on short landscape viewports
- [x] Nav icons and theme toggle are 44×44px
- [x] Contact links are 44px tall under a coarse pointer, 24px otherwise
- [x] Experience stacks below 400px and returns to two columns at 401px
- [x] Dark and light themes both render without overflow
