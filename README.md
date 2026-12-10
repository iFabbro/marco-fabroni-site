# Marco Fabroni — Personal Website

Bilingual professional portfolio (Italian / English), built with static HTML, shared CSS and vanilla JavaScript. The repository documentation identifies GitHub Pages as the publishing platform; the effective Pages and DNS configuration must be checked before assuming the live deployment state.

Production domain configured in the repository: https://marcofabroni.com

## Project principles

- Keep the existing static architecture unless a concrete requirement justifies a change.
- Use HTML, CSS and vanilla JavaScript as the default. External libraries, services, fonts and other dependencies are allowed when they provide clear value; assess necessity, security, performance, accessibility, licensing, maintenance and fallback behavior before adding them.
- Preserve Italian / English parity, semantic HTML, responsive behavior, keyboard access and prefers-reduced-motion.
- Do not invent clients, testimonials, results, metrics, qualifications or commercial availability.
- Do not change production hosting, domain/DNS, analytics, legal disclosures or contact behavior without explicit approval.
- Keep production changes isolated in dedicated branches and pull requests. Never commit directly to main; merge only after explicit user approval.

## Repository map

- index.html: Italian homepage.
- en/: English pages.
- case-studies/ and en/case-studies/: project case studies.
- assets/: shared styles, scripts, images and other static assets.
- docs/: technical baselines, project decisions and active roadmaps.
- .github/workflows/: repository checks. Check the current workflow files before assuming how validation or deployment is configured.

The site has no mandatory frontend framework or build step.

## Active project documentation

- [Main portfolio roadmap](docs/ROADMAP_REFACTORING.md) — current scope, priorities, phases, acceptance criteria and operational checkpoint.
- [Premium cinematic landing page roadmap](docs/ROADMAP_LANDING_PAGE_CORE_CINEMATIC.md) — approved THE CORE + FROM IDEA TO SYSTEM direction, scope, technical constraints, phases and acceptance criteria.
- [Technical baseline, 10 December 2026](docs/BASELINE_TECNICA_SITO_2026-12-10.md) — repository snapshot, verified findings and unresolved hosting/content checks.
- [Historical technical baseline, 8 December 2026](docs/BASELINE_TECNICA_SITO_2026-12-08.md) — pre-PR #80 snapshot; superseded for current-state decisions.
- [Post-launch roadmap archive](docs/ROADMAP_POST_LANCIO.md) — superseded by the main roadmap.
- [Visual redesign roadmap archive](docs/ROADMAP_VISUAL_REDESIGN.md) — historical and cancelled workstream; not an active specification.

## Development workflow

1. Confirm the latest main and inspect the relevant files.
2. Work on one approved phase and one coherent scope at a time.
3. Create a dedicated branch from the latest main.
4. Define observable acceptance criteria before implementation.
5. Run relevant static checks and browser checks when behavior or presentation changes.
6. Review both languages and representative viewport sizes.
7. Open a focused pull request with evidence, test results and known limitations.
8. Wait for explicit approval before merging.

Do not treat an existing prototype branch as production-approved. The workflow simulator prototype is tracked separately in feature/workflow-simulator-preview; its status and integration gates are recorded in the active roadmap.
