const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const offers = { session: { name: "AI & Digital Clarity — 60 minutes", amount: 8900 }, assessment: { name: "Workflow Assessment", amount: 14900 } };
export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (process.env.ENABLE_CHECKOUT !== "true") return json({ error: "Checkout is intentionally disabled until tax and legal settings are approved" }, 503);
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return json({ error: "Payments are not configured" }, 503);
  let data; try { data = await req.json(); } catch { return json({ error: "Invalid request" }, 400); }
  const offer = offers[String(data.offer || "")];
  if (!offer) return json({ error: "This service requires a quote and cannot be purchased directly" }, 400);
  const base = process.env.SITE_URL || process.env.URL;
  if (!base) return json({ error: "Site URL is not configured" }, 503);
  const form = new URLSearchParams({ mode: "payment", "line_items[0][price_data][currency]": "eur", "line_items[0][price_data][unit_amount]": String(offer.amount), "line_items[0][price_data][product_data][name]": offer.name, "line_items[0][quantity]": "1", success_url: `${base}/payment-success.html`, cancel_url: `${base}/#offerte` });
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded" }, body: form });
  const result = await r.json();
  if (!r.ok || !result.url) return json({ error: "Unable to create checkout session" }, 502);
  return json({ url: result.url });
};
