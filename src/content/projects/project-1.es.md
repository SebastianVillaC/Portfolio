---
lang: "es"
title: "Portafolio personal DevSec"
description: |
    Sitio web personal desarrollado con Astro, TypeScript y Tailwind CSS.
    Bilingüe (español / inglés), con temas oscuro y claro accesibles y despliegue automatizado en GitHub Pages.
tech: ["Astro", "Tailwind CSS v4", "TypeScript", "i18n", "GitHub Actions"]
category: "fullstack"
featured: false
order: 4
role: "Proyecto personal"
highlights:
  - "Sitio 100% estático generado con Astro, con muy poco JavaScript en el cliente."
  - "Soporte bilingüe nativo (español / inglés) con enrutamiento por prefijo de URL."
  - "Contenido en Markdown con Content Collections validadas por esquemas Zod en tiempo de compilación."
  - "Temas oscuro y claro con paleta revisada para contraste WCAG AA en ambos."
securityFeatures:
  - "Generación 100% estática (SSG): sin servidor de aplicación ni base de datos expuestos."
  - "Enlaces externos con `rel='noopener noreferrer'` para prevenir reverse tabnabbing."
github: "https://github.com/SebastianVillaC/Portfolio"
demo: "https://sebastianvillac.github.io/Portfolio/"
---

## Objetivo y visión del proyecto

El objetivo de este proyecto fue construir una presencia digital profesional, modular y ligera que reflejara la intersección entre el **desarrollo de software** y los **principios de ciberseguridad**.

En lugar de una plantilla prediseñada o un SPA pesado, el portafolio aprovecha la **generación estática de Astro**: las páginas se generan en el build y el cliente solo recibe el JavaScript imprescindible (tema, menú móvil, filtros y animaciones).

## Arquitectura técnica

```
Portfolio Architecture:
├── astro.config.mjs (i18n routing, Vite plugins, sitemap generator)
├── src/
│   ├── layouts/BaseLayout.astro (SEO, OpenGraph, JSON-LD, Fonts, Dark/Light theme)
│   ├── content.config.ts (Tipado estricto con Zod para proyectos, blog, stack y certs)
│   ├── components/ (Componentes desacoplados e independientes)
│   └── pages/ (Rutas dinámicas y estáticas para ES/EN)
└── .github/workflows/deploy.yml (Pipeline automatizado de CI/CD para GitHub Pages)
```

### Principales decisiones de ingeniería

1. **Internacionalización nativa (i18n):**
   Enrutamiento bilingüe con Astro i18n y un diccionario centralizado (`src/i18n/ui.ts`) para todos los textos fijos de la interfaz.

2. **Tailwind CSS v4 con variables de diseño:**
   Motor de Tailwind v4 integrado en Vite, con variables CSS semánticas para los temas oscuro y claro. El tema se aplica antes del primer pintado para evitar el parpadeo (*FOUC*).

3. **Content Collections tipadas:**
   Proyectos, certificaciones, stack, trayectoria y blog en Markdown, validados por esquemas Zod en tiempo de compilación: un campo faltante o con el tipo equivocado rompe el build en lugar de llegar a producción.
