# Visual Redesign Roadmap — marcofabroni.com

**Updated:** 8 December 2026  
**Repository:** `iFabbro/marco-fabroni-site`  
**Base branch:** `main`  
**Baseline:** `baa1c491ffd4e98cec84113b33f02bb3f79b1208` (PR #39 merged)  
**Status:** ACTIVE — planning and design exploration; no redesign implementation approved yet  
**Design tool budget:** free-first; no paid subscription approved

## 1. Why this roadmap replaces the previous plan

The V2 implementation roadmap is complete and archived. The V2 site improved positioning, content structure, case studies, services, technical authority and SEO, but the resulting visual presentation is still too close to the previous version and feels generic/template-like.

This workstream changes the visual direction, not the underlying professional positioning. The goal is a distinctive personal portfolio that communicates an individual engineering identity through typography, composition, project storytelling and purposeful interaction.

The existing V2 content and bilingual information architecture are the starting point. Do not rewrite or remove validated content merely to make the redesign appear new.

## 2. Design objective

Create a recognisable visual system with the following characteristics:

- Strong, deliberate typography and a clear hierarchy.
- High-contrast composition with an editorial/experimental engineering character.
- Memorable hero section that communicates Applied AI & Software Engineering without generic template language.
- Project-led storytelling: STMAA, Portfolio Aegis and other work presented as credible engineering case studies with explicit status and evidence.
- Distinctive but restrained motion and interaction; animation must clarify hierarchy or provide feedback, not decorate every element.
- Coherent Italian and English experiences.
- Responsive behavior designed intentionally for desktop, tablet and mobile.
- Fast loading, accessible controls, readable content and support for `prefers-reduced-motion`.

The initial visual hypothesis is **Digital Engineer / Experimental**: dark or high-contrast foundations, expressive typography, system/code-inspired details and purposeful motion. It is a hypothesis to test in design proposals, not a final locked specification.

## 3. Free-first tools and constraints

### Approved starting stack

- **Penpot Cloud Free:** visual exploration, UI design, components and prototypes. Use its inspect/export capabilities where useful; do not assume generated snippets constitute production-ready application code.
- **VS Code:** production implementation in the existing repository.
- **GitHub:** version control, review and CI through focused branches and PRs.

Figma Starter may be used for comparison if a concrete capability is needed, but it is not the default. Framer is not the production target because the website already lives in a code repository and the redesign must remain deployable through the existing GitHub Pages workflow.

### Budget rule

- No annual or monthly subscription is approved.
- No paid template, plugin, stock asset or design service without explicit approval.
- Do not self-host Penpot; Cloud Free is sufficient for the initial design phase.
- Reconsider paid tools only if a specific, documented limitation blocks the approved work.

### Technical safeguards

- Keep the existing static HTML/CSS/JavaScript architecture unless a demonstrated technical requirement justifies a change and is separately approved.
- Do not introduce React, a framework migration, Three.js, GSAP or other dependencies by default.
- Prefer CSS transitions/animations for simple effects. Add a library only when the required interaction cannot be implemented cleanly with the current stack.
- No changes to DNS, custom domain, GitHub Pages publishing settings, secrets, analytics, privacy/legal behavior or email-only contact architecture.
- Do not edit `main` directly. Every implementation starts from an up-to-date `main` feature branch and is reviewed through a PR.
- Do not use the stale `feature/visual-redesign` branch as a base; it is 70 commits behind the checkpoint `main`.

## 4. Work plan and exit criteria

### Phase 0 — Operational checkpoint and design brief
**Status:** IN PROGRESS  
**Deliverable:** this roadmap and reconciled project documentation.

- Record the new baseline and supersede the completed V2 roadmap.
- Preserve the existing content, bilingual structure, case studies, SEO and static-site constraints.
- Define the visual problem and the free-first toolchain.
- Confirm that no production changes are part of the design phase.

**Exit:** README and roadmap agree on the active workstream; no stale roadmap is presented as current.

### Phase 1 — Visual research and three design proposals
**Status:** NOT STARTED  
**Deliverable:** three genuinely distinct visual directions in Penpot.

Explore:
1. Digital Engineer / Experimental — bold typography, contrast, system-inspired details and controlled motion.
2. Editorial / Swiss Brutalist — grid, typography, whitespace, asymmetric editorial composition and restrained color.
3. Interactive Engineering Lab — project-first interface with purposeful interactive demonstrations and data/system visual language.

For each proposal define:
- Desktop homepage hero and first screen.
- Project-card and featured-case-study treatment.
- Navigation and language switch.
- Typography, palette, spacing and grid.
- Mobile adaptation.
- Motion/interaction examples and reduced-motion behavior.
- Strengths, weaknesses, implementation cost and accessibility/performance risks.

**Exit:** compare the three proposals against distinctiveness, clarity, credibility, usability, mobile behavior, implementation effort and free-tool feasibility. Select one direction only after visual review. Do not start production implementation before selection.

### Phase 2 — Design system and approved homepage
**Status:** NOT STARTED  
**Deliverable:** selected direction refined into reusable design foundations.

- Define color tokens, typography, spacing, grid, borders, buttons, links, cards and navigation.
- Design the homepage in desktop and mobile layouts.
- Specify hover, focus, active, loading and reduced-motion states where applicable.
- Check that the design supports both Engineering Portfolio and Services & Consulting paths.
- Keep the design feasible within the current static architecture.

**Exit:** approved homepage design and documented component rules; no unresolved high-impact mobile or accessibility issue.

### Phase 3 — Homepage implementation
**Status:** NOT STARTED  
**Deliverable:** new homepage visual system implemented in Italian and English.

- Implement the approved design on a dedicated branch from current `main`.
- Preserve existing content, destinations, analytics behavior and metadata unless an explicit change is approved.
- Implement only the interactions specified in the approved design.
- Review actual browser rendering at representative desktop and mobile sizes.

**Exit:** IT/EN parity, functional navigation and links, responsive layout, keyboard/focus checks and required CI PASS.

### Phase 4 — Project and content page visual alignment
**Status:** NOT STARTED  
**Deliverable:** case studies, services and publications aligned with the new design.

- Apply shared components and typographic rules.
- Improve project presentation without inventing results or changing evidence claims.
- Preserve explicit project status and limitations, especially for STMAA and Portfolio Aegis.
- Keep Italian and English content structurally equivalent.

**Exit:** all in-scope pages use a coherent system; internal links and language switching work.

### Phase 5 — Motion, responsive refinement and accessibility
**Status:** NOT STARTED  
**Deliverable:** polished interactions with no usability regression.

- Add only purposeful transitions and scroll interactions.
- Avoid motion that delays access to content or causes layout instability.
- Respect `prefers-reduced-motion`.
- Check narrow viewports, keyboard navigation, visible focus, zoom/reflow and contrast.
- Check page weight and runtime performance after animation work.

**Exit:** no critical/high-severity visual, responsive, accessibility or performance defects.

### Phase 6 — Final review and release candidate
**Status:** NOT STARTED  
**Deliverable:** release candidate PR targeting `main`.

- Review IT/EN pages and representative viewports.
- Validate links, assets, metadata, canonical/hreflang, sitemap and robots.
- Run the existing static-site CI and the smallest additional relevant checks.
- Capture final desktop/mobile screenshots.
- Verify that contact remains mailto-only and no production configuration changed.
- Document residual risks and obtain explicit approval before merge.

**Exit:** required CI PASS, review evidence recorded, no critical/high-severity defect, explicit user approval to merge. Verify GitHub Pages publication after the approved merge.

## 5. Acceptance criteria for the redesign

The redesign is accepted only when:

1. It is visibly and materially distinct from the current V2 visual presentation.
2. It feels specific to a software/AI engineer rather than a generic portfolio template.
3. The hero communicates the professional identity and gives clear paths into work and services.
4. Projects are the strongest evidence on the site, with accurate claims and clear project status.
5. The design works in Italian and English.
6. Desktop and mobile are both deliberately designed and usable.
7. Motion is purposeful, performant and respects reduced-motion preferences.
8. Accessibility, SEO, existing links and static GitHub Pages behavior are not regressed.
9. Production is changed only through an approved PR merge.

## 6. Out of scope

- Paid design subscriptions, templates or assets without explicit approval.
- Framework migration or backend development.
- Contact forms, server-side email, accounts, payments, checkout or booking.
- Changes to domain, DNS, GitHub Pages settings, production secrets or analytics configuration.
- Unsupported project claims, testimonials, clients, revenue or performance metrics.
- Reopening completed V2 content/SEO work without a concrete defect or requirement.
- Continuing the old `feature/visual-redesign` branch.

## 7. Execution protocol

For every implementation PR:
1. Confirm latest `main` and branch from it.
2. Keep the PR limited to one roadmap deliverable.
3. Define acceptance criteria before implementation.
4. Run only the relevant local checks; rely on required CI for repository gates.
5. Review the rendered result in both languages and representative viewports.
6. Merge only after review, CI PASS and explicit authorization where production promotion is involved.
7. Update this roadmap with PR, commit, evidence, status and residual risks.

## 8. Current checkpoint

| Item | Status |
|---|---|
| V2 roadmap | CLOSED / archived; PR #39 merged |
| Production/source baseline | `main` at `baa1c491` |
| Old `v2-development` branch | Not active; 5 commits behind `main` |
| Old `feature/visual-redesign` branch | Stale; 70 commits behind `main`; do not resume |
| Penpot Cloud Free | Selected as default design tool; no paid plan |
| VS Code + existing HTML/CSS/JS | Production implementation path |
| Phase 0 documentation checkpoint | In progress on `docs/visual-redesign-checkpoint` |
| Phase 1 — three design proposals | Next after this documentation PR is merged |
| Production redesign changes | None started or authorized |

**Next action:** merge the documentation checkpoint PR, then prepare the three visual proposals in Penpot before writing production code.
