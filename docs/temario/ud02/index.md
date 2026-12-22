---
hide:
  - navigation
---

# UD2 · Plantillas declarativas, artefactos CI idempotentes y publicación estable

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA2](../../guia/resultados-aprendizaje/ra2.md)** (*Modifica el código fuente de integración y plantillas responsables de la creación de los servicios, definiendo los parámetros de los artefactos, cumpliendo directivas de operación, calidad y seguridad digital y validando el resultado de los procesos de integración continua (CI) del código fuente de las aplicaciones desarrolladas.*, **33 %** del módulo) cubriendo `CE2a`–`CE2j`.

---

## 1. Plantillas declarativas, parametrización de artefactos e idempotencia

Los flujos de integración continua automatizan la creación y actualización de servicios mediante CLI y plantillas declarativas (`Dockerfile`, `Docker Compose`, `Helm`, `OpenTofu`), parametrizando cuatro dimensiones: **despliegue**, **aplicación**, **infraestructura** y **calidad/seguridad**. Todo proceso de integración debe ser **idempotente**: reejecutarlo múltiples veces sobre el mismo estado produce exactamente el mismo resultado sin efectos secundarios.

<iframe class="anatomy-embed" src="../../assets/ud02/plantillas-artefactos-idempotencia.html" loading="lazy"></iframe>

## 2. Resolución de fallos, dependencias externas y publicación en rama estable

El pipeline verifica las **dependencias externas** con *lockfiles* congelados (`uv sync --frozen`, digests SHA), detecta y resuelve fallos de ejecución, calidad, seguridad o rendimiento, gestiona conflictos al integrar en la **rama estable** y cierra automáticamente la incidencia en la herramienta de seguimiento.

<iframe class="anatomy-embed" src="../../assets/ud02/resolucion-fallos-dependencias-ci.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD2](../../ejercicios/ud02.md)
  - [Ejercicio 1 · Plantilla CI parametrizada, prueba de idempotencia y ciclo completo de PR](../../ejercicios/ud02.md#ex1-pipeline-idempotente-artefactos) (`CE2a`, `CE2b`, `CE2c`, `CE2d`, `CE2e`, `CE2f`, `CE2g`, `CE2h`, `CE2i`, `CE2j`)
- **Manual complementario:** [Diseño de pipelines CI idempotentes y seguros con GitHub Actions](../../recursos/manuales/pipelines-github-actions-ci.md)
- **Vídeo recomendado:** [UD2 · Plantillas declarativas, artefactos CI idempotentes y publicación estable](../../recursos/videos.md#ud02-video)
