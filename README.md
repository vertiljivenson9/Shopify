# Propify

**Propuestas que se cierran solas** — SaaS para freelancers y agencias.

## Stack
- React 18 + Vite
- Tailwind CSS v3
- React Router v6
- Lucide React icons

## Rutas
- `/` — Landing page
- `/dashboard` — Dashboard del freelancer
- `/new` — Crear nueva propuesta
- `/proposal/:id` — Vista pública del cliente

## Deploy en Cloudflare Pages
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 18+

El archivo `public/_redirects` maneja el SPA routing automáticamente.
