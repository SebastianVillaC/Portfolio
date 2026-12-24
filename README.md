# Sebas.DevSec · Portfolio

Sitio personal de Sebastian Villa, desarrollador de software en Medellín: proyectos, trayectoria, certificaciones y blog, en español e inglés.

**[sebastian.binaryworks.dev](https://sebastian.binaryworks.dev)** · [English version](https://sebastian.binaryworks.dev/en/)

![Vista previa del portfolio](public/og-image.png)

## Características

- **Sitio estático** generado con Astro, con muy poco JavaScript en el cliente.
- **Bilingüe**: español en `/` e inglés en `/en/`, con `hreflang` y selector de idioma.
- **Contenido en Markdown** validado con esquemas en el build: un campo que falta o tiene un tipo incorrecto detiene la compilación.
- **Temas oscuro y claro**, con colores revisados para contraste WCAG AA.
- **SEO**: URLs canónicas, Open Graph, datos estructurados (JSON-LD), sitemap y `robots.txt`.

## Tecnologías

[Astro 7](https://astro.build) · [Tailwind CSS 4](https://tailwindcss.com) · TypeScript · AWS Amplify · Cloudflare DNS

## Desarrollo local

Requiere Node.js 24, la versión que se usa en el proyecto.

```sh
git clone https://github.com/SebastianVillaC/Portfolio.git
cd Portfolio
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:4321`.

| Comando | Acción |
| :-- | :-- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera el sitio en `dist/` |
| `npm run preview` | Sirve en local el build generado |
| `npm run astro check` | Revisa los tipos |

## Estructura

```text
src/
├── components/         Secciones y componentes de la interfaz
├── content/            Proyectos, trayectoria, stack, certificaciones y blog
├── content.config.ts   Esquemas del contenido
├── i18n/               Textos de la interfaz en ambos idiomas
├── layouts/            Plantillas base y de detalle
├── pages/              Rutas en español y, dentro de en/, en inglés
└── styles/             Estilos globales y variables de los temas
```

### Añadir contenido

Cada entrada necesita un archivo por idioma, con el formato `<nombre>.<idioma>.md`:

```text
src/content/projects/mi-proyecto.es.md
src/content/projects/mi-proyecto.en.md
```

Los campos de cada colección están definidos en `src/content.config.ts`.

## Despliegue

Cada push a `main` se publica automáticamente en AWS Amplify, con la configuración de `amplify.jsonc`. La URL del sitio se define en `astro.config.mjs` y se puede cambiar con la variable de entorno `SITE_URL`.

## Contacto

[LinkedIn](https://www.linkedin.com/in/sebastian-villa-c/) · [GitHub](https://github.com/SebastianVillaC)
