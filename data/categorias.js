/*
 * categorias.js — categorias de conteúdo exibidas na página inicial.
 * Todas as cinco categorias principais estão disponíveis.
 * "pagina" é o caminho a partir da raiz do projeto.
 */
(function (ns) {
  "use strict";

  ns.data = ns.data || {};

  ns.data.categorias = [
    { id: "pensadores", titulo: "Pensadores", descricao: "Biografias e ideias centrais dos filósofos.", pagina: "pages/pensadores.html" },
    { id: "escolas", titulo: "Escolas filosóficas", descricao: "Tradições com mestres, discípulos ou instituições.", pagina: "pages/escolas.html" },
    { id: "correntes", titulo: "Correntes filosóficas", descricao: "Famílias de ideias e métodos reunidas ao longo do tempo.", pagina: "pages/correntes.html" },
    { id: "obras", titulo: "Obras filosóficas", descricao: "Textos fundamentais, com contexto e importância.", pagina: "pages/obras.html" },
    { id: "historia", titulo: "História da Filosofia", descricao: "Os grandes períodos e as conexões entre eles.", pagina: "pages/historia.html" }
  ];
})((window.PalasAtena = window.PalasAtena || {}));
