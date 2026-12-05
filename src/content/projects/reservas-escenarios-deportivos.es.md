---
lang: "es"
title: "Sistema de reservas de escenarios deportivos"
description: "Plataforma para solicitar, aprobar y auditar reservas de canchas, piscinas y gimnasio del ITM."
tech: ["TypeScript", "NestJS", "Next.js", "React", "SQL Server", "Prisma", "Redis / BullMQ", "Docker", "OpenTelemetry", "Grafana", "GitHub Actions"]
category: "fullstack"
featured: true
order: 1
period: "Abr 2026 – Presente"
role: "Proyecto personal · Desarrollador Full Stack"
highlights:
  - "Backend en NestJS con Clean Architecture por módulos (reglas de capas validadas con ESLint) y frontend en Next.js/React."
  - "Observabilidad con OpenTelemetry: trazas en Tempo, métricas en Prometheus y logs en Loki, con dashboards y alertas en Grafana."
  - "Pruebas unitarias y de integración con Jest y pruebas end-to-end con Playwright."
  - "Pipeline de CI en GitHub Actions: lint, typecheck, pruebas, verificación de migraciones, auditoría de dependencias y build de imágenes Docker."
  - "Desarrollo asistido por IA (Claude Code, GitHub Copilot) con lineamientos de arquitectura documentados para los agentes."
securityFeatures:
  - "Flujo de solicitud, aprobación y auditoría de cada reserva."
  - "Auditoría de dependencias automatizada en cada ejecución del pipeline de CI."
github: null
demo: null
---

## Contexto

Plataforma web para gestionar las reservas de los escenarios deportivos del ITM (canchas, piscinas y gimnasio): los usuarios solicitan una reserva, esta pasa por un flujo de aprobación y cada paso queda registrado para su auditoría.

Es un proyecto personal en el que recorro el ciclo completo de una aplicación: desde el levantamiento de requerimientos hasta el despliegue en contenedores.

## Arquitectura

- **Backend en NestJS con Clean Architecture por módulos.** Las reglas de dependencia entre capas no son solo una convención: se verifican con ESLint, de modo que una importación que rompa la arquitectura falla en el lint.
- **Frontend en Next.js / React.**
- **Datos:** SQL Server con Prisma ORM, y Redis con BullMQ para el procesamiento de trabajos en segundo plano.
- **Despliegue en contenedores** con Docker.

## Observabilidad

Instrumentación con **OpenTelemetry** para detectar y diagnosticar fallos:

- Trazas en **Tempo**, métricas en **Prometheus** y logs en **Loki**.
- Dashboards y alertas en **Grafana**.
- Correlación entre logs y trazas para pasar de un error en los logs a la traza completa de la petición.

## Calidad y CI

- Pruebas unitarias y de integración con **Jest**.
- Pruebas end-to-end con **Playwright**.
- Pipeline de CI en **GitHub Actions**: lint, typecheck, pruebas, verificación de migraciones, auditoría de dependencias y build de imágenes Docker.

## Desarrollo asistido por IA

Uso Claude Code y GitHub Copilot como apoyo en el desarrollo, con los lineamientos de arquitectura documentados en el repositorio para que los agentes respeten las mismas reglas de capas que el resto del código.
