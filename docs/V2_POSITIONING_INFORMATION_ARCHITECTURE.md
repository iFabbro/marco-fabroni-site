# V2.0 — Positioning & Information Architecture

**Repository:** `iFabbro/marco-fabroni-site`  
**Roadmap item:** PR #33  
**Status:** proposed specification for review  
**Target branch:** `v2-development`  
**Production impact:** none

## 1. Positioning

### Primary identity

**Applied AI & Software Engineering**

Italian expression: **Intelligenza artificiale applicata e ingegneria del software**.

The website presents one technical profile: identifying concrete problems, translating them into requirements, directing the design and development of software and AI-assisted workflows, and evaluating results through tests and evidence.

The positioning must not imply that every project is production-ready, commercially deployed, profitable or independently hand-coded. Describe the actual contribution: project direction, requirements, prioritisation, architecture and trade-off decisions, AI-assisted development coordination, PR/CI workflow, testing and evidence review.

### Two audience paths

1. **Engineering Portfolio** — recruiters, engineering teams and technical collaborators. Their questions: What has been built? What was the architecture? What decisions were made? What is the person's contribution? What evidence and limitations exist?
2. **Services & Consulting** — professionals, freelancers and small businesses. Their questions: Which problems can be addressed? What can be delivered? How does the engagement work? What are the boundaries? How can they make contact?

These are two entry paths into the same profile, not two separate brands or competing identities.

## 2. Information architecture

### Proposed page map

| Page | Purpose | Primary audience |
|---|---|---|
| Home | Explain positioning and route visitors to one of the two paths | Both |
| Engineering Portfolio | Present selected work, technical approach and case studies | Technical |
| Project case study | Explain one project with traceable evidence and limitations | Technical |
| Services & Consulting | Explain the five service areas, deliverables and engagement boundaries | Business |
| Service detail / section | Explain problem, use cases, approach, deliverables and related evidence | Business |
| About / Profile | Professional background, role, skills, CV and relevant experience | Both |
| Publications | Catalogue books and digital resources, clearly separated from engineering case studies | Both |
| Contact | Direct email contact and realistic expectations | Business / Both |
| Legal pages | Privacy, cookies and terms | Both |

The page map is a logical structure, not a requirement to create a separate HTML file for every item. The static site may implement the two main paths as dedicated pages or well-defined sections, provided navigation, direct links and page hierarchy remain clear.

### Primary navigation

Recommended desktop and mobile navigation:

- **Home**
- **Engineering Portfolio**
- **Services**
- **About**
- **Publications**
- **Contact**
- IT / EN language switch

The two audience paths must be visually prominent. Avoid duplicating the full navigation in separate desktop/mobile lists with inconsistent labels or content.

## 3. Homepage hierarchy

The homepage should answer, in this order:

1. **Who:** Marco Fabroni — Applied AI & Software Engineering.
2. **What:** directs and develops software projects and applied AI workflows, from requirements and architecture to testing and evidence review.
3. **For whom / route:** two clear calls to action:
   - Explore Engineering Portfolio
   - Explore Services & Consulting
4. **Proof:** a small selection of projects with status labels and links to detailed case studies.
5. **Working approach:** requirements → architecture and scope → implementation → testing and review.
6. **Profile and contact:** concise background, CV and direct email.

Do not place long service descriptions, publication catalogues, financial biography or extensive FAQ content ahead of the two audience paths. The homepage is an orientation and routing page, not a container for every detail.

## 4. Current content disposition

| Current content | Decision | Rationale |
|---|---|---|
| Hero / approach | Retain and rewrite | Establish the single technical identity and explain the working method |
| Five service cards | Move / condense | Keep a concise summary on Home; full descriptions belong under Services |
| Selected projects | Retain, restructure | Make evidence and project status visible; detailed narratives belong in case studies |
| STMAA | Retain as flagship case study | Explicitly experimental; no profitability or production-readiness claim |
| Caronno Volley concept | Retain as secondary case study | Clearly label as an independent concept, not an official commission |
| Personal website | Retain as case study | Demonstrates bilingual static-site engineering and publishing |
| Publications | Retain as a separate destination | Editorial products are not software engineering case studies |
| Finance / investing section | Move out of primary homepage hierarchy | Keep only relevant, carefully qualified background/publication information under About or Publications; avoid presenting it as regulated financial advisory |
| Profile / skills / experience / CV | Consolidate under About | One authoritative professional profile |
| FAQ | Reduce and relocate | Keep only practical questions that remove real contact or scope uncertainty |
| Contact | Retain, simplify | Direct `mailto` contact; do not imply that the site sends or processes messages |
| Legal pages | Retain | Review only when actual site behavior or services change |

Do not delete useful content in PR #33. This table defines the intended destination and hierarchy for later implementation PRs.

