# Portfolio Agent Skills Index

Project-scoped Cursor Agent Skills for building and reviewing Victoria Castle's PMM portfolio. Skills live in `.cursor/skills/` and extend the spec-driven workflow in `specs/`.

## Skill chain

Run in order when building or upgrading the portfolio:

```
pmm-portfolio-brief → pmm-skill-signals → pmm-case-study → design-taste-review
```

Each skill reads upstream specs before writing downstream artifacts.

| Order | Skill | Path | Purpose |
|-------|-------|------|---------|
| 1 | `pmm-portfolio-brief` | [.cursor/skills/pmm-portfolio-brief/SKILL.md](../.cursor/skills/pmm-portfolio-brief/SKILL.md) | Gating one-page brief: role, company targets, skills to spotlight, outcomes |
| 2 | `pmm-skill-signals` | [.cursor/skills/pmm-skill-signals/SKILL.md](../.cursor/skills/pmm-skill-signals/SKILL.md) | Competency audit, six-dimension rubric, PMM reframing |
| 3 | `pmm-case-study` | [.cursor/skills/pmm-case-study/SKILL.md](../.cursor/skills/pmm-case-study/SKILL.md) | Problem → Approach → Hero Artifact → Results narratives |
| 4 | `design-taste-review` | [.cursor/skills/design-taste-review/SKILL.md](../.cursor/skills/design-taste-review/SKILL.md) | Visual taste and accessibility punch list |

## Per-skill reference

### 1. pmm-portfolio-brief

| Field | Value |
|-------|-------|
| **Trigger** | Starting portfolio planning; changing target role or company type; before case studies or site copy |
| **Input** | `specs/00-constitution.md`, `specs/01-content-spec.md`, resume |
| **Output** | `specs/05-portfolio-brief.md` |
| **Invoke** | User names skill or asks to create/update portfolio brief |

### 2. pmm-skill-signals

| Field | Value |
|-------|-------|
| **Trigger** | Rewriting Skills section; reframing PR/social/content experience for PMM; identifying portfolio gaps |
| **Input** | `specs/05-portfolio-brief.md`, resume, `src/content/site-content.ts` |
| **Output** | Competency map markdown (rubric scores, evidence anchors, recommended site copy) |
| **Reference** | [.cursor/skills/pmm-skill-signals/reference.md](../.cursor/skills/pmm-skill-signals/reference.md) |
| **Invoke** | User names skill or asks for PMM skill audit / reframing |

### 3. pmm-case-study

| Field | Value |
|-------|-------|
| **Trigger** | Writing a portfolio case study; turning a resume project into a PMM narrative |
| **Input** | `specs/05-portfolio-brief.md`, `specs/01-content-spec.md` |
| **Output** | One case study in markdown (ready for `site-content.ts` or future case-studies module) |
| **Reference** | [.cursor/skills/pmm-case-study/reference.md](../.cursor/skills/pmm-case-study/reference.md) |
| **Invoke** | User names skill or asks to write a PMM case study |

### 4. design-taste-review

| Field | Value |
|-------|-------|
| **Trigger** | Site feels generic; pre-launch review; evaluating visual quality |
| **Input** | `specs/02-design-spec.md`, `src/components/*`, `src/app/globals.css` |
| **Output** | Findings ranked Critical / Worth fixing / Polish |
| **Reference** | [.cursor/skills/design-taste-review/reference.md](../.cursor/skills/design-taste-review/reference.md) |
| **Invoke** | User names skill or asks for design taste review |

## Spec artifacts map

| Spec file | Produced by | Consumed by |
|-----------|-------------|-------------|
| `specs/05-portfolio-brief.md` | `pmm-portfolio-brief` | All other skills |
| `specs/01-content-spec.md` | Manual / resume | `pmm-skill-signals`, `pmm-case-study` |
| `specs/02-design-spec.md` | Design phase | `design-taste-review` |
| `src/content/site-content.ts` | Implementation | `pmm-skill-signals`, `design-taste-review` |

## Research basis (2026)

Skills encode hiring signals from PMM portfolio guides (theproduct.blog, Product Marketing Alliance), six-dimension PMM hiring rubrics, career-switcher reframing (PR/content → PMM), and 2026 design-taste heuristics (typography as identity, whitespace as composition, curation over volume).

## Out of scope for skills

- Automated deployment or CI
- Contact form / email backend
- Fabricating metrics or unpublished employer assets
