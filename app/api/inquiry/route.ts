import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { validateInquiry, type Inquiry } from "@/lib/inquiry";
import { isMailConfigured, sendInquiryEmail } from "@/lib/mailer";

const MAX_BODY = 10_000;
const LIMIT = 5;
const WINDOW_MS = 10 * 60_000;

/** Simple per-visitor limit, held in memory, so it resets when the server restarts. */
const recent = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  if (recent.size > 5_000) for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const reply = (status: number, error?: string) => Response.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, "unsupported");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, "too-large");
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return reply(400, "invalid");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(400, "invalid");
  }

  const line = (key: string) => (typeof body[key] === "string" ? body[key].replace(/[\r\n\t]+/g, " ").trim().slice(0, 200) : "");
  const known = (value: string, names: string[]) => (names.includes(value) ? value : "");
  const inquiry: Inquiry = {
    fullName: line("fullName").slice(0, 100),
    mobile: line("mobile"),
    email: line("email"),
    travelDate: /^\d{4}-\d{2}-\d{2}$/.test(line("travelDate")) ? line("travelDate") : "",
    travellers: line("travellers"),
    destination: known(line("destination"), destinations.map((d) => d.name)),
    package: known(line("package"), packages.map((p) => p.title)),
    message: typeof body.message === "string" ? body.message.trim() : "",
  };
  // One day of slack, as the visitor's date can be behind the server's.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  if (Object.keys(validateInquiry(inquiry, yesterday)).length > 0) return reply(422, "invalid");

  if (!isMailConfigured()) {
    console.error("Inquiry not sent: add GMAIL_APP_PASSWORD to .env.local (see .env.example).");
    return reply(503, "not-configured");
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isLimited(ip)) return reply(429, "too-many");

  try {
    await sendInquiryEmail(inquiry, line("page"));
    return reply(200);
  } catch (error) {
    // The reason only: visitor details stay out of the logs.
    console.error("Inquiry email failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502, "send-failed");
  }
}
