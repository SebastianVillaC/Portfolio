---
lang: "en"
title: "Sports facility booking system"
description: "Platform to request, approve and audit bookings of the ITM's sports courts, swimming pools and gym."
tech: ["TypeScript", "NestJS", "Next.js", "React", "SQL Server", "Prisma", "Redis / BullMQ", "Docker", "OpenTelemetry", "Grafana", "GitHub Actions"]
category: "fullstack"
featured: true
order: 1
period: "Apr 2026 – Present"
role: "Personal project · Full Stack Developer"
highlights:
  - "NestJS backend with modular Clean Architecture (layer rules enforced with ESLint) and Next.js/React frontend."
  - "Observability with OpenTelemetry: traces in Tempo, metrics in Prometheus and logs in Loki, with Grafana dashboards and alerts."
  - "Unit and integration tests with Jest and end-to-end tests with Playwright."
  - "CI pipeline in GitHub Actions: lint, typecheck, tests, migration checks, dependency audit and Docker image builds."
  - "AI-assisted development (Claude Code, GitHub Copilot) with documented architecture guidelines for the agents."
securityFeatures:
  - "Request, approval and audit workflow for every booking."
  - "Automated dependency audit on every CI pipeline run."
github: null
demo: null
---

## Context

A web platform to manage bookings of the ITM's sports facilities (courts, swimming pools and gym): users request a booking, it goes through an approval workflow, and every step is recorded for auditing.

It is a personal project where I cover the full application lifecycle: from requirements gathering to container deployment.

## Architecture

- **NestJS backend with modular Clean Architecture.** Dependency rules between layers are not just a convention: they are enforced with ESLint, so an import that breaks the architecture fails the lint step.
- **Next.js / React frontend.**
- **Data:** SQL Server with Prisma ORM, plus Redis with BullMQ for background job processing.
- **Container deployment** with Docker.

## Observability

Instrumented with **OpenTelemetry** to detect and diagnose failures:

- Traces in **Tempo**, metrics in **Prometheus** and logs in **Loki**.
- Dashboards and alerts in **Grafana**.
- Correlation between logs and traces, to jump from an error in the logs to the full trace of the request.

## Quality and CI

- Unit and integration tests with **Jest**.
- End-to-end tests with **Playwright**.
- CI pipeline in **GitHub Actions**: lint, typecheck, tests, migration checks, dependency audit and Docker image builds.

## AI-assisted development

I use Claude Code and GitHub Copilot to support development, with the architecture guidelines documented in the repository so the agents follow the same layer rules as the rest of the code.
