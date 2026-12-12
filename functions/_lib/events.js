// Events and RSVPs: public RSVP pages at /rsvp/<slug>, and the "Events & RSVPs" screens in /admin/.
// Confirmation emails go out from support@gaideus.org (set RSVP_FROM in Cloudflare to change it); replies go back to that address.
// Tables are created on first use, so no manual database step is needed (they are also in schema.sql).

const now = () => Math.floor(Date.now() / 1000);
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const fail = (status, error) => json({ error }, status);
const line = (s, max) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const para = (s, max) => String(s ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WHEN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/; // local Georgia time, e.g. 2026-12-20T19:00
const isUnique = (e) => /UNIQUE/i.test(String(e && e.message));

async function body(request) {
  const text = await request.text();
  if (text.length > 1600000) throw fail(413, "That is too large. Please use a smaller QR image.");
  try { return JSON.parse(text || "{}"); } catch { throw fail(400, "Bad request."); }
}

let ready = false;
async function ensure(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, speaker TEXT,
      starts_at TEXT NOT NULL, venue TEXT, address TEXT, details TEXT,
      capacity INTEGER NOT NULL DEFAULT 0, open INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS rsvps (
      id INTEGER PRIMARY KEY AUTOINCREMENT, event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, guests INTEGER NOT NULL DEFAULT 1, note TEXT,
      ip TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE (event_id, email))`),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_rsvps_event ON rsvps(event_id)"),
  ]);
  // Zelle payment fields, added after the first release; ADD COLUMN fails harmlessly once they exist.
  for (const col of ["zelle TEXT", "zelle_name TEXT", "pay_note TEXT", "zelle_qr TEXT", "zelle_link TEXT"]) {
    try { await db.prepare("ALTER TABLE events ADD COLUMN " + col).run(); } catch (err) { if (!/duplicate column/i.test(String(err && err.message))) throw err; }
  }
  ready = true;
}

const slugify = (s) => line(s, 80).toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);

function eventFields(b, partial) {
  const e = {};
  const has = (k) => !partial || k in b;
  if (has("title")) { e.title = line(b.title, 120); if (!e.title) throw fail(400, "Please give the event a title."); }
  if (has("starts_at")) { e.starts_at = line(b.starts_at, 16); if (!WHEN.test(e.starts_at)) throw fail(400, "Please choose the date and time."); }
  if (has("speaker")) e.speaker = line(b.speaker, 120);
  if (has("venue")) e.venue = line(b.venue, 120);
  if (has("address")) e.address = line(b.address, 200);
  if (has("details")) e.details = para(b.details, 3000);
  if (has("capacity")) e.capacity = Math.max(0, Math.min(100000, Math.round(Number(b.capacity) || 0)));
  if (has("open")) e.open = b.open ? 1 : 0;
  if (has("zelle")) {
    e.zelle = line(b.zelle, 500);
    if (/^[a-z][a-z0-9+.-]*:/i.test(e.zelle) && !/^https:\/\//i.test(e.zelle)) throw fail(400, "The Zelle link must start with https://");
  }
  if (has("zelle_link")) {
    e.zelle_link = line(b.zelle_link, 1500);
    if (e.zelle_link && !/^https:\/\/[^\s"<>]+$/i.test(e.zelle_link)) throw fail(400, "The Zelle payment link must start with https://");
  }
  if (has("zelle_name")) e.zelle_name = line(b.zelle_name, 80);
  if (has("pay_note")) e.pay_note = line(b.pay_note, 200);
  if (has("zelle_qr")) e.zelle_qr = qrData(b.zelle_qr);
  return e;
}

async function headcount(db, eventId, exceptEmail = "") {
  const r = await db.prepare("SELECT COALESCE(SUM(guests),0) AS n, COUNT(*) AS c FROM rsvps WHERE event_id = ? AND email != ?").bind(eventId, exceptEmail).first();
  return { people: r?.n || 0, rsvps: r?.c || 0 };
}

// The Zelle QR is stored as a data URL (PNG/JPEG/WebP, under ~1 MB) and served from /api/events/<slug>/zelle-qr.
const QR_RE = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/;
function qrData(v) {
  const s = String(v ?? "");
  if (!s) return "";
  const m = s.match(QR_RE);
  if (!m || s.length > 1400000) throw fail(400, "Please upload a PNG or JPG image under 1 MB.");
  let bytes;
  try { bytes = atob(m[2].slice(0, 16)); } catch { throw fail(400, "That image file looks damaged."); }
  const ok = m[1] === "png" ? bytes.startsWith("\x89PNG") : m[1] === "jpeg" ? bytes.startsWith("\xFF\xD8") : bytes.startsWith("RIFF");
  if (!ok) throw fail(400, "That image file looks damaged.");
  return s;
}
const qrVersion = (q) => { let h = 0; for (let i = 0; i < q.length; i += 97) h = (h * 31 + q.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + q.length.toString(36); };

const publicEvent = (e, people) => ({
  slug: e.slug, title: e.title, speaker: e.speaker, starts_at: e.starts_at, venue: e.venue, address: e.address,
  details: e.details, zelle: e.zelle || "", zelle_name: e.zelle_name || "", pay_note: e.pay_note || "", zelle_link: e.zelle_link || "", zelle_qr: e.zelle_qr ? "/api/events/" + e.slug + "/zelle-qr?v=" + qrVersion(e.zelle_qr) : "", open: !!e.open, full: e.capacity > 0 && people >= e.capacity,
  spots_left: e.capacity > 0 ? Math.max(0, e.capacity - people) : null,
});

async function sendConfirmation(env, e, r) {
  if (!env.RESEND_API_KEY) return;
  const when = new Date(e.starts_at + ":00Z").toLocaleString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  const where = [e.venue, e.address].filter(Boolean).join(", ");
  const text = `Assalamu alaykum ${r.name},\n\nYou're registered for ${e.title}${e.speaker ? " with " + e.speaker : ""}.\n\nWhen: ${when}\n${where ? "Where: " + where + "\n" : ""}Party size: ${r.guests}\n${e.zelle ? "\n" + (e.pay_note || "Support this event") + " with Zelle: " + e.zelle + (e.zelle_name ? " (" + e.zelle_name + ")" : "") + "\nPlease put \"" + e.title + " - " + r.name + "\" in the Zelle memo.\n" : ""}${e.zelle_link ? "\nSupport with Zelle: " + e.zelle_link + "\n" : ""}\nNeed to change something? Just fill in the RSVP form again with the same email: https://gaideus.org/rsvp/${e.slug}\n\nSee you there, in sha' Allah.\nGAIDEUS INC`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ from: env.RSVP_FROM || "GAIDEUS <support@gaideus.org>", to: [r.email], subject: "You're registered: " + e.title, text }),
    });
    if (!res.ok) console.log("Resend error", res.status, (await res.text()).slice(0, 300));
  } catch (err) { console.log("confirmation failed", err.message); }
}

/* ---------- public ---------- */
export async function publicQr(env, slug) {
  await ensure(env.DB);
  const e = await env.DB.prepare("SELECT zelle_qr FROM events WHERE slug = ?").bind(slug).first();
  const m = e && e.zelle_qr && String(e.zelle_qr).match(QR_RE);
  if (!m) return new Response("Not found", { status: 404 });
  const bin = atob(m[2]), buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return new Response(buf, { headers: { "content-type": "image/" + m[1], "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff" } });
}

export async function publicGet(env, slug) {
  await ensure(env.DB);
  const e = await env.DB.prepare("SELECT * FROM events WHERE slug = ?").bind(slug).first();
  if (!e) return fail(404, "We couldn't find that event.");
  return json({ event: publicEvent(e, (await headcount(env.DB, e.id)).people) });
}

export async function publicRsvp(env, request, slug, waitUntil) {
  const db = env.DB;
  await ensure(db);
  const b = await body(request);
  if (b.website) return json({ ok: true }); // hidden field only bots fill in
  const e = await db.prepare("SELECT * FROM events WHERE slug = ?").bind(slug).first();
  if (!e) return fail(404, "We couldn't find that event.");
  if (!e.open) return fail(403, "RSVPs for this event are closed.");

  const r = {
    name: line(b.name, 80), email: line(b.email, 120).toLowerCase(), phone: line(b.phone, 30),
    guests: Math.max(1, Math.min(10, Math.round(Number(b.guests) || 1))), note: para(b.note, 500),
  };
  if (!r.name || !r.email || !r.phone) return fail(400, "Please fill in your name, email and phone.");
  if (!EMAIL.test(r.email)) return fail(400, "Please check your email address.");
  if ((r.phone.match(/\d/g) || []).length < 7) return fail(400, "Please check your phone number.");

  const ip = request.headers.get("cf-connecting-ip") || "";
  const k = "rsvp:" + ip;
  const t = await db.prepare("SELECT COUNT(*) AS n FROM attempts WHERE k = ? AND ts > ?").bind(k, now() - 3600).first();
  if ((t?.n || 0) >= 10) return fail(429, "Too many RSVPs from here. Please try again later.");
  await db.prepare("INSERT INTO attempts (k, ts) VALUES (?, ?)").bind(k, now()).run();

  if (e.capacity > 0) {
    const { people } = await headcount(db, e.id, r.email);
    const left = e.capacity - people;
    if (left <= 0) return fail(409, "Sorry, this event is full.");
    if (r.guests > left) return fail(409, `Sorry, only ${left} seat${left === 1 ? "" : "s"} left. Please lower the number of people.`);
  }
  const existing = await db.prepare("SELECT id FROM rsvps WHERE event_id = ? AND email = ?").bind(e.id, r.email).first();
  if (existing) {
    await db.prepare("UPDATE rsvps SET name = ?, phone = ?, guests = ?, note = ?, ip = ?, updated_at = ? WHERE id = ?")
      .bind(r.name, r.phone, r.guests, r.note, ip, now(), existing.id).run();
  } else {
    await db.prepare("INSERT INTO rsvps (event_id, name, email, phone, guests, note, ip, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(e.id, r.name, r.email, r.phone, r.guests, r.note, ip, now(), now()).run();
  }
  const send = sendConfirmation(env, e, r);
  if (waitUntil) waitUntil(send); else await send;
  return json({ ok: true, updated: !!existing });
}

/* ---------- admin ---------- */
export async function admin(env, request, method, path) {
  const db = env.DB;
  await ensure(db);
  const [, , c, d, f] = path; // admin / events / :id / rsvps / :rid
  const id = /^\d+$/.test(c || "") ? +c : null;

  if (path.length === 2 && method === "GET") {
    const { results } = await db.prepare(`SELECT e.*, COUNT(r.id) AS rsvps, COALESCE(SUM(r.guests),0) AS people
      FROM events e LEFT JOIN rsvps r ON r.event_id = e.id GROUP BY e.id ORDER BY e.starts_at DESC`).all();
    return json({ events: results.map((e) => ({ ...e, zelle_qr: e.zelle_qr ? 1 : 0 })) });
  }
  if (path.length === 2 && method === "POST") {
    const b = await body(request);
    const e = eventFields(b, false);
    let slug = slugify(b.slug || e.title) || "event";
    for (let i = 0; i < 20; i++) {
      const s = i ? slug + "-" + (i + 1) : slug;
      try {
        const r = await db.prepare(`INSERT INTO events (slug, title, speaker, starts_at, venue, address, details, capacity, zelle, zelle_name, pay_note, zelle_qr, zelle_link, open, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`).bind(s, e.title, e.speaker, e.starts_at, e.venue, e.address, e.details, e.capacity, e.zelle || "", e.zelle_name || "", e.pay_note || "", e.zelle_qr || "", e.zelle_link || "", now()).run();
        return json({ id: r.meta.last_row_id, slug: s });
      } catch (err) { if (!isUnique(err)) throw err; }
    }
    return fail(409, "Please choose a different link name.");
  }
  if (!id) return fail(404, "Not found.");
  const ev = await db.prepare("SELECT * FROM events WHERE id = ?").bind(id).first();
  if (!ev) return fail(404, "That event no longer exists.");

  if (path.length === 3 && method === "PATCH") {
    const e = eventFields(await body(request), true);
    const keys = Object.keys(e);
    if (keys.length) await db.prepare(`UPDATE events SET ${keys.map((k) => k + " = ?").join(", ")} WHERE id = ?`).bind(...keys.map((k) => e[k]), id).run();
    return json({ ok: true });
  }
  if (path.length === 3 && method === "DELETE") {
    await db.batch([db.prepare("DELETE FROM rsvps WHERE event_id = ?").bind(id), db.prepare("DELETE FROM events WHERE id = ?").bind(id)]);
    return json({ ok: true });
  }
  if (path.length === 4 && d === "rsvps" && method === "GET") {
    const { results } = await db.prepare("SELECT id, name, email, phone, guests, note, created_at, updated_at FROM rsvps WHERE event_id = ? ORDER BY created_at").bind(id).all();
    return json({ event: ev, rsvps: results });
  }
  if (path.length === 5 && d === "rsvps" && /^\d+$/.test(f || "") && method === "DELETE") {
    await db.prepare("DELETE FROM rsvps WHERE id = ? AND event_id = ?").bind(+f, id).run();
    return json({ ok: true });
  }
  return fail(404, "Not found.");
}
