# Post-launch integrity audit — 6 December 2026

**Repository:** `iFabbro/marco-fabroni-site`  
**Audit branch:** `fix/post-launch-integrity`  
**Scope:** bilingual static pages, internal references, assets, SEO files, legacy routes and contact architecture.

## Executive result

The earlier repository scan recorded 18 HTML files, zero missing local `href`/`src` targets and zero broken in-page anchors. It also confirmed eight sitemap URLs mapped to tracked pages. Those results describe the pre-remediation source and are retained as historical evidence.

The contact architecture has been simplified:
- Contact forms have been removed from the Italian and English homepages.
- The only contact action on both pages is `mailto:fabronimarco@gmail.com`.
- Contact endpoint metadata, frontend submission logic and obsolete form styles/translations have been removed.
- The server-side contact and checkout functions and the old hosting configuration files have been deleted.
- README, privacy notice, site information, roadmap and bilingual case study now describe the static GitHub Pages site and email-only contact.

The website does not send email or transmit contact messages through a backend. Clicking the email link opens the visitor's configured email application; sending and subsequent message handling occur outside the website.

## 1. Previously recorded static checks

| Check | Earlier result | Qualification |
|---|---|---|
| Tracked HTML pages enumerated | PASS — 18 pages | Historical pre-remediation scan |
| Internal `href` / `src` references | PASS — 0 missing targets | Historical source scan |
| In-page fragment references | PASS — 0 broken anchors | Historical source scan |
| Referenced local assets | PASS | Historical source scan |
| Sitemap | PASS — 8 URLs mapped to tracked pages | Sitemap content unchanged by the contact change |

The earlier scan was source-based. It does not replace browser rendering or HTTP checks against the published host.

## 2. Current PR-head targeted checks

**Result: 12/12 PASS.**

- Italian and English contact sections each expose one direct email link to the same address.
- Neither homepage contains a form, form status element or contact API metadata.
- JavaScript contains no contact submission handler, endpoint selection or form payload handling.
- CSS contains no remaining contact-form styles.
- README, privacy notice, terms and roadmap describe email-only contact and static hosting.
- No active file in the checked set contains references to the retired hosting provider.
- The previous hosting configuration and both server-side function files are absent from the PR branch.

These are targeted source checks, not a repeat of the full 18-page audit or a browser test.

## 3. Canonical, hreflang, sitemap and robots

The previous audit recorded:
- `robots.txt` advertises `https://marcofabroni.com/sitemap.xml`.
- `sitemap.xml` contains eight URLs: the IT/EN homepages and the three bilingual case studies.
- The homepage and case-study pages expose canonical and reciprocal hreflang references.

These earlier checks have not been repeated on the current PR head because the contact change does not modify SEO metadata, sitemap or robots.

## 4. Hosting and legacy routes

The intended architecture is a static website published through GitHub Pages. No platform-specific hosting configuration or server-side function is required.

GitHub Pages does not interpret platform-specific redirect configuration. Previous live checks reported 404 responses for `/offerte/consulenza.html` and `/en/offers/consulting.html`; `/payment-success.html` returned a static legacy page. No new redirect behavior is claimed by this report.

## 5. Live verification

Live availability and published-page behavior have not been reverified after the current source changes. The live checks previously supplied by the user apply to the pre-merge production version, not this PR head.

After merge and publication, verify:
1. Italian and English homepages load correctly.
2. Both contact links open the configured email application with the correct recipient.
3. Sitemap, robots and the six case-study pages remain reachable.
4. Legacy route behavior matches the intended static-site behavior.

## 6. Changes and safety

- No DNS records, production variables or external service settings were changed.
- No API keys, credentials or email secrets were added.
- No real email was sent.
- No production payment or booking flow was enabled.
- No server-side email delivery remains in the website source.

**Conclusion:** the contact design is now a static email link rather than a website form/backend. Targeted source checks PASS; post-merge live verification remains pending. Keep PR #14 in Draft until the required repository and deployment gates are satisfied.
