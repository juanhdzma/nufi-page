<div align="center">

# nufi-page

**Personal landing page for self-hosted projects and technical tests**

<img src="https://cdn.simpleicons.org/astro" height="14" alt=""> Astro &nbsp;·&nbsp; <img src="https://cdn.simpleicons.org/tailwindcss" height="14" alt=""> Tailwind CSS &nbsp;·&nbsp; <img src="https://cdn.simpleicons.org/vitest" height="14" alt=""> Vitest &nbsp;·&nbsp; <img src="https://cdn.simpleicons.org/nginx" height="14" alt=""> nginx &nbsp;·&nbsp; <img src="https://cdn.simpleicons.org/docker" height="14" alt=""> Docker

[Features](#features) · [Running](#running) · [Configuration](#configuration) · [Documentation](#documentation)

</div>

**The problem:** side projects and solved technical tests were scattered across repositories with no single place to show what each one does.

**What nufi-page does:** it renders both lists from typed data files into a static site served by nginx. Adding a project or a test means editing one file in `src/data/`; ordering, numbering and labels are derived.

## Features

**Projects page**

- One section per self-hosted project, with its stack and a link to the repository.
- Optional live-site button, shown only for projects that have a public deployment.
- Terminal, browser and phone frames for screenshots and command examples.

**Technical tests page**

- One card per solved test, numbered automatically.

**Site**

- Static output, no client-side framework.
- Hardened nginx config: security headers, CSP, no dotfiles or source maps, long-lived cache for hashed assets.

## Running

| I want to... | Run |
|---|---|
| Work on the site | `npm install && npm run dev` (Node 26 or newer) |
| Run the data tests | `npm test` |
| Build static output | `npm run build` (writes `dist/`) |
| Preview the build | `npm run preview` |
| Try the container | `docker build -f deploy/Dockerfile -t nufi-page . && docker run --rm -p 8080:8080 nufi-page` |
| Deploy | Pull `ghcr.io/juanhdzma/nufi-page:latest` with `deploy/docker-compose.yml` |

On every push to `master`, the `build.yml` workflow runs `npm test` and `npm run build`, then publishes the image to GitHub Container Registry. Pulling the new image on the server is manual.

## Configuration

There are no environment variables. Site-wide values live in `src/data/site.ts` and `astro.config.mjs`:

```js
site: 'https://nufi.com.co',  // canonical URL and og:url
trailingSlash: 'always',      // routes are served as /pruebas-tecnicas/
```

The container listens on port `8080` (unprivileged nginx). `deploy/docker-compose.yml` caps logs at 3 files of 10 MB.

## Documentation

| Doc | Read it when |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | You want the project structure, layers and why it is built this way |

---

AGPL-3.0 · [LICENSE](LICENSE)
