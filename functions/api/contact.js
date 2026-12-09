// POST /api/contact: the form on /contact/. Saves the message in the database, then emails it to info@gaideus.org.
// Email goes through Resend (resend.com). Settings (Cloudflare Pages > Settings > Variables and Secrets):
//   RESEND_API_KEY  (secret, required to send email)
//   CONTACT_TO      optional, default info@gaideus.org
//   CONTACT_FROM    optional, default "GAIDEUS Website <support@gaideus.org>" (its domain must be verified in Resend)
// Without RESEND_API_KEY the message is still saved, so nothing is lost.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUBJECTS = ["General Inquiry", "Volunteer", "Partnership", "Education Program", "Medical & Health Program", "Veteran Support Program", "Humanitarian Relief", "Community Development", "Media / Press"];
const now = () => Math.floor(Date.now() / 1000);
const line = (s, max) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const TABLE = `CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT NOT NULL, last_name TEXT, email TEXT NOT NULL,
  subject TEXT, message TEXT NOT NULL, ip TEXT, emailed INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)`;

async function sendEmail(env, m) {
  if (!env.RESEND_API_KEY) return false;
  const name = (m.first + " " + m.last).trim();
  const text = `New message from the gaideus.org contact form\n\nName: ${name}\nEmail: ${m.email}\nTopic: ${m.subject || "(none)"}\n\n${m.message}\n\n— Reply to this email to answer ${m.first} directly.`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM || "GAIDEUS Website <support@gaideus.org>",
      to: [env.CONTACT_TO || "info@gaideus.org"],
      reply_to: m.email,
      subject: `Website: ${m.subject || "Message"} from ${name}`,
      text,
    }),
  });
  if (!r.ok) console.log("Resend error", r.status, (await r.text()).slice(0, 300));
  return r.ok;
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== url.host) return json({ error: "Forbidden." }, 403);

  let b;
  try { b = await request.json(); } catch { return json({ error: "Please fill in the form again." }, 400); }
  if (b.website) return json({ ok: true }); // hidden field only bots fill in

  const m = {
    first: line(b.first, 60), last: line(b.last, 60), email: line(b.email, 120).toLowerCase(),
    subject: SUBJECTS.includes(b.subject) ? b.subject : "",
    message: String(b.message ?? "").replace(/\r\n/g, "\n").trim().slice(0, 5000),
  };
  if (!m.first || !m.email || !m.message) return json({ error: "Please fill in your name, email, and message." }, 400);
  if (!EMAIL.test(m.email)) return json({ error: "Please check your email address." }, 400);

  const ip = request.headers.get("cf-connecting-ip") || "";
  const db = env.DB;
  let saved = false, id = null;
  if (db) {
    try {
      const r = await db.prepare("SELECT COUNT(*) AS n FROM attempts WHERE k = ? AND ts > ?").bind("contact:" + ip, now() - 3600).first();
      if ((r?.n || 0) >= 5) return json({ error: "You've sent several messages already. Please try again later or email info@gaideus.org." }, 429);
      await db.prepare("INSERT INTO attempts (k, ts) VALUES (?, ?)").bind("contact:" + ip, now()).run();
    } catch (e) { console.log("rate limit skipped", e.message); }
    try {
      await db.prepare(TABLE).run();
      const r = await db.prepare("INSERT INTO contact_messages (first_name, last_name, email, subject, message, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(m.first, m.last, m.email, m.subject, m.message, ip, now()).run();
      id = r.meta?.last_row_id ?? null; saved = true;
    } catch (e) { console.log("save failed", e.message); }
  }

  let emailed = false;
  try { emailed = await sendEmail(env, m); } catch (e) { console.log("send failed", e.message); }
  if (emailed && id != null) { try { await db.prepare("UPDATE contact_messages SET emailed = 1 WHERE id = ?").bind(id).run(); } catch {} }

  if (!saved && !emailed) return json({ error: "Sorry, your message couldn't be sent. Please email info@gaideus.org." }, 502);
  return json({ ok: true });
}
