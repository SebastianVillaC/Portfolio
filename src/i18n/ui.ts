export const languages = {
  es: "Español",
  en: "English",
} as const;

export const defaultLang = "es";

export const ui = {
  es: {
    // Navegación
    "nav.about": "Sobre mí",
    "nav.experience": "Trayectoria",
    "nav.projects": "Proyectos",
    "nav.stack": "Habilidades",
    "nav.certifications": "Certificaciones",
    "nav.blog": "Blog / Writeups",
    "nav.contact": "Contacto",
    "nav.ariaLabel": "Navegación principal",
    "nav.openMenu": "Abrir menú",
    "nav.closeMenu": "Cerrar menú",

    // CV
    "cv.label": "CV",
    "cv.ariaLabel": "Abrir CV en formato PDF",
    "cv.labelMobile": "Abrir CV",

    // Idioma y Tema
    "lang.switchTo.es": "Cambiar a español",
    "lang.switchTo.en": "Switch to English",
    "theme.switchToLight": "Cambiar a tema claro",
    "theme.switchToDark": "Cambiar a tema oscuro",

    // Hero
    "hero.status": "Disponible desde enero de 2027",
    "hero.titleLine1": "Desarrollador de Software",
    "hero.titleLine2": "Backend · Sistemas distribuidos · Entusiasta de la ciberseguridad",
    "hero.description":
      "Desarrollo aplicaciones web e internas y backends con arquitectura limpia, pruebas automatizadas, CI/CD y observabilidad. En el ITM investigué cómo explicar las respuestas de los modelos de lenguaje (LLM).",
    "hero.actionsAriaLabel": "Acciones principales",

    // Terminal del hero
    "terminal.role": "Desarrollador de software",
    "terminal.data": "Datos",
    "terminal.ai": "IA / LLM",
    "terminal.now1": "Estudiante de Ingeniería de Sistemas @ ITM",
    "terminal.now2": "En búsqueda de oportunidades profesionales",
    "terminal.observability": "Observabilidad",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaContact": "Contactarme",

    // Sobre mí
    "about.heading": "Sobre mí",
    "about.imageAlt": "Imagen Sebastian Villa - Sobre mí",
    "about.paragraph":
      "Soy desarrollador de software en Medellín, con experiencia en aplicaciones web e internas, automatización de procesos y soporte a aplicaciones empresariales. En P&G desarrollé aplicaciones internas y automatizaciones, y apoyé la administración de accesos en Active Directory y la adopción de buenas prácticas de ciberseguridad alineadas con CISSP.\n\nComo Joven Investigador en el ITM, estudié la explicabilidad de modelos de lenguaje (LLM) aplicados a texto clínico mediante métodos de atribución de características. También desarrollo proyectos con TypeScript (NestJS, React, Next.js) y Java (Spring Boot): microservicios orientados a eventos con Kafka, observabilidad con OpenTelemetry y Grafana, y CI/CD con GitHub Actions y Docker.\n\nSoy Tecnólogo en Desarrollo de Software y estudiante de Ingeniería de Sistemas en el ITM. Me interesa la ciberseguridad, en especial el análisis de vulnerabilidades y la seguridad ofensiva, que practico en laboratorios de TryHackMe y Hack The Box. Hablo español (nativo) e inglés (intermedio, B1).",
    "about.stat1Value": "2",
    "about.stat1Label": "Roles profesionales: P&G e ITM",
    "about.stat2Value": "450+ h",
    "about.stat2Label": "De formación complementaria certificada",

    // Trayectoria / Timeline
    "timeline.heading": "Trayectoria & Experiencia",
    "timeline.description": "Trabajos y estudios profesionales. Haz clic en cada uno para ver el detalle completo.",
    "timeline.legendWork": "Trabajo",
    "timeline.legendStudy": "Estudios",
    "timeline.viewDetails": "Ver detalle",
    "timeline.typeWork": "Experiencia profesional",
    "timeline.typeStudy": "Estudios profesionales",

    // Páginas de detalle (proyectos y experiencias)
    "detail.factSheet": "Ficha",
    "detail.role": "Rol",
    "detail.period": "Periodo",
    "detail.location": "Ubicación",
    "detail.status": "Estado",
    "detail.category": "Categoría",
    "detail.organization": "Organización",
    "detail.institution": "Institución",
    "detail.tech": "Tecnologías y herramientas",
    "detail.links": "Enlaces",
    "detail.contactCta": "¿Hablamos? Contáctame",
    "experience.backToTimeline": "Volver a la trayectoria",
    "experience.responsibilitiesWork": "Responsabilidades",
    "experience.responsibilitiesStudy": "Formación y actividades",
    "experience.contributions": "Aportes y logros",
    "experience.areas": "Áreas",
    "experience.relatedProjects": "Proyectos relacionados",
    "experience.viewProject": "Ver proyecto",

    // Contacto
    "contact.heading": "Contacto",
    "contact.description":
      "Estoy en Medellín, Colombia, y disponible desde enero de 2027. Si te interesa colaborar, tienes alguna pregunta o quieres ponerte en contacto conmigo, puedes encontrarme en:",
    "contact.emailAriaLabel": "Enviar Email",
    "contact.emailLabel": "Email",
    "contact.githubAriaLabel": "Ver perfil de GitHub",
    "contact.githubLabel": "GitHub",
    "contact.linkedinAriaLabel": "Ver perfil de LinkedIn",
    "contact.linkedinLabel": "LinkedIn",
    "contact.copyEmail": "Copiar correo",
    "contact.copied": "¡Copiado!",

    // Footer
    "footer.rights": "Todos los derechos reservados",
    "footer.builtWith": "Desarrollado con",
    "footer.and": "y",

    // Proyectos
    "projects.heading": "Proyectos destacados",
    "projects.description": "Aplicaciones full stack, microservicios orientados a eventos y observabilidad, de proyectos personales y académicos.",
    "projects.viewAll": "Ver todos los proyectos",
    "projects.techLabel": "Tecnologías:",
    "projects.repoAriaLabel": "Ver repositorio en GitHub",
    "projects.privateRepo": "Repositorio privado · Código disponible bajo solicitud.",
    "projects.repoLabel": "Repositorio",
    "projects.demoAriaLabel": "Ver demo en vivo",
    "projects.demoLabel": "Demo en vivo",
    "projects.allTitle": "Catálogo de Proyectos",
    "projects.allSubtitle": "Proyectos personales y académicos: aplicaciones full stack, arquitectura de microservicios, observabilidad y CI/CD.",
    "projects.searchPlaceholder": "Buscar por nombre o tecnología...",
    "projects.filterAll": "Todos",
    "projects.filterCyber": "Ciberseguridad",
    "projects.filterBackend": "Backend",
    "projects.filterFullstack": "Fullstack",
    "projects.filterTools": "Herramientas",
    "projects.noResults": "No se encontraron proyectos con ese criterio.",
    "projects.viewDetails": "Ver detalle completo",
    "projects.backToProjects": "Volver a proyectos",
    "projects.overview": "Descripción General",
    "projects.securityFeatures": "Enfoque de seguridad",
    "projects.highlightsHeading": "Puntos clave",
    "projects.featuredProject": "Proyecto destacado",
    "projects.architecture": "Arquitectura y Tecnologías",

    // Stack
    "stack.heading": "Stack Tecnológico",
    "stack.description": "Tecnologías que he usado en proyectos, trabajo e investigación. Donde aplica, indico el nivel.",

    // Certificaciones
    "certifications.heading": "Certificaciones",
    "certifications.description": "Formación complementaria en ciberseguridad, redes y desarrollo de software",
    "certifications.viewAriaLabelPrefix": "Ver certificación de",

    // Blog / Writeups
    "blog.heading": "Blog & Writeups",
    "blog.description": "Artículos técnicos, análisis de vulnerabilidades y notas de aprendizaje.",
    "blog.homeDescription": "Writeups de retos, análisis de vulnerabilidades y notas sobre desarrollo seguro.",
    "blog.viewAll": "Ver todos los artículos",
    "blog.searchPlaceholder": "Buscar writeups y artículos...",
    "blog.readMore": "Leer artículo",
    "blog.minRead": "min de lectura",
    "blog.publishedOn": "Publicado el",
    "blog.backToBlog": "Volver al blog",
    "blog.noResults": "No se encontraron artículos con ese término.",
    "blog.author": "Autor",
    "blog.share": "Compartir",

    // 404
    "404.title": "404 - Objetivo No Encontrado",
    "404.subtitle": "La ruta solicitada no existe o el acceso ha sido bloqueado por el firewall.",
    "404.backHome": "Volver al Inicio",
    "404.viewProjects": "Explorar Proyectos",
  },
  en: {
    // Navigation
    "nav.about": "About",
    "nav.experience": "Timeline",
    "nav.projects": "Projects",
    "nav.stack": "Skills",
    "nav.certifications": "Certifications",
    "nav.blog": "Blog / Writeups",
    "nav.contact": "Contact",
    "nav.ariaLabel": "Main navigation",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",

    // CV
    "cv.label": "CV",
    "cv.ariaLabel": "Open CV as PDF",
    "cv.labelMobile": "Open CV",

    // Language and Theme
    "lang.switchTo.es": "Cambiar a español",
    "lang.switchTo.en": "Switch to English",
    "theme.switchToLight": "Switch to light theme",
    "theme.switchToDark": "Switch to dark theme",

    // Hero
    "hero.status": "Available from January 2027",
    "hero.titleLine1": "Software Engineer",
    "hero.titleLine2": "Backend · Distributed Systems · Cybersecurity Enthusiast",
    "hero.description":
      "I build web and internal applications and backends with clean architecture, automated testing, CI/CD and observability. At ITM, I researched how to explain the responses of large language models (LLMs).",
    "hero.actionsAriaLabel": "Main actions",

    // Hero terminal
    "terminal.role": "Software Engineer",
    "terminal.data": "Data",
    "terminal.ai": "AI / LLM",
    "terminal.now1": "Systems Engineering student @ ITM",
    "terminal.now2": "Seeking new career opportunities",
    "terminal.observability": "Observability",
    "hero.ctaProjects": "View projects",
    "hero.ctaContact": "Contact me",

    // About
    "about.heading": "About me",
    "about.imageAlt": "Picture of Sebastian Villa - About me",
    "about.paragraph":
      "I'm a software engineer based in Medellín, with experience in web and internal applications, process automation and enterprise application support. At P&G I built internal applications and automations, and supported user access management in Active Directory and the adoption of cybersecurity good practices aligned with CISSP.\n\nAs a Junior Researcher at ITM, I studied the explainability of large language models (LLMs) applied to clinical text using feature attribution methods. I also build projects with TypeScript (NestJS, React, Next.js) and Java (Spring Boot): event-driven microservices with Kafka, observability with OpenTelemetry and Grafana, and CI/CD with GitHub Actions and Docker.\n\nI hold a Technology Degree in Software Development and I'm studying Systems Engineering at ITM. I'm interested in cybersecurity, especially vulnerability analysis and offensive security, which I practice in TryHackMe and Hack The Box labs. I speak Spanish (native) and English (intermediate, B1).",
    "about.stat1Value": "2",
    "about.stat1Label": "Professional roles: P&G and ITM",
    "about.stat2Value": "450+ h",
    "about.stat2Label": "Of certified continuing education",

    // Timeline
    "timeline.heading": "Trajectory & Experience",
    "timeline.description": "Professional work and studies. Click on each one to see the full details.",
    "timeline.legendWork": "Work",
    "timeline.legendStudy": "Studies",
    "timeline.viewDetails": "View details",
    "timeline.typeWork": "Professional experience",
    "timeline.typeStudy": "Professional studies",

    // Detail pages (projects and experience)
    "detail.factSheet": "Fact sheet",
    "detail.role": "Role",
    "detail.period": "Period",
    "detail.location": "Location",
    "detail.status": "Status",
    "detail.category": "Category",
    "detail.organization": "Organization",
    "detail.institution": "Institution",
    "detail.tech": "Technologies and tools",
    "detail.links": "Links",
    "detail.contactCta": "Let's talk? Get in touch",
    "experience.backToTimeline": "Back to timeline",
    "experience.responsibilitiesWork": "Responsibilities",
    "experience.responsibilitiesStudy": "Training and activities",
    "experience.contributions": "Contributions and achievements",
    "experience.areas": "Areas",
    "experience.relatedProjects": "Related projects",
    "experience.viewProject": "View project",

    // Contact
    "contact.heading": "Contact",
    "contact.description":
      "I'm based in Medellín, Colombia, and available from January 2027. If you're interested in collaborating, have a question, or just want to get in touch, you can find me here:",
    "contact.emailAriaLabel": "Send an email",
    "contact.emailLabel": "Email",
    "contact.githubAriaLabel": "View GitHub profile",
    "contact.githubLabel": "GitHub",
    "contact.linkedinAriaLabel": "View LinkedIn profile",
    "contact.linkedinLabel": "LinkedIn",
    "contact.copyEmail": "Copy email",
    "contact.copied": "Copied!",

    // Footer
    "footer.rights": "All rights reserved",
    "footer.builtWith": "Built with",
    "footer.and": "and",

    // Projects
    "projects.heading": "Featured Projects",
    "projects.description": "Full stack applications, event-driven microservices and observability, from personal and academic projects.",
    "projects.viewAll": "View all projects",
    "projects.techLabel": "Technologies:",
    "projects.repoAriaLabel": "View repository on GitHub",
    "projects.privateRepo": "Private repository · Source code available upon request.",
    "projects.repoLabel": "Repository",
    "projects.demoAriaLabel": "View live demo",
    "projects.demoLabel": "Live Demo",
    "projects.allTitle": "Projects Catalog",
    "projects.allSubtitle": "Personal and academic projects: full stack applications, microservices architecture, observability and CI/CD.",
    "projects.searchPlaceholder": "Search by name or technology...",
    "projects.filterAll": "All",
    "projects.filterCyber": "Cybersecurity",
    "projects.filterBackend": "Backend",
    "projects.filterFullstack": "Fullstack",
    "projects.filterTools": "Tools",
    "projects.noResults": "No projects found matching that criteria.",
    "projects.viewDetails": "View full details",
    "projects.backToProjects": "Back to projects",
    "projects.overview": "Overview",
    "projects.securityFeatures": "Security approach",
    "projects.highlightsHeading": "Key highlights",
    "projects.featuredProject": "Featured project",
    "projects.architecture": "Architecture & Technologies",

    // Stack
    "stack.heading": "Tech Stack",
    "stack.description": "Technologies I've used in projects, work and research. Levels are noted where relevant.",

    // Certifications
    "certifications.heading": "Certifications",
    "certifications.description": "Continuing education in cybersecurity, networking and software development",
    "certifications.viewAriaLabelPrefix": "View certification for",

    // Blog / Writeups
    "blog.heading": "Blog & Writeups",
    "blog.description": "Technical articles, vulnerability analysis, and security challenge walkthroughs.",
    "blog.homeDescription": "Challenge writeups, vulnerability analysis, and notes on secure development.",
    "blog.viewAll": "View all articles",
    "blog.searchPlaceholder": "Search writeups and articles...",
    "blog.readMore": "Read article",
    "blog.minRead": "min read",
    "blog.publishedOn": "Published on",
    "blog.backToBlog": "Back to blog",
    "blog.noResults": "No articles found matching that query.",
    "blog.author": "Author",
    "blog.share": "Share",

    // 404
    "404.title": "404 - Target Not Found",
    "404.subtitle": "The requested route does not exist or access has been restricted by the firewall.",
    "404.backHome": "Back to Home",
    "404.viewProjects": "Explore Projects",
  },
} as const;
