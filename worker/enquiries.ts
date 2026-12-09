import { enquiryDatabase } from "../db/enquiries.ts";
type EnquiryEnv = { DB?: D1Database; TELEGRAM_BOT_TOKEN?: string; TELEGRAM_CHAT_ID?: string };
const reply = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("body");
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > 20000) { await reader.cancel(); throw new Error("body"); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder().decode(bytes));
}
export async function handleEnquiry(request: Request, env: EnquiryEnv) {
  if (request.method !== "POST") return reply({ error: "Use the enquiry form to send a request." }, 405);
  if (request.headers.get("origin") !== new URL(request.url).origin) return reply({ error: "Please send your request from this website." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: "Invalid request format." }, 415);
  let input: Record<string, unknown>;
  try { input = await readBody(request); } catch { return reply({ error: "Your request could not be read. Please shorten it and try again." }, 400); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return reply({ error: "Invalid request." }, 400);
  const limits: Record<string, number> = { id:36, name:100, phone:40, intent:30, community:160, budget:100, timing:80, message:6000, source:300, website:200 };
  if (Object.entries(limits).some(([key, max]) => input[key] !== undefined && (typeof input[key] !== "string" || input[key].length > max))) return reply({ error: "Please shorten the highlighted details and try again." }, 400);
  const field = (key: string, max: number) => typeof input[key] === "string" && input[key].length <= max ? input[key].trim() : "";
  const id = field("id", 36), name = field("name", 100), phone = field("phone", 40);
  const intent = field("intent", 30), community = field("community", 160), budget = field("budget", 100), timing = field("timing", 80);
  const message = field("message", 6000), source = field("source", 300);
  if (input.website) return reply({ error: "Please contact us on WhatsApp." }, 400);
  if (!/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(id) || name.length < 2 || !/^\+?[\d ()-]{7,40}$/.test(phone) || phone.replace(/\D/g, "").length < 7 || !["buy", "sell", "price-list", "enquiry"].includes(intent) || !community || !budget || !timing || input.consent !== true || !source.startsWith("/")) {
    return reply({ error: "Please complete your name, phone, community, budget and timing, and agree to be contacted." }, 400);
  }
  try {
    const db = enquiryDatabase(env);
    await db.batch([
      db.prepare("CREATE TABLE IF NOT EXISTS `enquiries` (`id` text PRIMARY KEY NOT NULL, `created_at` integer NOT NULL, `name` text NOT NULL, `phone` text NOT NULL, `intent` text NOT NULL, `community` text NOT NULL, `budget` text NOT NULL, `timing` text NOT NULL, `message` text NOT NULL, `source` text NOT NULL, `consent_at` integer NOT NULL, `client_hash` text NOT NULL, `notification_status` text DEFAULT 'not_configured' NOT NULL)"),
      db.prepare("CREATE INDEX IF NOT EXISTS `idx_enquiries_client_created` ON `enquiries` (`client_hash`,`created_at`)"),
    ]);
    const now = Date.now();
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${new Date(now).toISOString().slice(0, 10)}:${request.headers.get("cf-connecting-ip") || phone.replace(/\D/g, "")}`));
    const clientHash = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
    const configured = !!(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);
    const result = await db.prepare(`INSERT INTO enquiries (id, created_at, name, phone, intent, community, budget, timing, message, source, consent_at, client_hash, notification_status)
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      WHERE (SELECT COUNT(*) FROM enquiries WHERE client_hash = ? AND created_at > ?) < 5
      ON CONFLICT(id) DO NOTHING`).bind(id, now, name, phone, intent, community, budget, timing, message, source, now, clientHash, configured ? "pending" : "not_configured", clientHash, now - 900000).run();
    if (!result.meta.changes) {
      const exists = await db.prepare("SELECT id FROM enquiries WHERE id = ? AND phone = ?").bind(id, phone).first();
      if (!exists) return reply({ error: "You have sent several requests. Please contact us directly on WhatsApp." }, 429);
      return reply({ ok: true, id });
    }
    if (configured) {
      let status = "failed";
      try {
        const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(6000),
          body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: `New website enquiry (${intent})\n${name}\n${phone}\n${community}\nBudget: ${budget}\nTiming: ${timing}\n${message.slice(0, 2500)}\nReference: ${id}`, disable_web_page_preview: true }),
        });
        const answer = await response.json() as { ok?: boolean };
        if (response.ok && answer.ok) status = "sent";
      } catch { /* A failed alert must not discard a saved enquiry. */ }
      try { await db.prepare("UPDATE enquiries SET notification_status = ? WHERE id = ?").bind(status, id).run(); } catch { console.error("enquiry_notification_status_failed"); }
    }
    return reply({ ok: true, id }, 201);
  } catch {
    console.error("enquiry_save_failed");
    return reply({ error: "We could not save your request. Your details are still here—please try again or contact us on WhatsApp." }, 503);
  }
}
