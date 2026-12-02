# Sachak Data Platform — Landing Website

Marketing website for **Sachak Data Platform (SDP)**, a data engineering, big data and BI/analytics provider.
Production: <https://sachaks.com>

It is a static site (plain HTML, CSS and vanilla JavaScript) with no build step and no framework. It is deployed as an nginx container.

---

## Contents

- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Pages](#pages)
- [Design system](#design-system)
- [JavaScript](#javascript)
- [Docker](#docker)
- [Contributing](#contributing)
- [Known issues](#known-issues)

---

## Quick start

There is nothing to install. Run every command from the project root (`sdp-landing-website/`).
Serve the site through a web server, because opening the HTML files directly (`file://`) breaks relative paths and `fetch`.

| | Option 1 — Docker Compose | Option 2 — Python |
|---|---|---|
| **Use for** | Checking the final result, same setup as production | Editing: changes appear on refresh |
| **URL** | <http://localhost:8090> | <http://localhost:8000> |
| **Needs** | Docker Desktop running | Python 3 |

### Option 1 — Docker Compose (recommended)

```bash
docker compose up -d --build    # build and start → http://localhost:8090
docker compose ps               # status (should show "healthy")
docker compose logs -f web      # follow logs (Ctrl+C to exit)
docker compose down             # stop and remove
```

> The site files are copied into the image when it is built. After editing HTML, CSS or JS, run `docker compose up -d --build` again to see the change.

### Option 2 — Python (live editing)

```bash
python -m http.server 8000      # → http://localhost:8000
```

Refresh the browser to see edits. Stop the server with `Ctrl+C`.

### Troubleshooting

| Problem | Fix |
|---|---|
| `port is already allocated` / port in use | Start on another port: `SDP_PORT=3000 docker compose up -d` (PowerShell: `$env:SDP_PORT=3000; docker compose up -d`). Port 8080 is often taken by Airflow, and 8088 by Kafka UI. |
| Changes don't show up | Docker: rebuild with `docker compose up -d --build`. Browser: hard refresh (`Ctrl+F5`). |
| `docker` commands fail / cannot connect | Start Docker Desktop and wait until it reports *running*. |
| Find what is using a port (Windows) | `Get-NetTCPConnection -LocalPort 8090 -State Listen` |

---

## Project structure

```
.
├── index.html                 Homepage (single long page with section anchors)
├── 404.html                   Not-found page (self-contained styles)
├── privacy.html, terms.html   Legal pages
├── sitemap.xml
│
├── assets/
│   ├── css/
│   │   ├── tokens.css         ★ Design tokens — loaded first on every page
│   │   ├── styles.css         Homepage styles
│   │   └── terms.css          Legal page styles (privacy + terms)
│   ├── js/
│   │   ├── main.js            Homepage: scroll reveal + logo marquee
│   │   └── cookie-consent.js  Cookie banner (all pages, self-contained)
│   ├── icons/                 Technology logos (brand SVGs, marquee)
│   └── images/                Logo, hero, about, architecture imagery
│
├── services/                  Solution detail pages
│   ├── css/service-detail.css
│   └── images/
├── use-cases/                 Industry pages (banking, insurance, telecom)
│   ├── css/                   One base sheet per page + usecase-detail.css
│   ├── js/                    One script per page
│   └── images/
├── blog/                      Blog index + articles
│   └── css/blog.css
│
├── Dockerfile                 nginx (non-root) image
├── docker-compose.yml         One-command run, hardened runtime settings
├── docker/nginx.conf          Server config: caching, gzip, headers, /healthz
└── .dockerignore
```

---

## Pages

| Area | Files | Stylesheets | Scripts |
|---|---|---|---|
| Homepage | `index.html` | `tokens.css`, `styles.css` | inline handlers, `main.js`, Tippy (CDN) |
| Solutions | `services/data-engineering.html`, `big-data.html`, `bi-analytics.html` | `tokens.css`, `use-cases/css/banking.css`, `service-detail.css` | `use-cases/js/banking.js` |
| Use cases | `use-cases/banking.html`, `insurance.html`, `telecom.html` | `tokens.css`, `<industry>.css`, `usecase-detail.css` | `use-cases/js/<industry>.js` |
| Blog | `blog/index.html` + 9 articles | `tokens.css`, `blog/css/blog.css` | inline |
| Legal | `privacy.html`, `terms.html` | `tokens.css`, `terms.css` | inline |
| Error | `404.html` | `tokens.css` + inline `<style>` | — |

Every page loads `assets/js/cookie-consent.js`.

**Shared conventions on every page**

- **Dark mode:** a `<head>` script reads `localStorage.theme` before first paint, and the toggle adds `body.dark`. Styles key off `body.dark` (the blog also uses `html.dark`).
- **Back-to-top:** a `#toTopBtn` button.
- **Fonts:** loaded from Google Fonts (Bebas Neue, Inter, Poppins; Oswald on some pages).

---

## Design system

All color, motion, radius, elevation, focus and icon values come from **[`assets/css/tokens.css`](assets/css/tokens.css)**.
Each page stylesheet maps its own variable names (`--primary`, `--muted`, `--bg` …) onto these tokens, so the brand changes in one place.

Read **[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)** before changing any styles. In short:

- Use `var(--sdp-*)` and never add new hex values.
- Use the three motion speeds and two lift distances.
- Use outline SVG icons with the `sdp-icon` class. Emoji are not used as icons.
- Every animation must honor `prefers-reduced-motion`. `tokens.css` handles this globally.

---

## JavaScript

There is no bundler. Scripts are plain ES5/ES2015 files loaded at the end of `<body>`.

| Script | Responsibility |
|---|---|
| `index.html` inline scripts | Mobile nav, FAQ accordion, smooth anchor scroll, scrollspy, header shrink (`.header.scrolled`), progress bar, image modal, contact form, back-to-top |
| `assets/js/main.js` | Scroll-reveal (`.reveal` → `.show`) and marquee duplication for a seamless loop. Skips reveal under reduced motion. |
| `use-cases/js/*.js` | Header, nav, submenus, progress bar, dark mode, marquee, carousel, modal, reveal, back-to-top for that page family |
| `assets/js/cookie-consent.js` | Injects its own scoped styles and banner, and stores the choice in `localStorage.cookieConsent` |
| Tippy.js 6.3.7 / Popper 2.11.8 | Architecture hotspot tooltips (homepage). Pinned versions, loaded with `defer` so order is preserved. |

The homepage keeps critical interactions inline on purpose, so they still work if `main.js` fails to load.
Keep `main.js` limited to progressive enhancement.

---

## Docker

The image serves the site from `nginxinc/nginx-unprivileged` as a non-root user on **port 8080**.

**With Compose (recommended)**

```bash
docker compose up -d --build     # → http://localhost:8090
docker compose logs -f web
docker compose down
```

`docker-compose.yml` runs the container hardened:
- read-only filesystem, with a small `/tmp` tmpfs
- all Linux capabilities dropped, plus `no-new-privileges`
- 128 MB memory and 0.5 CPU limits
- health check, restart policy and log rotation

Environment overrides: `SDP_PORT` (host port, default `8090`) and `SDP_TAG` (image tag, default `latest`).

**With plain Docker**

```bash
docker build -t sdp-landing-website:$(git rev-parse --short HEAD) .
docker run -d --name sdp -p 8090:8080 sdp-landing-website:<tag>   # → http://localhost:8090
```

| Concern | Behavior (`docker/nginx.conf`) |
|---|---|
| Health check | `GET /healthz` → `200 ok`; wired to Docker `HEALTHCHECK` |
| Caching | HTML `no-cache` (always revalidated); static assets `expires 7d` |
| Compression | gzip for CSS, JS, SVG, JSON, XML |
| Clean URLs | `/services/big-data` resolves to `big-data.html` |
| Errors | Unknown paths return `404.html` with status 404 |
| Headers | `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`; `server_tokens off` |
| Excluded from image | `.git`, `.claude`, `data/`, Docker files, logo source PDF |

Asset filenames are not content-hashed. If you replace an asset under the same name, visitors may see the old version for up to 7 days unless you rename the file.

---

## Contributing

1. Branch from `staging`. `main` is the release branch.
2. Check your changes in **light and dark mode**, at **phone width** (≤ 480px), and with **reduced motion** turned on (DevTools → Rendering → *Emulate prefers-reduced-motion*).
3. **New page:** link `tokens.css` before every other stylesheet and add the URL to `sitemap.xml`.
4. **New colors or timings:** add them as tokens in `tokens.css` first, then use them.
5. **Third-party scripts:** pin an exact version.
6. Open a PR into `staging` and describe any visible change.

---

## Known issues

| Issue | Impact | Notes |
|---|---|---|
| **Contact form has no backend** | Submissions are lost, even though the user sees "Message sent!" | The form POSTs JSON to `/submit`, which nothing serves. It needs a form service, a small API container, or a fallback to `mailto:`. |
| Blog missing from `sitemap.xml` | The 10 blog URLs are not submitted to search engines | Add `blog/` and each article. |
| `404.html` uses relative asset paths | Styles can break on nested missing URLs (e.g. `/blog/x/y`) | Switch to root-relative paths (`/assets/...`). |
| Mixed typefaces | Bebas Neue, Oswald, Poppins and Inter across page families | Consider Inter for text and one display face. |
| `transition: all` in ~20 rules | Minor performance cost | Replace with explicit properties when touching those rules. |
