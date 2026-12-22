---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El módulo profesional **Definición de flujos de procesos en integración continua (`5167`)** profundiza en la ingeniería de pipelines CI para ecosistemas de contenedores (75 horas · 9 ECTS): organización de repositorios, estrategias de ramificación, autenticación/autorización, validación automática de sintaxis/semántica/seguridad y copias de seguridad de repositorios; creación y parametrización de plantillas y artefactos CI idempotentes resolviendo fallos y dependencias externas; e integración automatizada con plataformas de comunicación, gestión de proyectos y documentación.

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `5167` — Definición de flujos de procesos en integración continua |
| **Curso de especialización** | Curso de Especialización en Implementación y Gestión de Infraestructuras en Contenedores (Grado Superior · Nivel Máster de FP) |
| **Normativa de referencia** | RD 144/2026 (`BOE-A-2026-4672`) |
| **Duración básica estatal** | 75 horas (9 créditos ECTS) |
| **Atribución docente** | Cuerpo de Profesores de Enseñanza Secundaria · Especialidad Informática |

## Metodología y entregas

Diseño, depuración y validación práctica de pipelines reales en **GitHub Actions** y **GitLab CI**, trabajando con ramas protegidas, matrices de compilación, artefactos OCI versionados, pruebas de idempotencia y automatización ChatOps.

!!! info "Gestión de entregas, plazos y avisos de grupo"
    Las entregas evaluables, plazos concretos, pruebas y avisos específicos de cada grupo se gestionan a través de **Aules**.

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Gestión segura de repositorios, ramificación, validación y copias de respaldo](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 34 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Plantillas declarativas, artefactos CI idempotentes y publicación estable](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 33 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Comunicación, colaboración y automatización ChatOps en proyectos CI](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 33 % | [Boletín UD3](../ejercicios/ud03.md) |

## Contenidos mínimos

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(34 %)* | Estructura consistente y estrategias de ramas (Trunk-Based / GitHub Flow), autenticación y autorización RBAC/SSH/OIDC, validación automática de sintaxis y semántica, comprobación de código malicioso/vulnerabilidades y copias de seguridad y recuperación de repositorios. |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(33 %)* | Creación automatizada de servicios vía CLI/plantillas, parametrización de artefactos (despliegue, aplicaciones, infraestructura, seguridad/calidad), verificación de idempotencia, resolución automatizada de fallos, validación de dependencias externas, publicación en rama estable con resolución de conflictos y cierre de incidencias. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(33 %)* | Plataformas de comunicación y gestión de proyectos (Slack/Discord/Mattermost + Jira/GitHub Projects), interconexión con repositorios, alertas automáticas a responsables de sistemas afectados y sincronización con bases de documentación. |

## Bibliografía recomendada

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Kubernetes: Up and Running (3rd ed.)](../assets/bibliografia/k8s-up-running-2022.svg){ .book-cover-thumb }](../recursos/bibliografia/k8s-up-running-2022.md) | [**Kubernetes: Up and Running (3rd ed.)**](../recursos/bibliografia/k8s-up-running-2022.md) | Brendan Burns, Joe Beda, Kelsey Hightower y Lachlan Evenson | O'Reilly Media | 2022 | `978-1-098-11019-2` |
| [![Portada Docker Deep Dive](../assets/bibliografia/docker-deep-dive-2023.svg){ .book-cover-thumb }](../recursos/bibliografia/docker-deep-dive-2023.md) | [**Docker Deep Dive**](../recursos/bibliografia/docker-deep-dive-2023.md) | Nigel Poulton | Nigel Poulton Ltd. | 2023 | `978-1-916-58525-6` |
| [![Portada Site Reliability Engineering](../assets/bibliografia/sre-google-2016.svg){ .book-cover-thumb }](../recursos/bibliografia/sre-google-2016.md) | [**Site Reliability Engineering**](../recursos/bibliografia/sre-google-2016.md) | Betsy Beyer, Chris Jones, Jennifer Petoff y Niall Richard Murphy | O'Reilly Media | 2016 | `978-1-491-92911-7` |

## Evaluación

