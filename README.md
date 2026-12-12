# Patricio Céspedes — Portafolio

Portafolio profesional enfocado en desarrollo backend con **Java y Spring Boot**.

- **Sitio en producción:** [patriciocespedes.vercel.app](https://patriciocespedes.vercel.app)
- **Contacto:** [patricio.isaiascv@gmail.com](mailto:patricio.isaiascv@gmail.com)

---

## Stack del sitio

- **Framework:** [Astro](https://astro.build/) v7 (generación estática + Content Layer API)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- **Contenido:** MDX (`@astrojs/mdx`) + sitemap automático (`@astrojs/sitemap`)
- **Tipografía:** Geist Variable (`@fontsource-variable/geist`)
- **Lenguaje:** TypeScript estricto

---

## Estructura del proyecto

```text
/
├── public/                      # Favicons, robots.txt, og-image.png y archivos descargables
├── src/
│   ├── assets/                  # Retrato y recursos gráficos optimizados por Astro
│   ├── components/
│   │   ├── ui/                  # ContactSection, ContentHeader, ContentPagination
│   │   ├── Footer.astro
│   │   ├── ImageZoom.astro      # Lightbox con zoom, teclado y gestos táctiles
│   │   ├── MobileBottomNav.astro
│   │   ├── Navbar.astro
│   │   ├── Photo.astro
│   │   ├── PhotoCard.astro
│   │   ├── ProjectCard.astro
│   │   └── ThemeToggle.astro
│   ├── content/
│   │   ├── photography/         # Series fotográficas en MDX
│   │   └── projects/            # Casos de estudio en MDX (Sportmedics, Forte & Piano, etc.)
│   ├── data/
│   │   └── profile.ts           # Tecnologías, experiencia, formación y archivo cronológico
│   ├── layouts/
│   │   └── Layout.astro         # SEO, Open Graph, JSON-LD y control de tema
│   ├── pages/                   # Rutas estáticas del sitio
│   ├── styles/
│   │   └── global.css           # Tokens del sistema de diseño y estilos base
│   ├── content.config.ts        # Esquemas Zod de las colecciones MDX
│   └── site.config.ts           # Metadatos globales, navegación y enlaces
├── astro.config.mjs
└── package.json
```

---

## Comandos

| Comando | Descripción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor local en `http://localhost:4321` |
| `npx astro dev --background` | Inicia el servidor de desarrollo en segundo plano (`stop` / `status` / `logs`) |
| `npm run build` | Compila el sitio estático y las imágenes WebP en `./dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |
