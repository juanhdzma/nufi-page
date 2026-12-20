# nufi-page

Landing personal con los proyectos self-hosted (moni, stocki, fondi, publi, automati, home-server) y las pruebas técnicas resueltas. Astro + Tailwind CSS v4, salida estática servida por nginx en un contenedor.

## Requisitos

- Node >= 22.23.4

Licencia: AGPL-3.0.

## Desarrollo

```sh
npm install
npm run dev
```

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Tests de la data (Vitest) |
| `npm run build` | Build estático en `dist/` |
| `npm run preview` | Sirve `dist/` localmente |

## Estructura

- `src/data/`: contenido de proyectos y pruebas técnicas.
- `src/components/`, `src/pages/`, `src/layouts/`: UI.
- `src/styles/global.css`: tokens de Tailwind (`@theme`) y fuentes.
- `deploy/`: Dockerfile, `nginx.conf` y `docker-compose.yml`.

## Deploy

En cada push a `master`, GitHub Actions corre `npm test` y `npm run build`, y publica la imagen en `ghcr.io/juanhdzma/nufi-page` (`deploy/Dockerfile`). El pull y redeploy en Portainer (servidor casero) sigue siendo manual.
