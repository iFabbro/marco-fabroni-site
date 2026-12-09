# Marco Fabroni — Personal Website

Bilingual professional portfolio (Italian / English), built with static HTML, shared CSS and vanilla JavaScript, and published through GitHub Pages.

Production website: https://marcofabroni.com

## Project principles

- Keep the existing static architecture unless a concrete requirement justifies a change.
- Use HTML, CSS and vanilla JavaScript as the default. External libraries, services, fonts and other dependencies are allowed when they provide clear value; assess necessity, security, performance, accessibility, licensing, maintenance and fallback behavior before adding them.
- Preserve Italian / English parity, semantic HTML, responsive behavior, keyboard access and `prefers-reduced-motion`.
- Do not invent clients, testimonials, results, metrics, qualifications or commercial availability.
- Do not change production hosting, domain/DNS, analytics, legal disclosures or contact behavior without explicit approval.
- Keep production changes isolated in dedicated branches and pull requests. Never commit directly to `main`; merge only after explicit user approval.

## Repository map

- `index.html`: Italian homepage.
- `en/`: English pages.
- `case-studies/` and `en/case-studies/`: project case studies.
- `assets/`: shared styles, scripts, images and other static assets.
- `docs/`: technical baselines, project decisions and active roadmaps.
- `.github/workflows/`: repository checks and deployment workflows.

The site has no mandatory frontend framework or build step. Check the current workflow files before assuming how validation or deployment is configured.

## Active project documentation

- [Unified refactoring roadmap](docs/ROADMAP_REFACTORING.md) — current scope, priorities, phases, acceptance criteria and operational checkpoint.
- [Volleyball career prototype checkpoint](docs/PROTOTYPE_CARRIERA_STATO_2026-12-09.md) — approved visual baseline, verification status and next data-validation gate.
- [Volleyball career source audit](docs/VERIFICA_FONTI_CARRIERA_2026-12-09.md) — preliminary season-by-season evidence and unresolved 2024–25 affiliation.
- [Technical baseline, 8 December 2026](docs/BASELINE_TECNICA_SITO_2026-12-08.md) — historical technical snapshot; verify against current `main` before relying on it.
- [Post-launch roadmap archive](docs/ROADMAP_POST_LANCIO.md) — superseded by the unified roadmap.
- [Visual redesign roadmap archive](docs/ROADMAP_VISUAL_REDESIGN.md) — historical and cancelled workstream; not an active specification.

## Development workflow

1. Confirm the latest `main` and inspect the relevant files.
2. Work on one approved phase and one coherent scope at a time.
3. Create a dedicated branch from the latest `main`.
4. Define observable acceptance criteria before implementation.
5. Run relevant static checks and browser checks when behavior or presentation changes.
6. Review both languages and representative viewport sizes.
7. Open a focused pull request with evidence, test results and known limitations.
8. Wait for explicit approval before merging.

Do not treat an existing prototype branch as production-approved. The workflow simulator prototype is tracked separately in `feature/workflow-simulator-preview`; its status and integration gates are recorded in the active roadmap.
