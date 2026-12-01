/*
 * collections.js — registro das coleções de verbetes (pensadores, escolas, correntes, obras, história).
 * Cada coleção diz como tratar seus itens: etiqueta, catálogo, endereço de cada
 * página e onde estão os dados. Os renderizadores usam este registro, então
 * uma nova categoria só precisa ser registrada aqui. "meta" devolve a linha de
 * metadados exibida nos cartões e no topo do verbete.
 */
(function (ns) {
  "use strict";

  const paths = ns.paths;

  function periodAndPlace(item) { return item.periodo + ", " + item.local; }

  const collections = {
    filosofo: {
      tag: "Filósofo",
      catalogLabel: "Pensadores",
      catalogUrl: paths.catalog(),
      itemUrl: paths.thinker,
      meta: periodAndPlace,
      items: function () { return ns.data.filosofos; }
    },
    escola: {
      tag: "Escola filosófica",
      catalogLabel: "Escolas filosóficas",
      catalogUrl: paths.schoolsCatalog(),
      itemUrl: paths.school,
      meta: periodAndPlace,
      items: function () { return ns.data.escolas; }
    },
    corrente: {
      tag: "Corrente filosófica",
      catalogLabel: "Correntes filosóficas",
      catalogUrl: paths.currentsCatalog(),
      itemUrl: paths.current,
      meta: periodAndPlace,
      items: function () { return ns.data.correntes; }
    },
    obra: {
      tag: "Obra filosófica",
      catalogLabel: "Obras filosóficas",
      catalogUrl: paths.worksCatalog(),
      itemUrl: paths.work,
      meta: function (item) { return item.autor + ", " + item.data; },
      items: function () { return ns.data.obras; }
    },
    historia: {
      tag: "Período histórico",
      catalogLabel: "História da Filosofia",
      catalogUrl: paths.historyCatalog(),
      itemUrl: paths.historyPeriod,
      meta: function (item) { return item.recorte + " · " + item.abrangencia; },
      items: function () { return ns.data.historia; }
    }
  };

  function findItem(collectionKey, slug) {
    return collections[collectionKey].items().find(function (item) { return item.slug === slug; });
  }

  // Resolve uma referência no formato "colecao:slug" (ex.: "filosofo:platao").
  function resolve(reference) {
    const parts = reference.split(":");
    const collection = collections[parts[0]];
    const item = collection && findItem(parts[0], parts[1]);
    return item ? { collection: collection, item: item } : null;
  }

  ns.collections = { get: function (key) { return collections[key]; }, findItem: findItem, resolve: resolve };
})((window.PalasAtena = window.PalasAtena || {}));
