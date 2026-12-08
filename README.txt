MARCO FABRONI — PERSONAL WEBSITE
Italian / English · Static portfolio

CONTENTS
- index.html and en/index.html: bilingual portfolio and direct email contact
- styles.css / script.js: responsive layout and language switching
- case-studies/: bilingual project case studies
- privacy.html, cookie.html, terms.html: legal information pages
- assets/: CV and project screenshots
- robots.txt and sitemap.xml: search engine discovery

HOSTING AND CONTACT
- The public website is a static site published through GitHub Pages.
- The contact section contains a direct mailto link to fabronimarco@gmail.com. Plausible records CV Download, GitHub Link Click and Contact Email Click interactions; it does not collect email message contents. The corresponding goals may need to be enabled in the Plausible dashboard to appear in reports.
- There is no contact form, contact API, server-side email function or online checkout.
- Clicking the email link opens the visitor's configured email application. Message delivery and any subsequent handling depend on the visitor's email provider and the recipient's mailbox.
- No backend secrets or email-provider API keys are required by the website.

LEGACY ROUTES
- The portfolio does not offer bookings, checkout or online payments.
- GitHub Pages does not interpret platform-specific redirect configuration files. Legacy offer URLs may return 404 unless corresponding static redirect pages are added.
- payment-success.html is a static legacy page; it is not evidence of a payment or transaction.

PRIVACY / COOKIES
- Review privacy.html and cookie.html against the services actually enabled on the published site.
- Do not claim that a message is sent through the website: the site only opens a mailto link.
- Analytics or other third-party services must be described according to their actual configuration and applicable requirements.
- Legal pages require owner review; this README is not legal advice.

LOCAL PREVIEW
  python3 -m http.server 8000

SECURITY / LIMITATIONS
- Do not add secrets, credentials or API keys to frontend files or commit them to Git.
- The static website does not process payments, create bookings or send email server-side.

PROJECT CHECKPOINT — 8 DECEMBER 2026
- Current production/source baseline: main at merge commit baa1c491 (PR #39, Final V2 Verification & Production Candidate, merged 7 December 2026).
- PRs #33–#39 are complete; the V2 implementation/release roadmap is closed and superseded by docs/ROADMAP_VISUAL_REDESIGN.md.
- The former v2-development branch is not the active base for new work; GitHub comparison shows it is 5 commits behind main.
- The old feature/visual-redesign branch is stale (70 commits behind main) and is not an approved implementation base. Do not continue or merge it.
- New visual direction: distinctive, experimental engineering portfolio; strong typography, deliberate contrast, editorial/project storytelling and restrained purposeful motion. The existing V2 content and bilingual information architecture remain the content baseline unless the new roadmap approves a specific change.
- Free-first design workflow: Penpot Cloud Free for visual design/prototyping and VS Code for production implementation. No paid subscription or framework migration is approved.
- All work starts from a dedicated branch based on current main and is delivered through PR. Do not edit main directly.
- Production publishing, domain/DNS, GitHub Pages settings, privacy/legal behavior, analytics and contact architecture remain protected from this redesign unless separately approved.
- The new roadmap is a planning checkpoint, not evidence that the redesign has been implemented or visually validated.

