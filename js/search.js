/*
 * search.js — Busca Global da enciclopédia PALAS ATENA.
 * Integra o Fuse.js ao índice unificado das coleções (filósofos, escolas,
 * correntes, tradições, obras e períodos da História da Filosofia).
 */
(function (ns) {
  "use strict";

  var DEBOUNCE_MS = 180;
  var MAX_RESULTS = 30;
  var EXCERPT_RADIUS = 85;

  var CATEGORY_CONFIG = [
    { key: "filosofo", label: "Filósofos", tag: "Filósofo", dataKey: "filosofos" },
    { key: "escola", label: "Escolas filosóficas", tag: "Escola filosófica", dataKey: "escolas" },
    { key: "corrente", label: "Correntes filosóficas", tag: "Corrente filosófica", dataKey: "correntes" },
    { key: "tradicao", label: "Tradições filosóficas", tag: "Tradição filosófica", dataKey: "tradicoes", optional: true },
    { key: "obra", label: "Obras", tag: "Obra filosófica", dataKey: "obras" },
    { key: "historia", label: "História da Filosofia", tag: "Período histórico", dataKey: "historia" }
  ];

  var cache = {
    built: false,
    records: [],
    fuse: null,
    categories: []
  };

  function stripHtml(html) {
    if (!html) return "";
    return String(html)
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&mdash;/gi, "—")
      .replace(/&ndash;/gi, "–")
      .replace(/&rarr;/gi, "→")
      .replace(/&larr;/gi, "←")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(text) {
    var plain = stripHtml(text);
    if (!plain) return "";
    if (typeof plain.normalize === "function") {
      plain = plain.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return plain.toLowerCase().replace(/\s+/g, " ").trim();
  }

  /**
   * Converte uma string para forma dobrada (sem acentos e minúscula) mantendo
   * o mapa de índices para a string original, permitindo destacar termos
   * acentuados mesmo quando pesquisados sem acento.
   */
  function foldWithIndexMap(original) {
    var folded = "";
    var map = [];
    for (var i = 0; i < original.length; i++) {
      var ch = original.charAt(i);
      var normCh = typeof ch.normalize === "function"
        ? ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        : ch;
      normCh = normCh.toLowerCase();
      for (var j = 0; j < normCh.length; j++) {
        folded += normCh.charAt(j);
        map.push(i);
      }
    }
    return { folded: folded, map: map };
  }

  function tokenizeQuery(query) {
    var norm = normalizeText(query);
    if (!norm) return [];
    var parts = norm.split(/[^a-z0-9]+/).filter(Boolean);
    var meaningful = parts.filter(function (token) {
      return token.length >= 2;
    });
    return meaningful.length > 0 ? meaningful : parts;
  }

  function getAvailableCategories() {
    var available = [];
    CATEGORY_CONFIG.forEach(function (cfg) {
      var collection = ns.collections && ns.collections.get ? ns.collections.get(cfg.key) : null;
      var rawItems = collection && typeof collection.items === "function"
        ? collection.items()
        : (ns.data && ns.data[cfg.dataKey]);

      if (!cfg.optional || (Array.isArray(rawItems) && rawItems.length > 0) || collection) {
        available.push(cfg);
      }
    });
    return available;
  }

  function buildItemUrl(cfg, item) {
    var collection = ns.collections && ns.collections.get ? ns.collections.get(cfg.key) : null;
    if (collection && typeof collection.itemUrl === "function") {
      return collection.itemUrl(item.slug);
    }
    if (ns.paths) {
      if (cfg.key === "filosofo") return ns.paths.thinker(item.slug);
      if (cfg.key === "escola") return ns.paths.school(item.slug);
      if (cfg.key === "corrente") return ns.paths.current(item.slug);
      if (cfg.key === "obra") return ns.paths.work(item.slug);
      if (cfg.key === "historia") return ns.paths.historyPeriod(item.slug);
      return ns.paths.fromRoot("pages/" + cfg.dataKey + "/" + item.slug + ".html");
    }
    return "pages/" + cfg.dataKey + "/" + item.slug + ".html";
  }

  function buildItemMeta(cfg, item) {
    var collection = ns.collections && ns.collections.get ? ns.collections.get(cfg.key) : null;
    if (collection && typeof collection.meta === "function") {
      return stripHtml(collection.meta(item));
    }
    if (item.autor && item.data) return stripHtml(item.autor + ", " + item.data);
    if (item.recorte && item.abrangencia) return stripHtml(item.recorte + " · " + item.abrangencia);
    if (item.periodo && item.local) return stripHtml(item.periodo + ", " + item.local);
    return stripHtml(item.periodo || item.recorte || "");
  }

  function extractSections(cfg, item) {
    var sections = [];

    if (Array.isArray(item.secoes)) {
      item.secoes.forEach(function (sec) {
        var title = stripHtml(sec.titulo);
        var paragraphs = Array.isArray(sec.paragrafos) ? sec.paragrafos.map(stripHtml) : [];
        var terms = [];
        var itemDescriptions = [];

        if (Array.isArray(sec.itens)) {
          sec.itens.forEach(function (entry) {
            var termPlain = stripHtml(entry.termo);
            var textPlain = stripHtml(entry.texto);
            if (termPlain) terms.push(termPlain);
            if (termPlain && textPlain) {
              itemDescriptions.push(termPlain + ": " + textPlain);
            } else if (textPlain) {
              itemDescriptions.push(textPlain);
            }
          });
        }

        var combinedText = paragraphs.concat(itemDescriptions).join(" ").replace(/\s+/g, " ").trim();
        sections.push({
          id: sec.id || "",
          title: title,
          terms: terms,
          text: combinedText
        });
      });
    }

    // Para períodos históricos, inclui também os marcos da linha do tempo do período (#linha-do-tempo)
    if (cfg.key === "historia" && ns.data && Array.isArray(ns.data.linhaDoTempo)) {
      var milestones = ns.data.linhaDoTempo.filter(function (m) {
        return m.periodo === item.slug;
      });
      if (milestones.length > 0) {
        var milestoneTerms = milestones.map(function (m) {
          return stripHtml(m.data + " — " + m.titulo);
        });
        var milestoneText = milestones.map(function (m) {
          return stripHtml(m.data + " (" + (m.regiao || "") + ") — " + m.titulo + ": " + m.descricao);
        }).join(" ");
        sections.push({
          id: "linha-do-tempo",
          title: "Marcos cronológicos do período",
          terms: milestoneTerms,
          text: milestoneText
        });
      }
    }

    return sections;
  }

  function extractMetadataText(item) {
    var parts = [];
    if (item.autor) parts.push("Autor: " + stripHtml(item.autor));
    if (item.local) parts.push("Local: " + stripHtml(item.local));
    if (item.periodo) parts.push("Período: " + stripHtml(item.periodo));
    if (item.recorte) parts.push("Recorte: " + stripHtml(item.recorte));
    if (item.abrangencia) parts.push("Abrangência: " + stripHtml(item.abrangencia));

    if (Array.isArray(item.metadados)) {
      item.metadados.forEach(function (metaEntry) {
        var rotulo = stripHtml(metaEntry.rotulo);
        var valor = stripHtml(metaEntry.valor);
        if (rotulo && valor) parts.push(rotulo + ": " + valor);
      });
    }
    return parts.join(" · ");
  }

  function ensureIndex() {
    if (cache.built) return cache;

    var records = [];
    var seenIds = Object.create(null);
    var categories = getAvailableCategories();

    categories.forEach(function (cfg) {
      var collection = ns.collections && ns.collections.get ? ns.collections.get(cfg.key) : null;
      var items = collection && typeof collection.items === "function"
        ? collection.items()
        : (ns.data && ns.data[cfg.dataKey]);

      if (!Array.isArray(items)) return;

      items.forEach(function (item) {
        if (!item || !item.slug) return;
        var uid = cfg.key + ":" + item.slug;
        if (seenIds[uid]) return;
        seenIds[uid] = true;

        var title = stripHtml(item.nome);
        var summary = stripHtml(item.resumo);
        var meta = buildItemMeta(cfg, item);
        var metadataText = extractMetadataText(item);
        var sections = extractSections(cfg, item);

        var headingsList = [];
        sections.forEach(function (sec) {
          if (sec.title) headingsList.push(sec.title);
          if (sec.terms.length > 0) headingsList.push(sec.terms.join(" · "));
        });

        var referencesText = Array.isArray(item.referencias)
          ? item.referencias.map(stripHtml).join(" ")
          : "";

        var contentParts = [metadataText];
        sections.forEach(function (sec) {
          if (sec.title) contentParts.push(sec.title);
          if (sec.text) contentParts.push(sec.text);
        });
        if (referencesText) contentParts.push(referencesText);

        records.push({
          id: uid,
          slug: item.slug,
          collectionKey: cfg.key,
          categoryLabel: (collection && collection.tag) || cfg.tag,
          filterLabel: cfg.label,
          title: title,
          meta: meta,
          summary: summary,
          metadataText: metadataText,
          sectionHeadings: headingsList.join(" · "),
          sections: sections,
          content: contentParts.filter(Boolean).join(" "),
          baseUrl: buildItemUrl(cfg, item)
        });
      });
    });

    var fuse = new window.Fuse(records, {
      isCaseSensitive: false,
      includeScore: true,
      includeMatches: true,
      minMatchCharLength: 2,
      shouldSort: true,
      findAllMatches: true,
      ignoreLocation: true,
      threshold: 0.34,
      getFn: function (obj, path) {
        var key = Array.isArray(path) ? path[0] : path;
        return normalizeText(obj[key]);
      },
      keys: [
        { name: "title", weight: 3.0 },
        { name: "sectionHeadings", weight: 2.2 },
        { name: "summary", weight: 1.8 },
        { name: "meta", weight: 1.4 },
        { name: "metadataText", weight: 1.2 },
        { name: "content", weight: 1.0 }
      ]
    });

    cache.built = true;
    cache.records = records;
    cache.fuse = fuse;
    cache.categories = categories;
    return cache;
  }

  function scoreBlockMatch(text, normPhrase, tokens) {
    var norm = normalizeText(text);
    if (!norm) return { score: 0, firstPos: -1 };

    var score = 0;
    var firstPos = -1;

    if (normPhrase && normPhrase.length >= 2) {
      var phraseIdx = norm.indexOf(normPhrase);
      if (phraseIdx !== -1) {
        score += 10;
        firstPos = phraseIdx;
      }
    }

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var idx = norm.indexOf(tok);
      if (idx !== -1) {
        score += 3;
        if (firstPos === -1 || idx < firstPos) firstPos = idx;
      } else if (tok.length >= 4) {
        var prefix = tok.slice(0, tok.length - 1);
        var pIdx = norm.indexOf(prefix);
        if (pIdx !== -1) {
          score += 1.5;
          if (firstPos === -1 || pIdx < firstPos) firstPos = pIdx;
        }
      }
    }

    return { score: score, firstPos: firstPos };
  }

  function extractSnippetAround(plainText, normPhrase, tokens) {
    var text = String(plainText || "").trim();
    if (!text) return "";
    if (text.length <= EXCERPT_RADIUS * 2 + 20) return text;

    var foldedInfo = foldWithIndexMap(text);
    var folded = foldedInfo.folded;
    var map = foldedInfo.map;

    var matchFoldedIdx = -1;
    if (normPhrase && normPhrase.length >= 2) {
      matchFoldedIdx = folded.indexOf(normPhrase);
    }
    if (matchFoldedIdx === -1) {
      for (var i = 0; i < tokens.length; i++) {
        var idx = folded.indexOf(tokens[i]);
        if (idx !== -1 && (matchFoldedIdx === -1 || idx < matchFoldedIdx)) {
          matchFoldedIdx = idx;
        }
      }
    }
    if (matchFoldedIdx === -1) {
      for (var j = 0; j < tokens.length; j++) {
        if (tokens[j].length >= 4) {
          var pIdx = folded.indexOf(tokens[j].slice(0, tokens[j].length - 1));
          if (pIdx !== -1) {
            matchFoldedIdx = pIdx;
            break;
          }
        }
      }
    }

    var center = matchFoldedIdx !== -1 && map[matchFoldedIdx] !== undefined ? map[matchFoldedIdx] : 0;
    var start = Math.max(0, center - EXCERPT_RADIUS);
    var end = Math.min(text.length, center + EXCERPT_RADIUS + 40);

    if (start > 0) {
      var spaceBefore = text.indexOf(" ", start);
      if (spaceBefore !== -1 && spaceBefore < center) {
        start = spaceBefore + 1;
      }
    }
    if (end < text.length) {
      var spaceAfter = text.lastIndexOf(" ", end);
      if (spaceAfter > center) {
        end = spaceAfter;
      }
    }

    var slice = text.slice(start, end).trim();
    return (start > 0 ? "…" : "") + slice + (end < text.length ? "…" : "");
  }

  function resolveResultPresentation(record, query) {
    var normPhrase = normalizeText(query);
    var tokens = tokenizeQuery(query);

    var summaryEval = scoreBlockMatch(record.summary, normPhrase, tokens);
    var bestSection = null;
    var bestSectionScore = 0;

    for (var i = 0; i < record.sections.length; i++) {
      var sec = record.sections[i];
      var titleEval = scoreBlockMatch(sec.title, normPhrase, tokens);
      var termsEval = scoreBlockMatch(sec.terms.join(" "), normPhrase, tokens);
      var bodyEval = scoreBlockMatch(sec.text, normPhrase, tokens);

      var totalSecScore = titleEval.score * 1.6 + termsEval.score * 1.3 + bodyEval.score;
      if (totalSecScore > bestSectionScore) {
        bestSectionScore = totalSecScore;
        bestSection = sec;
      }
    }

    // Decide se direciona para uma seção específica (#id) ou para o topo do verbete.
    // Para períodos históricos, prioriza âncora de seção sempre que houver correspondência relevante.
    var preferSection = false;
    if (bestSection && bestSection.id && bestSectionScore > 0) {
      if (record.collectionKey === "historia" && bestSectionScore >= summaryEval.score) {
        preferSection = true;
      } else if (summaryEval.score === 0 || bestSectionScore > summaryEval.score * 1.25) {
        preferSection = true;
      }
    }

    if (preferSection) {
      var rawSectionSource = bestSection.text || bestSection.terms.join(" · ") || record.summary;
      return {
        href: record.baseUrl + "#" + encodeURIComponent(bestSection.id),
        sectionTitle: bestSection.title,
        excerpt: extractSnippetAround(rawSectionSource, normPhrase, tokens),
        isAnchored: true
      };
    }

    var fallbackSource = record.summary || record.metadataText || (record.sections[0] && record.sections[0].text) || "";
    return {
      href: record.baseUrl,
      sectionTitle: "",
      excerpt: extractSnippetAround(fallbackSource, normPhrase, tokens),
      isAnchored: false
    };
  }

  function highlightMatches(excerpt, query) {
    if (!excerpt) return "";
    var tokens = tokenizeQuery(query);
    var normPhrase = normalizeText(query);
    var targets = [];

    if (normPhrase && normPhrase.length >= 2) targets.push(normPhrase);
    tokens.forEach(function (tok) {
      if (targets.indexOf(tok) === -1) targets.push(tok);
    });

    if (targets.length === 0) return escapeHtml(excerpt);

    var foldedInfo = foldWithIndexMap(excerpt);
    var folded = foldedInfo.folded;
    var map = foldedInfo.map;
    var ranges = [];

    targets.forEach(function (target) {
      var pos = 0;
      while (pos <= folded.length - target.length) {
        var found = folded.indexOf(target, pos);
        if (found === -1) break;
        var origStart = map[found];
        var lastFoldedIdx = found + target.length - 1;
        var origEnd = map[lastFoldedIdx] !== undefined ? map[lastFoldedIdx] + 1 : origStart + target.length;
        ranges.push([origStart, origEnd]);
        pos = found + target.length;
      }
    });

    if (ranges.length === 0) return escapeHtml(excerpt);

    ranges.sort(function (a, b) {
      return a[0] - b[0] || b[1] - a[1];
    });

    var merged = [ranges[0]];
    for (var i = 1; i < ranges.length; i++) {
      var prev = merged[merged.length - 1];
      var curr = ranges[i];
      if (curr[0] <= prev[1]) {
        if (curr[1] > prev[1]) prev[1] = curr[1];
      } else {
        merged.push(curr);
      }
    }

    var html = "";
    var cursor = 0;
    for (var m = 0; m < merged.length; m++) {
      var start = merged[m][0];
      var end = merged[m][1];
      if (start > cursor) {
        html += escapeHtml(excerpt.slice(cursor, start));
      }
      html += '<mark class="search-result__mark">' + escapeHtml(excerpt.slice(start, end)) + "</mark>";
      cursor = end;
    }
    if (cursor < excerpt.length) {
      html += escapeHtml(excerpt.slice(cursor));
    }
    return html;
  }

  function syncUrlQuery(query) {
    try {
      if (!window.history || typeof window.history.replaceState !== "function") return;
      if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
      var url = new URL(window.location.href);
      if (query) {
        url.searchParams.set("q", query);
      } else {
        url.searchParams.delete("q");
      }
      window.history.replaceState(null, "", url.toString());
    } catch (_err) {
      // Ignora restrições de ambiente em file://
    }
  }

  function readInitialUrlQuery() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      return (params.get("q") || "").trim();
    } catch (_err) {
      return "";
    }
  }

  function init() {
    var form = document.querySelector("[data-search-form]");
    if (!form) return;

    var input = form.querySelector("#busca") || form.querySelector('input[type="search"]');
    var statusEl = form.querySelector("[data-search-status]");
    if (!input || !statusEl) return;

    // Botão para limpar a consulta
    var clearBtn = form.querySelector("[data-search-clear]");
    if (!clearBtn) {
      clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "search__clear";
      clearBtn.setAttribute("data-search-clear", "");
      clearBtn.setAttribute("aria-label", "Limpar consulta");
      clearBtn.hidden = true;
      clearBtn.textContent = "Limpar";
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        form.insertBefore(clearBtn, submitBtn);
      } else {
        form.appendChild(clearBtn);
      }
    }

    // Contêiner de resultados logo abaixo do formulário de busca
    var resultsHost = document.querySelector("[data-search-results]");
    if (!resultsHost) {
      resultsHost = document.createElement("section");
      resultsHost.className = "search-results";
      resultsHost.setAttribute("data-search-results", "");
      resultsHost.setAttribute("aria-label", "Resultados da pesquisa");
      resultsHost.hidden = true;
      form.insertAdjacentElement("afterend", resultsHost);
    }

    if (typeof window.Fuse !== "function" || !ns.data || !ns.collections) {
      statusEl.textContent = "Erro ao carregar o mecanismo de busca ou os dados da enciclopédia.";
      return;
    }

    var state = {
      query: "",
      activeCategory: "todas",
      results: []
    };
    var debounceTimer = null;

    function updateClearVisibility() {
      clearBtn.hidden = input.value.trim().length === 0 && resultsHost.hidden;
    }

    function clearSearch(shouldFocus) {
      if (debounceTimer) {
        window.clearTimeout(debounceTimer);
        debounceTimer = null;
      }
      input.value = "";
      state.query = "";
      state.activeCategory = "todas";
      state.results = [];
      statusEl.textContent = "";
      resultsHost.innerHTML = "";
      resultsHost.hidden = true;
      updateClearVisibility();
      syncUrlQuery("");
      if (shouldFocus) input.focus();
    }

    function renderResultsView() {
      var query = state.query;
      if (!query) {
        resultsHost.innerHTML = "";
        resultsHost.hidden = true;
        statusEl.textContent = "";
        updateClearVisibility();
        return;
      }

      var countsByCategory = Object.create(null);
      cache.categories.forEach(function (cfg) {
        countsByCategory[cfg.key] = 0;
      });
      state.results.forEach(function (entry) {
        var k = entry.record.collectionKey;
        countsByCategory[k] = (countsByCategory[k] || 0) + 1;
      });

      var totalCount = state.results.length;
      if (totalCount === 0) {
        statusEl.textContent = 'Nenhum resultado encontrado para "' + query + '".';
        resultsHost.hidden = false;
        resultsHost.innerHTML =
          '<div class="search-empty" role="region" aria-label="Sem resultados">' +
          "<p><strong>Nenhum verbete encontrado</strong> para “" + escapeHtml(query) + "”.</p>" +
          "<p>Verifique a ortografia, tente termos mais gerais (como <em>virtude</em>, <em>conhecimento</em>, <em>justiça</em> ou <em>Platão</em>) ou explore as categorias abaixo.</p>" +
          "</div>";
        updateClearVisibility();
        return;
      }

      var filterButtons = [
        { key: "todas", label: "Todas", count: totalCount }
      ].concat(
        cache.categories.map(function (cfg) {
          return {
            key: cfg.key,
            label: cfg.label,
            count: countsByCategory[cfg.key] || 0
          };
        })
      );

      var activeFilterObj = filterButtons.find(function (f) {
        return f.key === state.activeCategory;
      }) || filterButtons[0];

      var visibleResults = state.activeCategory === "todas"
        ? state.results
        : state.results.filter(function (entry) {
            return entry.record.collectionKey === state.activeCategory;
          });

      if (state.activeCategory === "todas") {
        statusEl.textContent = totalCount === 1
          ? '1 resultado encontrado para "' + query + '".'
          : totalCount + ' resultados encontrados para "' + query + '".';
      } else if (visibleResults.length === 0) {
        statusEl.textContent = 'Nenhum resultado em ' + activeFilterObj.label + ' para "' + query + '" (' + totalCount + ' no total).';
      } else if (visibleResults.length === 1) {
        statusEl.textContent = '1 resultado em ' + activeFilterObj.label + ' para "' + query + '".';
      } else {
        statusEl.textContent = visibleResults.length + ' resultados em ' + activeFilterObj.label + ' para "' + query + '".';
      }

      var filtersHtml = filterButtons.map(function (btn) {
        var pressed = btn.key === state.activeCategory;
        return (
          '<button class="search-filter" type="button" data-search-filter="' + escapeHtml(btn.key) +
          '" aria-pressed="' + String(pressed) + '">' +
          escapeHtml(btn.label) + ' <span class="search-filter__count">(' + btn.count + ")</span></button>"
        );
      }).join("");

      var bodyHtml = "";
      if (visibleResults.length === 0) {
        bodyHtml =
          '<div class="search-empty">' +
          "<p>Nenhum resultado encontrado na categoria <strong>" + escapeHtml(activeFilterObj.label) + "</strong> para “" + escapeHtml(query) + "”.</p>" +
          '<p><button class="search-filter search-filter--reset" type="button" data-search-filter="todas">Voltar para todas as categorias (' + totalCount + ")</button></p>" +
          "</div>";
      } else {
        var cardsHtml = visibleResults.map(function (entry) {
          var rec = entry.record;
          var pres = entry.presentation;
          var sectionBadge = pres.sectionTitle
            ? '<span class="search-result__section">Seção: ' + escapeHtml(pres.sectionTitle) + "</span>"
            : "";
          var metaHtml = rec.meta
            ? '<p class="search-result__meta">' + escapeHtml(rec.meta) + "</p>"
            : "";
          var excerptHtml = pres.excerpt
            ? '<p class="search-result__excerpt">' + highlightMatches(pres.excerpt, query) + "</p>"
            : "";
          var actionLabel = pres.isAnchored ? "Abrir seção →" : "Abrir verbete →";

          return (
            '<article class="search-result">' +
            '<div class="search-result__header">' +
            '<span class="search-result__tag">' + escapeHtml(rec.categoryLabel) + "</span>" +
            sectionBadge +
            "</div>" +
            '<h3 class="search-result__title"><a class="search-result__link" href="' + escapeHtml(pres.href) + '">' +
            highlightMatches(rec.title, query) + "</a></h3>" +
            metaHtml +
            excerptHtml +
            '<span class="search-result__action" aria-hidden="true">' + actionLabel + "</span>" +
            "</article>"
          );
        }).join("");

        bodyHtml = '<div class="search-results__list">' + cardsHtml + "</div>";
      }

      resultsHost.hidden = false;
      resultsHost.innerHTML =
        '<div class="search-filters" role="group" aria-label="Filtrar resultados por categoria">' +
        filtersHtml +
        "</div>" +
        bodyHtml;

      resultsHost.querySelectorAll("[data-search-filter]").forEach(function (button) {
        button.addEventListener("click", function () {
          state.activeCategory = button.dataset.searchFilter || "todas";
          renderResultsView();
          var nextActive = resultsHost.querySelector('[data-search-filter="' + state.activeCategory + '"]');
          if (nextActive) nextActive.focus();
        });
      });

      updateClearVisibility();
    }

    function executeSearch(rawQuery) {
      var trimmed = String(rawQuery || "").trim();
      state.query = trimmed;
      syncUrlQuery(trimmed);

      if (!trimmed) {
        state.results = [];
        state.activeCategory = "todas";
        renderResultsView();
        return;
      }

      if (!cache.built) {
        statusEl.textContent = "Indexando conteúdos da enciclopédia...";
      }

      try {
        var idx = ensureIndex();
        var rawMatches = idx.fuse.search(trimmed, { limit: MAX_RESULTS });
        var deduped = [];
        var seen = Object.create(null);

        for (var i = 0; i < rawMatches.length; i++) {
          var match = rawMatches[i];
          var rec = match.item;
          if (!rec || seen[rec.id]) continue;
          seen[rec.id] = true;

          deduped.push({
            record: rec,
            score: typeof match.score === "number" ? match.score : 0,
            presentation: resolveResultPresentation(rec, trimmed)
          });
        }

        state.results = deduped;
        renderResultsView();
      } catch (_err) {
        statusEl.textContent = "Ocorreu um erro ao processar a pesquisa. Tente novamente.";
        resultsHost.hidden = true;
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (debounceTimer) {
        window.clearTimeout(debounceTimer);
        debounceTimer = null;
      }
      executeSearch(input.value);
    });

    input.addEventListener("input", function () {
      updateClearVisibility();
      if (debounceTimer) {
        window.clearTimeout(debounceTimer);
      }
      var currentVal = input.value;
      if (!currentVal.trim()) {
        executeSearch("");
        return;
      }
      debounceTimer = window.setTimeout(function () {
        executeSearch(currentVal);
      }, DEBOUNCE_MS);
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && (input.value || !resultsHost.hidden)) {
        event.preventDefault();
        clearSearch(true);
      }
    });

    clearBtn.addEventListener("click", function () {
      clearSearch(true);
    });

    var initialQuery = readInitialUrlQuery();
    if (initialQuery) {
      input.value = initialQuery;
      executeSearch(initialQuery);
    } else {
      updateClearVisibility();
    }
  }

  ns.search = { init: init };
})((window.PalasAtena = window.PalasAtena || {}));
