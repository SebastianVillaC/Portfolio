---
lang: "en"
title: "Sports facility booking system"
description: "Full-stack platform for sports bookings and recurring programs with concurrency control, asynchronous processing and observability."
cardTech: ["TypeScript", "NestJS", "Next.js", "SQL Server", "Redis", "OpenTelemetry"]
tech: ["TypeScript", "NestJS", "Next.js", "SQL Server", "Redis", "OpenTelemetry", "Nx", "React", "Tailwind CSS", "Prisma", "BullMQ", "Nodemailer", "Sharp", "SeaweedFS", "Docker", "Tempo", "Prometheus", "Loki", "Grafana", "Jest", "Playwright", "GitHub Actions", "OpenAPI", "Bruno"]
category: "fullstack"
featured: true
order: 1
period: "Apr 2026 – Present"
role: "Personal project · Full Stack Developer"
highlights: ["Concurrent approvals prevent double bookings for the same slot.", "Semester programs with capacity limits, recurring schedules and conflict detection."]
securityFeatures: ["Institutional email registration, password recovery, JWT and API role checks.", "HttpOnly cookies, session renewal, nonce-based CSP and Redis rate limiting.", "Input validation, change audits and server-mediated photo access."]
privateRepo: true
github: null
demo: null
diagrams:
  - {"group": "Architecture", "src": "/diagrams/reservas/01.svg", "title": "C4 · Context", "alt": "Diagram of C4 · Context", "caption": "Students and staff request slots. Managers review bookings and the system sends email."}
  - {"group": "Architecture", "src": "/diagrams/reservas/02.svg", "title": "C4 · Containers", "alt": "Diagram of C4 · Containers", "caption": "Next.js calls NestJS. The API uses SQL Server, Redis, SeaweedFS and SMTP."}
  - {"group": "Architecture", "src": "/diagrams/reservas/03.svg", "title": "C4 · Core components", "alt": "Diagram of C4 · Core components", "caption": "Booking use cases check availability and delegate persistence and notifications to adapters."}
  - {"group": "Architecture", "src": "/diagrams/reservas/04.svg", "title": "Clean Architecture", "alt": "Diagram of Clean Architecture", "caption": "The Prisma repository implements an application port. NestJS wires dependencies."}
  - {"group": "Bookings and data", "src": "/diagrams/reservas/05.svg", "title": "Booking request", "alt": "Diagram of Booking request", "caption": "Redis identifies retries and SQL Server checks the slot again before saving."}
  - {"group": "Bookings and data", "src": "/diagrams/reservas/06.svg", "title": "Concurrent approvals", "alt": "Diagram of Concurrent approvals", "caption": "One approval rejects the competing pending request. The second manager receives a conflict."}
  - {"group": "Bookings and data", "src": "/diagrams/reservas/07.svg", "title": "Core data model", "alt": "Diagram of Core data model", "caption": "Arrows indicate one-to-many relationships. Users own bookings and enrollments. Each booking has an audit trail."}
  - {"group": "Operations and quality", "src": "/diagrams/reservas/08.svg", "title": "Telemetry", "alt": "Diagram of Telemetry", "caption": "The collector ingests traces, metrics and logs. Grafana queries Tempo, Prometheus and Loki."}
  - {"group": "Operations and quality", "src": "/diagrams/reservas/09.svg", "title": "Continuous integration", "alt": "Diagram of Continuous integration", "caption": "Three independent jobs verify code, observability configuration and Docker images."}
---

[Architecture](#architecture) · [Concurrency](#concurrency) · [Observability](#observability) · [Testing](#testing) · [Diagrams](#diagrams-0)

## The problem

I designed this personal project around ITM sports facility requirements. Two students can request the same court while two managers review their requests simultaneously. The system must keep a single approval, preserve the decision history and keep the schedule available to other users.

### Booking operations

- Users browse availability by campus and facility, book courts, pools or the gym and register participants.
- Managers approve, reject or cancel bookings. They can preview the impact of blocks and bulk cancellations, schedule maintenance and define institutional closures.
- Audit records track changes to users, spaces and bookings. Reports include filters, demand heatmaps, trends and CSV exports by section.

### Recurring sports programs

Each program reserves weekly slots within an academic period. Both the period and the group must be open for enrollment. The system checks capacity and conflicts with the student's other groups. Managers can copy programs to the next semester or deactivate a group to cancel enrollments and release the space.

## Architecture

I organized two applications and their E2E projects in an **Nx monorepo**. In **Next.js**, features group screens, models and data access. React Server Components and server actions call NestJS without exposing the access token to browser JavaScript.

In **NestJS**, controllers validate input and delegate to use cases. The domain defines allowed transitions. Ports isolate persistence and notifications from adapters. For example, booking approval depends on a repository contract implemented by Prisma. ESLint checks dependencies across layers and modules.

## Concurrency

### What happens when a request is retried?

Forms send an **Idempotency-Key** per attempt. Redis scopes keys by user and route. An identical retry retrieves the response for 24 hours. An in-flight duplicate returns **409**. A different payload with the same key returns **422**.

### What if two managers approve the same slot?

1. The repository checks for overlaps again inside a **SERIALIZABLE** SQL Server transaction.
2. It approves the booking, rejects conflicting pending requests and writes the audit trail in the same transaction.
3. A compare-and-set update checks the previous status to prevent overwriting a concurrent decision. The losing manager receives **409**.

For spaces, campuses, policies and hours, **optimistic locking** requires the version loaded by the form to detect subsequent changes.

## Background jobs and files

After commit, the API attempts to enqueue a notification in **BullMQ** on Redis. A worker renders the email and sends it over SMTP using Nodemailer. Retries help with temporary failures. Delivery is best effort and a mail outage cannot roll back a booking.

**Sharp** processes facility photos. SeaweedFS provides private S3-compatible storage locally. Browsers retrieve images through the application.

## Observability

The backend sends traces and metrics over OTLP to the OpenTelemetry Collector. In Docker, the collector also reads JSON logs. Grafana links Loki logs to Tempo traces and queries Prometheus metrics.

I configured six alerts covering HTTP 5xx errors, high p95 latency, missing telemetry, failed emails, queue backlog and slow SQL Server operations.

## Testing

The reviewed inventory contains **371 test files** across backend (223), frontend (131) and E2E projects (17). Jest covers unit and integration tests. Playwright exercises browser flows including booking review, program enrollment and password recovery.

GitHub Actions checks formatting, dependencies, migrations, lint, types and Nx tests. Separate jobs validate observability configuration and build and start Docker images. I document the API with OpenAPI and maintain a Bruno collection.

I use Claude Code and GitHub Copilot with the repository's documented architecture rules. Docker Compose runs the local environment. AWS deployment is pending.
