# Website V2.0 Roadmap

> **ARCHIVED — 8 December 2026.** This implementation roadmap is closed and superseded by [`ROADMAP_VISUAL_REDESIGN.md`](ROADMAP_VISUAL_REDESIGN.md). Historical PR scope and execution evidence below are retained; do not resume this roadmap.


**Repository:** `iFabbro/marco-fabroni-site`  
**Development branch:** `v2-development`  
**Production branch:** `main`  
**Baseline:** `9903caf4dc9eac54ee9445f6c3e22ca9c28c1f2e` (PR #38 merged, 7 December 2026)  
**Status:** CLOSED / SUPERSEDED on 8 December 2026; PR #39 merged into main on 7 December 2026  
**Production:** GitHub Pages at `marcofabroni.com`

## 1. Purpose

Develop a substantial V2 of the personal website without changing the currently published site. V2 should make the professional positioning clearer and support two distinct audiences through one coherent technical identity:

**Applied AI & Software Engineering**

1. **Engineering Portfolio** — recruiters, technology companies and technical collaborators: projects, architecture, skills, technical decisions and CV.
2. **Services & Consulting** — businesses and professionals: concrete problems addressed, solutions, working method and contact.

The site remains a bilingual Italian/English portfolio. The objective is not to add sections for their own sake, but to improve clarity, credibility, evidence and conversion.

## 2. Branching and production safeguards

- `main` remains the production branch and must not receive V2 development commits.
- All V2 work starts from and targets `v2-development`.
- Create a dedicated feature branch for each implementation PR; merge feature PRs into `v2-development` only after review and required CI.
- Do not change GitHub Pages publishing settings, custom domain, DNS, HTTPS, production secrets or analytics configuration as part of ordinary V2 development.
- Preview and test V2 locally or through an isolated preview. Do not publish unfinished V2 to `marcofabroni.com`.
- No PR from `v2-development` to `main` until the complete V2 has passed its final acceptance checks and the user explicitly authorizes promotion.
- The final production promotion is one deliberate PR from `v2-development` to `main`; merge only with explicit approval.
- Keep the existing production site available and unchanged throughout development.

## 3. Product and content principles

- One technical identity, with two clear paths: Engineering Portfolio and Services & Consulting.
- Lead with verifiable work and technical substance rather than broad claims.
- Distinguish demonstrated experience, active experiments, prototypes and future plans.
- Describe the user's actual contribution accurately: project direction, requirements, prioritisation, architecture decisions, coordination of AI-assisted development, PR/CI workflow, testing and evidence review where supported. Do not imply manual authorship of every code component.
- Do not describe STMAA as profitable or production-ready without new evidence.
- Do not present Portfolio Aegis as validated until its FIFO/core behavior has been verified and documented.
- Preserve useful elements of the current visual identity where they support readability and recognition; redesign is allowed on this isolated branch.
- Maintain substantive parity between Italian and English pages.
- Avoid invented customers, commercial outcomes, performance metrics, certifications or endorsements.

## 4. Implementation roadmap

### PR #33 — Positioning and information architecture

**Goal:** settle the V2 message and the site's structure before changing the interface.

Deliverables:
- Define the primary positioning around Applied AI & Software Engineering.
- Establish the two audience paths: Engineering Portfolio and Services & Consulting.
- Define homepage hierarchy, navigation, page map and bilingual terminology.
- Decide which current sections are retained, merged, moved or removed.
- Specify the content required by each project case study and service page.

Acceptance:
- A reader can identify the technical profile and choose the relevant path quickly.
- IT and EN structures express the same positioning.
- No implementation redesign is bundled into this specification PR unless needed to document the information architecture.

### PR #34 — Homepage and navigation

**Goal:** implement the approved positioning and make the two paths immediately understandable.

Deliverables:
- Refine hero message and hierarchy.
- Add two clear calls to action for Engineering Portfolio and Services & Consulting.
- Make selected projects and technical evidence easier to discover.
- Simplify navigation and remove repeated or competing messages.
- Preserve responsive behavior, accessibility fundamentals and the existing brand recognition.

Acceptance:
- Both audience paths are visible without scrolling through unrelated content.
- Navigation remains usable on desktop and mobile.
- No production configuration is changed.

### PR #35 — Engineering Portfolio and technical case studies

**Goal:** make the technical work assessable by recruiters and engineering collaborators.

Each substantial case study should cover, where evidence exists:
- Problem and context.
- Goal and scope.
- Architecture and technology choices.
- The user's actual role and contribution.
- Important technical decisions and trade-offs.
- Problems encountered and how they were addressed.
- Tests, CI and verified results.
- Screenshots, diagrams and relevant code/repository links.
- Current status, limitations and next steps.

Priority projects:
1. **STMAA** — flagship case study for AI-assisted engineering, Python systems, architecture, controls, testing, PR/CI workflow and evidence-driven development. Clearly state the experimental status and any unclosed validation gaps.
2. **Personal Website** — static bilingual site, information architecture, responsive frontend, accessibility/SEO and GitHub Pages publishing.
3. **Portfolio Aegis** — include only after FIFO reconstruction and core portfolio behavior have been verified with controlled evidence. Until then, label it as work in progress or omit claims of correctness.

Acceptance:
- Every technical claim is traceable to repository evidence, tests, screenshots or an explicit qualification.
- The user's role is accurately represented.
- No unsupported profitability, production-readiness or business-impact claims.

### PR #36 — Services & Consulting

**Goal:** turn the existing service categories into clear, credible problem/solution propositions.

Retain and refine the five existing areas:
1. AI & Workflow Automation.
2. Web Design & Development.
3. Custom Software & Python.
4. Data Analysis & Financial Tools.
5. Digital Consulting & AI Training.

For each area:
- Describe the customer problem and suitable use cases.
- Explain the possible deliverable and working approach.
- Link to relevant evidence or case studies where available.
- State relevant boundaries and exclusions.
- Provide a clear contact path.

Acceptance:
- Services describe concrete outcomes and realistic scope, not generic promises.
- The five areas remain coherent with the Engineering Portfolio.
- No invented testimonials, customer logos, prices or guaranteed results.

### PR #37 — Technical authority and editorial content

**Goal:** demonstrate technical reasoning through a small number of substantive publications.

Potential subjects:
- How to verify AI-generated code.
- Controls and evidence in AI-assisted software engineering.
- Architecture, testing and CI for small software projects.
- Lessons from STMAA, including limitations and validation gaps.
- FIFO reconstruction and data integrity, after Portfolio Aegis verification.

Deliverables:
- Publish only articles with original reasoning and concrete examples.
- Add a lightweight “Now” or “Current Focus” section if it provides useful, maintainable context.
- Maintain Italian/English consistency; do not force a publishing cadence.

Acceptance:
- Each article adds evidence or insight not already repeated elsewhere.
- Technical statements are supported and limitations are explicit.
- No low-value placeholder content.

### PR #38 — Credibility, SEO and conversion

**Goal:** strengthen the path from discovery to evaluation and contact.

Review and implement where justified:
- CV and professional profile links.
- GitHub and relevant project links.
- Social preview / Open Graph image and metadata.
- SEO titles, descriptions, canonical and hreflang consistency.
- Search Console and indexing checks.
- Plausible events for meaningful CV, GitHub and contact-link interactions, respecting the existing privacy approach.
- Accessibility, mobile behavior and performance.

Acceptance:
- Metadata and language alternates are consistent across IT/EN pages.
- Analytics records only the intended interactions and remains accurately described in privacy information.
- No unnecessary tracking, dependencies or backend services are introduced.

### PR #39 — Final V2 verification and production promotion candidate

**Goal:** verify the complete V2 on the development branch and prepare a controlled production release.

Checks:
- All internal links, anchors, assets and navigation.
- Italian/English content parity and language metadata.
- Desktop, tablet and mobile layouts.
- Keyboard navigation, visible focus, zoom/reflow and relevant screen-reader checks.
- SEO metadata, canonical, hreflang, sitemap and robots.
- Performance and accessibility checks proportionate to the site.
- Screenshots of the final pages at representative viewports.
- CI and deployment/preview verification.
- Review of all claims, case-study evidence, privacy and contact behavior.

Acceptance:
- No open critical/high-severity defects.
- Remaining limitations are documented.
- The V2 branch is stable and ready for a single promotion PR.
- Open the final PR from `v2-development` to `main`; do not merge until the user explicitly approves.
- Verify the production domain after the approved merge and publication.

## 5. Out of scope unless separately approved

- Changes to DNS, domain ownership, GitHub Pages configuration or production publishing settings during development.
- Backend, contact forms, server-side email, accounts, payments, checkout or booking functionality.
- Unverified customer stories, revenue claims, testimonials, certifications or quantitative outcomes.
- A framework migration or dependency-heavy redesign without a demonstrated need.
- Publishing experimental or unfinished V2 content to the production domain.

## 6. Execution and change control

For each PR:
1. Confirm the current `v2-development` head.
2. Create a focused feature branch from `v2-development`.
3. Implement only the approved PR scope.
4. Run the smallest relevant local checks and required CI.
5. Review the rendered result in Italian and English, including responsive behavior where relevant.
6. Merge into `v2-development` only after checks pass and review is complete.
7. Update this roadmap with PR number, commit, evidence, status and residual risks.

Do not restart completed checks without a regression or a material reason. Do not expand a PR's scope without recording why it is necessary.

## 7. Current status

| Item | Status |
|---|---|
| Production baseline | `main` remains the production branch; V2 changes are isolated |
| V2 development branch | Retired as active workstream; 5 commits behind main at checkpoint |
| PR #33 — positioning / information architecture | MERGED into `v2-development`; merge commit `1bbbb642` |
| PR #34 — homepage / primary navigation | MERGED into the PR #33 feature chain and included in the V2 baseline |
| PR #35 — engineering portfolio / bilingual case studies | MERGED into `v2-development`; merge commit `7eb9281` |
| PR #36 — Services & Consulting | MERGED into `v2-development`; merge commit `088ac884` |
| PR #37 — technical authority / editorial content | MERGED into `v2-development`; merge commit `5e90019` |
| PR #38 — credibility, SEO and conversion | MERGED into `v2-development`; merge commit `9903caf` |
| PR #39 — final V2 verification / production-promotion candidate | MERGED into `main` on 7 December 2026; merge commit `baa1c491` |
| Production changes | None authorized by V2 development |
| Final promotion to `main` | Not authorized; requires final acceptance and explicit user approval |

### Execution record

- **PR #33:** positioning and information architecture documented; merged 7 December 2026.
- **PR #34:** homepage and primary navigation implementation; merged into the PR #33 feature branch and therefore included in the V2 development history.
- **PR #35:** bilingual engineering case-study details finalized; merged 7 December 2026, commit `7eb9281a304cc2b8504ea55e0f3d19fd1dac9a2d`.
- **PR #36:** dedicated bilingual Services & Consulting detail pages and homepage entry links; merged 7 December 2026, commit `088ac884a45272c08c0a14b078a55b7521be45e9`.
- **PR #37:** merged 7 December 2026, commit `5e90019ad195b9a475aa1e996e4a83fdf1b1fb86`; bilingual technical note on verifying AI-generated code, linked from the existing Publications section.
- **PR #38:** merged 7 December 2026, commit `9903caf4dc9eac54ee9445f6c3e22ca9c28c1f2e`; improves professional links, SEO/social metadata, sitemap coverage and explicit Plausible conversion events.
  - Added visible LinkedIn/GitHub profile links alongside the existing CV link in both languages.
  - Standardised title/description/robots/canonical/hreflang and Open Graph/Twitter metadata across the 12 public bilingual content pages; added a branded 1200×630 PNG social-preview asset.
  - Corrected Services hreflang URLs and added both Services and technical-note language pairs to the sitemap (15 URLs total).
  - Added Plausible events for CV, GitHub and contact-email clicks; updated the bilingual privacy notice and enabled the existing analytics snippet on both Services pages.
  - Static checks: metadata tags present on all 12 pages; language alternates resolve to the paired canonical URLs; sitemap URL blocks balanced; social asset exists; event categories are disclosed in the Italian privacy notice.
  - Not verified: Search Console ownership/indexing, live Plausible goal configuration, third-party social crawler rendering, browser/responsive visual review. The existing Actions workflow is limited to PRs targeting `main`, so no CI pass is claimed for this PR targeting `v2-development`.

**PR #39 final verification record:**
- Created `release/v2-final-verification` from the merged V2 baseline `9903caf`.
- Removed a duplicated LinkedIn/GitHub profile-links block from both Italian and English homepages; the duplicate was present twice per homepage.
- Reconciled README and roadmap with the actual PR #38 merge state and this release-candidate PR.
- The existing `Static site checks` workflow runs on PRs targeting `main`; its Plausible tracker assertions will be evaluated on this PR.
- Manual preview: owner reports the local server and website display are OK. No claim is made for an exhaustive viewport, assistive-technology, social-crawler or Search Console test.
- Residual external checks: confirm Plausible goals in its dashboard; validate social preview with external crawlers; review Search Console indexing after publication.

**Closure note (8 December 2026):** PR #39 was merged into `main` (merge commit `baa1c491ffd4e98cec84113b33f02bb3f79b1208`). This V2 roadmap is retained as historical execution record and is no longer the active plan. The former `v2-development` branch is 5 commits behind `main`; do not use it as the base for new work. The visual redesign is governed by `docs/ROADMAP_VISUAL_REDESIGN.md`.
