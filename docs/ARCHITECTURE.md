# Architecture

A static Astro site: content lives as typed data in `src/data/`, Astro components only render it, and the build output is served by nginx in a container.

## System context

Visitors load pre-built HTML from nginx running on a home server, deployed with Docker Compose through Portainer. The site has no runtime dependency on any external service; project links point to GitHub and live sites but are plain anchors.

## Layer map and dependency rule

| Layer | Lives in | May depend on |
|---|---|---|
| Data and derived logic | `src/data/` | nothing |
| Components | `src/components/` | data (types only), `global.css` tokens |
| Layout | `src/layouts/` | data, components |
| Pages | `src/pages/` | data, layouts, components |

Derived values (ordering, numbering, labels, hero stats) are computed in `src/data/`, not in templates, so Vitest can cover them.

## Project structure

```
src/
  data/        projects, technical tests, site constants, plus Vitest tests
  components/  Astro components (frames, chips, nav, hero, cards)
  layouts/     BaseLayout (head, meta, canonical)
  pages/       index, pruebas-tecnicas, 404
  styles/      global.css with Tailwind v4 tokens in @theme and font faces
public/assets/ fonts, logos and screenshots referenced from src/data/
deploy/        Dockerfile, nginx.conf, docker-compose.yml
.github/workflows/build.yml  test, build and publish the image
```

## Decision log

| Decision | Why | Trade-off |
|---|---|---|
| `live` link is optional and only set on `publi` | No placeholder links on the site | Each new live deployment must be added by hand |
| `trailingSlash: 'always'` | Matches how nginx serves directory routes | Links must end with a slash |
| Hashed `/_astro/` assets cached for a year as `immutable`; HTML uses `expires epoch` | Fast repeat visits without stale pages | The headers are repeated inside the `/_astro/` location because nginx `add_header` does not inherit |
| Unprivileged nginx on port 8080 | Container does not run as root | Port must be mapped explicitly |
| Docker build uses the repo root as context (`-f deploy/Dockerfile`) | Dockerfile needs `package.json` and `src/` | Deploy files live in a subfolder |
