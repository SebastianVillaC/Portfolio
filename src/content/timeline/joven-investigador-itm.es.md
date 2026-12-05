---
lang: "es"
type: "experience"
title: "Joven Investigador"
organization: "Instituto Tecnológico Metropolitano (ITM)"
location: "Medellín, Colombia"
period: "Feb 2026 – Dic 2026"
start: "2026-02"
end: "2026-12"
role: "Investigación en inteligencia artificial · Explicabilidad de LLM"
summary: "Investigación en explicabilidad de modelos de lenguaje (LLM) aplicados a texto clínico, con métodos de atribución de características y protocolos experimentales reproducibles."
responsibilities:
  - "Investigación en explicabilidad de modelos de lenguaje de gran escala (LLM) aplicados a texto clínico, centrada en métodos de atribución de características (feature attribution) para identificar qué fragmentos de la entrada influyen en la respuesta del modelo."
  - "Diseño de protocolos experimentales reproducibles para evaluar la fidelidad de las explicaciones, a partir de la revisión de métodos de atribución y métricas de fidelidad."
  - "Implementación y pruebas de los métodos en infraestructura de cómputo local con GPU (Python, PyTorch, Hugging Face Transformers), con control de versiones y de semillas."
  - "Participación en una revisión de alcance sobre el uso de la IA en la investigación en salud en Colombia."
contributions:
  - "Protocolos experimentales reproducibles para evaluar la fidelidad de las explicaciones de los modelos."
  - "Implementación de los métodos de atribución con control de versiones y de semillas, de modo que cada experimento pueda repetirse con los mismos resultados."
  - "Flujo reproducible de depuración bibliográfica y cribado apoyado en modelos de lenguaje para la revisión de alcance."
tech: ["Python", "PyTorch", "Hugging Face Transformers", "Captum", "Inseq", "SHAP", "GPU", "Git"]
areas: ["Explicabilidad de IA (XAI)", "Atribución de características", "Métricas de fidelidad", "Texto clínico", "Revisión de alcance", "Reproducibilidad"]
relatedProjects: []
links:
  - label: "Repositorio: feature-attribution"
    url: "https://github.com/SebastianVillaC/feature-attribution"
---

## Contexto

Los modelos de lenguaje de gran escala (LLM) se están usando cada vez más sobre texto clínico, pero sus respuestas son difíciles de auditar. La investigación busca responder una pregunta concreta: **¿qué fragmentos de la entrada influyen realmente en la respuesta del modelo?**

Para eso trabajo con métodos de atribución de características (*feature attribution*) y, sobre todo, con la evaluación de su **fidelidad**: que la explicación refleje de verdad el comportamiento del modelo y no solo parezca razonable.
