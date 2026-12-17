# Vaulted Wisp routing

The app defaults directly to `wss://wisp.mercurywork.shop/`, which is also the first endpoint checked by the shared worker. It checks the five Cherri fallbacks and, if direct WebSockets are blocked, tries the same-origin `/wisp/` relay. Endpoints are accepted only after returning a Wisp hello frame:

1. `wss://learn.southpadreislandkiteboarding.com/wi/`
2. `wss://bananadogstore.com/socket/`
3. `wss://aplusmartialarts-templehills.com/socket/`
4. `wss://actingoutdoor.com/socket/`
5. `wss://restorecounselingcenter.org/socket/`

The Mercurywork endpoint and the six Cherri upstreams, using `https://` for the Worker fetch upgrade, are configured in `functions/_shared/wisp-relay.js` for the `/wisp/` relay route. The relay validates the browser Origin against the request host and forwards the upgrade. The Cloudflare Workers entry point is `worker.js`; `wrangler.toml` routes `/wisp/*` to it, while Cloudflare Pages uses `functions/wisp/[[path]].js`. Epoxy remains the app's default transport.

Deploy the repository through the Cloudflare Workers or Pages project that serves Vaulted. The existing Workers configuration is set up for `npx wrangler deploy`; Pages builds must include the repository-root `functions/` directory along with `b/` as the output directory.

## Connection repair (October 26, 2026)

The earlier implementation used a same-origin relay by default and migrated previously saved built-in endpoints. The current default is the direct Mercurywork endpoint above; explicit custom endpoints remain supported. The relay also accepts its own request origin, so custom Vaulted hostnames work without a hard-coded hostname change.

Before initializing the transport, the client attempts an eight-second WebSocket handshake. Startup is limited to three attempts and reports connection failure rather than endlessly loading. A handshake confirms connectivity at that moment, not game availability or a lasting connection. This does not override managed-device or network policies blocking WebSockets.

The client also asks the shared worker for endpoints that have returned a valid Wisp hello, then uses that result to choose the initial built-in endpoint. On mux, TLS handshake EOF, or unexpected EOF failures, Epoxy rebuilds and forces endpoint rotation before retrying the request.