### Resultados de aprendizaje

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Gestiona los repositorios de código fuente del software y de los servicios asociados a las aplicaciones de los sistemas, según las necesidades de uso, directivas de calidad y seguridad digital, facilitando su mantenimiento, recuperación y permitiendo la trazabilidad del sistema.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **34 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Modifica el código fuente de integración y plantillas responsables de la creación de los servicios, definiendo los parámetros de los artefactos, cumpliendo directivas de operación, calidad y seguridad digital y validando el resultado de los procesos de integración continua (CI) del código fuente de las aplicaciones desarrolladas.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **33 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Configura los servicios de comunicación y colaboración del grupo de personas del proyecto, según las necesidades de uso y directivas de comunicación del equipo de desarrollo, para automatizar las interacciones con los repositorios de código fuente y las herramientas de gestión de proyectos.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **33 %** |
| **Total** | **3 resultados de aprendizaje** | **3 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **19 criterios de evaluación** oficiales (`RD 144/2026`).

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (19)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (34 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (33 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (33 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE1a) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>19</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="20.00" data-peso-global="6.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se han organizado unos orígenes de código fuente con una estructura que permite su uso de forma consistente, definiendo ramas de código estable y validado y otras donde se recojan los cambios que están en proceso.</td><td class="num">20 %</td><td class="num">6,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="20.00" data-peso-global="6.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se han configurado los parámetros del sistema que afectan a la autenticación y autorización, ajustándolos a las necesidades de acceso e integración con herramientas y seguridad digital.</td><td class="num">20 %</td><td class="num">6,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="20.00" data-peso-global="6.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se han validado unas modificaciones sobre el código fuente, evaluando de manera automatizada la sintaxis y la semántica del código, comprobando versiones de librerías externas y/o genéricas.</td><td class="num">20 %</td><td class="num">6,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="20.00" data-peso-global="6.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se ha comprobado la seguridad del código, verificando mediante software específico que no contenga código malicioso y que no contenga vulnerabilidades.</td><td class="num">20 %</td><td class="num">6,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="20.00" data-peso-global="6.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se han ejecutado de forma periódica los procesos de copia de seguridad y recuperación del código fuente, gestionando repositorios de gran tamaño.</td><td class="num">20 %</td><td class="num">6,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se han creado de forma automatizada unos servicios requeridos para las aplicaciones, modificándolos, en su caso, empleando línea de comandos (CLI), API (Application Programming Interface) y automatismos mediante lenguajes de programación, entre otros.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se han definido los parámetros de los artefactos para el automatismo del ciclo de vida de los servicios, considerando el despliegue de las versiones de los datos de las aplicaciones.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se han definido los parámetros de los artefactos para el automatismo del ciclo de vida de los servicios relacionados con las aplicaciones, considerando la integración de las versiones del software, tales como la gestión de la configuración de las aplicaciones, entre otras.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se han definido los parámetros de los artefactos para el automatismo del ciclo de vida de los servicios relacionados con infraestructura, considerando la integración de las versiones del código fuente de las aplicaciones, tales como contenedores, máquinas virtuales, máquinas físicas, scripts, código binario, entre otros.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se han definido los parámetros de los artefactos para el automatismo del ciclo de vida de los servicios, considerando elementos que permitan su reutilización futura, tales como nombre del servicio, región geográfica, recursos asignados, permisos, confirmando que son únicos en su caso.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2f</td><td>Se ha verificado que sea idempotente el código fuente de la integración, plantillas declarativas del servicio o cualquier proceso responsable de esta tarea.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2g</td><td>Se han resuelto los fallos de ejecución, calidad, seguridad digital y rendimiento de las aplicaciones del sistema mediante automatización y pruebas de diagnóstico con las herramientas integradas, proporcionando información sobre resultados y acciones a los fallos diagnosticados.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2h</td><td>Se han verificado los parámetros del sistema que afectan a la integración con dependencias externas en el proceso de compilación del código fuente.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2i</td><td>Se ha publicado el código fuente validado en la rama estable, solucionando los conflictos que se notifiquen en el proceso, comprobando las fechas de modificación y contenidos modificados.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="3.30"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2j</td><td>Se ha cerrado el caso o incidencia en la herramienta de seguimiento.</td><td class="num">10 %</td><td class="num">3,30 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="25.00" data-peso-global="8.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se han empleado unas plataformas de comunicación y herramientas de gestión de proyectos.</td><td class="num">25 %</td><td class="num">8,25 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="25.00" data-peso-global="8.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se han interconectado las plataformas de comunicación y herramientas de gestión de proyectos con los repositorios de código fuente para la recepción automática de cambios de estado y contenido.</td><td class="num">25 %</td><td class="num">8,25 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="25.00" data-peso-global="8.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se han configurado unas plataformas de comunicación empleadas para notificar al personal responsable de los sistemas afectados acerca de métricas, alertas o reglas definidas en los repositorios de código fuente, estados de tareas, peticiones de cambios al sistema, entre otras.</td><td class="num">25 %</td><td class="num">8,25 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="25.00" data-peso-global="8.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se han configurado unas plataformas de comunicación, documentación y herramientas de gestión de proyectos empleadas, conectándolas con los repositorios de código fuente, de tal modo que permitan relacionar errores (bugs) con modificaciones de código fuente, entre otras.</td><td class="num">25 %</td><td class="num">8,25 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Pruebas prácticas individuales y supuestos técnicos evaluando los criterios oficiales del módulo | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, laboratorios reproducibles, informes técnicos y repositorios entregados en Aules/GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento continuo en el aula de la metodología de trabajo, seguridad, depuración y rigor técnico | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Defensa técnica oral y demostración en vivo de los resultados, arquitecturas y evidencias generadas | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
