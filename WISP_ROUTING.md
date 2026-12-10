# Vaulted Wisp routing

Vaulted's proxy connects to its own `/wisp/` route. The relay tries `lunaar.org/wisp/` first, then tries the configured Wisp fallbacks. It rejects requests whose `Origin` differs from the Vaulted URL receiving the request, and it forwards the accepted origin upstream.

The Cloudflare Workers entry point is `worker.js`; `wrangler.toml` runs it first only for `/wisp/*`. For a Cloudflare Pages deployment, `functions/wisp/[[path]].js` handles the same route. Both `vaultedd.pages.dev` and `vaulteddd.pages.dev` use their current host's `/wisp/` URL. When loaded from jsDelivr, the client uses `vaultedd.pages.dev/wisp/`.

The preferred upstream is `https://lunaar.org/wisp/`; fallback endpoints remain configured in the relay and discovery worker. Upstreams are configured in `functions/_shared/wisp-relay.js`; the discovery list is in `b/wisp-shared-worker.js`.

Deploy the repository through the Cloudflare Workers or Pages project that serves Vaulted. The existing Workers configuration is set up for `npx wrangler deploy`; Pages builds must include the repository-root `functions/` directory along with `b/` as the output directory. After deployment, the app's Wisp default will use the Cloudflare route.

## Connection repair (October 26, 2026)

The client now uses the same-origin relay by default and migrates previously saved built-in endpoints, including the old direct lunaar.org default. Literal fallback URLs are no longer passed through the legacy Base64 decoder. Explicit custom endpoints remain supported. The relay also accepts its own request origin, so custom Vaulted hostnames work without a hard-coded hostname change.

Before initializing the transport, the client attempts an eight-second WebSocket handshake. Startup is limited to three attempts and reports connection failure rather than endlessly loading. A handshake confirms connectivity at that moment, not game availability or a lasting connection. This does not override managed-device or network policies blocking WebSockets.
