---
lang: es
title: "Lab Cache · API de productos con Redis"
description: "API REST que mantiene las consultas de productos disponibles cuando Redis falla. Pruebas de integración con PostgreSQL y Redis reales."
tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "Docker Compose", "Jest", "Supertest"]
category: backend
featured: false
order: 4
period: Oct 2026
role: "Proyecto académico en equipo · Desarrollo backend y calidad de software"
github: https://github.com/SebastianVillaC/lab-cache
diagrams: [{"src": "/diagrams/cache.svg", "title": "Contenedores C4", "alt": "El cliente HTTP accede a Express, que consulta Redis y PostgreSQL.", "caption": "PostgreSQL conserva los datos de referencia."}, {"src": "/diagrams/01-componentes.png", "title": "Componentes", "alt": "Las rutas de productos coordinan la validación y los módulos de datos y caché.", "caption": "La API controla los tiempos de espera de Redis."}, {"src": "/diagrams/02-secuencia-lectura-miss.png", "title": "Lectura · MISS", "alt": "La API consulta PostgreSQL y llena Redis tras una búsqueda sin resultado.", "caption": "La primera consulta prepara las siguientes lecturas."}, {"src": "/diagrams/03-secuencia-lectura-hit.png", "title": "Lectura · HIT", "alt": "Redis devuelve el producto directamente a la API.", "caption": "La petición evita una consulta SQL."}, {"src": "/diagrams/04-secuencia-escritura-invalidacion.png", "title": "Escritura · Invalidación", "alt": "Tras actualizar PostgreSQL, la API elimina la clave del producto.", "caption": "El siguiente GET obtiene el valor actualizado."}, {"src": "/diagrams/05-secuencia-redis-caido.png", "title": "Fallo de Redis · BYPASS", "alt": "La API recupera el producto desde PostgreSQL cuando falla Redis.", "caption": "El cliente recibe la respuesta aunque la caché esté caída."}]
---

## ¿Qué ocurre si Redis deja de responder?

En el laboratorio de Aseguramiento de la Calidad del Software evaluamos si una API de productos podía mantener las lecturas disponibles sin depender de la caché. Usamos la cabecera `X-Cache` para observar qué camino siguió cada petición.

## Lecturas y consistencia

Con **Cache-Aside**, un `GET /productos/:id` busca primero en Redis. Un **HIT** devuelve el producto directamente. Ante un **MISS**, la API consulta PostgreSQL y guarda el resultado durante 60 segundos por defecto. Si el producto no existe, responde 404 sin crear una clave.

Si Redis falla o tarda demasiado, la API responde desde PostgreSQL con **BYPASS**. Un `PUT` válido actualiza primero la base de datos y después elimina la clave. Si esa eliminación falla, una lectura puede devolver datos antiguos hasta que expire la clave.

## Evidencia de pruebas

El informe del equipo registra **6 de 6 pruebas automatizadas aprobadas** en tres suites de Jest con Supertest. Verificamos lecturas, invalidación, validaciones, productos inexistentes y caída de Redis. Dos escenarios manuales adicionales comprobaron la expiración y la recuperación.

Con Redis detenido, la petición de prueba respondió con HTTP 200 en **12,05 ms** frente al límite de 1 segundo. Es una medición local aislada que no permite estimar rendimiento bajo carga.

## Mi aporte

Configuré la base del proyecto en TypeScript con PostgreSQL y Redis. Implementé los endpoints de productos, la estrategia de caché, las validaciones y los registros por petición. Definí los objetivos y el alcance de las pruebas y elaboré los diagramas de componentes y secuencia.
