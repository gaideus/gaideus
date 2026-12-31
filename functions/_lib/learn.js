// GAIDEUS Learn: course progress for the admin page, lesson release schedules, and challenge analytics.
// Everything is worked out from each learner's saved progress (progress.data) with the same rules as
// learn/index.html, so admin always matches what the learner sees. Times are New York time.
import { TRACKS, CONTENT, COURSE_NAMES, CONTENT_TA } from "../_content/index.js";

const TZ = "America/New_York";
export const dayKey = (d) => d.toLocaleDateString("en-CA", { timeZone: TZ });   // YYYY-MM-DD, local Georgia day
const prevDay = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10); };
const addDays = (k, n) => { const [y, m, d] = k.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
const num = (v) => (typeof v === "number" && isFinite(v) ? v : 0);
const str = (s, max) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);
const bad = (status, error) => new Response(JSON.stringify({ error }), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

// Progress for each course is kept side by side in one row: { kids: {...}, study: {...} }.
// Rows saved before this existed hold a single profile, which belongs to the original page.
export const parseTracks = (text) => { try { const d = JSON.parse(text); return d && d.lessons ? { kids: d } : (d || {}); } catch { return {}; } };

const KIDS_TITLES = ["What is ‘Aqeedah?", "Why ‘Aqeedah Matters", "Why Do We Learn ‘Aqeedah?", "Where Do We Get Our Beliefs?", "Who Are Ahl as-Sunnah?",
  "How Ahl as-Sunnah Follow the Religion", "The Books of ‘Aqeedah", "Who Wrote the Book?", "About the Book", "Revision: Lessons 1 to 9"];
export const OUTLINE = { kids: KIDS_TITLES.map((title, i) => ({ id: i + 1, title, q: 4 })) };   // keep in step with learn/index.html
for (const [id, c] of Object.entries(CONTENT)) OUTLINE[id] = c.lessons.map((l) => ({ id: l.id, title: l.title, q: l.quiz.length }));
// Same as LEVELS and xp() in learn/index.html. Thresholds grow with the number of lessons (10 lessons = as listed).
const LEVELS = [["Beginner", 0], ["Explorer", 100], ["Learner", 300], ["Scholar", 550], ["Champion", 800]];

// Same as migrate() in learn/index.html: progress saved before a course was reorganised moves to the new lesson
// numbers (a list means a split lesson, which counts for each part). Quiz scores move too when the course says keepScores.
export function migrated(p, track) {
  const c = CONTENT[track];
  if (!c || !c.version || (p.v || 1) >= c.version) return p;
  const r = (c.remaps && c.remaps[p.v || 1]) || c.remap;
  if (!r) return p;
  const n = {}, qlen = {};
  for (const l of c.lessons) qlen[l.id] = l.quiz.length;
  for (const [k, s] of Object.entries(p.lessons)) {
    if (!s || !r[k]) continue;
    for (const t of [].concat(r[k])) {
      const d = n[t] || (n[t] = { learned: false, game: false, best: null, tries: 0 });
      d.learned = d.learned || !!s.learned; d.game = d.game || !!s.game;
      if (c.keepScores && typeof s.best === "number") { d.best = Math.max(d.best ?? 0, Math.min(s.best, qlen[t] || s.best)); d.tries += num(s.tries); }
    }
  }
  return { ...p, lessons: n, v: c.version };
}

/* ---------- streaks ---------- */
// Days the learner did something, plus the one streak-freeze day (a single missed day that doesn't break the streak).
function daySet(p) {
  const s = new Set((Array.isArray(p.days) ? p.days : []).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
  if (typeof p.freeze === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.freeze)) s.add(p.freeze);
  return s;
}
function streakOf(set) { let k = dayKey(new Date()), n = 0; if (!set.has(k)) k = prevDay(k); while (set.has(k)) { n++; k = prevDay(k); } return n; }
function bestStreakOf(set) { let best = 0, run = 0, prev = null; for (const k of [...set].sort()) { run = prev && prevDay(k) === prev ? run + 1 : 1; best = Math.max(best, run); prev = k; } return best; }

// What the learner app records for each lesson, checkpoint and the final: active seconds (t), first opened (o),
// completed (d), times opened (n), opened again after finishing (rv), answers given (qn) and right (qc),
// quiz attempts recorded (k), first score (f) and wrong answers per question (w).
const trk = (s) => ({ t: num(s.t), o: num(s.o) || null, d: num(s.d) || null, n: num(s.n), rv: num(s.rv), qn: num(s.qn), qc: num(s.qc), k: num(s.k),
  f: typeof s.f === "number" ? s.f : null, w: Array.isArray(s.w) ? s.w.slice(0, 60).map(num) : [] });

export function courseStats(p, track, withLog) {
  const out = OUTLINE[track];
  if (!out || !p || typeof p !== "object" || !p.lessons || typeof p.lessons !== "object") return null;
  p = migrated(p, track);
  const c = CONTENT[track] || {}, finN = c.final ? c.final.length : 20;
  const fin = p.final && typeof p.final === "object" ? p.final : {}, cpd = p.cps && typeof p.cps === "object" ? p.cps : {};
  let xp = 0, mastered = 0, stars = 0, done = 0, touched = false;
  const lessons = out.map((l) => {
    const s = p.lessons[l.id] || {}, best = typeof s.best === "number" ? s.best : null;
    // Passing the quiz (2+ stars) also counts as having read the cards, the same as heal() in learn/index.html.
    const f = best == null ? 0 : best / l.q, st = f >= 1 ? 3 : f >= 0.75 ? 2 : f >= 0.5 ? 1 : 0, read = !!s.learned || st >= 2, complete = !!(read && s.game && best != null);
    if (read || s.game || best != null) touched = true;
    if (read && st >= 2) mastered++;
    if (complete) done++;
    stars += st;
    xp += (read ? 30 : 0) + (s.game ? 20 : 0) + (best != null ? 20 : 0) + (best != null && l.q && best >= l.q ? 15 : 0);
    return { id: l.id, title: l.title, learned: read, game: !!s.game, best, total: l.q, stars: st, tries: num(s.tries), done: complete, ...trk(s) };
  });
  const checkpoints = (c.checkpoints || []).map((x) => {
    const s = cpd[x.id] || {}, tries = num(s.tries), best = tries ? num(s.best) : null;
    if (tries) { touched = true; xp += 50 + (best >= x.quiz.length ? 15 : 0); }
    return { id: x.id, title: x.title, after: x.after, best, total: x.quiz.length, tries, ...trk(s) };
  });
  const fb = num(fin.best), ft = num(fin.tries);
  if (!touched && !ft) return null;   // opened the course but never started a lesson
  if (ft) xp += 100 + (finN && fb >= finN ? 15 : 0);
  const days = daySet(p), bestStreak = bestStreakOf(days);
  if (bestStreak >= 7) xp += 50;
  const sc = Math.max(1, out.length / 10);
  let level = LEVELS[0][0];
  for (const [n, min] of LEVELS) if (xp >= Math.round(min * sc)) level = n;
  const final = { best: fb, tries: ft, total: finN, ...trk(fin) };
  const all = [...lessons, ...checkpoints, final], qn = sum(all, (x) => x.qn), qc = sum(all, (x) => x.qc);
  const timed = lessons.filter((l) => l.done && l.t > 0), fastest = timed.length ? timed.reduce((a, b) => (b.t < a.t ? b : a)) : null;
  const opened = lessons.map((l) => l.o).filter(Boolean);
  const r = {
    track, name: COURSE_NAMES[track], total: out.length, pct: out.length ? Math.round((mastered / out.length) * 100) : 0, mastered, done, stars, xp, level,
    streak: streakOf(days), bestStreak, days: [...days].sort(), freeze: typeof p.freeze === "string" ? p.freeze : null,
    at: typeof p.at === "number" ? Math.floor(p.at / 1000) : null, lessons, checkpoints, final,
    badges: Array.isArray(p.badges) ? p.badges.slice(0, 30).map((x) => str(x, 40)) : [],
    acc: qn ? qc / qn : null, qn, qc, time: sum(all, (x) => x.t), avgLesson: timed.length ? Math.round(sum(timed, (l) => l.t) / timed.length) : null,
    fastest: fastest && { id: fastest.id, title: fastest.title, t: fastest.t }, start: num(p.start) || (opened.length ? Math.min(...opened) : null),
    revisits: sum(lessons, (l) => l.rv), unfinished: lessons.filter((l) => (l.o || l.learned || l.game || l.best != null) && !l.done).map((l) => l.id),
  };
  if (withLog) r.log = (Array.isArray(p.log) ? p.log : []).slice(-400).filter((e) => Array.isArray(e) && typeof e[0] === "number")
    .map((e) => [e[0], str(e[1], 2), str(e[2], 10), e[3] == null ? null : str(e[3], 30)]);
  return r;
}

export function allCourses(row, withLog) {
  const tracks = row && row.data ? parseTracks(row.data) : {}, courses = {};
  for (const t of TRACKS) { const c = courseStats(tracks[t], t, withLog); if (c) courses[t] = c; }
  let last = null;
  try { last = JSON.parse(row.summary).track || null; } catch {}
  if (!courses[last]) last = Object.keys(courses).sort((a, b) => (courses[b].at || 0) - (courses[a].at || 0))[0] || null;
  return { courses, last };
}

/* ---------- release schedule ---------- */
// Per course: "open" (every lesson available: the default unless DEFAULT_RELEASE says otherwise), "manual" (only what the admin releases) or "daily"
// (lesson N opens on day N of the challenge at the chosen New York time). In any mode the admin can release an
// item early. Checkpoints open with the lesson before them, the final with the last lesson.
// Used until an admin saves settings for the course. Al-Kahf: Lesson 1 is open, then one new lesson every day at 6:00 AM New York time (Day 1 = Dec 21, so Lesson 4 and Checkpoint 1 open Dec 24).
const DEFAULT_RELEASE = { "kahf-kids": { mode: "daily", start: "2026-12-21", time: "06:00", on: [] } };
let releaseTable = false;
async function ensureRelease(env) {
  if (releaseTable) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS course_release (track TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL)").run();
  releaseTable = true;
}
function normRelease(s) {
  s = s && typeof s === "object" ? s : {};
  return {
    mode: ["open", "manual", "daily"].includes(s.mode) ? s.mode : "open",
    start: /^\d{4}-\d{2}-\d{2}$/.test(s.start || "") ? s.start : "",
    time: /^([01]\d|2[0-3]):[0-5]\d$/.test(s.time || "") ? s.time : "07:00",
    on: Array.isArray(s.on) ? [...new Set(s.on.filter((k) => typeof k === "string" && /^(l\d{1,3}|c\d{1,2}|final)$/.test(k)))].slice(0, 120) : [],
  };
}
export async function getRelease(env, track) {
  if (!CONTENT[track]) return normRelease({});
  await ensureRelease(env);
  const row = await env.DB.prepare("SELECT data FROM course_release WHERE track = ?").bind(track).first();
  try { return normRelease(row ? JSON.parse(row.data) : DEFAULT_RELEASE[track] || {}); } catch { return normRelease({}); }
}
// The road in order: lessons, each checkpoint after its lesson, then the final. day = day of the challenge it opens.
function items(track) {
  const c = CONTENT[track];
  if (!c) return [];
  const out = [], cps = c.checkpoints || [];
  c.lessons.forEach((l, i) => {
    out.push({ key: "l" + l.id, kind: "lesson", id: l.id, title: "Lesson " + l.id + ": " + l.title, day: i + 1 });
    for (const x of cps) if (x.after === l.id) out.push({ key: x.id, kind: "checkpoint", id: x.id, title: x.title, day: i + 1 });
  });
  out.push({ key: "final", kind: "final", id: "final", title: "Champions’ Challenge", day: c.lessons.length });
  return out;
}
// Milliseconds for a New York date and time, allowing for daylight saving.
function nyTime(date, hm) {
  const [y, m, d] = date.split("-").map(Number), [H, M] = hm.split(":").map(Number), guess = Date.UTC(y, m - 1, d, H, M);
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  const off = (t) => { const p = {}; for (const x of fmt.formatToParts(new Date(t))) p[x.type] = x.value; return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute) - t; };
  let t = guess - off(guess);
  t = guess - off(t);
  return t;
}
export function schedule(rel, track) {
  const now = Date.now(), lessonOpen = {};
  const list = items(track).map((it) => {
    const at = rel.mode === "daily" && rel.start ? nyTime(addDays(rel.start, it.day - 1), rel.time) : null;
    const open = rel.mode === "open" || rel.on.includes(it.key) || (at != null && at <= now);
    if (it.kind === "lesson") lessonOpen[it.day] = open;
    return { ...it, at, open };
  });
  // A checkpoint opens with the lesson before it, and the final with the last lesson (also when released by hand).
  return list.map((it) => (it.kind !== "lesson" && !it.open && lessonOpen[it.day] ? { ...it, open: true } : it));
}
export const releaseView = (track, rel) => ({ settings: rel, items: schedule(rel, track), tz: TZ });
export async function saveRelease(env, track, b) {
  if (!CONTENT[track]) throw bad(404, "That course has no release schedule.");
  const s = normRelease(b), keys = new Set(items(track).map((i) => i.key));
  if (s.mode === "daily" && !s.start) throw bad(400, "Choose the day the first lesson opens.");
  s.on = s.on.filter((k) => keys.has(k));
  await ensureRelease(env);
  await env.DB.prepare(`INSERT INTO course_release (track, data, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(track) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at`).bind(track, JSON.stringify(s), Math.floor(Date.now() / 1000)).run();
  return releaseView(track, s);
}

