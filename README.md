# Dash Studios website

Astro static site, English + French, hosted free on Cloudflare Pages at `dash-studios.pages.dev`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Values to fill in before launch

Everything lives in `src/config.ts`. Search for `TODO`.

| Setting | What it does | Where to get it |
|---|---|---|
| `CONTACT_EMAIL` | Shown site-wide, used on legal pages | The shared inbox |
| `WEB3FORMS_ACCESS_KEY` | Turns on the contact form (until then: email button) | web3forms.com → enter the inbox → key arrives by email |
| `CAL_LINK` | Shows the booking calendar on /contact | Cal.com, e.g. `dash-studios/audit-call` |
| `GITHUB_OWNER` | Pulls repos tagged `dash-work` into /work | Your GitHub username or org |
| `LINKEDIN_URL`, `SUBSTACK_URL` | Footer links | Once the pages exist |
| `LEGAL.siren`, `LEGAL.address` | Required on the legal notice | After micro-entreprise registration |

Team bios are in `src/i18n/copy.ts` → `team` (Ashwini's role and bio still marked TODO).

## Editing content

- **All page text (EN + FR):** `src/i18n/copy.ts`
- **Insights posts:** `src/content/insights/en/<slug>.md` and `src/content/insights/fr/<slug>.md`. Use the same slug in both so the language switch links them.
- **Work case studies:** tag a GitHub repo with the topic `dash-work` and it appears on /work at the next build. To add the write-up and headline number, copy `src/content/work/_template.en.md` to `<repo-name>.en.md` (and `.fr.md`). A write-up with no repo also works, for confidential projects.

## Deploy to Cloudflare Pages (one-time, ~10 min)

1. Create a GitHub repo (e.g. `dash-studios-site`) and push this folder.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Project name `dash-studios` (this sets the `dash-studios.pages.dev` address; if it's taken, update `SITE_URL` in `src/config.ts` and `public/robots.txt`).
4. Framework preset **Astro**, build command `npm run build`, output directory `dist`.
5. Environment variable `NODE_VERSION` = `22`. Optional: `GITHUB_TOKEN` (a read-only fine-grained token) to avoid GitHub API rate limits.
6. Deploy. Every push to `main` redeploys.

**New repos tagged `dash-work` only show after a rebuild.** Create a Deploy Hook in Pages settings and call it (or just push any commit) when you tag a new repo.

## Launch checklist (Thu 10 Dec)

- [ ] Fill in `src/config.ts` values above, push, check the live site in both languages
- [ ] Send a test message through the contact form; confirm it lands in the inbox
- [ ] Book a test slot on Cal.com
- [ ] LinkedIn company page: logo (`public/favicon.svg` works as a start), tagline, website URL; both founders list Dash Studios as current role
- [ ] Substack: publish the two Insights posts as the first issues, link back to the site
- [ ] Directories (Clutch, Sortlist, DesignRush, GoodFirms): use the same name, URL, email, one-line pitch and audit price everywhere
- [ ] Add LinkedIn + Substack URLs to `src/config.ts`, push