## 5. Engineering Portfolio content model

The portfolio landing page should show selected projects as evidence-led summaries. Each case study should use this structure where applicable:

1. Project name, category and current status.
2. Problem / context and objective.
3. Scope and explicit non-goals.
4. Architecture and technology.
5. Actual personal role and contribution.
6. Key technical decisions and trade-offs.
7. Problems encountered and resolution.
8. Tests, CI, review process and verifiable results.
9. Repository, screenshots, diagrams or other evidence.
10. Limitations, unresolved gaps and next steps.

Project-specific constraints:

- **STMAA:** describe as an experimental Python framework and an AI-assisted engineering case study. State clearly that profitability and production readiness have not been demonstrated. Distinguish implemented controls and tests from unresolved validation.
- **Personal Website:** describe the actual static bilingual site, frontend, responsive behavior, accessibility/SEO and GitHub Pages workflow.
- **Portfolio Aegis:** do not claim FIFO correctness or validated portfolio reconstruction until controlled verification is complete. Until then, label it as work in progress or omit it from the validated-project selection.
- **Caronno Volley:** retain the independent-concept qualification; do not imply a client commission.

## 6. Services & Consulting content model

Keep the five existing service areas, with consistent structure:

1. AI & Workflow Automation.
2. Web Design & Development.
3. Custom Software & Python.
4. Data Analysis & Financial Tools.
5. Digital Consulting & AI Training.

For each service describe:

- Customer problem and suitable use cases.
- Possible deliverables and what is actually included.
- Working method and information needed to scope the work.
- Boundaries, exclusions and dependencies.
- Related portfolio evidence, only where relevant.
- Clear contact action.

Avoid guaranteed outcomes, invented clients, testimonials, prices or claims of professional authorisation. Finance-related work must not be presented as personalised investment advice.

## 7. About, Publications and Contact

**About** consolidates the professional profile, CV, skills and relevant experience. Separate demonstrated technical work from independent study, personal investing and training. Do not inflate credentials or imply professional registrations that are not held.

**Publications** remains a distinct catalogue for books and digital resources. Clearly identify external destinations (Amazon / Gumroad) and do not mix publication sales with service enquiries.

**Contact** uses the existing direct email link. State that the visitor's email application opens; the website itself does not receive, store or send the message.

## 8. Italian / English terminology

Use consistent equivalent labels across both languages:

| English | Italian |
|---|---|
| Applied AI & Software Engineering | Intelligenza artificiale applicata e ingegneria del software |
| Engineering Portfolio | Portfolio tecnico |
| Services & Consulting | Servizi e consulenza |
| Selected Projects | Progetti selezionati |
| Case Study | Caso studio |
| Working Approach | Metodo di lavoro |
| Deliverables | Risultati / deliverable |
| Scope & Limitations | Perimetro e limiti |
| About | Profilo |
| Publications | Pubblicazioni |
| Contact | Contatti |

Italian and English pages must preserve the same information hierarchy, project status, qualifications, evidence links and calls to action. Translation must be natural rather than literal where needed, without changing factual meaning.

## 9. Content and trust rules

- Every technical or quantitative claim must be traceable to repository evidence, tests, screenshots or an explicit qualification.
- Label work as production, prototype, experiment, concept or work in progress accurately.
- Distinguish personal contribution from AI-generated implementation and contributions by other people or tools.
- Do not invent clients, commercial results, testimonials, certifications, metrics or endorsements.
- Do not claim STMAA profitability or production readiness.
- Do not claim Portfolio Aegis FIFO correctness before verification.
- Do not imply the website has backend contact, booking, payment or account functionality.

## 10. Acceptance criteria for PR #33

- [ ] One primary positioning is defined and consistently expressed.
- [ ] Two distinct audience paths and their needs are documented.
- [ ] Proposed page map and primary navigation are defined.
- [ ] Homepage hierarchy is explicit and prioritises routing and proof.
- [ ] Every current major content area has a documented destination or disposition.
- [ ] Portfolio case-study and service content models are defined.
- [ ] Italian / English terminology and parity requirements are documented.
- [ ] Project-specific evidence and claim restrictions are explicit.
- [ ] No production HTML, CSS, JavaScript, DNS, Pages settings or live deployment changes are included.

## 11. Deferred decisions

The following belong to implementation/design PRs, not this specification:

- Exact visual design, colors, typography, spacing and animation.
- Whether every logical destination is a separate HTML page or a section.
- Detailed responsive component behavior.
- Final copywriting for each page.
- Any new analytics events or privacy changes.

**Outcome:** this document is the approved structural reference for PR #34–#38. Changes to its core positioning or page hierarchy should be recorded explicitly rather than introduced implicitly during implementation.
