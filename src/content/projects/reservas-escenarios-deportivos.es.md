---
lang: "es"
title: "Sistema de reservas de escenarios deportivos"
description: "Plataforma full stack para gestionar reservas y semilleros deportivos con control de concurrencia, procesamiento asíncrono y observabilidad."
cardTech: ["TypeScript", "NestJS", "Next.js", "SQL Server", "Redis", "OpenTelemetry"]
tech: ["TypeScript", "NestJS", "Next.js", "SQL Server", "Redis", "OpenTelemetry", "Nx", "React", "Tailwind CSS", "Prisma", "BullMQ", "Nodemailer", "Sharp", "SeaweedFS", "Docker", "Tempo", "Prometheus", "Loki", "Grafana", "Jest", "Playwright", "GitHub Actions", "OpenAPI", "Bruno"]
category: "fullstack"
featured: true
order: 1
period: "Abr 2026 – Presente"
role: "Proyecto personal · Desarrollador Full Stack"
highlights: ["Aprobaciones simultáneas sin duplicar reservas para una misma franja.", "Semilleros por semestre con cupos, horarios recurrentes y detección de cruces."]
securityFeatures: ["Registro con correo institucional, recuperación de contraseña, JWT y autorización por roles en la API.", "Cookies HttpOnly, renovación de sesión, CSP con nonce y límites de solicitudes en Redis.", "Validación de entradas, auditoría de cambios y acceso a fotos mediante el servidor."]
privateRepo: true
github: null
demo: null
diagrams:
  - {"group": "Arquitectura", "src": "/diagrams/reservas/01.svg", "title": "C4 · Contexto", "alt": "Diagrama de C4 · Contexto", "caption": "Estudiantes y personal solicitan turnos. Los gestores revisan solicitudes y el sistema envía correos."}
  - {"group": "Arquitectura", "src": "/diagrams/reservas/02.svg", "title": "C4 · Contenedores", "alt": "Diagrama de C4 · Contenedores", "caption": "Next.js llama a NestJS. La API usa SQL Server, Redis, SeaweedFS y SMTP."}
  - {"group": "Arquitectura", "src": "/diagrams/reservas/03.svg", "title": "C4 · Componentes principales", "alt": "Diagrama de C4 · Componentes principales", "caption": "Los casos de uso de reservas consultan disponibilidad y delegan persistencia y avisos en adaptadores."}
  - {"group": "Arquitectura", "src": "/diagrams/reservas/04.svg", "title": "Arquitectura limpia", "alt": "Diagrama de Arquitectura limpia", "caption": "El repositorio Prisma implementa un puerto de aplicación. NestJS conecta las dependencias."}
  - {"group": "Reservas y datos", "src": "/diagrams/reservas/05.svg", "title": "Solicitud de reserva", "alt": "Diagrama de Solicitud de reserva", "caption": "Redis identifica reintentos y SQL Server vuelve a comprobar la franja antes de guardar."}
  - {"group": "Reservas y datos", "src": "/diagrams/reservas/06.svg", "title": "Aprobaciones simultáneas", "alt": "Diagrama de Aprobaciones simultáneas", "caption": "Una aprobación rechaza la solicitud pendiente incompatible. El segundo gestor recibe un conflicto."}
  - {"group": "Reservas y datos", "src": "/diagrams/reservas/07.svg", "title": "Modelo de datos principal", "alt": "Diagrama de Modelo de datos principal", "caption": "Cada flecha va de uno a muchos. Los usuarios tienen reservas e inscripciones y cada reserva conserva su historial."}
  - {"group": "Operación y calidad", "src": "/diagrams/reservas/08.svg", "title": "Telemetría", "alt": "Diagrama de Telemetría", "caption": "El colector recibe trazas, métricas y logs. Grafana consulta Tempo, Prometheus y Loki."}
  - {"group": "Operación y calidad", "src": "/diagrams/reservas/09.svg", "title": "Integración continua", "alt": "Diagrama de Integración continua", "caption": "Tres trabajos independientes verifican el código, la configuración de observabilidad y las imágenes Docker."}
---

