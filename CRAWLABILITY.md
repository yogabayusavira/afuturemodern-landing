# Crawlability and prerendering

## Goal

Ensure that the landing page exposes its meaningful content to clients that do
not execute JavaScript, including basic web crawlers and link-preview bots.

## What changed

- `npm run build` now runs Vite and then `scripts/prerender.mjs`.
- The prerender script serves `dist/` locally, renders the homepage in
  headless Chromium, and saves the resulting HTML to `dist/index.html`.
- The build fails if the rendered HTML does not contain `Giver Marketing`.
- `public/robots.txt` and `public/sitemap.xml` are copied into `dist/`.
- The page now provides a production canonical URL, absolute social image URLs,
  and Organization JSON-LD for `https://afuturemodern.com/`.

The app remains a Vite client application. The prerendered page is the initial
HTML response; React replaces it once JavaScript loads for normal visitors.

## Docker and Dokploy

Dokploy builds this project as `root`. Chromium cannot run with its normal
sandbox in that environment, so the prerender script launches it with
`--no-sandbox` and `--disable-setuid-sandbox`. Those flags apply only during
the isolated build step; Chromium is not part of the running application.

Use these commands in Dokploy:

```text
Build: npm run build
Start: npm run start:prod
```

The production start command serves the generated `dist/` directory through
the existing Express server.

## Verification

Run these checks against the deployed production domain after every relevant
deployment:

```bash
curl -s https://afuturemodern.com | grep -i "Giver Marketing"
curl -s https://afuturemodern.com | grep -i "Capitol Visitor"
curl -s https://afuturemodern.com | grep -ci "<h1\\|<h2"
curl -s https://afuturemodern.com/robots.txt
curl -s https://afuturemodern.com/sitemap.xml
```

The first two commands should print matching content, the heading command
should return a non-zero number, and the last two should return their actual
text/XML files rather than the HTML app shell.

## Development deployment result

The Dokploy development deployment was checked with plain HTTP, `GPTBot`, and
`ClaudeBot` user agents. Each received the same 77 KB server-rendered document
with portfolio content, 16 H1/H2 elements, the canonical tag, and Organization
JSON-LD. `robots.txt` and `sitemap.xml` also returned successfully.

The development URL intentionally points its canonical and sitemap entries to
the production domain. Keep development deployments out of search results if
they remain publicly reachable.
