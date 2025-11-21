# Redesign Plan

## Objectives
- Modernize visual design using brand color and a cohesive style system.
- Improve readability, accessibility (WCAG AA), and performance.
- Establish reusable tokens and components to speed future work.

## Scope (Phase 1)
- Core pages: Home, About, Contact.
- Base layout, header/footer, hero, content sections, primary button.
- Tokens: color, typography, spacing, radius, shadows.

## Milestones
- M1 – Brand inputs confirmed (palette, type, tone).
- M2 – Style guide & tokens finalized.
- M3 – Base layout and components implemented.
- M4 – Pages built and content wired.
- M5 – A11y/perf pass, QA, and handoff.

## Deliverables
- Style guide (`design/style-guide.md`)
- Tokenized CSS (`src/styles/tokens.css`)
- Component library (in-page examples or `/design` snippets)
- Implemented pages in `src/`

## Roles
- Design direction: TBD
- Dev implementation: TBD
- Approver(s): TBD

## Timeline (example)
- Week 1: Inputs + style guide
- Week 2: Base + components
- Week 3: Pages + QA

## Risks & Mitigations
- Late brand decisions → Timebox explorations, use token-driven theming for fast changes.
- Asset delays → Use placeholders and swap via tokens.

## Inputs Requested
- Primary brand color (hex) and any secondary/accent colors.
- Typography preference (font family, weights); license/host details.
- Logo/SVG, favicon, and imagery direction.
- Tone: compact vs. roomy spacing, rounded vs. sharp radius.

