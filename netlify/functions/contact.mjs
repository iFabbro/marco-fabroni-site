const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const origin = req.headers.get("origin");
  const allowedHosts = [process.env.SITE_URL, process.env.URL, process.env.DEPLOY_PRIME_URL]
    .filter(Boolean).map((value) => { try { return new URL(value).host; } catch { return null; } }).filter(Boolean);
  if (origin && allowedHosts.length && !allowedHosts.includes(new URL(origin).host)) return json({ error: "Origin not allowed" }, 403);
  let data;
  try { data = await req.json(); } catch { return json({ error: "Invalid request" }, 400); }
  if (data.website) return json({ ok: true, accepted: false }); // honeypot
  const name = String(data.name || "").trim().slice(0, 100);
  const email = String(data.email || "").trim().slice(0, 200);
  const company = String(data.company || "").trim().slice(0, 120);
  const type = String(data.requestType || "").trim().slice(0, 50);
  const message = String(data.message || "").trim().slice(0, 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !type || !message || data.privacyAccepted !== "yes") return json({ error: "Please complete all required fields" }, 400);
  const key = process.env.RESEND_API_KEY, from = process.env.CONTACT_FROM, to = process.env.CONTACT_TO || "fabronimarco@gmail.com";
  if (!key || !from) return json({ error: "Contact service is not configured" }, 503);
  const safe = (s) => s.replace(/[<>]/g, "");
  const body = [`Name: ${safe(name)}`, `Email: ${safe(email)}`, `Business: ${safe(company)}`, `Request: ${safe(type)}`, "", safe(message)].join("\n");
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website enquiry: ${safe(type)}`, text: body }) });
  if (!r.ok) return json({ error: "Email provider rejected the request" }, 502);
  return json({ ok: true, accepted: true });
};
