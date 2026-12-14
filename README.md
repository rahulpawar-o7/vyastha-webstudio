# Vyastha WebStudio

Website for **Vyastha WebStudio**, a Vyastha Company: Premium Website Development & Digital Solutions.
Production URL: https://webstudio.vyastha.in (parent company: https://vyastha.in)

A zero-dependency Node project: a static site generator, a small server with an enquiry API, and a test suite.

```bash
npm test         # run all tests
npm run build    # render the site into dist/
npm start        # serve dist/ and POST /api/enquiry on :3000
```

## Where things live

| Path | What it is |
| --- | --- |
| `site.config.js` | Brand, URL, contact details, budget options, locales |
| `content/en.js` | Every piece of visible copy |
| `data/projects.js` | Portfolio data (concept projects now, client projects later) |
| `data/countries.js` | Countries and calling codes for the enquiry form |
| `src/` | Generator: pages, components, SEO helpers, concept artwork |
| `public/` | CSS, JavaScript, logo files, icons, OG image |
| `server/`, `api/` | Enquiry validation, storage, email/webhook delivery, HTTP server, Vercel handler |
| `deploy/`, `vercel.json` | Docker, Caddy (automatic HTTPS) and Vercel configuration |
| `docs/` | Deployment and DNS, adding projects, adding languages |

## Honesty rules (enforced by tests)

The site contains no invented clients, testimonials, statistics, awards, prices or delivery promises. Concept projects are labelled as concept work on every page where they appear. See `docs/ADDING_PROJECTS.md`.

## Brand

Logo files in `public/img/` were extracted from the approved brand sheet. Palette: Midnight Navy `#0B1026`, Electric Blue `#1769E0`, Sky Blue `#38BDF8`, Fresh Green `#22D3A6`.
