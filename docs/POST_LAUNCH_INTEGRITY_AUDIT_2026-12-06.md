# Post-launch integrity audit — 6 December 2026

**Repository:** `iFabbro/marco-fabroni-site`  
**Audited baseline:** `main` at `cde18829ef871dfcfe995d7e25a50445fdd5ddea`  
**Scope:** public IT/EN pages, three bilingual case studies, local references, anchors, assets, SEO files, legacy redirects and contact form source/configuration.

## Executive result

The repository-level checks found **no broken local links, missing local assets or broken in-page anchors** in the 18 tracked HTML files. The sitemap contains eight URLs (Italian and English homepage plus the three bilingual case studies), and those paths exist in the repository. The contact form markup and endpoint configuration are internally consistent in source.

The live HTTP portion is **not verified**. DNS resolution for `marcofabroni.com` failed from the audit environment, and direct page requests could not be completed. Therefore this report does not claim that public URLs currently return HTTP 200, that external websites are reachable, or that the production email path works.

No reproducible source defect was identified in the checked perimeter, so no production code was changed.

## 1. Static page and reference checks

| Check | Result | Evidence |
|---|---|---|
| Tracked HTML pages enumerated | PASS | 18 HTML files in the main tree |
| Internal `href` / `src` references | PASS | 0 missing local targets across all 18 HTML files |
| In-page fragment references | PASS | 0 broken local anchors |
| Referenced assets | PASS | Local stylesheet, PDF and case-study image paths resolve to tracked files |
| IT/EN homepage navigation anchors | PASS | All homepage fragment links match IDs in their respective documents |
| Three bilingual case studies | PASS | All six IT/EN HTML paths and their referenced local assets exist |

The scan was source-based: it resolves repository paths and HTML fragments. It does not replace browser rendering or HTTP checks against the published host.

## 2. Canonical, hreflang, sitemap and robots

- `robots.txt` allows crawling and advertises `https://marcofabroni.com/sitemap.xml`.
- `sitemap.xml` contains eight URLs: the two homepages and both language versions of the three case studies.
- Every sitemap URL maps to a tracked HTML page.
- The homepage and six case-study pages expose canonical URLs and reciprocal Italian/English hreflang references consistent with the sitemap pairs.
- Legal pages and legacy redirect stubs are not included in the sitemap. This is consistent with the sitemap's current portfolio-page scope; no change was made.
- The legacy offer and payment routes are handled by Netlify 301 rules: Italian offers to `/#offerte`, English offers to `/en/#offers`, and the old payment-success path to `/#contatti`. These destination pages/anchors exist in the repository.

Netlify's live redirect response codes and final destinations remain unverified because the public host could not be reached from this environment.

## 3. Contact form and endpoint

Source checks:
- Italian and English homepages contain the same required form fields: `name`, `email`, `requestType`, `message`, `website` (honeypot) and `privacyAccepted`; `company` is optional.
- Email input type, required fields, 20-character message minimum, privacy checkbox and status live region are present in both versions.
- Both homepages define the same Netlify function endpoint in `contact-api-url`.
- Frontend JavaScript selects the same-origin function for Netlify-hosted previews and uses the configured endpoint on the custom domain.
- The function's CORS allowlist includes the production domains, the primary Netlify site, local development origins and Netlify deploy-preview hostnames.

### Offline endpoint simulation

The handler logic was exercised with mocked requests and a mocked email provider; no network request or real email was sent.

| Scenario | Expected | Result |
|---|---:|---:|
| OPTIONS from `https://marcofabroni.com` | 204 | PASS |
| OPTIONS from an untrusted origin | 403 | PASS |
| OPTIONS from a Netlify deploy-preview origin | 204 | PASS |
| Invalid POST payload | 400 | PASS |
| Honeypot populated | 200, `accepted:false`, no delivery | PASS |
| Valid POST with mocked provider | 200, `accepted:true` | PASS |

The mocked provider was called once for the valid payload. This proves handler behavior under the simulation only; it does not prove that Netlify production variables are configured or that Resend delivers mail.

## 4. External links requiring live verification

The repository contains links to GitHub, LinkedIn, the Caronno Pertusella Volley official site, Plausible policy/DPA resources, the Italian Data Protection Authority and the public portfolio/case-study URLs.

They were inventoried from source but not marked PASS: external HTTP checks could not be completed from this environment. In particular, the official club website, GitHub destinations, LinkedIn profile and Plausible/Guarantor policy pages need a live check from a network-enabled browser.

## 5. Live verification blocked

Attempts to open the production homepage, English homepage, robots, sitemap and deep case-study/legal URLs failed because the audit environment could not resolve/reach the public host. A local HTTP request returned a DNS resolution error.

Consequently, the following acceptance criteria remain pending:
1. Confirm HTTP success and final URL for the public IT/EN homepages and all six case-study URLs.
2. Confirm live `robots.txt` and `sitemap.xml` contents match the repository.
3. Confirm Netlify 301 responses for all legacy offer/payment routes.
4. Confirm essential external links are reachable or record known exceptions.
5. Confirm the contact endpoint's live OPTIONS response from both production origins. Do not submit a real POST without explicit authorization.

## 6. Changes and operational safety

- No HTML, CSS, JavaScript, function code, redirects, DNS, production variables or secrets were changed.
- No real contact form submission or email was sent.
- No production service was mutated.
- No source correction was made because the static checks did not reproduce a defect.

**Conclusion:** repository-level integrity checks PASS. Live availability, external link reachability, deployed redirects and production CORS/email delivery remain unverified. Keep PR #14 in Draft until those live checks are completed.
