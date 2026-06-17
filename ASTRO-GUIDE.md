# Astro Best Practices — Portafolio

## 1. Principios Generales

- **Zero JS por defecto**: todo componente es HTML estático a menos que añadas una `client:*` directive.
- **Islands architecture**: solo los componentes interactivos cargan JS. El resto es HTML+CSS puro.
- **MPA nativo**: cada ruta es un HTML independiente. Aprovecha para SEO.

## 2. Estructura de Componentes (de lo pequeño a lo general)

```
Componentes atómicos (Button, Badge, Icon)
  → Componentes moleculares (ProyectoCard, ServicioCard, Timeline)
    → Componentes de página/sección (Hero, ProyectoGrid, ContactForm)
      → Layouts (BaseLayout)
        → Páginas (index, proyectos, ...)
```

### Ejemplo: Componente atómico

```astro
---
import styles from './Badge.module.css';

export interface Props {
  text: string;
  variant?: 'default' | 'destacado';
}

const { text, variant = 'default' } = Astro.props;
---
<span class:list={[styles.badge, styles[variant]]}>{text}</span>
```

```css
/* Badge.module.css */
.badge {
  display: inline-block;
  padding: 0.25em 0.75em;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--color-surface);
  color: var(--color-text);
}
.destacado {
  background: var(--color-primary);
  color: #fff;
}
```

### Ejemplo: Layout con SEO dinámico

```astro
---
import SEO from '../components/SEO.astro';
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';

export interface Props {
  title: string;
  description: string;
  image?: string;
}

const { title, description, image } = Astro.props;
---
<!DOCTYPE html>
<html lang="es">
  <head>
    <SEO {title} {description} {image} />
    <link rel="stylesheet" href="/styles/variables.css" />
    <link rel="icon" href="/favicon.svg" />
  </head>
  <body>
    <Nav />
    <main><slot /></main>
    <Footer />
  </body>
</html>
```

### Ejemplo: Página usando el layout

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Hero from '../components/Hero.astro';

const proyectosDestacados = (await import('../data/proyectos')).proyectos.filter(p => p.destacado);
---
<BaseLayout
  title="Compositor Musical para Videojuegos | Tu Nombre"
  description="Composición musical para videojuegos, animación y audiovisual."
>
  <Hero proyectos={proyectosDestacados} />
</BaseLayout>
```

## 3. CSS Modules Patterns

```css
/* Componente.module.css */
.card {
  display: grid;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--color-surface);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
}
```

En Astro se usan con `<style module>` (no requieren archivo externo), pero si prefieres archivos `.module.css` separados, importalos:

```astro
---
import styles from './Componente.module.css';
---
<div class={styles.card}>...</div>
```

## 4. View Transitions (navegación fluida)

Agrega en `BaseLayout.astro`:

```html
<meta name="view-transition" content="same-origin" />
```

O en CSS global:

```css
@view-transition {
  navigation: auto;
}
```

## 5. Content Collections (preparado para blog)

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { blog };
```

```astro
---
// src/pages/blog/[...page].astro
import { getCollection } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths({ paginate }) {
  const posts = await getCollection('blog');
  return paginate(posts, { pageSize: 10 });
}

const { page } = Astro.props;
---
<BaseLayout title="Blog">
  {page.data.map(post => (
    <article>
      <a href={`/blog/${post.slug}/`}>{post.data.title}</a>
    </article>
  ))}
</BaseLayout>
```

## 6. SEO Component

```astro
---
export interface Props {
  title: string;
  description: string;
  image?: string;
}

const { title, description, image } = Astro.props;
---
<title>{title}</title>
<meta name="description" content={description} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
{image && <meta property="og:image" content={image} />}
<link rel="canonical" href={Astro.url} />
```

## 7. Buenas Prácticas de Performance

- `<img>` siempre con `loading="lazy"` y `width`/`height`
- Embeds con `loading="lazy"` y placeholder
- Fuentes con `display=swap` y preconnect
- Animar solo `opacity` y `transform`

## 8. Scripts del Proyecto

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check"
  }
}
```

## 9. Despliegue (Cloudflare Pages)

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://tusitio.com',
  output: 'static',
  adapter: cloudflare(),
});
```

## 10. Checklist Final

- [ ] Lighthouse 100/100
- [ ] Sitemap generado
- [ ] 404 personalizado
- [ ] Open Graph images
- [ ] Favicon
- [ ] Accesibilidad (lang, aria, skip link)
- [ ] Modo oscuro (prefers-color-scheme)
