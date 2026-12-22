![Sapphire](https://cdn.discordapp.com/splashes/1550907136677249034/15ab7154094d0f3dc5e65b275b1da6b0.jpg?size=2048&quot)

Sapphire is a static web application built with react. This repository contains the site's source files, deployment configuration, and supporting infrastructure.

The application and its bundled assets, including scripts, stylesheets, fonts, and images, are located in `b/`.

## Deployment

### Cloudflare Workers

Sapphire is configured to run on Cloudflare Workers using static assets.

The repository includes a `wrangler.toml` configuration that serves the contents of `b/` from the Worker root and enables Single Page Application routing.

- **Build command:** None required
- **Output directory:** `b/`
- **Deployment configuration:** `wrangler.toml`

For initial setup, deployment, and automatic GitHub deployments, follow [`CLOUDFLARE_WORKERS.md`](CLOUDFLARE_WORKERS.md).

Once Workers Builds is connected, pushes to the `main` branch can automatically trigger deployments to the configured `workers.dev` URL.

## Movies

The Movies tab uses a self-hosted instance of [x8rr/movies](https://github.com/x8rr/movies) as its streaming interface and API.

### Setup

1. Deploy `render.yaml` as a Render Blueprint.
2. Provide `TMDB_API_KEY` when prompted for the required secret.
3. Copy the resulting HTTPS service URL.
4. Set that URL as `MOVIES_API_URL` in the Cloudflare Pages/Workers environment variables.

The application communicates with the service through a same-origin `/movies-api` proxy. This keeps the TMDB API key on the server rather than exposing it to the browser.

**Note:** Render's free tier may suspend the service after periods of inactivity, resulting in a delay when the Movies tab is first accessed.

## Database & Authentication

Sapphire uses **Neon Managed Better Auth** and the Neon Data API, connected to the production branch.

### Authentication configuration

The configured sign-in origin is:

`https://vaultedd.pages.dev`

Ensure the following authentication settings are enabled:

- Email and password authentication
- Optional email verification

Email verification must remain optional to support the synthetic email addresses used by username/password accounts.

### Database migration

After installing the base Sapphire database schema:

1. Execute [`neon/vaulted-account-cutover.sql`](neon/vaulted-account-cutover.sql).
2. Refresh the Neon Data API schema cache.

The migration introduces the following functionality:

- Username aliases
- Upload authorization
- Member presence

### Profile media storage

Profile pictures and banners are stored using Neon Object Storage through its S3-compatible API.

Configure the following environment variables as server-side secrets in the Cloudflare deployment:

| Variable | Purpose |
|---|---|
| `AWS_ACCESS_KEY_ID` | Object Storage access key |
| `AWS_SECRET_ACCESS_KEY` | Object Storage secret key |
| `AWS_ENDPOINT_URL_S3` | S3-compatible storage endpoint |
| `AWS_REGION` | Storage region |
| `S3_BUCKET` | Storage bucket name |

Use the endpoint, region, and bucket values provided by Neon Object Storage.

The profile media bucket must allow public read access so uploaded profile pictures and banners can be displayed throughout the application.

### Owner access

After creating the owner's Neon account:

1. Locate the account's user ID in Neon Auth.
2. Verify that the ID belongs to the intended owner account.
3. Insert the user ID into `public.site_admins(user_id)`.

This grants access to the owner panel for the `xander` account.

## Legacy SVG Entry Point

The previous jsDelivr-hosted SVG entry point remains available:

[Open the Sapphire SVG entry point](https://cdn.jsdelivr.net/gh/BombedByXander/svg@main/index.svg)

The SVG acts as the entry point for the signed loader, which subsequently initializes the Sapphire application.

The application relies on external network services for certain features.

The existing jsDelivr release automation operates independently of Cloudflare Workers deployments.

## Deployment Overview

| Component | Platform | Purpose |
|---|---|---|
| Main application | Cloudflare Workers | Static site hosting |
| Source assets | Repository (`b/`) | Application files |
| Movies service | Render | Movies API and player |
| Database | Neon | Production database |
| Authentication | Neon Managed Better Auth | Account management |
| Profile storage | Neon Object Storage | Profile pictures and banners |
| Legacy entry point | jsDelivr | SVG loader distribution |

---

**Sapphire is actively under development.** Deployment configurations, integrations, and application features may change as the project evolves.
