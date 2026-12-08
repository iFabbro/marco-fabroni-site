# Visual Redesign Roadmap — marcofabri.com

> **ARCHIVED — 8 December 2026.** The user decided to retain the visual design already published at marcofabroni.com and focus on measured optimization of the existing site. This document is retained only as historical context. Its workflow, mandatory visual pillars, phases and acceptance criteria are cancelled and must not be resumed unless the user explicitly reauthorizes a redesign.

**Updated:** 8 December 2026  
**Repository:** `iFabbro/marco-fabroni-site`  
**Base branch:** `main`  
**Baseline:** `21295a94242a433e2a035e030c1099d4eaf712c1` (PR #40 merged)  
**Status:** CANCELLED / ARCHIVED — user decision, 8 December 2026  
**Design-tool requirement:** none; the user is not expected to operate Penpot, Figma or another design application

## 1. Purpose and approved direction

The V2 implementation roadmap is complete and archived. The V2 site improved positioning, content structure, case studies, services, technical authority and SEO, but the visual presentation remains too close to the previous version and feels generic/template-like.

The new workstream changes the visual expression while retaining the validated professional positioning. The goal is a distinctive personal engineering portfolio with a strong visual identity, memorable project storytelling and technically credible interaction.

The user explicitly rejected the three static SVG proposals created in the previous design attempt. Those files are not approved references or deliverables and must not be used as the basis for implementation.

The user approved this workflow:
1. Analyse the current website and its technical structure.
2. Research and study suitable visual references.
3. Design three distinct visual directions.
4. Build each direction as a functional HTML/CSS/JavaScript web preview, not a static image or design-tool file.
5. Present the previews for comparison and receive the user's selection.
6. Implement the selected direction in the repository through focused PRs.
7. Verify browser rendering, responsive behavior and animations before merge.

The workflow is assistant-led. Do not ask the user to learn or operate Penpot, Figma, or another design tool. Do not block progress on a design-tool integration.

## 2. Mandatory experience requirements

All three capabilities below are mandatory characteristics of the final website. They are not mutually exclusive design directions. Each of the three visual proposals must demonstrate how all three capabilities can work together as one coherent experience.

### 2.1 Hero animation

The homepage opening must include:
- Progressive title/typography composition.
- Coordinated entrance motion for supporting elements.
- A dynamic visual background or system-inspired visual layer.
- A deliberate, cinematic introduction to the professional identity.
- Clear paths from the hero into projects and services.

### 2.2 Scroll storytelling

The page must use scroll as part of the narrative:
- Sections that transform or transition as the visitor moves through the page.
- Featured projects with layered, overlapping or sequential presentation where appropriate.
- Image or visual parallax where it adds depth and meaning.
- Clear transitions between narrative chapters.
- Content must remain readable and accessible; animation must not obstruct access or force visitors to wait.

### 2.3 Interactive effects

The experience must include meaningful interactive visual behavior, selected to fit the chosen direction:
- Particle or generative visual elements.
- 3D elements or spatial visualisations.
- Mouse-responsive visuals and/or a custom cursor treatment.
- Interactive visualisations that communicate systems, projects or technical concepts.
- Interactions must degrade gracefully on touch devices and low-capability devices.

The proposals may vary in visual language and implementation technique, but all three must address all three mandatory pillars. A proposal that omits one pillar is incomplete.

## 3. Design principles and content constraints

- Distinctive engineering identity; avoid generic portfolio-template aesthetics.
- Strong typography, deliberate hierarchy and considered composition.
- Project-led storytelling: STMAA, Portfolio Aegis and other work presented as credible case studies with accurate status and evidence.
- Preserve the existing V2 content and bilingual Italian/English information architecture as the baseline.
- Do not invent clients, results, metrics, testimonials, revenue or project outcomes.
- Design desktop, tablet and mobile intentionally.
- Keep content accessible and usable without animation.
- Respect `prefers-reduced-motion`; provide reduced or static alternatives for motion-heavy effects.
- Maintain keyboard access, visible focus, contrast and semantic structure.
- Keep loading and runtime performance within reasonable limits; avoid unnecessary GPU-heavy effects, layout thrashing and excessive asset weight.

## 4. Technical and operational constraints

### Existing platform
- The website is a static HTML/CSS/JavaScript project published through GitHub Pages.
- Preserve the existing deployment and static-site workflow.
- Keep the current architecture unless a demonstrated technical requirement justifies a narrowly scoped change.
- Do not migrate to React, another framework, a backend or a different hosting platform by default.
- Animation libraries or 3D technologies (for example GSAP or Three.js) may be evaluated when the desired result cannot be implemented cleanly with the current stack. They are not pre-approved dependencies: justify the need, bundle-size impact, performance, accessibility, maintenance and fallback behavior before adoption.

### Protected behavior
- No changes to DNS, custom domain, GitHub Pages publishing settings, secrets, analytics configuration, privacy/legal behavior or email-only contact architecture as part of the redesign unless separately approved.
- No contact forms, server-side email, accounts, payments, checkout, booking or backend features.
- Keep the contact mechanism mailto-only.
- Preserve existing SEO metadata, canonical/hreflang, sitemap, robots, internal destinations and validated content unless a concrete approved change requires otherwise.

### Repository workflow
- Do not edit `main` directly.
- Every implementation starts from an up-to-date `main` on a dedicated branch and is delivered through a focused PR.
- Do not use the stale `feature/visual-redesign` or `v2-development` branches as implementation bases.
- Keep each PR limited to one coherent deliverable.
- No production change is considered approved merely because a preview or PR exists.

## 5. Work plan and exit criteria

### Phase 0 — Requirements and documentation checkpoint
**Status:** IN PROGRESS  
**Deliverable:** README and this roadmap aligned with the user's approved workflow.

- Record the PR #40 baseline.
- Replace the Penpot-dependent process with assistant-led, code-first previews.
- Record the three mandatory experience pillars.
- Explicitly reject the earlier static SVG proposals as deliverables.
- Preserve platform, content and production safeguards.

**Exit:** README and roadmap agree; no Penpot task is assigned to the user; no production implementation has started.

### Phase 1 — Current-site and technical analysis
**Status:** NOT STARTED  
**Deliverable:** concise technical baseline and inventory.

- Inspect the current HTML structure, CSS, JavaScript, assets, page inventory and bilingual routing.
- Identify existing navigation, hero, project, case-study and services components/patterns.
- Inspect current responsive breakpoints, animation behavior, accessibility affordances and static-site CI constraints.
- Record reusable elements, constraints and concrete issues that affect the redesign.
- Do not modify production files during this analysis.

**Exit:** current architecture and relevant constraints are documented; no speculative framework migration is proposed.

### Phase 2 — Visual reference research
**Status:** NOT STARTED  
**Deliverable:** curated visual reference set and implementation notes.

- Study real websites and reference examples for cinematic hero composition, scroll storytelling, 3D/particle interaction, typography and project presentation.
- Prefer references with inspectable behavior and credible live examples, not just static screenshots.
- Record the specific interaction or composition worth learning from and how it could translate to this site's content.
- Distinguish observed reference behavior from interpretation or implementation assumptions.
- Avoid copying a complete site's identity or assets.

**Exit:** a small, relevant reference set supports the three proposed directions and their interaction concepts.

### Phase 3 — Three distinct visual directions
**Status:** NOT STARTED  
**Deliverable:** three coherent design concepts, all including the three mandatory experience pillars.

For each direction define:
- Distinct visual identity, palette, typography, grid and composition.
- Hero narrative and animation sequence.
- Scroll-story structure and featured-project treatment.
- Particle/3D/mouse-responsive interaction concept.
- Navigation and language switch.
- Desktop and mobile behavior.
- Reduced-motion and touch-device alternatives.
- Performance/accessibility risks and implementation complexity.

The directions must be genuinely distinct in visual language, not minor color variations. All must retain the same mandatory capabilities.

**Exit:** three concepts can be compared on identity, clarity, credibility, usability, motion quality, accessibility, mobile behavior and technical feasibility.

### Phase 4 — Functional web previews
**Status:** NOT STARTED  
**Deliverable:** three separately runnable HTML/CSS/JavaScript preview experiences.

- Build each proposal as a functioning web page, not a static mockup, SVG board or Penpot/Figma deliverable.
- Each preview must demonstrate the hero animation, scroll storytelling and interactive effects.
- Use isolated preview files/routes or a dedicated preview branch so the published website remains unchanged.
- Make the previews usable on desktop and mobile viewports.
- Include reduced-motion behavior and touch fallbacks.
- Keep preview-only dependencies and assets isolated; do not silently add them to production.
- Provide a simple way for the user to open and compare the previews without installing design software.

**Exit:** all three previews load and function; core interactions can be observed; responsive and reduced-motion behavior receive an initial check; no production files or publishing configuration are changed.

### Phase 5 — Selection and implementation plan
**Status:** NOT STARTED  
**Deliverable:** selected direction and bounded implementation plan.

- Present the three previews with a concise comparison of strengths, trade-offs, performance and accessibility.
- Obtain the user's explicit choice before production implementation.
- Translate the selected direction into a component and page implementation plan.
- Decide whether any new library is genuinely necessary and document the reason.
- Keep any requested refinements scoped to the selected direction.

**Exit:** one direction is explicitly selected; implementation scope, dependencies and acceptance criteria are clear.

### Phase 6 — Selected design implementation
**Status:** NOT STARTED  
**Deliverable:** selected visual system implemented in the repository through PRs.

- Start from latest `main` on a dedicated feature branch.
- Implement the approved hero, scroll narrative and interactive effects.
- Preserve validated content, Italian/English parity, navigation, links, metadata and protected behavior.
- Extend the selected design to project/case-study and service pages in bounded increments.
- Keep changes reviewable and avoid unrelated refactors.

**Exit:** implementation matches the selected preview and all in-scope pages work without regressions; required CI passes.

### Phase 7 — Browser verification and release review
**Status:** NOT STARTED  
**Deliverable:** reviewed release candidate and evidence.

- Inspect actual browser rendering at representative desktop, tablet and mobile sizes.
- Verify hero, scroll and interactive effects, including touch and reduced-motion behavior.
- Check keyboard navigation, focus visibility, semantic structure, contrast, zoom/reflow and content access when animation is disabled.
- Check console/runtime errors, asset loading, layout stability and page weight.
- Verify Italian/English parity, navigation, internal links, metadata, canonical/hreflang, sitemap and robots.
- Confirm contact remains mailto-only and no protected production configuration changed.
- Run the existing static-site CI and the smallest additional relevant checks.
- Record screenshots and residual risks.
- Obtain explicit user authorization before merging a production PR.

**Exit:** required CI PASS, browser evidence recorded, no unresolved critical/high-severity defect, and explicit approval to merge. Verify GitHub Pages publication after the approved merge.

## 6. Acceptance criteria

The redesign is accepted only when:
1. It is materially distinct from the current V2 visual presentation.
2. It feels specific to a software/AI engineer rather than a generic portfolio template.
3. The hero includes progressive typography, coordinated entrance motion and a dynamic visual layer.
4. Scroll storytelling creates a coherent project narrative with purposeful transitions and suitable parallax/layering.
5. Interactive effects include meaningful particle/generative, 3D or spatial, and mouse-responsive behavior, plus an interactive technical visualisation.
6. All three pillars work together rather than feeling like unrelated effects.
7. The experience is usable on desktop and mobile, including touch devices.
8. Content remains accessible with reduced motion enabled and without requiring animation to understand the page.
9. Italian and English experiences remain coherent.
10. Performance, accessibility, SEO, existing links and static GitHub Pages behavior are not regressed.
11. Production changes occur only through reviewed PRs and explicit merge authorization.

## 7. Out of scope

- Asking the user to operate Penpot, Figma or another design tool.
- Static SVG boards as a substitute for functional web previews.
- Paid design subscriptions, templates, assets or services without explicit approval.
- Framework migration or backend development without a demonstrated requirement and separate approval.
- Contact forms, server-side email, accounts, payments, checkout or booking.
- Changes to domain, DNS, GitHub Pages settings, production secrets, analytics or legal behavior.
- Unsupported project claims, testimonials, clients, revenue or performance metrics.
- Reopening completed V2 content/SEO work without a concrete defect or requirement.
- Continuing the old `feature/visual-redesign` or `v2-development` branches.

## 8. Execution protocol

For every implementation PR:
1. Confirm latest `main` and branch from it.
2. Keep the PR limited to one roadmap deliverable.
3. Define observable acceptance criteria before implementation.
4. Run only the relevant local checks; rely on required CI for repository gates.
5. Inspect actual browser rendering for visual changes; do not claim visual verification without evidence.
6. Review both languages and representative viewports.
7. Merge only after review, CI PASS and explicit user authorization.
8. Update this roadmap with PR, commit, evidence, status and residual risks.

## 9. Historical checkpoint at cancellation

| Item | Status |
|---|---|
| V2 roadmap | CLOSED / archived; PR #39 merged |
| Latest documentation baseline | PR #40 merge commit `21295a94242a433e2a035e030c1099d4eaf712c1` |
| Static GitHub Pages architecture | Preserved; no migration approved |
| Earlier static SVG proposals | REJECTED; not implementation references |
| Penpot/Figma workflow | NOT REQUIRED; user does not operate design tools |
| Mandatory experience pillars | Hero animation + scroll storytelling + interactive effects |
| Phase 0 — documentation alignment | In progress on `docs/web-motion-redesign-workflow` |
| Phase 1 — current-site technical analysis | Next after documentation PR |
| Functional previews | Not started |
| Production redesign changes | None started or authorized |

**Cancellation decision:** stop visual research, new directions, preview development and production redesign. The three previews remain local experiments and are not approved for production. The active plan is now `docs/ROADMAP_POST_LANCIO.md`, whose next task is manual accessibility and responsive verification of the existing published design.
