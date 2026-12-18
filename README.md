# DatumOps website

Astro static site, English (`/`) + French (`/fr/`), hosted on Cloudflare Pages at `datumops.fr`.
Structure follows `../DatumOps Website Blueprint.md` (v1); look follows `../DatumOps Brand Guidelines.md` (v1, palette A: Oxblood and Verdigris).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Where things live

| What | Where |
|---|---|
| Launch values, feature flags | `src/config.ts` (search `TODO`) |
| All visible text, EN + FR | `src/i18n/copy.ts` (placeholders marked `[[double brackets]]`) |
| Colours, type, spacing tokens | `src/styles/global.css` → `:root` |
| Homepage blocks (in order) | `src/components/home/` + `src/components/HomePage.astro` |
| Shared UI | `src/components/ui/` |
| Insights posts | `src/content/insights/{en,fr}/<slug>.md` (same slug in both) |
| Case studies | `src/content/work/<slug>.{en,fr}.md` (copy `_template.en.md`) |

## Before launch

| Setting (`src/config.ts`) | Effect while empty |
|---|---|
| `CONTACT_EMAIL` | Set to `hello@datumops.fr`: confirm the inbox exists |
| `WEB3FORMS_ACCESS_KEY` | Form replaced by an "Email us" button |
| `CAL_LINK` | Booking calendar replaced by an "Email us" button |
| `GITHUB_OWNER` | /work shows its empty state with the sample report |
| `LINKEDIN_URL`, `SUBSTACK_URL`, `TEAM_LINKS` | Links hidden |
| `CF_ANALYTICS_TOKEN` | No analytics script |
| `LEGAL.siren`, `LEGAL.address` | Legal notice shows "to be completed" |

Copy still marked `[[…]]`: hero H1, method name, comparison heading, final block heading, Ashwini's role and bio. Team photos: set `photo` in `copy.ts` → `team.people` (square, same crop for both).

Feature flags (`FLAGS`): `showClientLogos`, `showTestimonials` stay `false` until there are real logos and approved quotes.

## Work collection

Tag a public GitHub repo with the topic `datumops-work` and it appears on /work at the next build. Add a write-up (`<repo-name>.en.md`) for sector, type, headline numbers and the case text. A write-up with no repo works for confidential projects. New tags only show after a rebuild: create a Deploy Hook in Cloudflare Pages, or push any commit.

## Analytics events

Buttons and links carry `data-track` attributes. Clicks call `window.track(event, props)`, which pushes to `window.dataLayer` and to Cloudflare Zaraz (`zaraz.track`) if Zaraz is enabled. Events: `cta_click` (with `location`), `cal_booking_open`, `form_submit_success`, `lang_switch`, `work_card_click`. Cloudflare Web Analytics on its own counts page views only; enable Zaraz to record these custom events.

## Deploy (Cloudflare Pages)

1. Push this folder to a GitHub repo (e.g. `datumops-site`).
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset **Astro**, build command `npm run build`, output `dist`, env `NODE_VERSION=24` (optional `GITHUB_TOKEN`).
4. Custom domains → add `datumops.fr` (and `www` redirect).
5. Every push to `main` redeploys.

## Private test site

While the `SITE_PASSWORD` secret is set on the `datumops-site` Worker (Cloudflare → Workers & Pages → datumops-site → Settings → Variables and Secrets), every page asks for that password (any username). Delete the secret to make the site public; no code change needed.

Per the blueprint: do not promote the site publicly until the legal notice has DatumOps's registration details.
