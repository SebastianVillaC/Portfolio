---
lang: "en"
title: "CitySense – IoT platform for smart cities"
description: "Event-driven microservices architecture designed to ingest readings from 50,000 sensors (~10,000 requests/s) without blocking ingestion."
tech: ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "TimescaleDB", "Flyway", "NGINX", "Docker", "OpenTelemetry", "Jaeger", "Prometheus", "Loki", "Grafana"]
category: "backend"
featured: true
order: 2
period: "Oct 2026 – Nov 2026"
role: "Team academic project (Software Architecture II) · Backend developer"
highlights:
  - "Java/Spring Boot microservices with hexagonal architecture, communicating through Kafka, with CQRS on Redis and a transactional outbox."
  - "End-to-end tracing across Kafka and the outbox (OpenTelemetry, Jaeger), with log correlation in Loki and Grafana."
  - "Ingestion service that publishes to Kafka with idempotency."
  - "Persistence in PostgreSQL/TimescaleDB with Flyway migrations and a Redis read model with automatic rebuild after restarts or failures."
  - "Alert notification service and React dashboard."
  - "Unit tests with JUnit and technical documentation with C4 diagrams, ADRs and API specification."
securityFeatures:
  - "Authentication service with JWT."
  - "NGINX API Gateway with authentication caching and rate limiting."
github: null
demo: null
diagrams: [{"src": "/diagrams/city.webp", "title": "C4 containers", "alt": "Kafka routes readings to storage, aggregation and alert workers. Redis serves dashboard queries.", "caption": "Follow a reading from the sensor to a dashboard or email.", "preview": "/diagrams/preview.webp"}]
---

## Context

CitySense is an IoT platform for smart cities built as a team for the Software Architecture II course at ITM. The core requirement: **ingest readings from 50,000 sensors (~10,000 requests/s) without blocking ingestion**.

To meet it, the team designed an event-driven microservices architecture, documented with **C4** diagrams and **ADRs** (Architecture Decision Records).

## Architecture

- **Java / Spring Boot microservices** with hexagonal architecture (ports and adapters): the domain and use cases are independent of the framework.
- **Event-driven communication with Kafka.** The ingestion service publishes to Kafka with idempotency.
- **Transactional outbox** to publish events consistently with the database write.
- **CQRS:** the read model lives in Redis; if Redis fails, queries fall back to the database and the read model is rebuilt automatically, including after restarts.
- **Persistence** in PostgreSQL / TimescaleDB with Flyway migrations.
- **NGINX API Gateway** with authentication caching and rate limiting, in front of a JWT authentication service.
- **Alert notification** service and **React dashboard**.

## Observability

- End-to-end distributed tracing with **OpenTelemetry** and **Jaeger**, including across Kafka and the transactional outbox.
- Log correlation in **Loki** and **Grafana**.
- Metrics in **Prometheus** and dashboards in **Grafana**.

## My contribution

As a backend developer I implemented distributed tracing and log correlation, the automatic recovery of the Redis read model after restarts, the alert notification service and the React dashboard, as well as microservices with hexagonal architecture.

## Quality and teamwork

- Unit tests with **JUnit**.
- Technical documentation with C4 diagrams, ADRs and API specification.
- Teamwork with **Scrum** and **Kanban**.

## Following a reading

NGINX delegates sensor key verification via `auth_request` and caches the result. Ingestion validates each reading, publishes it to Kafka keyed by sensor ID and returns `202 Accepted` before storage completes.

## Architecture decisions

- **Kafka** preserves order per sensor and lets consumers progress independently. Slow consumers accumulate a backlog.
- **TimescaleDB** stores time series in a hypertable. The worker batches inserts and avoids duplicates during replay.
- **Redis and CQRS** separate reads from writes. The dashboard reads hourly sums and counts. During recovery it queries `hourly_aggregates` and signals degraded mode with `X-Data-Source: fallback`. Results can temporarily lag behind ingestion.
- **NGINX** centralizes rate limits and authentication. Caching reduces latency at the cost of a short delay when revoking a key.

The alert engine evaluates per-sensor windows and records each alert and its event in one transaction. A publisher reads the **outbox** and forwards the event to Kafka for email delivery.
