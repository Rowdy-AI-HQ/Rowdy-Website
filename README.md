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

