/*
 * timeline-renderer.js — desenha a linha do tempo cronológica interativa e a navegação entre períodos.
 * Os dados vêm de data/historia.js (ns.data.historia e ns.data.linhaDoTempo).
 */
(function (ns) {
  "use strict";

  const paths = ns.paths;

  const SECTION_LABELS = {
    contexto: "Contexto histórico",
    caracteristicas: "Características filosóficas",
    problemas: "Principais problemas",
    filosofos: "Filósofos e contribuições",
    "escolas-correntes": "Escolas e correntes",
    obras: "Obras fundamentais",
    influencias: "Influências e transformações",
    transicao: "Transição"
  };

  function getPeriods() {
    return (ns.data && ns.data.historia) || [];
  }

  function getMilestones() {
    return (ns.data && ns.data.linhaDoTempo) || [];
  }

  function findPeriod(slug) {
    return getPeriods().find(function (p) { return p.slug === slug; });
  }

  function buildChips(references) {
    const resolved = (references || []).map(ns.collections.resolve).filter(Boolean);
    if (resolved.length === 0) return "";
    const links = resolved.map(function (entry) {
      return (
        '<a class="chip" href="' + entry.collection.itemUrl(entry.item.slug) + '">' +
        entry.item.nome + ' <span class="chip__kind">' + entry.collection.tag + "</span></a>"
      );
    }).join("");
    return '<div class="timeline__chips">' + links + "</div>";
  }

  function buildMilestoneItem(item, options) {
    const period = findPeriod(item.periodo);
    const periodHref = period ? paths.historyPeriod(period.slug) : paths.historyCatalog();
    const sectionHref = item.secao ? periodHref + "#" + item.secao : periodHref;
    const sectionLabel = SECTION_LABELS[item.secao] || "Ver no período";
    const showPeriodBadge = !options || !options.hidePeriodBadge;

    const periodBadge = (showPeriodBadge && period)
      ? '<a class="timeline__period" href="' + periodHref + '">' + period.nome + "</a>"
      : "";

    const regionBadge = item.regiao
      ? '<span class="timeline__region">' + item.regiao + "</span>"
      : "";

    return (
      '<li class="timeline__item">' +
      '<div class="timeline__marker"><span class="timeline__date">' + item.data + "</span></div>" +
      '<div class="timeline__card">' +
      '<div class="timeline__meta">' + periodBadge + regionBadge + "</div>" +
      '<h3 class="timeline__title">' + item.titulo + "</h3>" +
      '<p class="timeline__text">' + item.descricao + "</p>" +
      '<p class="timeline__actions"><a class="timeline__link" href="' + sectionHref + '">' +
      sectionLabel + " &rarr;</a></p>" +
      buildChips(item.relacionados) +
      "</div>" +
      "</li>"
    );
  }

  function renderInteractiveTimeline(container, initialPeriod) {
    const periods = getPeriods();
    const allMilestones = getMilestones();
    let activeFilter = initialPeriod || "todos";

    const filterButtons = [
      { slug: "todos", label: "Todos os períodos" }
    ].concat(periods.map(function (p) {
      return { slug: p.slug, label: p.nome };
    }));

    function draw() {
      const filtered = activeFilter === "todos"
        ? allMilestones
        : allMilestones.filter(function (m) { return m.periodo === activeFilter; });

      const controlsHtml = filterButtons.map(function (btn) {
        const isPressed = btn.slug === activeFilter;
        return (
          '<button class="timeline__filter" type="button" data-filter="' + btn.slug +
          '" aria-pressed="' + String(isPressed) + '">' + btn.label + "</button>"
        );
      }).join("");

      const statusText = filtered.length === 1
        ? "Exibindo 1 marco cronológico."
        : "Exibindo " + filtered.length + " marcos cronológicos.";

      const itemsHtml = filtered.map(function (item) {
        return buildMilestoneItem(item, { hidePeriodBadge: false });
      }).join("");

      container.innerHTML =
        '<div class="timeline">' +
        '<div class="timeline__filters" role="group" aria-label="Filtrar linha do tempo por período">' +
        controlsHtml +
        "</div>" +
        '<p class="timeline__status" role="status" aria-live="polite">' + statusText + "</p>" +
        '<ol class="timeline__list">' + itemsHtml + "</ol>" +
        "</div>";

      container.querySelectorAll("[data-filter]").forEach(function (button) {
        button.addEventListener("click", function () {
          activeFilter = button.dataset.filter;
          draw();
          const nextBtn = container.querySelector('[data-filter="' + activeFilter + '"]');
          if (nextBtn) nextBtn.focus();
        });
      });
    }

    draw();
  }

  function renderPeriodTimelineSection(periodSlug) {
    const items = getMilestones().filter(function (m) { return m.periodo === periodSlug; });
    if (items.length === 0) return "";
    const listHtml = items.map(function (item) {
      return buildMilestoneItem(item, { hidePeriodBadge: true });
    }).join("");
    return (
      '<section class="article__section" id="linha-do-tempo">' +
      "<h2>Marcos cronológicos do período</h2>" +
      '<p>Síntese cronológica de acontecimentos, autores e obras selecionados deste período. ' +
      '<a href="' + paths.historyCatalog() + '#linha-do-tempo">Ver linha do tempo completa</a>.</p>' +
      '<div class="timeline timeline--compact"><ol class="timeline__list">' + listHtml + "</ol></div>" +
      "</section>"
    );
  }

  function buildPeriodNav(currentSlug) {
    const periods = getPeriods();
    if (periods.length === 0) return "";
    const links = periods.map(function (p) {
      const isCurrent = p.slug === currentSlug;
      const aria = isCurrent ? ' aria-current="page"' : "";
      return (
        '<li><a class="period-nav__link" href="' + paths.historyPeriod(p.slug) + '"' + aria + ">" +
        '<span class="period-nav__name">' + p.nome + "</span>" +
        '<span class="period-nav__span">' + p.recorte + "</span></a></li>"
      );
    }).join("");

    return (
      '<nav class="period-nav" aria-label="Períodos da História da Filosofia">' +
      '<div class="period-nav__header">' +
      '<span class="period-nav__label">Navegar entre os períodos</span>' +
      '<a class="period-nav__overview" href="' + paths.historyCatalog() + '#linha-do-tempo">Linha do tempo completa</a>' +
      "</div>" +
      '<ul class="period-nav__list">' + links + "</ul>" +
      "</nav>"
    );
  }

  function buildPeriodPager(currentSlug) {
    const periods = getPeriods();
    const index = periods.findIndex(function (p) { return p.slug === currentSlug; });
    if (index === -1) return "";

    const prev = index > 0 ? periods[index - 1] : null;
    const next = index < periods.length - 1 ? periods[index + 1] : null;

    const prevHtml = prev
      ? '<a class="period-pager__link period-pager__link--prev" href="' + paths.historyPeriod(prev.slug) + '">' +
        '<span class="period-pager__dir">&larr; Período anterior</span>' +
        '<span class="period-pager__title">' + prev.nome + "</span></a>"
      : '<span class="period-pager__spacer"></span>';

    const nextHtml = next
      ? '<a class="period-pager__link period-pager__link--next" href="' + paths.historyPeriod(next.slug) + '">' +
        '<span class="period-pager__dir">Próximo período &rarr;</span>' +
        '<span class="period-pager__title">' + next.nome + "</span></a>"
      : '<a class="period-pager__link period-pager__link--next" href="' + paths.historyCatalog() + '">' +
        '<span class="period-pager__dir">Panorama geral &rarr;</span>' +
        '<span class="period-pager__title">História da Filosofia</span></a>';

    return (
      '<nav class="period-pager" aria-label="Sequência cronológica">' +
      prevHtml + nextHtml +
      "</nav>"
    );
  }

  function render(container) {
    const periodFilter = container.dataset.period || "todos";
    renderInteractiveTimeline(container, periodFilter);
  }

  ns.timeline = {
    render: render,
    renderPeriodTimelineSection: renderPeriodTimelineSection,
    buildPeriodNav: buildPeriodNav,
    buildPeriodPager: buildPeriodPager
  };
})((window.PalasAtena = window.PalasAtena || {}));
