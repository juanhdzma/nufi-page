# nufi-page

Sitio estático (Astro + Tailwind CSS v4) con los proyectos personales y las pruebas técnicas de Juan. Se sirve con nginx en un contenedor.

## Comandos

- `npm run dev`: servidor de desarrollo.
- `npm test`: Vitest sobre `src/data` (assets existentes, campos, numeración).
- `npm run build`: build estático en `dist/`.

## Estructura

Estructura y capas detalladas en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Los componentes solo pintan; la lógica derivada vive en `src/data/`.

## Reglas del repo

- Contenido nuevo (proyecto, prueba técnica) se agrega solo en `src/data/` (más sus capturas o logos en `public/assets/`).
- `live` (botón al sitio en vivo) es opcional: solo `publi` lo tiene. No agregues links placeholder.