// Lessons for a learner: anything not released yet is sent as a locked stub (title and opening time only).
// A lesson the learner already started always stays open, so a new schedule never takes away their progress.
// lang "ta" sends the Tamil version when the course has one (same ids, so progress is shared).
export async function contentFor(env, track, userId, lang) {
  const ta = lang === "ta" && CONTENT_TA[track], c = ta || CONTENT[track], rel = await getRelease(env, track);
  if (rel.mode === "open") return { ...c, lang: ta ? "ta" : "en" };
  const sch = schedule(rel, track), by = Object.fromEntries(sch.map((s) => [s.key, s]));
  const row = await env.DB.prepare("SELECT data FROM progress WHERE user_id = ?").bind(userId).first();
  let mine = row ? parseTracks(row.data)[track] : null;
  mine = mine && typeof mine === "object" && mine.lessons && typeof mine.lessons === "object" ? migrated(mine, track) : null;
  const started = (id) => { const s = mine && mine.lessons[id]; return !!(s && (s.learned || s.game || s.best != null || s.o)); };
  const cpStarted = (id) => !!(mine && mine.cps && mine.cps[id] && (mine.cps[id].tries || mine.cps[id].o));
  const lessons = c.lessons.map((l) => (by["l" + l.id].open || started(l.id) ? l
    : { id: l.id, verses: l.verses, title: l.title, short: l.short, locked: true, at: by["l" + l.id].at, big: "", remember: [], more: [], home: "", game: null, quiz: [], ayat: [] }));
  const checkpoints = (c.checkpoints || []).map((x) => (by[x.id].open || cpStarted(x.id) ? x
    : { id: x.id, after: x.after, title: x.title, short: x.short, locked: true, at: by[x.id].at, quiz: [] }));
  const finalOpen = by.final.open || !!(mine && mine.final && mine.final.tries);
  const next = sch.filter((s) => !s.open && s.at).map((s) => s.at);
  return { ...c, lang: ta ? "ta" : "en", lessons, checkpoints, final: finalOpen ? c.final : [], finalLock: finalOpen ? null : { at: by.final.at }, finalCount: c.final.length,
    release: { mode: rel.mode, nextAt: next.length ? Math.min(...next) : null } };
}

