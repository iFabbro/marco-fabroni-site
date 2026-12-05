MARCO FABRONI — PERSONAL WEBSITE
Version: 2.3 · Italian / English · Commercial starter

CONTENTS
- index.html: bilingual website, offer catalogue and enquiry form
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

DEPLOYMENT — NETLIFY
1. Deploy this folder as a Netlify site (publish directory is the project root).
2. Add environment variables in Netlify UI (Functions scope):
   RESEND_API_KEY = Resend API key
   CONTACT_FROM = verified sender, e.g. Marco Fabroni <noreply@your-domain>
   CONTACT_TO = fabronimarco@gmail.com (optional; default is this address)
   SITE_URL = https://your-production-domain (recommended; exact deployed origin, no trailing slash)
   STRIPE_SECRET_KEY = Stripe secret key (use test key before live)
   ENABLE_CHECKOUT = keep unset/false until tax display and legal terms are approved; set true only after test-mode validation
3. Set the Netlify site URL / custom domain, set SITE_URL to the canonical production origin, and redeploy after changing variables.
4. Verify the sender domain in Resend and test contact form delivery. Netlify Functions read runtime environment variables.
5. Test Stripe in test mode. The checkout function currently permits only session (EUR 89) and assessment (EUR 149). Do not enable live payments until legal terms, tax display, cancellation/refund policy and service availability are approved.
6. Configure Stripe business details, statement descriptor, receipts, tax settings and webhook/fulfilment monitoring in Stripe Dashboard. A successful redirect alone is not proof of payment; reconcile with Stripe Dashboard.

BOOKING
The site collects appointment requests by email; it does not reserve a calendar slot automatically. Add a verified Calendly/Cal.com booking URL only after creating and testing the owner's account and defining availability, cancellation and time-zone rules.

PUBLICATION LINKS (updated 5 December 2026)
- Gumroad free preview: https://marcofabbro8.gumroad.com/l/yqfvyo (verified public page; €0+).
- Gumroad complete guide: https://marcofabbro8.gumroad.com/l/xzrufh (verified public page; €39).
- Gumroad Python investor starter kit: https://marcofabbro8.gumroad.com/l/banitl (verified public page; €59).
- Amazon Kindle titles and ASINs confirmed by the owner: AI Operativa per il Lavoro (B0HLXYQSD7); Trader Professionista: Sistemi, Metodi e Gestione del Rischio (B0HK8W6RMF); Architettura del Denaro: Strategie per la Libertà Finanziaria (B0HK8Y1K78). Direct product URLs are inserted. The titles are owner-confirmed; independently verify product availability in a normal browser.
- AI Operativa also has public Apple Books and IBS listings: https://books.apple.com/it/book/ai-operativa/id6823426810 ; https://www.ibs.it/ai-operativa-workflow-pratici-per-ebook-marco-fabroni/e/9791224739142.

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
