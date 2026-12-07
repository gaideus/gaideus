// GET /api/gallery: the photos in the GitHub folder that powers "What we've done" on the home page.
// Add or remove a photo in that folder on GitHub and the home page follows within about 10 minutes, no deploy needed.
// Name files like 2026-11-23-food-drive.jpg: the date sorts newest first and the rest becomes the caption ("Food drive").
// Optional settings (Cloudflare Pages > Settings > Variables): GALLERY_REPO, GALLERY_PATH, GALLERY_BRANCH, GITHUB_TOKEN.

const IMAGE = /\.(jpe?g|png|webp|gif|avif)$/i;
const CACHE_SECONDS = 600;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function describe(file) {
  const base = file.replace(/\.[^.]+$/, "");
  const m = base.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?[-_ ]*(.*)$/);
  const rest = (m ? m[4] : base).replace(/[-_]+/g, " ").trim();
  const caption = rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : "";
  const date = m && +m[2] >= 1 && +m[2] <= 12 ? MONTHS[+m[2] - 1] + " " + m[1] : "";
  return { caption, date };
}

async function list(env) {
  const repo = env.GALLERY_REPO || "gaideus/gaideus";
  const path = (env.GALLERY_PATH || "gallery").replace(/^\/+|\/+$/g, "");
  const branch = env.GALLERY_BRANCH || "main";
  const headers = { "user-agent": "gaideus-site", accept: "application/vnd.github+json" };
  if (env.GITHUB_TOKEN) headers.authorization = "Bearer " + env.GITHUB_TOKEN;
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path}?ref=${encodeURIComponent(branch)}`, { headers });
  if (r.status === 404) return [];
  if (!r.ok) throw new Error("GitHub " + r.status);
  const items = await r.json();
  if (!Array.isArray(items)) return [];
  return items
    .filter((f) => f.type === "file" && IMAGE.test(f.name) && f.download_url && f.size <= 15 * 1024 * 1024)
    .sort((a, b) => b.name.localeCompare(a.name))
    .slice(0, 60)
    .map((f) => ({ src: f.download_url, ...describe(f.name) }));
}

export async function onRequestGet({ request, env, waitUntil }) {
  const cache = caches.default;
  const key = new Request(new URL("/api/gallery", request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  let photos, ok = true;
  try { photos = await list(env); } catch { photos = []; ok = false; }
  const res = new Response(JSON.stringify({ photos }), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": `public, max-age=${ok ? CACHE_SECONDS : 60}` },
  });
  if (ok) waitUntil(cache.put(key, res.clone()));
  return res;
}
