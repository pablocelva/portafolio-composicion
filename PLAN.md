# Plan — Portafolio Composición Musical

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Astro 5 |
| CSS | CSS Modules + CSS Custom Properties |
| Íconos | astro-icon (SVG inline) |
| Formulario | Formspree |
| Blog futuro | @astrojs/mdx + Content Collections |
| Despliegue | Cloudflare Pages / Vercel |

## Arquitectura de Rutas

```
src/pages/
├── index.astro              # Home
├── proyectos.astro          # Proyectos
├── servicios.astro          # Servicios
├── sobre-mi.astro           # Bio + timeline
├── contacto.astro           # Formulario
└── blog/                    # Preparado para futuro
    └── [...page].astro
```

## Estructura de Componentes

```
src/
├── components/
│   ├── Nav.astro
│   ├── Hero.astro
│   ├── ProyectoCard.astro
│   ├── ProyectoGrid.astro
│   ├── ServicioCard.astro
│   ├── Timeline.astro
│   ├── Testimonios.astro
│   ├── Reproducible.astro
│   ├── ContactForm.astro
│   ├── Footer.astro
│   └── SEO.astro
├── layouts/
│   └── BaseLayout.astro
├── pages/
├── data/
│   ├── proyectos.ts
│   └── servicios.ts
├── styles/
│   ├── variables.css
│   └── reset.css
└── content/
    └── blog/
```

## Plan de Implementación

1. `pnpm create astro@latest` + config
2. CSS variables + reset global
3. `BaseLayout` (meta tags, header, footer, SEO slot)
4. `Nav` responsive + `Footer`
5. `index.astro` — Hero + reproductor embed + proyectos destacados
6. `proyectos.astro` — Grid con filtros por categoría
7. `servicios.astro` — Cards de servicios
8. `sobre-mi.astro` — Bio + Timeline + Testimonios
9. `contacto.astro` — Formulario + redes
10. Preparar `src/content/blog/` para Content Collections
11. SEO final (structured data JSON-LD, sitemap, robots.txt)
12. Despliegue + Lighthouse audit
