import { proxyApiRequest } from "./functions/_shared/api-proxy.js";
import { handleNeonProfileMedia } from "./functions/_shared/neon-profile-media.js";
import { handleNeonAuth } from "./functions/_shared/neon-auth.js";
import { handleNeonData } from "./functions/_shared/neon-data.js";
import { proxyMoviesRequest } from "./functions/_shared/movies-proxy.js";
import { relayWisp } from "./functions/_shared/wisp-relay.js";
import { onRequest as relaySlyr } from "./functions/_shared/slyr-relay.js";

const APP_ORIGINS = new Set([
  "https://vaultedd.pages.dev",
  "https://google.maplewoodpublicschools.org",
  "https://studygeometry.cfd",
  "https://xanderis.online",
  "https://vaulted.xjc-notgalaxy.workers.dev",
  "https://cdn.jsdelivr.net",
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/neon-auth/")) return handleNeonAuth(request);
    if (url.pathname.startsWith("/api/neon-data/")) return handleNeonData(request);
    if (url.pathname === "/api/profile-media") return handleNeonProfileMedia(request, env);
    if (url.pathname.startsWith("/movies-api/")) return proxyMoviesRequest(request, env);
    if (url.pathname === "/f") return relaySlyr({ request });
    if (url.pathname === "/api/ping") return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    if (url.pathname.startsWith("/api/")) {
      return proxyApiRequest(request);
    }

    if (url.pathname === "/wisp/" || url.pathname.startsWith("/wisp/")) return relayWisp(request);

    return env.ASSETS.fetch(request);
  },
};
