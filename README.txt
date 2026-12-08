MARCO FABRONI — PERSONAL WEBSITE
Italian / English · Static portfolio

PROJECT
- Repository: iFabbro/marco-fabroni-site
- Public website: https://marcofabroni.com
- The existing published visual design is retained. No visual redesign is currently planned.
- The active work is maintenance and measured optimization of the website already online.

SITE STRUCTURE
- index.html and en/index.html: bilingual portfolio and direct email contact
- styles.css / script.js: shared responsive styling and vanilla JavaScript
- case-studies/: bilingual project case studies
- privacy.html, cookie.html, terms.html: legal information pages
- assets/: CV and project screenshots
- robots.txt and sitemap.xml: search engine discovery

HOSTING AND CONTACT
- Static website published through GitHub Pages.
- Contact is a direct mailto link to fabronimarco@gmail.com.
- Plausible records CV Download, GitHub Link Click and Contact Email Click interactions; it does not collect email message contents. Goals may need to be enabled in the Plausible dashboard.
- There is no contact form, contact API, server-side email function, account system, booking flow or online checkout.
- Clicking the email link opens the visitor's configured email application. Delivery depends on the visitor's email provider and the recipient's mailbox.
- No backend secrets or email-provider API keys are required by the website.

TECHNICAL BASELINE
- Static multipage site using HTML, shared CSS and vanilla JavaScript.
- No application framework, package manager, bundler or build step is required.
- Preserve the current GitHub Pages deployment, custom domain, DNS, analytics, legal pages, SEO metadata and email-only contact behavior.
- Do not introduce frameworks, animation libraries or new dependencies for speculative improvements.

LOCAL PREVIEW
  python3 -m http.server 8000

PRIVACY / LEGAL
- Review privacy.html and cookie.html against the services actually enabled on the published site.
- Do not claim that a message is sent through the website: the site only opens a mailto link.
- Describe analytics and third-party services according to their actual configuration.
- Legal pages require owner review; this README is not legal advice.

SECURITY / LIMITATIONS
- Do not add secrets, credentials or API keys to frontend files or commit them to Git.
- The static website does not process payments, create bookings or send email server-side.
- Do not restore retired payment, checkout, booking, offer, form or backend functionality.

PROJECT CHECKPOINT — 8 DECEMBER 2026
- Current source baseline: main after PR #44, merge commit ee3fef79de0372b312bdaac62621141718c0cd07.
- PR #42 added the technical snapshot in docs/BASELINE_TECNICA_SITO_2026-12-08.md; that document remains a dated baseline, not a description of changes made by later PRs.
- PR #44 fixed all six legacy offer redirects: Italian routes now target /#servizi and English routes target /en/#services.
- PR #44 CI passed and the GitHub Pages deployment completed successfully. The six public legacy URLs were then manually checked by the owner and all six worked (6/6).
- The user has decided to retain the visual design already published at marcofabroni.com and stop the visual-redesign workstream.
- docs/ROADMAP_POST_LANCIO.md is the active plan for measured maintenance and optimization.
- docs/ROADMAP_VISUAL_REDESIGN.md is archived/cancelled and must not be treated as an active specification.
- The three standalone visual previews, including Engineering Lab, are exploratory artifacts only; none is approved for production implementation.
- Priority is to improve the existing site only where a reproducible defect, accessibility issue, performance measurement, content correction or external search/indexing evidence justifies the work.
- Preserve the current bilingual information architecture and visual identity. Do not create further design directions, motion prototypes or graphic redesign tasks.
- All changes start from the latest main on a dedicated branch and are delivered through a focused PR. Never edit main directly.
- Do not change production publishing settings, domain/DNS, secrets, analytics configuration, legal behavior or contact architecture without separate explicit approval.
- A PR is not permission to publish: obtain explicit user authorization before merging production changes.

ACCESSIBILITY / RESPONSIVE CHECKPOINT — 8 DECEMBER 2026
- Manual checks were performed by the site owner and reported as passed; this is owner-reported evidence, not an independent browser or assistive-technology test by the assistant.
- Keyboard navigation with TAB: PASS; no issues reported.
- Focus order/visibility, mobile navigation/content, 200%/400% zoom and essential screen-reader checks: PASS as reported by the owner.
- No reproducible issue was reported; no code change is proposed by this checkpoint.

NEXT APPROVED WORK
1. Recheck Google Search Console after Google's next sitemap fetch. Review sitemap status, Last read and discovered URLs; do not modify sitemap.xml or robots.txt without a reproducible technical error.
2. Make later performance, content, SEO or maintenance changes only when supported by measurements or new evidence.
