# Rowdy-Website

Official multi-page website for **Rowdy** by Jayden Imel — Home, Features,
Download, About and Contact.

**Live site:** https://rowdy-ai-hq.github.io/Rowdy-Website/

## Live features

The home page is wired to the real Rowdy APIs:

- **Live API status** — calls APIv2 `GET /health`
  (https://apiv2.areturns13.workers.dev/health), preferring the APIv3
  gateway (https://apiv3.areturns13.workers.dev/health) with direct
  APIv2 fallback, and shows the result in a status pill.
- **Chat with Rowdy** — sends messages to the Rowdy AI module through
  APIv2 `POST /chat` (via APIv3 when available). If both APIs are
  unreachable, it answers with local fallback logic and labels the
  source honestly.

## Pages

- `index.html` — Home, live API status and Rowdy chat
- `features.html` — Features
- `download.html` — Download (Card-a-Rowt releases:
  https://github.com/Rowdy-AI-HQ/Card-a-Rowt/releases)
- `about.html` — About
- `contact.html` — Contact

## Layout

- `assets/css/styles.css` — site styles
- `assets/js/main.js` — shared page behavior
- `assets/js/api.js` — APIv2/APIv3 client (health, version, cards, chat)
- `assets/js/chat.js` — live status + chat UI wiring
- `test/site.test.js` — page, health and chat tests (`npm test`)

The site is static and published with GitHub Pages from `main`.

## Rowdy ecosystem

- Website: [Rowdy-Website](https://github.com/Rowdy-AI-HQ/Rowdy-Website) · [Live site](https://rowdy-ai-hq.github.io/Rowdy-Website/)
- App: [Card-a-Rowt](https://github.com/Rowdy-AI-HQ/Card-a-Rowt)
- Cloudflare service: [APIv2](https://github.com/Rowdy-AI-HQ/APIv2)
- Gateway: [APIv3](https://github.com/Rowdy-AI-HQ/APIv3)
- Runner: [APIv30](https://github.com/Rowdy-AI-HQ/APIv30)
- AI module: [Rowdy](https://github.com/Rowdy-AI-HQ/Rowdy)

## Owner

Jayden Imel · [github.com/palmyflask](https://github.com/palmyflask) · palmyflask@outlook.com



## Connected ecosystem (all 7 repos)

Shared config: [`config/ecosystem.json`](config/ecosystem.json) — the same ecosystem map lives in every repo.

**API flow:** Website/Card -> APIv3 -> APIv2 -> Rowdy. Rowdy-Website and Card-a-Rowt call the APIv3 gateway (`POST /chat`, `GET /health`) and fall back to APIv2 directly; APIv2 mirrors the Rowdy local logic (provider optional); APIv30 is the runner and also imports the Rowdy module directly; Rowdy-Cloudflare holds the Cloudflare deploy code/config.

- [Rowdy](https://github.com/Rowdy-AI-HQ/Rowdy) — AI module · [README](https://github.com/Rowdy-AI-HQ/Rowdy#readme) · [config](https://github.com/Rowdy-AI-HQ/Rowdy/blob/main/config/ecosystem.json)
- [Rowdy-Website](https://github.com/Rowdy-AI-HQ/Rowdy-Website) — Website · [README](https://github.com/Rowdy-AI-HQ/Rowdy-Website#readme) · [config](https://github.com/Rowdy-AI-HQ/Rowdy-Website/blob/main/config/ecosystem.json)
- [APIv30](https://github.com/Rowdy-AI-HQ/APIv30) — Runner · [README](https://github.com/Rowdy-AI-HQ/APIv30#readme) · [config](https://github.com/Rowdy-AI-HQ/APIv30/blob/main/config/ecosystem.json)
- [APIv3](https://github.com/Rowdy-AI-HQ/APIv3) — Gateway · [README](https://github.com/Rowdy-AI-HQ/APIv3#readme) · [config](https://github.com/Rowdy-AI-HQ/APIv3/blob/main/config/ecosystem.json)
- [Rowdy-Cloudflare](https://github.com/Rowdy-AI-HQ/Rowdy-Cloudflare) — Cloudflare deploy · [README](https://github.com/Rowdy-AI-HQ/Rowdy-Cloudflare#readme) · [config](https://github.com/Rowdy-AI-HQ/Rowdy-Cloudflare/blob/main/config/ecosystem.json)
- [APIv2](https://github.com/Rowdy-AI-HQ/APIv2) — API service · [README](https://github.com/Rowdy-AI-HQ/APIv2#readme) · [config](https://github.com/Rowdy-AI-HQ/APIv2/blob/main/config/ecosystem.json)
- [Card-a-Rowt](https://github.com/Rowdy-AI-HQ/Card-a-Rowt) — App · [README](https://github.com/Rowdy-AI-HQ/Card-a-Rowt#readme) · [config](https://github.com/Rowdy-AI-HQ/Card-a-Rowt/blob/main/config/ecosystem.json)

**Live / health dashboard:** [Ecosystem health](https://rowdy-ai-hq.github.io/Rowdy-Website/ecosystem.html) · [Website](https://rowdy-ai-hq.github.io/Rowdy-Website/) · [Usage dashboard](https://rowdy-usage.areturns13.workers.dev/) · [APIv3 health](https://apiv3.areturns13.workers.dev/health) · [APIv2 health](https://apiv2.areturns13.workers.dev/health) · [Website through gateway](https://apiv3.areturns13.workers.dev/site/) · [Card-a-Rowt live](https://rowdy-ai-hq.github.io/Card-a-Rowt/)

**Runner (APIv30):** `npm install && node src/index.js all` (also `gateway`, `health`, `chat "hello"`, `serve --port 3001`). **Cloudflare deploy:** from [Rowdy-Cloudflare](https://github.com/Rowdy-AI-HQ/Rowdy-Cloudflare) (`docs/DEPLOY.md`) or `npx wrangler deploy` in APIv2/APIv3, then verify `/health`.
