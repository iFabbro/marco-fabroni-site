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

V2 DEVELOPMENT STATUS
- Development branch: v2-development
- Current V2 baseline: PR #38 merged on 7 December 2026 (merge commit 9903caf).
- PR #33 — positioning and information architecture: merged into v2-development (merge commit 1bbbb642).
- PR #34 — homepage and primary navigation: merged into the PR #33 feature chain and included in v2-development.
- PR #35 — bilingual engineering case-study details: merged into v2-development (merge commit 7eb9281).
- PR #36 — Services & Consulting: merged into v2-development (merge commit 088ac884).
- PR #37 — Technical authority and editorial content: merged into v2-development (merge commit 5e90019). Adds a bilingual technical note on verifying AI-generated code.
- PR #38 — Credibility, SEO and conversion: merged into v2-development (merge commit 9903caf).
- PR #39 — Final V2 verification and production-promotion candidate: prepared from release/v2-final-verification to main; merge remains unauthorized pending explicit approval.
- Production branch main remains unchanged until the PR #39 review is complete and the user explicitly authorizes its merge. The local preview was manually reviewed by the owner; detailed viewport coverage is not recorded.
- Portfolio Aegis must not be presented as FIFO-validated until controlled verification is complete.