/* ---------- challenge dashboard ---------- */
const mins = (s) => (s >= 3600 ? Math.floor(s / 3600) + " h " + Math.round((s % 3600) / 60) + " min" : s >= 60 ? Math.round(s / 60) + " min" : Math.round(s) + " s");
const pctOf = (x) => Math.round(x * 100) + "%";
const when = (ms) => new Date(ms).toLocaleString("en-US", { timeZone: TZ, month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export async function challenge(env, track) {
  const out = OUTLINE[track];
  if (!out) throw bad(404, "Unknown course.");
  const c = CONTENT[track], rel = await getRelease(env, track), sch = c ? schedule(rel, track) : [];
  const { results } = await env.DB.prepare(
    "SELECT u.id, u.name, p.data FROM users u LEFT JOIN progress p ON p.user_id = u.id ORDER BY u.id LIMIT 5000").all();
  const L = [];
  for (const r of results) { const s = r.data ? courseStats(parseTracks(r.data)[track], track) : null; if (s) L.push({ id: r.id, name: r.name, s }); }
  const n = L.length, today = dayKey(new Date()), avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const lessonOf = (x, id) => x.s.lessons.find((l) => l.id === id) || {};

  // Released lessons; "today's lesson" is the one released most recently (only meaningful with a schedule).
  const rl = c ? sch.filter((x) => x.kind === "lesson" && x.open) : out.map((l) => ({ id: l.id, at: null, title: l.title }));
  const relIds = new Set(rl.map((x) => x.id));
  const latest = rel.mode !== "open" && rl.length ? rl.reduce((a, b) => ((b.at || 0) > (a.at || 0) || ((b.at || 0) === (a.at || 0) && b.id > a.id) ? b : a)) : null;
  const doneTimes = L.flatMap((x) => x.s.lessons.filter((l) => l.done && l.t > 0).map((l) => l.t));
  const dash = {
    learners: n, registered: results.length, released: relIds.size, total: out.length, mode: rel.mode,
    activeToday: L.filter((x) => x.s.days.includes(today)).length,
    today: latest ? { id: latest.id, title: out.find((l) => l.id === latest.id).title, done: L.filter((x) => lessonOf(x, latest.id).done).length } : null,
    behind: L.map((x) => ({ id: x.id, name: x.name, done: x.s.lessons.filter((l) => relIds.has(l.id) && l.done).length }))
      .filter((y) => relIds.size - y.done >= 2).sort((a, b) => a.done - b.done),
    acc: avg(L.filter((x) => x.s.acc != null).map((x) => x.s.acc)),
    avgTime: avg(doneTimes), lessonsDone: sum(L, (x) => x.s.done),
    completion: n ? Math.round(sum(L, (x) => x.s.pct) / n) : 0,
    finished: L.filter((x) => x.s.done >= out.length && x.s.final.tries).length,
  };

  // Each lesson across learners; questions are ranked by how often they were answered wrongly.
  const questions = [];
  const addQ = (where, qs, rows) => (qs || []).forEach((q, i) => {
    const seen = sum(rows, (s) => (s.w.length ? s.k : 0)), wrong = sum(rows, (s) => s.w[i] || 0);
    if (seen) questions.push({ where, q: q.q, wrong, seen, rate: wrong / seen });
  });
  const lessons = out.map((l) => {
    const rows = L.map((x) => lessonOf(x, l.id)), dn = rows.filter((s) => s.done), tm = dn.filter((s) => s.t > 0);
    const qn = sum(rows, (s) => s.qn || 0), qc = sum(rows, (s) => s.qc || 0);
    if (c) addQ("Lesson " + l.id, c.lessons.find((x) => x.id === l.id).quiz, rows.filter((s) => s.w));
    return { id: l.id, title: l.title, released: relIds.has(l.id), started: rows.filter((s) => s.o || s.learned || s.game || s.best != null).length, done: dn.length,
      avgTime: tm.length ? Math.round(sum(tm, (s) => s.t) / tm.length) : null, acc: qn ? qc / qn : null,
      opens: sum(rows, (s) => s.n || 0), revisits: sum(rows, (s) => s.rv || 0), unfinished: rows.filter((s) => (s.o || s.learned || s.game || s.best != null) && !s.done).length };
  });
  const checkpoints = (c && c.checkpoints || []).map((x) => {
    const rows = L.map((y) => y.s.checkpoints.find((k) => k.id === x.id)).filter(Boolean), dn = rows.filter((s) => s.tries);
    addQ(x.title.split(":")[0], x.quiz, rows);
    return { id: x.id, title: x.title, done: dn.length, rate: n ? dn.length / n : 0, avg: avg(dn.map((s) => s.best / s.total)) };
  });
  if (c) addQ("Champions’ Challenge", c.final, L.map((x) => x.s.final));
  questions.sort((a, b) => b.rate - a.rate || b.wrong - a.wrong);
  const hardest = lessons.filter((l) => l.acc != null).sort((a, b) => a.acc - b.acc).slice(0, 3);

  // Awards: for the admin only, never shown to learners.
  const first3 = new Map();
  for (const l of out) L.map((x) => ({ x, d: lessonOf(x, l.id).d })).filter((y) => y.d).sort((a, b) => a.d - b.d).slice(0, 3)
    .forEach((y) => first3.set(y.x.id, (first3.get(y.x.id) || 0) + 1));
  const delay = (x) => avg(x.s.lessons.map((l) => { const it = sch.find((i) => i.key === "l" + l.id); return l.d && it && it.at && l.d >= it.at ? (l.d - it.at) / 36e5 : null; }).filter((v) => v != null));
  const pick = (rows) => rows.slice(0, 3).map(({ x, detail }) => ({ id: x.id, name: x.name, detail }));
  const awards = [
    { key: "early", name: "Early Bird", desc: "Most often among the first three to finish a lesson", winners: pick(L.filter((x) => first3.get(x.id))
      .map((x) => ({ x, k: first3.get(x.id), h: delay(x) })).sort((a, b) => b.k - a.k || (a.h ?? 1e9) - (b.h ?? 1e9))
      .map((y) => ({ x: y.x, detail: "Among the first 3 on " + y.k + (y.k === 1 ? " lesson" : " lessons") + (y.h != null ? " · usually " + (y.h < 1 ? Math.round(y.h * 60) + " min" : y.h.toFixed(1) + " h") + " after release" : "") }))) },
    { key: "speedy", name: "Speedy", desc: "Least active time per finished lesson (3 or more lessons, at least 70% right)", winners: pick(L.map((x) => {
      const ts = x.s.lessons.filter((l) => l.done && l.t > 0); return { x, k: ts.length, a: ts.length ? sum(ts, (l) => l.t) / ts.length : null };
    }).filter((y) => y.k >= 3 && y.x.s.acc != null && y.x.s.acc >= 0.7).sort((a, b) => a.a - b.a)
      .map((y) => ({ x: y.x, detail: "About " + mins(y.a) + " per lesson over " + y.k + " lessons · " + pctOf(y.x.s.acc) + " right" }))) },
    { key: "first", name: "First to Finish", desc: "Earliest to finish every lesson", winners: pick(L.filter((x) => x.s.done >= out.length)
      .map((x) => ({ x, at: Math.max(...x.s.lessons.map((l) => l.d || 0)) })).filter((y) => y.at).sort((a, b) => a.at - b.at)
      .map((y) => ({ x: y.x, detail: "Finished all " + out.length + " lessons on " + when(y.at) }))) },
    { key: "sharp", name: "Sharpshooter", desc: "Highest accuracy across quizzes, checkpoints and the final (15 or more answers)", winners: pick(L.filter((x) => x.s.qn >= 15)
      .sort((a, b) => b.s.acc - a.s.acc || b.s.qn - a.s.qn).map((x) => ({ x, detail: pctOf(x.s.acc) + " right over " + x.s.qn + " answers" }))) },
    { key: "streak", name: "Consistency", desc: "Longest learning streak", winners: pick(L.filter((x) => x.s.bestStreak)
      .sort((a, b) => b.s.bestStreak - a.s.bestStreak || b.s.days.length - a.s.days.length)
      .map((x) => ({ x, detail: x.s.bestStreak + "-day streak · " + x.s.days.length + (x.s.days.length === 1 ? " day" : " days") + " active" }))) },
    { key: "effort", name: "Hard Worker", desc: "Most active learning time", winners: pick(L.filter((x) => x.s.time > 0)
      .sort((a, b) => b.s.time - a.s.time).map((x) => ({ x, detail: mins(x.s.time) + " of active learning" }))) },
    { key: "xp", name: "XP Leader", desc: "Most XP in this course", winners: pick(L.filter((x) => x.s.xp > 0)
      .sort((a, b) => b.s.xp - a.s.xp).map((x) => ({ x, detail: x.s.xp + " XP · " + x.s.level }))) },
  ];
  return { track, name: COURSE_NAMES[track], release: c ? releaseView(track, rel) : null, dash, lessons, checkpoints, hardest, questions: questions.slice(0, 10), awards };
}
