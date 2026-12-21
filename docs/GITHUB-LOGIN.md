# Sign in with GitHub — Rowdy Website

Owned by Jayden Imel. GitHub account login lives in the **website** header
(`assets/js/github-auth.js`), not in the rowdy-usage dashboard.

## Current honest state

The button is live in the header but shows **Sign in with GitHub (setup needed)**
until the two values at the top of `assets/js/github-auth.js` are filled in:
`GITHUB_CLIENT_ID` and `GITHUB_AUTH_WORKER`. No fake login is shown.

## Why a worker is required

GitHub OAuth code exchange needs the OAuth App **client secret**. A static
website must never contain that secret, so a tiny Cloudflare Worker
(`github-auth/` in palmyflask/Rowdy-Cloudflare) holds it as a Worker secret
and exchanges the code server-side, returning only login/avatar/profile URL.

## Setup (owner, one time)

1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Application name: `Rowdy Website`
   - Homepage URL: `https://palmyflask.github.io/Rowdy-Website/`
   - Authorization callback URL: `https://palmyflask.github.io/Rowdy-Website/`
2. Copy the **Client ID** into `GITHUB_CLIENT_ID` in `assets/js/github-auth.js`.
3. Deploy `github-auth/` from Rowdy-Cloudflare and set Worker secrets
   `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in Cloudflare (never in git/chat).
4. Set `GITHUB_AUTH_WORKER` to the deployed worker URL and commit.
5. Reload the website: the button becomes **Sign in with GitHub**; after
   approval it shows your GitHub avatar + username and a Sign out button.

Scope requested: `read:user` only. Session is kept in `sessionStorage`.
