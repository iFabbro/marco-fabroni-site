# Post-launch integrity audit — 6 December 2026

**Repository:** `iFabbro/marco-fabroni-site`  
**Audit branch:** `fix/post-launch-integrity`  
**Scope:** bilingual static pages, internal references, assets, SEO files, legacy routes and contact architecture.

## Executive result

The earlier repository scan recorded 18 HTML files, zero missing local `href`/`src` targets and zero broken in-page anchors. It also confirmed eight sitemap URLs mapped to tracked pages. Those results describe the pre-remediation source and have not been rerun against the current PR head.

The contact architecture has now been simplified by request:
- The contact forms have been removed from the Italian and English homepages.
- The contact API endpoint metadata and JavaScript submission handler have been removed.
- The contact area now exposes a direct `mailto:fabronimarco@gmail.com` link.
- The server-side contact and checkout functions and their hosting configuration are being removed from the repository.
- The README and case-study deployment descriptions are being aligned with the static GitHub Pages setup.

No server-side email delivery is performed by the website. Clicking the email link opens the visitor's configured mail application; actual sending is handled outside the site.

## 1. Previously recorded static checks

| Check | Earlier result | Qualification |
|---|---|---|
| Tracked HTML pages enumerated | PASS — 18 pages | Historical pre-remediation scan |
| Internal `href` / `src` references | PASS — 0 missing targets | Must be rerun after current HTML edits |
| In-page fragment references | PASS — 0 broken anchors | Must be rerun after current HTML edits |
| Referenced local assets | PASS | Historical source scan |
| Sitemap | PASS — 8 URLs mapped to tracked pages | Sitemap content unchanged by the contact change |

The earlier scan was source-based. It does not replace browser rendering or HTTP checks against the published host.

## 2. Canonical, hreflang, sitemap and robots

The previous audit recorded:
- `robots.txt` advertises `https://marcofabroni.com/sitemap.xml`.
- `sitemap.xml` contains eight URLs: the IT/EN homepages and the three bilingual case studies.
- The homepage and case-study pages expose canonical and reciprocal hreflang references.

These checks have not been rerun on the current PR head.

## 3. Contact behavior after the change

The website no longer collects enquiry data through an HTML form and no longer sends requests to a server-side contact endpoint.

The only website contact action is:
`mailto:fabronimarco@gmail.com`

There is no website-side form submission, CORS preflight, email-provider integration or server-side message delivery to test. No real email has been sent as part of this change.

## 4. Hosting and legacy routes

The published site is a static GitHub Pages website. Platform-specific hosting configuration and server-side function files are not part of the intended architecture.

GitHub Pages does not interpret platform-specific redirect configuration. Legacy offer URLs therefore require static redirect pages if redirects are desired. Previous live checks recorded 404 responses for `/offerte/consulenza.html` and `/en/offers/consulting.html`; `/payment-success.html` returned a static page. No new redirect behavior is claimed by this report.

## 5. Live verification

Live availability, external link reachability and deployed page behavior have not been reverified as part of this source change. The earlier audit environment reported DNS resolution failure for `marcofabroni.com`.

Pending checks:
1. Re-run local link, asset and anchor validation against the updated PR head.
2. Confirm the IT/EN contact sections expose the same mailto destination and contain no form.
3. Confirm the repository contains no active references to the retired hosting provider or contact backend.
4. Verify the published IT/EN pages and sitemap from a network-enabled browser.

## 6. Changes and safety

- No DNS records, production variables or external service settings were changed.
- No API keys, credentials or email secrets were added.
- No real email was sent.
- No production payment or booking flow was enabled.

**Conclusion:** the contact design is now a static email link rather than a website form/backend. Static regression checks and live deployment verification remain pending for the updated PR head. Keep PR #14 in Draft until the relevant checks are complete.
