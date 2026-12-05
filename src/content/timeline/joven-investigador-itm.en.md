---
lang: "en"
type: "experience"
title: "Junior Researcher"
organization: "Instituto Tecnológico Metropolitano (ITM)"
location: "Medellín, Colombia"
period: "Feb 2026 – Dec 2026"
start: "2026-02"
end: "2026-12"
role: "Artificial intelligence research · LLM explainability"
summary: "Research on the explainability of large language models (LLMs) applied to clinical text, using feature attribution methods and reproducible experimental protocols."
responsibilities:
  - "Research on the explainability of large language models (LLMs) applied to clinical text, focused on feature attribution methods to identify which parts of the input influence the model's response."
  - "Design of reproducible experimental protocols to evaluate the faithfulness of explanations, based on a review of attribution methods and faithfulness metrics."
  - "Implementation and testing of the methods on local GPU computing infrastructure (Python, PyTorch, Hugging Face Transformers), with version control and seed control."
  - "Participation in a scoping review on the use of AI in health research in Colombia."
contributions:
  - "Reproducible experimental protocols to evaluate the faithfulness of model explanations."
  - "Implementation of the attribution methods with version and seed control, so every experiment can be repeated with the same results."
  - "A reproducible workflow for bibliographic cleaning and language-model-supported screening for the scoping review."
tech: ["Python", "PyTorch", "Hugging Face Transformers", "Captum", "Inseq", "SHAP", "GPU", "Git"]
areas: ["AI explainability (XAI)", "Feature attribution", "Faithfulness metrics", "Clinical text", "Scoping review", "Reproducibility"]
relatedProjects: []
links:
  - label: "Repository: feature-attribution"
    url: "https://github.com/SebastianVillaC/feature-attribution"
---

## Context

Large language models (LLMs) are increasingly used on clinical text, but their answers are hard to audit. The research addresses a concrete question: **which parts of the input actually influence the model's response?**

To answer it I work with feature attribution methods and, above all, with evaluating their **faithfulness**: whether an explanation truly reflects the model's behaviour rather than just looking plausible.
