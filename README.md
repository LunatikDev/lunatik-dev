# lunatik.dev

Personal developer page. Plain HTML and CSS, no build step. Output directory is this folder.

## Fill in
- `photo.png`: already in place (600x600, circular crop on transparent background). To change it, replace this file, keeping the name. If it fails to load, the page shows an initial instead.
- `index.html`: edit the about line if you want different wording. Add a job title, location, links or contact only if you want them shown.

## Preview

    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy on Cloudflare Pages

Option A, connect the repository:
1. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git, pick the repository.
2. Framework preset: None. Build command: empty. Build output directory: `lunatik-dev` (or `/` if this folder is the repository root).
3. Save and deploy. You get a `*.pages.dev` URL to check first.

Option B, direct upload:

    npx wrangler pages deploy . --project-name lunatik-dev

## Add lunatik.dev as a custom domain
lunatik.dev currently does not resolve (NXDOMAIN). The domain's DNS must be on Cloudflare, or pointed there:
1. If not done, add `lunatik.dev` to Cloudflare (Add a site) and set the registrar's nameservers to the two Cloudflare gives you.
2. In the Pages project: Custom domains, Set up a custom domain, enter `lunatik.dev`. Cloudflare adds the CNAME and certificate for you.
3. Optionally add `www.lunatik.dev` and redirect it to the apex.
DNS and certificates can take a few minutes to an hour.

## Keeping it honest
Organisation and project descriptions are copied from shikumi.org. Update this page when that site changes.

## Languages
The page is written in English. Each translated element holds its French text in a `data-fr` attribute, so update both when you change wording.
