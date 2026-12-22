---
hide:
  - navigation
---

# UD3 · Comunicación, colaboración y automatización ChatOps en proyectos CI

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA3](../../guia/resultados-aprendizaje/ra3.md)** (*Configura los servicios de comunicación y colaboración del grupo de personas del proyecto, según las necesidades de uso y directivas de comunicación del equipo de desarrollo, para automatizar las interacciones con los repositorios de código fuente y las herramientas de gestión de proyectos.*, **33 %** del módulo) cubriendo `CE3a`–`CE3d`.

---

## 1. Integración de comunicación, gestión de proyectos y repositorios (ChatOps)

Un flujo de integración continua maduro conecta los **repositorios Git y pipelines CI** con las **plataformas de comunicación** (Slack, Discord, Mattermost, Teams), las **herramientas de gestión de proyectos** (GitHub Projects, Jira, Linear) y los portales de **documentación (*Docs-as-Code*)**. De este modo, abrir un PR mueve automáticamente su tarjeta, un fallo en la rama estable notifica de inmediato al responsable del sistema afectado con contexto accionable y cada release actualiza el portal técnico y el historial de cambios.

<iframe class="anatomy-embed" src="../../assets/ud03/chatops-integracion-ci.html" loading="lazy"></iframe>

<iframe class="anatomy-embed" src="../../assets/ud03/arquitectura-webhooks-docs.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD3](../../ejercicios/ud03.md)
  - [Ejercicio 1 · Automatización de eventos CI hacia chat, tablero y documentación](../../ejercicios/ud03.md#ex1-automatizacion-chatops-docs) (`CE3a`, `CE3b`, `CE3c`, `CE3d`)
- **Manual complementario:** [Diseño de pipelines CI idempotentes y seguros con GitHub Actions](../../recursos/manuales/pipelines-github-actions-ci.md)
- **Vídeo recomendado:** [UD3 · Comunicación, colaboración y automatización ChatOps en proyectos CI](../../recursos/videos.md#ud03-video)
