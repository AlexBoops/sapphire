export const WISP_UPSTREAMS = [
  "https://lunaar.org/wisp/",
  "https://pgis-wisp.joytree.site/",
  "https://girlspreples.org/wi/",
  "https://boxcasa.net/wi/",
  "https://api.scvmath.org/wi/",
  "https://kristenblackburnvolleyballcamps.com/socket/",
  "https://southpadreislandkiteboarding.com/socket/",
  "https://shop.kristenblackburnvolleyballcamps.com/wi/",
  "https://learn.southpadreislandkiteboarding.com/wi/",
  "https://bananadogstore.com/socket/",
  "https://aplusmartialarts-templehills.com/socket/",
  "https://actingoutdoor.com/socket/",
  "https://restorecounselingcenter.org/socket/",
  "https://fern.best/socket/",
  "https://fern.best/wisp/",
  "https://wisp.mercurywork.shop/",
];

export async function relayWisp(request) {
  if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return new Response("WebSocket upgrade required", { status: 426, headers: { "Cache-Control": "no-store" } });
  const source = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin && origin !== source.origin) return new Response("Forbidden", { status: 403, headers: { "Cache-Control": "no-store" } });
  for (const endpoint of WISP_UPSTREAMS) {
    try {
      const headers = new Headers({ Upgrade: "websocket" });
      if (origin) headers.set("Origin", origin);
      const protocol = request.headers.get("Sec-WebSocket-Protocol");
      if (protocol) headers.set("Sec-WebSocket-Protocol", protocol);
      const target = new URL(endpoint);
      const suffix = source.pathname.replace(/^\/wisp\/?/, "");
      if (suffix) target.pathname = `${target.pathname.replace(/\/$/, "")}/${suffix}`;
      target.search = source.search;
      const response = await fetch(target, { method: "GET", headers });
      if (response.status === 101 && response.webSocket) return response;
    } catch { /* Try the next discovered endpoint. */ }
  }
  return new Response("All Wisp endpoints are unavailable", { status: 502, headers: { "Cache-Control": "no-store" } });
}
