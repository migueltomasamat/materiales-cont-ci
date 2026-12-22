(function () {
  const RA_INFO = {
    RA1: { titulo: "Gestiona los repositorios de código fuente del software y de los servicios asociados a las aplicaciones de los sistemas, según las necesidades de uso, directivas de calidad y seguridad digital, facilitando su mantenimiento, recuperación y permitiendo la trazabilidad del sistema.", unidad: "UD1 · Gestión segura de repositorios, ramificación, validación y copias de respaldo", peso: "34 %", href: "resultados-aprendizaje/ra1/" },
    RA2: { titulo: "Modifica el código fuente de integración y plantillas responsables de la creación de los servicios, definiendo los parámetros de los artefactos, cumpliendo directivas de operación, calidad y seguridad digital y validando el resultado de los procesos de integración continua (CI) del código fuente de las aplicaciones desarrolladas.", unidad: "UD2 · Plantillas declarativas, artefactos CI idempotentes y publicación estable", peso: "33 %", href: "resultados-aprendizaje/ra2/" },
    RA3: { titulo: "Configura los servicios de comunicación y colaboración del grupo de personas del proyecto, según las necesidades de uso y directivas de comunicación del equipo de desarrollo, para automatizar las interacciones con los repositorios de código fuente y las herramientas de gestión de proyectos.", unidad: "UD3 · Comunicación, colaboración y automatización ChatOps en proyectos CI", peso: "33 %", href: "resultados-aprendizaje/ra3/" },
  };
  function formatPct(value) { return value.toFixed(2).replace(".", ",") + " %"; }
  function initWidget(widget) {
    if (widget.dataset.ceBound === "1") return;
    widget.dataset.ceBound = "1";
    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalEl = widget.querySelector("[data-ce-foot-global]");
    let activeRa = "ALL";
    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0, raSum = 0, globalSum = 0;
      rows.forEach((row) => {
        const matchRa = activeRa === "ALL" || row.dataset.ra === activeRa;
        const matchText = !query || row.textContent.toLowerCase().includes(query);
        const show = matchRa && matchText;
        row.hidden = !show;
        if (show) { visible += 1; raSum += parseFloat(row.dataset.pesoRa || "0"); globalSum += parseFloat(row.dataset.pesoGlobal || "0"); }
      });
      if (emptyRow) emptyRow.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      const raText = activeRa !== "ALL" ? formatPct(raSum) : "—";
      const globalText = formatPct(globalSum);
      if (raSumEl) raSumEl.textContent = raText;
      if (globalSumEl) globalSumEl.textContent = globalText;
      if (footRaEl) footRaEl.textContent = raText;
      if (footGlobalEl) footGlobalEl.textContent = globalText;
      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          banner.hidden = false;
          banner.innerHTML = `<strong>${activeRa} (${info.peso})</strong> — ${info.unidad}: ${info.titulo} <a href="${info.href}">Ver ficha y rúbrica &rarr;</a>`;
        } else { banner.hidden = true; banner.innerHTML = ""; }
      }
    }
    pills.forEach((pill) => pill.addEventListener("click", () => {
      activeRa = pill.dataset.ra || "ALL";
      pills.forEach((p) => { const active = p === pill; p.classList.toggle("is-active", active); p.setAttribute("aria-pressed", active ? "true" : "false"); });
      applyFilter();
    }));
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
  function boot() { document.querySelectorAll("[data-ce-filter-widget]").forEach(initWidget); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
