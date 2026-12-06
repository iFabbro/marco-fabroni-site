const NETLIFY_SITE_HOST = "personal-website-6b3f85.netlify.app";
const PUBLIC_ORIGINS = new Set([
  "https://marcofabroni.com",
  "https://www.marcofabroni.com",
  `https://${NETLIFY_SITE_HOST}`,
  "http://localhost:8000",
  "http://127.0.0.1:8000",
]);

const isAllowedOrigin = (origin) => {
  let parsed;
  try { parsed = new URL(origin); } catch { return false; }
  if (parsed.origin !== origin || parsed.username || parsed.password) return false;
  if (PUBLIC_ORIGINS.has(origin)) return true;
  if (parsed.protocol === "https:" && parsed.hostname.endsWith(`--${NETLIFY_SITE_HOST}`)) return true;
  return [process.env.SITE_URL, process.env.URL, process.env.DEPLOY_PRIME_URL]
    .some((value) => { try { return new URL(value).origin === origin; } catch { return false; } });
};

const corsHeaders = (origin, allowed) => ({
  "Vary": "Origin",
  ...(origin && allowed ? {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
  } : {}),
});
const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
});

export default async (req) => {
  const origin = req.headers.get("origin");
  const allowed = origin ? isAllowedOrigin(origin) : false;
  const headers = corsHeaders(origin, allowed);

  if (req.method === "OPTIONS") {
    if (!allowed) return json({ error: "Origin not allowed" }, 403, headers);
    return new Response(null, { status: 204, headers });
  }
  if (origin && !allowed) return json({ error: "Origin not allowed" }, 403, headers);
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, headers);

  let data;
  try { data = await req.json(); } catch { return json({ error: "Invalid request" }, 400, headers); }
  if (data.website) return json({ ok: true, accepted: false }, 200, headers);
  const name = String(data.name || "").trim().slice(0, 100);
  const email = String(data.email || "").trim().slice(0, 200);
  const company = String(data.company || "").trim().slice(0, 120);
  const type = String(data.requestType || "").trim().slice(0, 50);
  const message = String(data.message || "").trim().slice(0, 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !type || !message || data.privacyAccepted !== "yes") {
    return json({ error: "Please complete all required fields" }, 400, headers);
  }
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO || "fabronimarco@gmail.com";
  if (!key || !from) return json({ error: "Contact service is not configured" }, 503, headers);
  const safe = (value) => value.replace(/[<>]/g, "");
  const body = [
    `Name: ${safe(name)}`,
    `Email: ${safe(email)}`,
    `Business: ${safe(company)}`,
    `Request: ${safe(type)}`,
    "",
    safe(message),
  ].join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website enquiry: ${safe(type)}`, text: body }),
  });
  if (!response.ok) return json({ error: "Email provider rejected the request" }, 502, headers);
  return json({ ok: true, accepted: true }, 200, headers);
};
