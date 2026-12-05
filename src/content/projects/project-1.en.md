---
lang: "en"
title: "Personal DevSec Portfolio"
description: |
    Personal website built with Astro, TypeScript and Tailwind CSS.
    Bilingual (Spanish / English), with accessible dark and light themes and automated deployment to GitHub Pages.
tech: ["Astro", "Tailwind CSS v4", "TypeScript", "i18n", "GitHub Actions"]
category: "fullstack"
featured: false
order: 4
role: "Personal project"
highlights:
  - "100% static site generated with Astro, shipping very little client-side JavaScript."
  - "Native bilingual support (Spanish / English) with URL prefix-based routing."
  - "Markdown content with Content Collections validated by Zod schemas at build time."
  - "Dark and light themes with a palette reworked for WCAG AA contrast in both."
securityFeatures:
  - "100% Static Site Generation (SSG): no application server or database exposed."
  - "External links with `rel='noopener noreferrer'` to prevent reverse tabnabbing."
github: "https://github.com/SebastianVillaC/Portfolio"
demo: "https://sebastianvillac.github.io/Portfolio/"
---

## Project goal and vision

The goal of this project was to build a professional, modular and lightweight digital presence that reflects the intersection of **software development** and **cybersecurity principles**.

Rather than a pre-made template or a heavy SPA, the portfolio relies on **Astro's static generation**: pages are rendered at build time and the client only receives the JavaScript it really needs (theme, mobile menu, filters and animations).

## Technical architecture

```
Portfolio Architecture:
├── astro.config.mjs (i18n routing, Vite plugins, sitemap generator)
├── src/
│   ├── layouts/BaseLayout.astro (SEO, OpenGraph, JSON-LD, Fonts, Dark/Light theme)
│   ├── content.config.ts (Strict Zod schema typing for projects, blog, stack and certs)
│   ├── components/ (Decoupled, reusable UI components)
│   └── pages/ (Static and dynamic routes for ES/EN)
└── .github/workflows/deploy.yml (Automated CI/CD pipeline for GitHub Pages)
```

### Key engineering decisions

1. **Native internationalization (i18n):**
   Bilingual routing with Astro i18n and a centralized dictionary (`src/i18n/ui.ts`) for every static UI string.

2. **Tailwind CSS v4 with design variables:**
   The Tailwind v4 engine running in Vite, with semantic CSS custom properties for the dark and light themes. The theme is applied before first paint to avoid a flash of unstyled content (*FOUC*).

3. **Typed Content Collections:**
   Projects, certifications, stack, timeline and blog live in Markdown, validated by Zod schemas at build time: a missing or mistyped field breaks the build instead of reaching production.
