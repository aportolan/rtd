# DG RTD — concept microsite

A single-page concept microsite for the European Commission's Directorate-General for
Research and Innovation (DG RTD), built as a design demonstration by IntelliForge AI.

**Live (after DNS):** https://rtd.intelliforge-ai.com

## What is inside

- `index.html` — the whole page (hero, rolling gallery, priorities, EU Missions, programme, newsroom)
- `styles.css` — design system, layout, marquee gallery and responsive rules
- `script.js` — mobile menu, pause control, scroll reveals, count-up figures
- `assets/research/` — eight illustrative research images (generated for this concept)
- `assets/photos/` — studio notes supplied by the site owner
- `CNAME` — GitHub Pages custom domain (`rtd.intelliforge-ai.com`)

No build step. GitHub Pages serves the repository root directly.

## GitHub Pages setup

1. Repository → **Settings → Pages**
2. Source: **Deploy from a branch** → `main` → `/ (root)`
3. Custom domain: `rtd.intelliforge-ai.com`
4. Enforce HTTPS once the certificate is issued.

## DNS (Namecheap)

| Type  | Host | Value                  | TTL  |
|-------|------|------------------------|------|
| CNAME | rtd  | `aportolan.github.io.` | Auto |

Remove any existing A record for `rtd` before adding the CNAME. Leave the apex and
`www` records untouched.

## Note

This is not an official European Commission website and is not endorsed by the
European Union. Facts and figures are sourced from European Commission publications;
always verify on the official pages linked from the footer.