[Arquitectura](#arquitectura) · [Concurrencia](#concurrencia) · [Observabilidad](#observabilidad) · [Pruebas](#pruebas) · [Diagramas](#diagrams-0)

## El problema

Diseñé este proyecto personal a partir de los requisitos de los escenarios deportivos del ITM. Dos estudiantes pueden pedir la misma cancha y dos gestores pueden revisar las solicitudes al mismo tiempo. La plataforma debe conservar una única aprobación, registrar la decisión y mantener la agenda disponible para el resto de usuarios.

### Reservas y operación

- Los usuarios consultan horarios por sede y espacio, solicitan turnos en canchas, piscinas o gimnasio y registran participantes.
- Los gestores aprueban, rechazan o cancelan reservas. Pueden previsualizar el impacto de bloqueos y cancelaciones masivas, programar mantenimiento y definir cierres institucionales.
- El sistema registra cambios en reservas, usuarios y espacios. Los reportes permiten filtrar la demanda, explorar mapas de calor y tendencias y exportar secciones a CSV.

### Semilleros deportivos

Cada semillero ocupa franjas semanales dentro de un periodo académico. La inscripción requiere que tanto el periodo como el grupo estén abiertos. El sistema comprueba cupos y cruces con otros grupos del estudiante. Los gestores pueden copiar la oferta al siguiente semestre o desactivar un grupo para cancelar inscripciones y liberar el espacio.

## Arquitectura

Organicé la aplicación en un **monorepo Nx** con dos aplicaciones y sus respectivos proyectos de pruebas E2E. En **Next.js**, las funcionalidades agrupan pantallas, modelos y acceso a datos. Los React Server Components y las acciones de servidor se comunican con NestJS sin exponer el token de acceso al JavaScript del navegador.

En **NestJS**, los controladores validan la entrada y delegan en casos de uso. El dominio define las transiciones permitidas. Los puertos aíslan la persistencia y las notificaciones de sus adaptadores. Por ejemplo, aprobar una reserva depende de un contrato de repositorio que implementa Prisma. ESLint comprueba las dependencias entre capas y módulos.

## Concurrencia

### ¿Qué pasa si se repite una solicitud?

Los formularios envían una **Idempotency-Key** por intento. Redis distingue usuario, ruta y clave. Una repetición idéntica recupera la respuesta durante 24 horas. Si la primera operación sigue en curso, la API devuelve **409**. Si cambia el contenido con la misma clave, devuelve **422**.

### ¿Qué pasa si dos gestores aprueban la misma franja?

1. El repositorio vuelve a comprobar los solapamientos dentro de una transacción **SERIALIZABLE** de SQL Server.
2. Confirma la reserva, rechaza las solicitudes pendientes incompatibles y guarda el historial en la misma transacción.
3. Una actualización condicionada al estado previo evita sobrescribir una decisión concurrente. El gestor que pierde la carrera recibe **409**.

Para editar espacios, sedes, políticas y horarios uso **bloqueo optimista**. Cada edición exige la versión leída por el formulario para detectar cambios posteriores.

## Procesamiento asíncrono y archivos

Después de confirmar el cambio, la API intenta encolar el aviso en **BullMQ** sobre Redis. Un trabajador prepara el correo y lo envía por SMTP con Nodemailer. Los reintentos reducen el impacto de fallos temporales. Una caída del correo no revierte la reserva y la entrega no está garantizada.

**Sharp** procesa las fotos de los espacios. SeaweedFS ofrece almacenamiento privado compatible con S3 en el entorno local. El navegador solicita las imágenes a través de la aplicación.

## Observabilidad

El backend envía trazas y métricas por OTLP al colector de OpenTelemetry. En Docker, el colector también lee los logs JSON. Grafana permite correlacionar logs de Loki con trazas de Tempo y consultar métricas en Prometheus.

Configuré seis alertas para errores HTTP 5xx, latencia p95 elevada, ausencia de telemetría, correos fallidos, acumulación de trabajos y lentitud de SQL Server.

## Pruebas

El inventario revisado contiene **371 archivos de pruebas**. Hay 223 en backend, 131 en frontend y 17 en los proyectos E2E. Jest cubre pruebas unitarias y de integración. Playwright recorre flujos del navegador, entre ellos la revisión de reservas, los semilleros y la recuperación de contraseña.

GitHub Actions verifica formato, dependencias, migraciones, lint, tipos y pruebas de Nx. Otros trabajos validan la configuración de observabilidad y construyen y arrancan las imágenes Docker. Mantengo la API documentada con OpenAPI y una colección de Bruno.

Uso Claude Code y GitHub Copilot con las reglas de arquitectura documentadas en el repositorio. El entorno local se ejecuta con Docker Compose. El despliegue en AWS está pendiente.
