---
hide:
  - navigation
---

# UD1 · Gestión segura de repositorios, ramificación, validación y copias de respaldo

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA1](../../guia/resultados-aprendizaje/ra1.md)** (*Gestiona los repositorios de código fuente del software y de los servicios asociados a las aplicaciones de los sistemas, según las necesidades de uso, directivas de calidad y seguridad digital, facilitando su mantenimiento, recuperación y permitiendo la trazabilidad del sistema.*, **34 %** del módulo) cubriendo `CE1a`–`CE1e`.

---

## 1. Estructura de repositorios, ramificación y seguridad de acceso

La integración continua exige repositorios organizados con una estrategia de ramas ágil (**GitHub Flow** o **Trunk-Based Development**), autenticación robusta (claves SSH, MFA, firmas de commit, tokens temporales OIDC) y control de acceso basado en roles (**RBAC** + `CODEOWNERS`) protegiendo la rama estable.

<iframe class="anatomy-embed" src="../../assets/ud01/ramas-seguridad-repos-ci.html" loading="lazy"></iframe>

## 2. Validación automatizada y copias de seguridad de repositorios

Cada propuesta de cambio supera comprobaciones automáticas de **sintaxis y semántica** (linters, analizadores de tipos, tests), **seguridad** (SAST, detección de secretos y código malicioso en dependencias) y se complementa con **copias de seguridad periódicas** (`git clone --mirror` / `git bundle`) verificadas mediante pruebas de restauración.

<iframe class="anatomy-embed" src="../../assets/ud01/validacion-semantica-seguridad.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD1](../../ejercicios/ud01.md)
  - [Ejercicio 1 · Política de ramas, validación automatizada y script de backup Git](../../ejercicios/ud01.md#ex1-estrategia-repo-validacion-backup) (`CE1a`, `CE1b`, `CE1c`, `CE1d`, `CE1e`)
- **Manual complementario:** [Diseño de pipelines CI idempotentes y seguros con GitHub Actions](../../recursos/manuales/pipelines-github-actions-ci.md)
- **Vídeo recomendado:** [UD1 · Gestión segura de repositorios, ramificación, validación y copias de respaldo](../../recursos/videos.md#ud01-video)
