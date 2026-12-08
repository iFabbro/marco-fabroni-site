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
- Current source baseline: main at PR #40 merge commit 21295a94242a433e2a035e030c1099d4eaf712c1.
- PRs #33–#40 are complete. The V2 implementation/release roadmap is closed; the active redesign plan is docs/ROADMAP_VISUAL_REDESIGN.md.
- The former v2-development branch and old feature/visual-redesign branch are stale and are not approved implementation bases. Start all new work from the latest main.
- The redesign must deliver all three interaction pillars: (1) cinematic hero animation with progressive typography, entrance motion and dynamic backgrounds; (2) scroll storytelling with transforming sections, overlapping project narratives and parallax; (3) interactive effects including particles, 3D elements, mouse-responsive visuals and interactive system visualisations.
- These three pillars are mandatory capabilities of the resulting website. They are not three alternative directions: every visual proposal must explain how all three are integrated coherently.
- The design workflow is code-first and assistant-led. No Penpot, Figma or other design-tool operation is required from the user. The three alternatives will be implemented as separate, runnable HTML/CSS/JavaScript preview pages, not static mockups or importable design files.
- Work sequence: inspect the current site and architecture; research visual references; define three distinct visual directions; build three functional previews; obtain the user's direction choice; implement the selected direction in the repository; verify browser rendering, responsive behavior, accessibility, performance and animation behavior.
- Keep the existing bilingual content and information architecture as the baseline unless a specific approved design decision requires a change.
- Preserve the static GitHub Pages deployment, email-only contact, privacy/legal behavior, analytics, domain/DNS and publishing configuration. No backend, checkout, booking or contact-form work is authorized.
- Keep the existing HTML/CSS/JavaScript architecture unless a demonstrated requirement justifies a narrowly scoped technical change. Additional animation/3D libraries may be evaluated only when needed; document their performance, accessibility, maintenance and bundle-size trade-offs before adoption.
- All work starts from a dedicated branch based on current main and is delivered through PR. Do not edit main directly.
- The previous SVG proposal files were rejected and are not design references or approved implementation material.
- This checkpoint records the approved workflow and requirements; it does not claim that research, previews, animations or production implementation have been completed.
