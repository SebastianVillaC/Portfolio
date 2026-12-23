---
lang: "es"
title: "CitySense – Plataforma IoT para ciudades inteligentes"
description: "Arquitectura de microservicios orientada a eventos, diseñada para ingerir lecturas de 50.000 sensores (~10.000 peticiones/s) sin bloquear la ingesta."
tech: ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "TimescaleDB", "Flyway", "NGINX", "Docker", "OpenTelemetry", "Jaeger", "Prometheus", "Loki", "Grafana"]
category: "backend"
featured: true
order: 2
period: "Oct 2026 – Nov 2026"
role: "Proyecto académico en equipo (Arquitectura de Software II) · Desarrollador backend"
highlights:
  - "Microservicios en Java/Spring Boot con arquitectura hexagonal, comunicados por Kafka, con CQRS sobre Redis y outbox transaccional."
  - "Trazabilidad de extremo a extremo a través de Kafka y del outbox (OpenTelemetry, Jaeger), con correlación de logs en Loki y Grafana."
  - "Servicio de ingesta que publica en Kafka con idempotencia."
  - "Persistencia en PostgreSQL/TimescaleDB con migraciones Flyway y read model en Redis con reconstrucción automática tras reinicios o fallos."
  - "Servicio de notificaciones de alertas y dashboard en React."
  - "Pruebas unitarias con JUnit y documentación técnica con diagramas C4, ADRs y especificación de API."
securityFeatures:
  - "Servicio de autenticación con JWT."
  - "API Gateway NGINX con caché de autenticación y rate limiting."
github: null
demo: null
diagrams: [{"src": "/diagrams/city.webp", "title": "CitySense · Contenedores C4", "alt": "Kafka distribuye las lecturas a persistencia, agregación y alertas. El panel consulta las proyecciones de Redis.", "caption": "Sigue una lectura desde el sensor hasta el panel o la notificación por correo.", "preview": "/diagrams/preview.webp"}]
---

## Contexto

CitySense es una plataforma IoT para ciudades inteligentes desarrollada en equipo para la asignatura Arquitectura de Software II del ITM. El requisito central: **ingerir las lecturas de 50.000 sensores (~10.000 peticiones/s) sin bloquear la ingesta**.

Para cumplirlo se diseñó una arquitectura de microservicios orientada a eventos, documentada con diagramas **C4** y **ADRs** (Architecture Decision Records).

## Arquitectura

- **Microservicios en Java / Spring Boot** con arquitectura hexagonal (puertos y adaptadores): el dominio y los casos de uso son independientes del framework.
- **Comunicación por eventos con Kafka.** El servicio de ingesta publica en Kafka con idempotencia.
- **Outbox transaccional** para publicar eventos de forma consistente con la escritura en base de datos.
- **CQRS:** el modelo de lectura vive en Redis; si Redis falla, las consultas recurren a la base de datos y el read model se reconstruye automáticamente, también tras reinicios.
- **Persistencia** en PostgreSQL / TimescaleDB con migraciones Flyway.
- **API Gateway NGINX** con caché de autenticación y rate limiting, delante de un servicio de autenticación con JWT.
- Servicio de **notificaciones de alertas** y **dashboard en React**.

## Observabilidad

- Trazabilidad distribuida de extremo a extremo con **OpenTelemetry** y **Jaeger**, incluso a través de Kafka y del outbox transaccional.
- Correlación de logs en **Loki** y **Grafana**.
- Métricas en **Prometheus** y dashboards en **Grafana**.

## Mi aporte

Como desarrollador backend implementé la trazabilidad distribuida y la correlación de logs, la recuperación automática del read model en Redis tras reinicios, el servicio de notificaciones de alertas y el dashboard en React, además de microservicios con arquitectura hexagonal.

## Calidad y forma de trabajo

- Pruebas unitarias con **JUnit**.
- Documentación técnica con diagramas C4, ADRs y especificación de API.
- Trabajo en equipo con **Scrum** y **Kanban**.

## Qué ocurre con cada lectura

NGINX delega la autenticación de la clave del sensor mediante `auth_request` y guarda temporalmente la decisión para reducir llamadas al servicio de autenticación. La ingesta valida la lectura, la publica en Kafka con el identificador del sensor como clave y devuelve `202 Accepted`. La confirmación indica aceptación para procesamiento, no persistencia definitiva.

## Decisiones de arquitectura

- **Kafka** mantiene el orden por sensor y permite que tres consumidores avancen a ritmos distintos. Si uno se retrasa, crece su cola de eventos pendientes.
- **TimescaleDB** organiza las series temporales en una hipertabla. El consumidor escribe por lotes y evita duplicados al reprocesar mensajes.
- **Redis y CQRS** separan las consultas de las escrituras. El panel usa sumas y conteos horarios precalculados. Durante la reconstrucción consulta `hourly_aggregates` y señala el modo degradado con `X-Data-Source: fallback`. Los resultados pueden quedar temporalmente atrasados.
- **NGINX** centraliza límites de solicitudes y autenticación. La caché reduce latencia a cambio de una breve demora al revocar una clave.

El motor de alertas evalúa ventanas por sensor y registra la alerta y su evento en una misma transacción. Un publicador lee el **outbox** y envía el evento a Kafka para que el servicio de notificaciones entregue el correo.
