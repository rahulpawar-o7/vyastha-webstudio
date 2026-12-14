# Vyastha WebStudio Implementation Plan

> For agentic workers: execute with superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** A complete, independently deployable website for `webstudio.vyastha.in` with a working enquiry system, SEO, and an honest (no fabricated clients) portfolio experience.

**Architecture:** Zero-dependency Node 20+ project (no package installs are possible in the build environment). A static site generator (`src/build.js`) renders pages from `content/<locale>.js`, `data/projects.js` and `site.config.js` into `dist/`. A small Node server (`server/server.js`) serves `dist/` and handles `POST /api/enquiry`; the same handler is reusable as a Vercel function (`api/enquiry.js`).

**Tech Stack:** Node 22 (`node:test`, `node:http`, global `fetch`), vanilla HTML/CSS/JS, SVG, Canvas. Docker + Caddy (auto HTTPS) or Vercel for deployment.

**Spec:** `FINAL PROJECT DECISIONS - VYASTHA WEBSTUDIO` (attachment) + brand sheet image (palette, logo).

## Global Constraints
- Brand: VYASTHA WEBSTUDIO, "A Vyastha Company", palette Midnight Navy `#0B1026`, Electric Blue `#1769E0`, Sky Blue `#3BDFF8`-family, Fresh Green `#22D3A6`.
- Statement: "WE DON'T JUST BUILD WEBSITES. WE BUILD DIGITAL EXPERIENCES."
- No fake clients, testimonials, stats, awards, offices, prices or delivery-time guarantees.
- Concept projects carry a visible "Concept project, not client work" label and `type: 'concept'`.
- Enquiry fields: name, company, email, phone, country, calling code, website type, requirements, optional budget, additional info.
- Must not touch the existing vyastha.in site; own env vars; own deploy.

## Review Focus
- Enquiry with honeypot filled must look successful to bots but never be stored or delivered.
- Email header injection (CR/LF in name/email) must be rejected.
- Oversized bodies (>32 KB) must get 413, not crash the server.
- Phone numbers with spaces, dashes, and a leading calling code duplicated must normalise.
- A project with `type: 'client'` but missing client/outcome fields must fail the build, not render half-empty.

## Tasks
1. **Enquiry core** (`server/enquiry.js`): `validateEnquiry(raw, {countries,types})`, `createRateLimiter({max,windowMs,now})`, `handleEnquiry({body, ip, deps})`. Tests first in `tests/enquiry.test.js`.
2. **HTTP server** (`server/server.js`, `api/enquiry.js`): static serving with security headers + 413 + 404 page; integration test in `tests/server.test.js`.
3. **Data guards** (`src/lib/projects.js`): `validateProjects(list)`; tests in `tests/projects.test.js` (concept disclosure, client completeness).
4. **SEO helpers** (`src/lib/seo.js`): `buildHead`, `orgJsonLd`, `sitemapXml`, `robotsTxt`, hreflang; tests in `tests/seo.test.js`.
5. **Build** (`src/build.js`) renders every page; `tests/build.test.js` asserts canonical, OG, JSON-LD, sitemap entries, concept labels, no forbidden claims.
6. **Front end**: CSS design system, arc hero, capabilities, concept mockups, experiments, contact form behaviour. Verified by Playwright screenshots (visual work is not unit-testable; ruling logged).
7. **Deploy + docs**: Dockerfile, Caddyfile, compose, vercel.json, `.env.example`, `docs/DEPLOYMENT.md`, `docs/ADDING_PROJECTS.md`, `docs/I18N.md`.

## Rulings
- R1: Reference zip is the older WebHell site (different brand: burgundy/gold). Used only as a content-pattern reference; none of its identity is reused.
- R2: The two reference URLs gave no extractable design data; the design direction comes from the brand sheet and brief.
- R3: No package installs are possible, so no framework. Plain modules keep the project dependency-free and trivially deployable.
- R4: Fonts: Outfit (display) and DM Sans (body) via Google Fonts link in production, with local fallbacks.
- R5: WhatsApp number and contact email are not known; they are env-configured, and the WhatsApp button hides itself until a number is set.
