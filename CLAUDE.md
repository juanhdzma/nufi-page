# nufi-page

Sitio estático (Astro + Tailwind CSS v4) con los proyectos personales y las pruebas técnicas de Juan. Se sirve con nginx en un contenedor.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm test`: Vitest sobre `src/data` (assets existentes, campos, numeración).
- `npm run build`: build estático en `dist/`.

## Estructura

- `src/data/`: todo el contenido y la lógica derivada (orden, numeración, etiquetas, stats del hero). Los componentes solo pintan.
- `src/components/`: componentes Astro; el estilo va con clases de Tailwind y los tokens viven en `@theme` de `src/styles/global.css`.
- `src/pages/`: rutas (`index`, `pruebas-tecnicas`, `404`).
- `deploy/`: Dockerfile, `nginx.conf` y `docker-compose.yml`. El build de la imagen usa la raíz como contexto (`-f deploy/Dockerfile`).
- `public/assets/`: fuentes, logos y capturas referenciadas desde `src/data/`.

## Reglas del repo

- Contenido nuevo (proyecto, prueba técnica) se agrega solo en `src/data/`.
- Los links `live` placeholder apuntan a `https://example.com` (constante `PLACEHOLDER_URL` en `src/data/projects.ts`) hasta tener la URL real.
