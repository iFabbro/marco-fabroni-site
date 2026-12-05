const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

// Portfolio-only mode: payment processing is deliberately unavailable.
// Re-enable only after tax, legal, consumer-rights and payment flows have been reviewed.
export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  return json({ error: "Online payments are not available. Please use the contact page for general enquiries." }, 410);
};
