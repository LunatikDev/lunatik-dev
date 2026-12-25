# lunatik.dev

Personal developer page. Plain HTML and CSS, no build step. Output directory is this folder.

## Fill in
- `photo.png`: already in place (600x600, circular crop on transparent background). To change it, replace this file, keeping the name. If it fails to load, the page shows an initial instead.
- `index.html`: edit the about line if you want different wording. Add a job title, location, links or contact only if you want them shown.

## Preview

    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy
This is a Cloudflare Worker named `lunatik-dev`, built from the GitHub repository: push to `main` to deploy.
`wrangler.jsonc` configures it, `src/worker.js` serves the page and `/api/contact`, and `.assetsignore` lists files that are not published.

## Keeping it honest
Organisation and project descriptions are copied from shikumi.org. Update this page when that site changes.

## Languages
The page is written in English. Each translated element holds its French text in a `data-fr` attribute, so update both when you change wording.

## Contact form
`contact.js` opens the side panel; `src/api/contact.js` sends the message with Cloudflare Email Sending.

1. Cloudflare, Email Sending: add `lunatik.dev` as a sending domain. Mail for lunatik.dev is on Microsoft 365, so do not accept any change to the root MX records.
2. Verify `jerome.couette@lunatik.dev` as a destination address (click the link in the email).
3. Turnstile: add a widget for `lunatik.dev` and `www.lunatik.dev`. Paste the site key into `SITE_KEY` in `contact.js`.
4. Create an API token with "Email Sending: Edit".
5. In the Worker, Settings, Variables and Secrets (not the Build variables), add secrets `CF_ACCOUNT_ID`, `CF_EMAIL_TOKEN`, `TURNSTILE_SECRET`.

The function does not run with `python3 -m http.server`; use `npx wrangler dev` with the variables in `.dev.vars`.
