---
lang: en
title: "Lab Cache · Product API with Redis"
description: "A REST API that keeps product reads available during Redis outages. Integration tests use real PostgreSQL and Redis instances."
tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "Docker Compose", "Jest", "Supertest"]
category: backend
featured: false
order: 4
period: Oct 2026
role: "Academic team project · Backend development and software quality"
github: https://github.com/SebastianVillaC/lab-cache
diagrams: [{"src": "/diagrams/cache.svg", "title": "C4 containers", "alt": "The HTTP client calls Express, which queries Redis and PostgreSQL.", "caption": "PostgreSQL holds the authoritative data."}, {"src": "/diagrams/01-componentes.png", "title": "Components", "alt": "Product routes coordinate validation, storage and cache modules.", "caption": "The API bounds Redis command times."}, {"src": "/diagrams/02-secuencia-lectura-miss.png", "title": "Read \u00b7 MISS", "alt": "The API queries PostgreSQL and fills Redis after a cache miss.", "caption": "The first request prepares subsequent reads."}, {"src": "/diagrams/03-secuencia-lectura-hit.png", "title": "Read \u00b7 HIT", "alt": "Redis returns the product directly to the API.", "caption": "The request skips SQL."}, {"src": "/diagrams/04-secuencia-escritura-invalidacion.png", "title": "Write \u00b7 Invalidation", "alt": "After updating PostgreSQL the API deletes the product key.", "caption": "The next GET retrieves the updated value."}, {"src": "/diagrams/05-secuencia-redis-caido.png", "title": "Redis outage \u00b7 BYPASS", "alt": "The API retrieves the product from PostgreSQL when Redis fails.", "caption": "Clients still receive a response during an outage."}]
---

## What happens when Redis stops responding?

In our Software Quality Assurance lab we tested whether a product API could keep serving reads during cache outages. We used the `X-Cache` header to see which path each request followed.

## Reads and consistency

With **Cache-Aside**, a `GET /productos/:id` checks Redis first. A **HIT** returns the product directly. On a **MISS**, the API queries PostgreSQL and caches the result for 60 seconds by default. Missing products return 404 without creating a key.

If Redis fails or times out, the API serves data from PostgreSQL with **BYPASS**. A valid `PUT` updates the database before deleting the key. If deletion fails, reads may return stale data until the key expires.

## Test evidence

The team report records **6 of 6 automated tests passing** across three Jest suites with Supertest. Coverage included reads, invalidation, input validation, missing products and a Redis outage. Two additional manual scenarios verified expiration and recovery.

With Redis stopped, the test request returned HTTP 200 in **12.05 ms** against a one-second threshold. This single local observation cannot predict performance under load.

## My contribution

I set up the TypeScript project with PostgreSQL and Redis. I implemented the product endpoints, caching, validation and per-request logging. I defined the test objectives and scope and created the component and sequence diagrams.
