# Deploying Vyastha WebStudio to webstudio.vyastha.in

WebStudio is a separate project from the main Vyastha website. It has its own repository, build, environment variables and hosting, so either site can be updated or rolled back without touching the other.

Nothing here has been done for you. DNS, hosting and SSL are not configured until you complete the steps below.

## 1. DNS

Only one new record is needed. Do not edit the existing records for `vyastha.in` or `www.vyastha.in`.

| Hosting choice | Type | Name / Host | Value |
| --- | --- | --- | --- |
| Your own server (Docker + Caddy, section 3A) | `A` | `webstudio` | The server's public IPv4 address |
| Your own server, if it has IPv6 | `AAAA` | `webstudio` | The server's public IPv6 address |
| Vercel (section 3B) | `CNAME` | `webstudio` | The target shown in the Vercel project's Domains screen |

Where you manage DNS (your registrar or DNS provider) the "Name" field is usually just `webstudio`, which becomes `webstudio.vyastha.in`.

If your DNS provider is set up with CAA records, make sure Let's Encrypt (`letsencrypt.org`) is allowed for Caddy, or the hosting provider's certificate authority for Vercel.

Check propagation with `dig +short webstudio.vyastha.in` before expecting HTTPS to work.

## 2. Environment variables

Copy `.env.example` to `.env`. These belong to WebStudio only.

| Variable | Needed | Purpose |
| --- | --- | --- |
| `SITE_URL` | Production | Canonical origin, `https://webstudio.vyastha.in` |
| `CONTACT_EMAIL` | Production | Public enquiry email shown on the site |
| `WHATSAPP_NUMBER` | Optional | Digits only, international format. WhatsApp buttons stay hidden until set |
| `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM` | Recommended | Email each enquiry to the team through Resend. `ENQUIRY_FROM` must use a domain verified in Resend (add the SPF and DKIM records Resend shows) |
| `ENQUIRY_WEBHOOK_URL` | Optional | Post each enquiry to Slack, Discord, Make or Zapier |
| `DATA_DIR` | Optional | Where `enquiries.jsonl` is written (default `./storage`) |
| `TRUST_PROXY` | Behind a proxy | Set `1` so the real visitor IP is used for rate limiting |

`SITE_URL`, `CONTACT_EMAIL` and `WHATSAPP_NUMBER` are read at build time. Changing them means rebuilding. A production build fails if `SITE_URL` or `CONTACT_EMAIL` is missing.

Every enquiry is saved to `DATA_DIR/enquiries.jsonl` first. Email or webhook delivery is attempted afterwards, so a delivery outage never loses an enquiry. Without any delivery channel configured, enquiries are stored only, so check the file, or configure a channel before launch.

## 3A. Your own server (Docker, Caddy and automatic HTTPS)

Requirements: a Linux server with Docker, ports 80 and 443 open, and the DNS `A` record from section 1.

```bash
git clone <your-webstudio-repo> && cd vyastha-webstudio
cp .env.example .env        # fill in the values
docker compose -f deploy/docker-compose.yml --env-file .env up -d --build
```

Caddy requests the certificate for `webstudio.vyastha.in` as soon as DNS resolves. HTTPS is redirected from HTTP automatically and certificates renew on their own.

Update later with `git pull` and the same `up -d --build` command. The `enquiries` volume keeps saved enquiries across updates. Back it up, for example: `docker compose -f deploy/docker-compose.yml cp webstudio:/data/enquiries.jsonl ./enquiries-backup.jsonl`.

If this server already runs the main site behind another reverse proxy on ports 80 and 443, do not start the bundled Caddy. Run only the `webstudio` service (port 3000) and add a block for `webstudio.vyastha.in` to the existing proxy pointing at it. Keep `TRUST_PROXY=1` (the Docker image sets it) so each visitor's real IP is used for rate limiting. Never expose port 3000 directly to the internet with `TRUST_PROXY=1`, because clients could then forge their IP.

## 3B. Vercel

1. Import the repository as a new Vercel project (separate from the main site's project).
2. Framework preset: Other. `vercel.json` already sets the build command, output directory and security headers.
3. Add the environment variables from section 2 for Production.
4. Add the domain `webstudio.vyastha.in` in Project, Settings, Domains and create the DNS record Vercel shows. Vercel issues the HTTPS certificate automatically.
5. Serverless storage is temporary, so configure `RESEND_API_KEY` or `ENQUIRY_WEBHOOK_URL`, otherwise enquiries are not kept.

## 4. After deploying: checklist

- `https://webstudio.vyastha.in/` loads over HTTPS, and `http://` redirects to it.
- `https://webstudio.vyastha.in/healthz` returns `{"status":"ok"}` on the Node server.
- Submit a test enquiry and confirm it arrives by email or webhook.
- `https://webstudio.vyastha.in/sitemap.xml` and `/robots.txt` load.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools, using a Domain property for `vyastha.in` or a URL-prefix property for the subdomain.
- Test a share preview (Open Graph) for the home page.
- Run Lighthouse on mobile.

## 5. Local development

```bash
npm test          # runs the full test suite, no dependencies to install
npm run build     # writes dist/
npm start         # serves dist/ and /api/enquiry on http://localhost:3000
node --env-file=.env src/build.js   # build with your .env values
```

Requires Node.js 20 or newer. The project has no npm dependencies.
