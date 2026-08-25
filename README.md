# nufi-page

Personal landing page showcasing self-hosted projects (moni, stocki, fondi, publi, automati). Astro, static output, served by nginx in a container.

## Running locally

```sh
npm install
npm run dev
```

## Building

```sh
npm run build
npm run preview
```

## Deploying

On every push to `master`, GitHub Actions builds and pushes the image to `ghcr.io/juanhdzma/nufi-page`. Pulling and redeploying (Portainer on the home server) stays manual.
