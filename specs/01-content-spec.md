# Content Spec — Victoria Castle Portfolio Site

Canonical copy source. All UI text lives in `src/content/site-content.ts`. **First person voice** throughout body copy.

Visual presentation follows [02-design-spec.md](./02-design-spec.md). Structure follows Victoria's PMM narrative — content first, aesthetic second.

---

## Intro

Replaces separate Hero and About sections. One `<h1>` greeting sentence (body-sized) plus one supporting paragraph.

| Field | Value |
|-------|-------|
| Greeting (h1) | Hey, I'm Victoria Castle, a product marketer based in Dallas, TX. |
| Paragraph 1 | I work as a marketing specialist at Daltile, where I support marketing for major home center retailers like Home Depot, Lowe's, and Menards across in-store and digital channels, run influencer campaigns, and use campaign results to guide what we do next. |

**Inline links:** Daltile as an underlined primary link in paragraph copy.

**Inline links:** Daltile as an underlined primary link when it appears in paragraph copy.

**Portrait:** `public/victoria-castle.jpg` — small, above greeting.

**Length caps (unchanged):** no paragraph >3 lines at column width; no filler words per constitution.

---

## Stats — retired as section

The stats strip is removed. Each metric must still appear elsewhere in the DOM:

| Former stat | New home |
|-------------|----------|
| 25% YoY engagement lift | Selected Work (G6 result) + Experience (G6 bullet) + Skills evidence |
| 500K+ Campaign reach | Selected Work (G6 result) + Experience (G6 bullet) |
| 2,000+ Retail assets | Skills evidence + experience copy (not intro) |

---

## Selected Work (3 previews)

Each entry: title, company, hero artifact, optional image, problem (≤14 words), approach (≤14 words), result (≤14 words).

**Adding a case study visual:** drop the file in `public/` and set `image` (and optionally `imageAlt`) on the entry in `site-content.ts`. Until then the card and modal render a styled empty slot labelled with `heroArtifact` — no placeholder asset is needed. Images are shown at 4:3; anything else is cropped with `object-cover`. If `imageAlt` is omitted the alt falls back to `"{title} — {company}"`.

1. **Influencer GTM — Daltile** — Launch plan  
   - Problem: Retail partners needed creator-led reach on Instagram and TikTok.  
   - Approach: I selected creators, managed contracts, and rolled out content by line.  
   - Result: 15% engagement lift and 25,000+ followers per campaign.

2. **Product line launches — Daltile** — GTM orchestration  
   - Problem: Multiple product lines needed coordinated retail programs each quarter.  
   - Approach: I aligned 5+ teams on timing, assets, photography, and in-store execution.  
   - Result: Quarterly launches shipped on schedule across national retail partners.

3. **Social & PR program — G6 Hospitality** — Messaging & content  
   - Problem: Brand and executive accounts needed consistent growth across channels.  
   - Approach: I planned 30+ monthly posts and partnerships across digital and PR.  
   - Result: 25% YoY engagement growth and 500K+ potential customer reach.

---

## Experience (≤3 bullets per role, first person)

All roles retain ISO `startDate` / `endDate` for `<time>` and JSON-LD.

**Line-row display:** dates + title + company. **Bullets retained** beneath each role in tertiary/muted text.

### Daltile — Marketing Specialist (March 2024 – Present, featured)
- I launch product lines quarterly with 5+ cross-functional teams.
- I drive influencer campaigns that lift engagement 15% and reach 25K+ per run.
- I improve program effectiveness 20% across 10+ annual campaigns with data.

### G6 Hospitality — Public Relations / Social Media Specialist (Aug 2022 – Jan 2024)
- I grew engagement 25% YoY through 30+ monthly brand and executive posts.
- I built campaigns reaching 500,000+ potential customers via digital and PR.
- I managed crisis comms and revised agency press releases for high-visibility incidents.

### The Cliffs at Glassy — Member Services and Events Coordinator (May 2021 – Aug 2021)
- I planned and marketed member events, dinners, and golf programs.
- I wrote a weekly newsletter and maintained the community events site.
- I photographed events for marketing and member communications.

### GirlSpring — Intern (Apr 2021 – Aug 2021)
- I managed social accounts and wrote audience-relevant blog posts.
- I standardized brand identity and visual guidelines across channels.

---

## Skills

### Competencies (name + evidence — both render in UI)

**GTM & Launch**
- Cross-functional launch execution — 5+ teams, quarterly product lines at Daltile
- Influencer & channel GTM — Instagram/TikTok campaigns, 15% engagement lift

**Messaging & Content**
- Brand & executive storytelling — 30+ monthly posts, 25% YoY engagement at G6
- Corporate & agency comms — 2022 ESG report, Zeno press revisions, nonprofit partnerships at G6

**Analytics & Operations**
- Campaign performance tracking — 20% effectiveness improvement across 10+ programs
- Retail enablement at scale — 2,000+ in-store assets managed at Daltile

### Toolkit (plain list)

Adobe Creative Suite, Canva, Adobe Workfront, Google Analytics, Hootsuite, Slack, Microsoft Office Suite

---

## Education & Honors — excluded by positioning decision

**Status:** Removed from the site entirely. Not rendered, not in the JSON-LD `Person`, not in `/llms.txt`.

**Rationale:** GPA, Latin honors, dean's-list awards, and student societies read as early-career markers. Leading with them undercuts the positioning of an operator who already runs GTM. Experience and Selected Work carry the credibility instead.

This has to hold on the machine-readable surfaces too — leaving `alumniOf` in the JSON-LD or an EDUCATION block in `/llms.txt` would let recruiter tooling resurface exactly the signal the page is trying to drop.

**Archived source copy** (kept here only so it is recoverable for a résumé PDF or a future decision to reinstate):

- Degree: Bachelor of Arts in Communication and Information Sciences · The University of Alabama · May 2022
- Detail: Major: Public Relations · Minor: Communications · GPA: 4.0 / 4.0 · Summa Cum Laude
- Notable: University of Alabama Public Relations Program named #1 in the country by PRWeek
- Honors: Kappa Tau Alpha Honor Society; Academic Achievement Award; President's List; Summa Cum Laude
- Activities: PRSA (2018–Present), Public Relations Council of Alabama (2018–2022), PRSSA (2018–2022)

---

## Contact

Underlined link list — no heading paragraph:

| Link | Value |
|------|-------|
| Email | victoriajoycastle@gmail.com |
| Phone | 630.360.1178 |
| LinkedIn | linkedin.com/in/victoriajcastle |

---

## Footer meta

| Field | Value |
|-------|-------|
| Location line | Currently in Dallas, TX · UTC-6 |
| Version | 1.0.0 (semver, bump on deploy) |

---

## Content model (target TypeScript shape)

```ts
interface SiteContent {
  personal: PersonalInfo;
  intro: { greeting: string; paragraphs: string[] };
  selectedWork: SelectedWorkEntry[];
  experience: ExperienceEntry[];
  competencies: CompetencyGroup[];
  toolkit: string[];
  footer: { locationLine: string; version: string };
}
```

**Deprecated fields:** `hero`, `about`, `stats`, `contact`, `navLinks`, `education`, `honors`, `activities`.

---

## Machine-readable outputs

- JSON-LD `Person` in layout (from `buildPersonSchema()`)
- `/llms.txt` plain-text resume (from `buildPlainTextResume()`) — intro, selected work, experience, competencies, toolkit, availability
- Semantic sections with `aria-labelledby`, `<time dateTime>`, contact links
- All employers, metrics, and tools present in rendered HTML
- No education, honors, or activities on any surface
