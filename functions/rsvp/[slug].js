// /rsvp/<event-link> shows the RSVP page (rsvp/index.html); the page reads the event from the address.
export async function onRequestGet({ request, env }) {
  const res = await env.ASSETS.fetch(new URL("/rsvp/", request.url));
  return new Response(res.body, { status: res.status, headers: res.headers });
}
