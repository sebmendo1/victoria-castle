# Project Constitution — Victoria Castle Portfolio Site

## Purpose

Build a single-page personal portfolio website for **Victoria Castle** that positions her as a **Product Marketing Associate** seeking roles in **tech product marketing**. The site translates her PR, social media, and retail marketing experience into language that resonates with tech recruiters, hiring managers, and PMM interviewers.

## Target Audience

1. **Tech recruiters** scanning for PMM or marketing associate candidates
2. **Hiring managers** at SaaS, consumer tech, and product-led companies
3. **PMM interviewers** evaluating GTM execution, cross-functional collaboration, and campaign performance skills

## Voice & Tone

- **First person** — Victoria speaks directly ("I lead…", "I run…"). Her name appears only in the header, the intro greeting (h1), the footer, and structured data
- **Confident** — lead with measurable outcomes, not job duties
- **Concise** — strict length caps: About ≤3 sentences/60 words; experience ≤3 bullets/role; no filler (spearheaded, leveraged, passionate about)
- **Achievement-oriented** — every section should answer "what impact did I drive?"
- **Tech-forward framing** — reframe retail/PR experience through a PMM lens (GTM, cross-functional launches, campaign analytics, content ops) without fabricating facts
- **Machine-readable** — all facts in DOM text, JSON-LD Person schema, semantic HTML, and `/llms.txt` plain-text mirror

## Design principle: content first, aesthetic second

The page is organized around **Victoria's content and PMM narrative** — proof, case studies, competency evidence, credentials. The visual system is borrowed from a minimal reference aesthetic ([Figma — Portfolio 2026, node 769-64632](https://www.figma.com/design/aGVqt9L6HPYZE9eiVAUuOy/Portfolio-2026?node-id=769-64632&m=dev), the jib.design page), but the aesthetic never deletes substance:

- Section order and section existence are decided by her story, not by the reference design
- Metrics, Problem/Approach/Result copy, experience bullets, and evidence strings stay in the DOM
- Where the reference design and her content conflict, content wins and gets restyled

## Visual mode

- **Light default** — white background, dark text
- **Light/dark theme toggle** in the header; preference persisted client-side
- Dark theme: near-black background (`#121212`), text hierarchy via white opacity

## Positioning Statement (canonical)

> Product Marketing Associate with a proven track record of driving measurable campaign growth, cross-functional product launches, and data-informed marketing strategy — ready to bring GTM execution and brand storytelling to tech.

## Explicit Non-Goals

- No portfolio/media gallery (future phase — a media work strip is a noted option once case imagery exists)
- No contact form or email-sending backend
- No CMS, database, or authentication
- No blog or multi-page routing

## Success Criteria

1. A visitor understands Victoria's PMM positioning within 5 seconds of landing
2. All resume content is present, accurate, and reframed for tech PMM
3. Site is fully responsive (mobile-first)
4. Lighthouse accessibility score ≥ 90
5. `npm run build` passes with zero errors
6. All copy lives in `src/content/site-content.ts` — specs are the source of truth, code imports from typed data

## Tech Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 (theme tokens via `@theme` in `globals.css`)
- Deployed to Vercel (future phase)
