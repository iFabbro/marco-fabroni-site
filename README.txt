MARCO FABRONI — PERSONAL WEBSITE
Version: 2.4 · Italian / English · Commercial starter

CONTENTS
- index.html: bilingual portfolio and enquiry form
- styles.css / script.js: responsive design and language switching
- netlify/functions/contact.mjs: server-side contact email delivery via Resend
- netlify/functions/checkout.mjs: server-side Stripe Checkout for fixed-scope session and assessment
- privacy.html, cookie.html, terms.html: legal drafts requiring owner review
- payment-success.html: Stripe return page
- assets/CV-Marco-Fabroni.pdf: supplied CV
- netlify.toml: Netlify publish and function configuration

COMMERCIAL OFFERS (launch fees)
- AI & Digital Clarity: EUR 89 / 60-minute remote session; one issue and short email summary.
- Workflow Assessment: EUR 149; questionnaire, call up to 75 minutes, concise process map and prioritised action plan, target delivery 5 business days.
- AI Workflow Sprint: from EUR 490; one workflow/use case, up to two integrations, testing, instructions and one revision. Quote and scope approval required before payment.
- Custom software, extended data work, multi-system automation and team training: quote after technical review.
Prices are professional fees. VAT/tax treatment must be stated in the actual quote according to the provider's tax regime. Confirm consumer pricing obligations before enabling public checkout.

DEPLOYMENT — SPLIT HOSTING
1. Public frontend: GitHub Pages serves the static bilingual site at https://marcofabroni.com. GitHub Pages does not execute server-side functions and does not apply Netlify redirects from netlify.toml.
2. Netlify site personal-website-6b3f85 provides the contact function and pull-request deploy previews. The production contact endpoint is https://personal-website-6b3f85.netlify.app/.netlify/functions/contact. Pages served by Netlify previews call the function on the same origin.
3. Configure these environment variables in the Netlify UI (Functions scope):
   RESEND_API_KEY = Resend API key
   CONTACT_FROM = verified sender, e.g. Marco Fabroni <noreply@your-domain>
   CONTACT_TO = fabronimarco@gmail.com (optional; default is this address)
   SITE_URL = https://marcofabroni.com
4. Netlify also supplies URL and DEPLOY_PRIME_URL for its own deployments. The function checks the public site origins and handles the OPTIONS preflight required by the browser's JSON request.
5. After changing environment variables, redeploy the Netlify site. Test delivery from https://marcofabroni.com using the actual contact form.
6. No DNS change is required for this split setup. Never put Resend or Stripe secret keys in frontend files or commit them to Git.

BOOKING
The site collects appointment requests by email; it does not reserve a calendar slot automatically. Add a verified Calendly/Cal.com booking URL only after creating and testing the owner's account and defining availability, cancellation and time-zone rules.

PUBLICATION LINKS (updated 5 December 2026)
- Gumroad free preview: https://marcofabbro8.gumroad.com/l/yqfvyo (verified public page; €0+).
- Gumroad complete guide: https://marcofabbro8.gumroad.com/l/xzrufh (verified public page; €39).
- Gumroad Python investor starter kit: https://marcofabbro8.gumroad.com/l/banitl (verified public page; €59).
- Amazon Kindle titles and ASINs confirmed by the owner: AI Operativa per il Lavoro (B0HLXYQSD7); Trader Professionista: Sistemi, Metodi e Gestione del Rischio (B0HK8W6RMF); Architettura del Denaro: Strategie per la Libertà Finanziaria (B0HK8Y1K78). Direct product URLs are inserted. The titles are owner-confirmed; independently verify product availability in a normal browser.

PRIVACY / COOKIES
The current build does not load analytics, ad pixels or embedded third-party widgets. Google Fonts network requests were removed. A consent banner is not included because no non-essential tracking is installed. If analytics, advertising, embedded media, maps or other non-essential trackers are later added, block them until valid consent and add a consent-management interface. External merchant links apply their own policies once visited.
Privacy and terms pages are drafts, not legal advice. Before publication complete professional identity, address, VAT number if applicable, processor agreements, international transfer details, retention period, cancellation/refund and consumer withdrawal terms, and verify all provider settings.

SECURITY / LIMITATIONS
- Contact function validates fields, uses a honeypot and sends via Resend. Add production-grade rate limiting/abuse monitoring before high-volume campaigns.
- Never put Resend or Stripe secret keys in frontend files or commit them to Git.
- Stripe checkout is disabled until STRIPE_SECRET_KEY is configured. Do not treat return-page visits as payment confirmation.
- Booking requests are not confirmed bookings.
- Gumroad public product pages were opened and their titles/prices checked. Amazon URLs were supplied by the owner and inserted as provided; page metadata could not be independently retrieved during this update.
- No calendar account or live payment credentials have been invented.

LOCAL PREVIEW
  python3 -m http.server 8000
Static preview will show pages, but Netlify Functions require Netlify deployment or Netlify CLI.
