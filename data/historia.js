/*
 * historia.js — conteúdo dos períodos da História da Filosofia e marcos da linha do tempo.
 *
 * Formato:
 *   ns.data.historia: array com os quatro grandes períodos ("antiga", "medieval", "moderna", "contemporanea").
 *   Cada período segue a estrutura de verbete do PALAS ATENA, com:
 *     slug, nome, ordem, recorte, abrangencia, resumo, metadados,
 *     secoes (8 seções estruturadas), referencias, relacionados ("colecao:slug").
 *   ns.data.linhaDoTempo: marcos cronológicos vinculados aos períodos e verbetes existentes.
 *
 * Links internos nos textos de cada período são relativos a pages/historia/ (ex.: ../filosofos/platao.html).
 */
(function (ns) {
  "use strict";

  ns.data = ns.data || {};

  ns.data.historia = [
    {
      slug: "antiga",
      nome: "Filosofia Antiga",
      ordem: 1,
      recorte: "c. séc. VI a.C. – séc. VI d.C.",
      abrangencia: "Grécia, mundo helenístico, Roma e tradições asiáticas paralelas",
      resumo: "Das primeiras investigações jônicas sobre a natureza à filosofia clássica de Sócrates, Platão e Aristóteles, passando pelas escolas helenísticas e pela Antiguidade tardia, em paralelo ao florescimento de tradições filosóficas na Índia e na China.",
      metadados: [
        { rotulo: "Recorte aproximado", valor: "c. século VI a.C. (Mileto e primeiras escolas gregas) até o século VI d.C. (marco convencional: fechamento da escola neoplatônica de Atenas em 529 d.C.)." },
        { rotulo: "Centros e regiões", valor: "Jônia (Mileto, Éfeso), Magna Grécia (Eleia, Crotona), Atenas, Alexandria, Roma; em paralelo, planície indo-gangética e reinos da China antiga." },
        { rotulo: "Eixos temáticos", valor: "Cosmologia e princípio da natureza (<i>physis</i>), ética e vida boa (<i>eudaimonia</i>), teoria do conhecimento, política da <i>pólis</i>, lógica e metafísica." },
        { rotulo: "Marcos de passagem", valor: "Passagem do <i>mythos</i> ao <i>logos</i> (gradual e debatida); crise da <i>pólis</i> e helenismo; síntese greco-romana e encontro com tradições monoteístas." }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "A filosofia grega emergiu no século VI a.C. não em Atenas, mas nas colônias comerciais do Mediterrâneo — sobretudo na Jônia (costa da atual Turquia) e na Magna Grécia (sul da Itália e Sicília). O contato com saberes técnicos e astronômicos do Egito e da Mesopotâmia, a difusão da escrita alfabética, o uso da moeda e o debate público nas cidades-Estado (<i>póleis</i>) favoreceram formas de explicação não baseadas apenas na autoridade mítica. Historiadores da filosofia, como Francis Cornford e Jean-Pierre Vernant, ressaltam que a chamada passagem do <i>mythos</i> ao <i>logos</i> não foi uma ruptura súbita, mas uma transformação gradual de categorias religiosas e cosmológicas em investigação argumentativa.",
            "No século V a.C., após as Guerras Médicas, Atenas tornou-se o principal centro cultural e político do mundo grego. O funcionamento da democracia ateniense valorizou a retórica e a argumentação pública, abrindo espaço para os sofistas e para o debate sobre leis, justiça e educação. A Guerra do Peloponeso (431–404 a.C.), o regime dos Trinta Tiranos e a condenação de <a href='../filosofos/socrates.html'>Sócrates</a> (399 a.C.) marcaram profundamente a geração de <a href='../filosofos/platao.html'>Platão</a>.",
            "Com as conquistas de Alexandre Magno no final do século IV a.C., a autonomia política das <i>póleis</i> declinou e formou-se o mundo helenístico, integrado posteriormente ao Império Romano. Nesse horizonte cosmopolita, a filosofia voltou-se intensamente para a orientação ética individual diante da instabilidade política. Nos séculos III a VI d.C. (Antiguidade tardia), o neoplatonismo reinterpretou a herança platônica e aristotélica em diálogo e tensão com o cristianismo crescente, até o edito de Justiniano em 529 d.C. encerrar o ensino pagão em Atenas.",
            "Em perspectiva global, esse período coincide com o que Karl Jaspers denominou “Era Axial”: entre os séculos VI e III a.C., desenvolveram-se de modo independente tradições filosóficas altamente elaboradas na Índia — com as <i>Upanishads</i>, o budismo de Siddhartha Gautama, o jainismo e as escolas clássicas (<i>darśanas</i>) como Nyāya (lógica e epistemologia) e Vaiśeṣika — e na China, com Confúcio, Mêncio, o taoismo de Laozi e Zhuangzi, o moísmo e o legalismo."
          ]
        },
        {
          id: "caracteristicas",
          titulo: "Características filosóficas",
          paragrafos: [
            "Entre os primeiros pensadores gregos, predominou a busca pelo princípio originário (<i>archē</i>) capaz de explicar a unidade subjacente à multiplicidade e à mudança da natureza (<i>physis</i>). A partir do século V a.C., com os sofistas e Sócrates, o foco deslocou-se para o ser humano, a linguagem, a ética e a organização da cidade, inaugurando a distinção crítica entre o que existe por natureza (<i>physis</i>) e o que decorre de convenção humana (<i>nomos</i>).",
            "Na época clássica, Platão e Aristóteles articularam investigação metafísica, teoria do conhecimento (distinguindo saber fundamentado, <i>epistēmē</i>, de mera opinião, <i>doxa</i>), lógica, ética e política em grandes sínteses teóricas. Já nas escolas helenísticas e romanas, ganhou destaque a concepção da filosofia como arte de viver e terapia da alma — aspecto enfatizado pelo historiador Pierre Hadot —, voltada à serenidade interior (<i>ataraxia</i>) e à autossuficiência moral."
          ]
        },
        {
          id: "problemas",
          titulo: "Principais problemas e questões debatidas",
          paragrafos: [
            "Os debates antigos organizaram-se em torno de problemas que estruturaram toda a tradição posterior, frequentemente formulados por meio de oposições conceituais claras."
          ],
          itens: [
            { termo: "Permanência e devir", texto: "Enquanto Heráclito sustentava que a realidade está em fluxo contínuo governado pelo <i>logos</i>, Parmênides e os eleatas argumentavam que o ser é uno, imóvel e imutável, considerando a mudança sensível uma aparência contraditória." },
            { termo: "Natureza (<i>physis</i>) e convenção (<i>nomos</i>)", texto: "Sofistas como Protágoras e Trasímaco questionaram se leis e valores morais têm fundamento objetivo ou apenas convencional e ligado ao poder; Sócrates e Platão responderam buscando definições universais e um fundamento racional da justiça." },
            { termo: "Sensível e inteligível", texto: "Platão distinguiu o mundo sensível, mutável, do plano inteligível das Formas (ou Ideias), eternas e modelos do conhecimento verdadeiro; Aristóteles criticou a separação das Formas e situou a forma (<i>eidos</i>) na própria substância concreta." },
            { termo: "Virtude (<i>aretē</i>) e felicidade (<i>eudaimonia</i>)", texto: "Discutia-se o que constitui a vida realizada: para Sócrates e os estoicos, a virtude basta para a felicidade; para Aristóteles, a felicidade é a atividade da alma segundo a virtude, mas requer também condições externas mínimas; para Epicuro, consiste na ausência de dor física e perturbação da alma." },
            { termo: "Critério da verdade e suspensão do juízo", texto: "No período helenístico, estoicos e epicuristas buscaram critérios seguros para o assentimento racional, enquanto os céticos pirrônicos e acadêmicos argumentaram que a equipolência das razões conduz à suspensão do juízo (<i>epochē</i>)." }
          ]
        },
        {
          id: "filosofos",
          titulo: "Filósofos e suas contribuições",
          paragrafos: [
            "Os pensadores <b>pré-socráticos</b> inauguraram explicações naturalistas e cosmológicas: Tales, Anaximandro e Anaxímenes (escola de Mileto) investigaram o princípio material e o ilimitado (<i>apeiron</i>); Pitágoras e seus seguidores associaram a ordem do cosmos às proporções numéricas; Heráclito e Parmênides formularam o problema do ser e do devir; Empédocles, Anaxágoras e os atomistas Leucipo e Demócrito propuseram elementos e átomos para conciliar mudança e permanência.",
            "No período clássico, <a href='../filosofos/socrates.html'>Sócrates</a> (469–399 a.C.) deslocou a investigação para o exame ético por meio do diálogo e da refutação (<i>elenchus</i>), sustentando que ninguém erra voluntariamente — embora sua filosofia seja conhecida apenas por fontes indiretas, como Platão, Xenofonte e Aristóteles. <a href='../filosofos/platao.html'>Platão</a> (c. 428/427–348/347 a.C.) fundou a Academia e elaborou a teoria das Formas, a psicologia tripartite e a filosofia política em diálogos literários. Aristóteles (384–322 a.C.), discípulo de Platão e fundador do Liceu, sistematizou a lógica silogística, a metafísica da substância, de ato e potência, a física teleológica e a ética da mediania.",
            "No período helenístico e romano, Epicuro (341–270 a.C.) propôs um atomismo orientado à serenidade e à amizade; Zenão de Cítio (c. 334–262 a.C.) e Crisipo estruturaram o estoicismo; Pirro de Élis e Sexto Empírico sistematizaram o ceticismo; e autores romanos como Cícero, Lucrécio, Sêneca, Epicteto e Marco Aurélio adaptaram essas tradições ao contexto imperial. Na Antiguidade tardia, Plotino (204/205–270 d.C.) organizou o neoplatonismo em torno da emanação do Uno."
          ]
        },
        {
          id: "escolas-correntes",
          titulo: "Escolas e correntes relevantes",
          paragrafos: [
            "A filosofia antiga organizou-se institucionalmente em escolas com sedes, sucessão de mestres (escolarcas) e práticas comunitárias, mas também em tradições mais difusas."
          ],
          itens: [
            { termo: "Escolas pré-socráticas", texto: "Tradições jônica, pitagórica, eleática, pluralista e atomista, focadas na estrutura do cosmos e nos limites da percepção." },
            { termo: "<a href='../escolas/platonismo.html'>Platonismo</a>", texto: "Tradição originada na Academia de Platão em Atenas, atravessando o platonismo médio e o neoplatonismo até o século VI d.C." },
            { termo: "<a href='../escolas/aristotelismo.html'>Aristotelismo</a>", texto: "Escola Peripatética (Liceu), dedicada à investigação empírica, lógica, biológica, ética e metafísica, preservada depois por comentadores como Alexandre de Afrodísias." },
            { termo: "<a href='../escolas/estoicismo.html'>Estoicismo</a>", texto: "Fundado por Zenão de Cítio, articulou lógica, física providencialista (<i>logos</i>) e ética do dever e do autocontrole, com grande impacto em Roma." },
            { termo: "Epicurismo, Ceticismo e Cinismo", texto: "O Jardim de Epicuro defendeu o hedonismo moderado e o atomismo; o ceticismo questionou o dogmatismo; o cinismo (Antístenes, Diógenes de Sínope) criticou as convenções sociais em favor de uma vida simples segundo a natureza." }
          ]
        },
        {
          id: "obras",
          titulo: "Obras fundamentais",
          paragrafos: [
            "Grande parte da produção pré-socrática e helenística sobreviveu apenas em fragmentos e testemunhos posteriores (como os reunidos por Diels e Kranz e por Diógenes Laércio), enquanto extensos corpora clássicos e romanos chegaram completos por tradição manuscrita.",
            "Entre os textos fundamentais estão os diálogos de Platão — com destaque para <a href='../obras/republica.html'><i>A República</i></a>, <i>Apologia de Sócrates</i>, <i>Fédon</i>, <i>Banquete</i> e <i>Teeteto</i> —, os tratados de Aristóteles (<i>Organon</i>, <i>Física</i>, <i>Metafísica</i>, <i>Ética a Nicômaco</i> e <i>Política</i>), a <i>Carta a Meneceu</i> de Epicuro, <i>Sobre a Natureza das Coisas</i> de Lucrécio, as <i>Cartas a Lucílio</i> de Sêneca, o <i>Encheirídio</i> de Epicteto, as <a href='../obras/meditacoes.html'><i>Meditações</i></a> de Marco Aurélio, as <i>Hipotiposes Pirrônicas</i> de Sexto Empírico e as <i>Enéadas</i> de Plotino."
          ]
        },
        {
          id: "influencias",
          titulo: "Influências e transformações",
          paragrafos: [
            "A filosofia antiga não evoluiu em linha reta: problemas cosmológicos iniciais foram reformulados à luz da crítica epistemológica e ética de Sócrates, Platão e Aristóteles, e posteriormente reorientados para a prática moral no mundo helenístico e romano.",
            "Ao mesmo tempo, a difusão da língua grega no Mediterrâneo oriental e as traduções latinas de Cícero e Boécio criaram o vocabulário conceitual (“substância”, “essência”, “categoria”, “virtude”, “princípio”) sobre o qual se apoiaram tanto a teologia cristã quanto a filosofia islâmica e judaica medievais."
          ]
        },
        {
          id: "transicao",
          titulo: "Transição para o período seguinte",
          paragrafos: [
            "A fronteira entre Antiguidade e Idade Média é uma convenção historiográfica: transformações políticas, religiosas e institucionais ocorreram em ritmos distintos no Ocidente latino, no Império Bizantino e no Oriente Próximo.",
            "No Ocidente, a fragmentação do Império Romano reduziu o acesso direto aos textos gregos, preservados parcialmente por autores de transição como Santo Agostinho e Boécio (c. 480–524). No Oriente, porém, as tradições aristotélica e neoplatônica mantiveram-se vivas em Alexandria, Constantinopla e nos centros de tradução siríacos e árabes, assegurando a continuidade intelectual que alimentou a filosofia medieval."
          ]
        }
      ],
      referencias: [
        "Barnes, J. <i>Early Greek Philosophy</i>. Penguin Classics, 2001 (2ª ed.).",
        "Hadot, P. <i>O que é a filosofia antiga?</i> Trad. Dion Davi Macedo. Loyola, 1999.",
        "Long, A. A.; Sedley, D. N. <i>The Hellenistic Philosophers</i>. 2 vols. Cambridge University Press, 1987.",
        "Reale, G. <i>História da Filosofia Antiga</i>. 5 vols. Loyola, 1993–1995.",
        "Vernant, J.-P. <i>As origens do pensamento grego</i>. Difel / Bertrand Brasil.",
        "Shields, C. (org.). <i>The Oxford Handbook of Aristotle</i>. Oxford University Press, 2012.",
        "Cohen, S. M.; Curd, P.; Reeve, C. D. C. (orgs.). <i>Readings in Ancient Greek Philosophy</i>. Hackett, 2016 (5ª ed.).",
        "Verbetes “Presocratic Philosophy”, “Ancient Skepticism” e “Neoplatonism” na <i>Stanford Encyclopedia of Philosophy</i> (edições vigentes)."
      ],
      relacionados: [
        "filosofo:socrates",
        "filosofo:platao",
        "escola:platonismo",
        "escola:aristotelismo",
        "escola:estoicismo",
        "obra:republica",
        "obra:meditacoes"
      ]
    },
    {
      slug: "medieval",
      nome: "Filosofia Medieval",
      ordem: 2,
      recorte: "c. séc. V – séc. XV",
      abrangencia: "Europa latina, Império Bizantino, mundo islâmico e comunidades judaicas",
      resumo: "Período marcado pelo diálogo tenso e produtivo entre herança filosófica grega e tradições monoteístas, abrangendo a Patrística, a falsafa islâmica, a filosofia judaica medieval e a Escolástica universitária.",
      metadados: [
        { rotulo: "Recorte aproximado", valor: "c. século V (Agostinho e fim do Império Romano do Ocidente) até o século XV (crise da escolástica e ascensão do humanismo renascentista)." },
        { rotulo: "Centros e regiões", valor: "Hipona, Constantinopla, Bagdá, Córdoba, Cairo, Chartres, Paris, Oxford e Bolonha; em paralelo, escolas clássicas na Índia e neoconfucionismo na China." },
        { rotulo: "Eixos temáticos", valor: "Relações entre fé e razão, metafísica do ser e da criação, provas da existência de Deus, problema dos universais, lógica semântica e filosofia política." },
        { rotulo: "Marcos de passagem", valor: "Movimento de traduções greco-árabes (séc. VIII–X) e árabe-latinas (séc. XII); fundação das universidades; crítica nominalista do século XIV." }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "Durante muito tempo, manuais herdeiros do Renascimento e do Iluminismo retrataram a Idade Média como um intervalo estéril entre a Antiguidade e a Modernidade. A historiografia filosófica contemporânea — representada por autores como Étienne Gilson, Alain de Libera e John Marenbon — demonstrou que esse juízo ignora dez séculos de intensa atividade lógica, metafísica e científica desenvolvida em múltiplos espaços culturais e linguísticos (latim, grego, árabe e hebraico).",
            "Na Europa ocidental, após a fragmentação do Império Romano, a preservação dos textos antigos concentrou-se inicialmente em mosteiros e escolas catedralícias, ganhando novo impulso com o renascimento carolíngio no século IX e com o surgimento das universidades nos séculos XII e XIII (como Paris, Oxford e Bolonha). Ao mesmo tempo, a partir do século VIII, o mundo islâmico promoveu um vasto movimento de tradução da filosofia e da ciência gregas para o árabe — com destaque para a Casa da Sabedoria em Bagdá — e produziu uma tradição filosófica original que irradiou do Oriente Próximo a Al-Andalus (Península Ibérica).",
            "No século XII, centros de tradução como Toledo e a Sicília vertiam para o latim tanto obras perdidas de Aristóteles quanto os comentários de pensadores muçulmanos e judeus, transformando profundamente o currículo universitário europeu. Paralelamente, fora do espaço mediterrâneo, floresceram na Índia sistemas como o Vedānta não dualista de Śaṅkara (séc. VIII) e o Vedānta qualificado de Rāmānuja (séc. XI–XII), e na China a síntese neoconfucionista de Zhu Xi (1130–1200)."
          ]
        },
        {
          id: "caracteristicas",
          titulo: "Características filosóficas",
          paragrafos: [
            "Um traço central da filosofia medieval nas tradições cristã, islâmica e judaica é a investigação das relações entre a razão filosófica (<i>ratio</i>) e os textos revelados (<i>fides</i>), evitando tanto o fideísmo que rejeita a argumentação quanto a redução simples da teologia à filosofia.",
            "No plano metodológico, consolidou-se a cultura do comentário e da disputa rigorosa: nas universidades latinas, o ensino organizava-se em torno da leitura comentada de autoridades (<i>lectio</i>), da formulação de problemas controvertidos (<i>quaestio</i>) e do debate público estruturado por objeções e respostas (<i>disputatio</i>). Essa prática impulsionou análises altamente técnicas em lógica formal, teoria do significado (propriedades dos termos) e metafísica modal."
          ]
        },
        {
          id: "problemas",
          titulo: "Principais problemas e questões debatidas",
          paragrafos: [
            "As controvérsias medievais articularam questões herdadas da filosofia grega com problemas próprios das religiões monoteístas."
          ],
          itens: [
            { termo: "Harmonia ou tensão entre fé e razão", texto: "Discutia-se até onde a razão natural pode demonstrar verdades sobre Deus e o mundo, como interpretar passagens escriturísticas aparentemente contrárias à ciência aristotélica e se verdades filosóficas e reveladas podem divergir." },
            { termo: "Existência, essência e atributos de Deus", texto: "Formularam-se provas <i>a priori</i> (como o argumento ontológico de Anselmo) e <i>a posteriori</i> (a partir do movimento, da causalidade e da contingência em Avicena, Maimônides e Tomás de Aquino), além do debate sobre a teologia negativa e a analogia do ser." },
            { termo: "O problema dos universais", texto: "Partindo de uma questão formulada por Porfírio sobre gêneros e espécies, debateu-se se conceitos universais como “humanidade” existem como realidades independentes (realismo), apenas como conceitos mentais (conceitualismo) ou como signos linguísticos aplicados a indivíduos singulares (nominalismo)." },
            { termo: "Eternidade do mundo e criação", texto: "Aristóteles sustentava a eternidade do cosmos, enquanto as escrituras monoteístas afirmavam a criação; pensadores como Avicena, Al-Ghazali, Maimônides e Tomás de Aquino investigaram se a eternidade do mundo é logicamente possível ou demonstravelmente falsa." },
            { termo: "Intelecto, alma e livre-arbítrio", texto: "Debateu-se a interpretação do intelecto agente no <i>De Anima</i> de Aristóteles (incluindo a tese de Averróis sobre a unidade do intelecto potencial para toda a humanidade) e a compatibilidade entre presciência divina, graça e liberdade moral." }
          ]
        },
        {
          id: "filosofos",
          titulo: "Filósofos e suas contribuições",
          paragrafos: [
            "Na <b>Patrística</b>, Santo Agostinho (354–430) integrou elementos do neoplatonismo à teologia cristã, elaborando análises pioneiras sobre a interioridade da consciência, a teoria da iluminação divina no conhecimento, a natureza subjetiva do tempo (<i>Confissões</i>, livro XI), o livre-arbítrio e a filosofia da história em <i>A Cidade de Deus</i>.",
            "Na <b>filosofia islâmica e judaica medieval</b>, Avicena (Ibn Sīnā, 980–1037) estabeleceu a distinção fundamental entre essência e existência e definiu Deus como o único Ser Necessário por si mesmo; Al-Ghazali (1058–1111) submeteu a metafísica neoplatônico-aristotélica a severa crítica em <i>A Incoerência dos Filósofos</i>; Averróis (Ibn Rushd, 1126–1198) redigiu comentários extensos a Aristóteles e defendeu a legitimidade filosófica no <i>Tratado Decisivo</i>; e Maimônides (Moisés ben Maimon, 1138–1204), no <i>Guia dos Perplexos</i>, conciliou o rigor aristotélico com a tradição judaica mediante uma rigorosa teologia negativa.",
            "Na <b>Escolástica</b> latina, Anselmo de Cantuária (1033–1109) formulou o célebre argumento do <i>Proslogion</i> segundo o qual Deus é “aquilo maior do que o qual nada pode ser pensado”; Pedro Abelardo renovou a lógica e a ética da intenção; Tomás de Aquino (1225–1274) construiu uma ampla síntese entre aristotelismo e cristianismo, distinguindo essência e ato de ser (<i>esse</i>), formulando as “cinco vias” e fundamentando a lei natural; João Duns Escoto introduziu a univocidade do ser e o princípio de individuação (<i>haecceitas</i>); e Guilherme de Ockham (c. 1287–1347) defendeu o nominalismo e o princípio de parcimônia metodológica (“navalha de Ockham”), restringindo o alcance demonstrativo da teologia natural."
          ]
        },
        {
          id: "escolas-correntes",
          titulo: "Escolas e correntes relevantes",
          paragrafos: [
            "O pensamento medieval articulou-se em tradições institucionais e doutrinárias diversas, muitas vezes em diálogo transcultural."
          ],
          itens: [
            { termo: "Patrística", texto: "Pensamento dos Padres da Igreja (séculos II a VIII), voltado à formulação doutrinária e ao confronto crítico com a filosofia greco-romana." },
            { termo: "<i>Falsafa</i> e <i>Kalām</i>", texto: "No mundo islâmico, a <i>falsafa</i> desenvolveu a filosofia de inspiração grega (Al-Kindi, Al-Farabi, Avicena, Averróis), enquanto o <i>kalām</i> elaborou a teologia dialética e atomista." },
            { termo: "Filosofia judaica medieval", texto: "Corrente desenvolvida em diálogo com a filosofia islâmica e escolástica, com nomes como Saadya Gaon, Ibn Gabirol, Judá Halevi, Maimônides e Gersonides." },
            { termo: "Escolástica (tomismo, escotismo e nominalismo)", texto: "Método e cultura filosófico-teológica das universidades europeias, dividida entre o realismo moderado tomista, o realismo sutil escotista e a <i>via moderna</i> nominalista de Ockham e Jean Buridan." }
          ]
        },
        {
          id: "obras",
          titulo: "Obras fundamentais",
          paragrafos: [
            "A produção medieval abrange confissões filosóficas, comentários linha a linha, tratados lógicos e grandes sumas sistemáticas.",
            "Destacam-se <i>Confissões</i> e <i>A Cidade de Deus</i>, de Santo Agostinho; <i>Consolação da Filosofia</i>, de Boécio; <i>Proslogion</i>, de Anselmo de Cantuária; <i>Livro da Cura</i> (<i>Al-Shifā’</i>), de Avicena; <i>A Incoerência dos Filósofos</i>, de Al-Ghazali; <i>Tratado Decisivo</i> e <i>A Incoerência da Incoerência</i>, de Averróis; <i>Guia dos Perplexos</i>, de Maimônides; <i>Suma Teológica</i> e <i>Suma contra os Gentios</i>, de Tomás de Aquino; e <i>Suma de Lógica</i>, de Guilherme de Ockham."
          ]
        },
        {
          id: "influencias",
          titulo: "Influências e transformações",
          paragrafos: [
            "A recepção completa de Aristóteles (ver <a href='../escolas/aristotelismo.html'>Aristotelismo</a>) no século XIII deslocou o predomínio anterior do platonismo agostiniano e obrigou os pensadores universitários a redefinir as fronteiras entre filosofia natural, metafísica e teologia.",
            "No século XIV, a crítica nominalista e os estudos físicos realizados em Oxford (Calculadores de Merton) e em Paris (Jean Buridan, com a teoria do <i>impetus</i>, e Nicole Oresme) questionaram aspectos centrais da física aristotélica, preparando conceitos matemáticos e cinemáticos que seriam retomados na ciência moderna."
          ]
        },
        {
          id: "transicao",
          titulo: "Transição para o período seguinte",
          paragrafos: [
            "A passagem da Filosofia Medieval para a Filosofia Moderna não ocorreu por um abandono súbito dos problemas anteriores — Descartes, Spinoza e Leibniz mantiveram amplo vocabulário metafísico escolástico —, mas por uma reorientação profunda de método e autoridade.",
            "Entre os séculos XIV e XVI, o humanismo renascentista valorizou o retorno direto às fontes clássicas gregas e latinas, a invenção da imprensa multiplicou a circulação de textos, e a Reforma Protestante fragmentou a unidade religiosa europeia, abrindo caminho para a busca moderna de fundamentos autônomos para a ciência, o conhecimento e a política."
          ]
        }
      ],
      referencias: [
        "Gilson, É. <i>A Filosofia na Idade Média</i>. Trad. Eduardo Brandão. Martins Fontes, 1995.",
        "Libera, A. de. <i>A Filosofia Medieval</i>. Trad. Nicolás Nyimi Campanário. Loyola, 1998.",
        "Marenbon, J. <i>Medieval Philosophy: An Historical and Philosophical Introduction</i>. Routledge, 2007.",
        "Adamson, P.; Taylor, R. C. (orgs.). <i>The Cambridge Companion to Arabic Philosophy</i>. Cambridge University Press, 2005.",
        "Frank, D. H.; Leaman, O. (orgs.). <i>The Cambridge Companion to Medieval Jewish Philosophy</i>. Cambridge University Press, 2003.",
        "Pasnau, R. (org.). <i>The Cambridge History of Medieval Philosophy</i>. 2 vols. Cambridge University Press, 2010.",
        "Verbetes “Medieval Philosophy”, “Ibn Sina [Avicenna]”, “Ibn Rushd [Averroes]”, “Maimonides” e “William of Ockham” na <i>Stanford Encyclopedia of Philosophy</i> (edições vigentes)."
      ],
      relacionados: [
        "escola:platonismo",
        "escola:aristotelismo"
      ]
    },
    {
      slug: "moderna",
      nome: "Filosofia Moderna",
      ordem: 3,
      recorte: "c. séc. XV – início do séc. XIX",
      abrangencia: "Europa moderna (Renascimento, séculos XVII–XVIII e Idealismo alemão)",
      resumo: "Do humanismo renascentista e da Revolução Científica ao debate entre racionalismo e empirismo, ao Iluminismo, à revolução crítica de Kant e aos sistemas do idealismo alemão.",
      metadados: [
        { rotulo: "Recorte aproximado", valor: "c. século XV (humanismo renascentista) até o início do século XIX (morte de Hegel em 1831 como marco didático)." },
        { rotulo: "Centros e regiões", valor: "Florença, Paris, Países Baixos (Amsterdã, Haia), Londres, Edimburgo, Königsberg, Jena e Berlim." },
        { rotulo: "Eixos temáticos", valor: "Epistemologia e método científico, sujeito e consciência, mecanicismo e metafísica da substância, contratualismo e direitos políticos, crítica da razão e história." },
        { rotulo: "Marcos de passagem", valor: "Revolução Científica (Copérnico a Newton); crise cética e dúvida metódica; síntese crítica kantiana; dialética histórica pós-kantiana." }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "A Filosofia Moderna formou-se em meio a transformações estruturais que redefiniram a visão europeia do cosmos, da autoridade e da sociedade. No Renascimento (séculos XV e XVI), o humanismo filológico recuperou textos completos de Platão, dos céticos antigos e dos epicuristas, enquanto a imprensa de tipos móveis acelerou o intercâmbio intelectual. A expansão marítima ampliou o horizonte geográfico e suscitou debates jurídicos e éticos sobre o direito dos povos, como na Escola de Salamanca (Francisco de Vitória).",
            "A Reforma Protestante e as guerras de religião dos séculos XVI e XVII abalaram o consenso institucional sobre a autoridade teológica e política, estimulando tanto a redescoberta do ceticismo antigo (por Michel de Montaigne) quanto a busca de critérios racionais universais. Simultaneamente, a <b>Revolução Científica</b> — de Nicolau Copérnico (1543), Johannes Kepler e Galileu Galilei até Isaac Newton (<i>Principia</i>, 1687) — substituiu a física qualitativa e geocêntrica aristotélica por uma física matemática regida por leis mecânicas universais.",
            "No século XVIII, o <a href='../correntes/iluminismo.html'>Iluminismo</a> consolidou a confiança no exame crítico das instituições políticas, jurídicas e religiosas, culminando intelectual e politicamente nas revoluções Americana (1776) e Francesa (1789), cujo impacto orientou o projeto crítico de Kant e a reflexão histórica do idealismo alemão."
          ]
        },
        {
          id: "caracteristicas",
          titulo: "Características filosóficas",
          paragrafos: [
            "Historiadores da filosofia costumam caracterizar a modernidade pela chamada “virada epistemológica”: antes de afirmar o que existe no mundo, o filósofo examina as condições, os instrumentos e os limites da própria capacidade humana de conhecer. A razão individual passa a ser concebida como tribunal autônomo, em oposição ao argumento de autoridade.",
            "Outro traço marcante é a tensão entre a imagem científica da natureza — descrita como sistema matemático e causalmente determinado — e o lugar da liberdade, da consciência e da moralidade humanas. Na filosofia política, o poder deixa de ser justificado por ordem cósmica ou direito divino e passa a ser pensado a partir dos indivíduos, da natureza humana e do contrato social."
          ]
        },
        {
          id: "problemas",
          titulo: "Principais problemas e questões debatidas",
          paragrafos: [
            "Os debates modernos articularam-se em torno da fundamentação do conhecimento, da metafísica da natureza e da legitimidade do Estado."
          ],
          itens: [
            { termo: "Origem e fundamento do conhecimento", texto: "Enquanto o <a href='../correntes/racionalismo.html'>racionalismo</a> valorizou princípios inatos e demonstrações dedutivas inspiradas na matemática, o <a href='../correntes/empirismo.html'>empirismo</a> sustentou que todo conteúdo do conhecimento deriva da experiência sensível e da reflexão." },
            { termo: "Mente, corpo e substância", texto: "A concepção mecanicista da matéria levantou o problema de como a mente pensante se relaciona com o corpo extenso: dualismo interacionista (Descartes), monismo da substância (Spinoza), harmonia preestabelecida (Leibniz) ou imaterialismo (Berkeley)." },
            { termo: "Causalidade e juízos sintéticos <i>a priori</i>", texto: "David Hume argumentou que a conexão causal necessária não é observada na experiência, mas resulta do hábito; Immanuel Kant respondeu investigando como são possíveis juízos sintéticos <i>a priori</i> na matemática e na física." },
            { termo: "Contrato social, soberania e liberdade", texto: "Pensadores contratualistas divergiram sobre a finalidade do Estado: garantia da paz mediante soberania absoluta (Hobbes), proteção dos direitos naturais à vida, liberdade e propriedade (Locke) ou autolegislação democrática pela vontade geral (Rousseau)." },
            { termo: "Limites da razão e historicidade", texto: "Após Kant delimitar o conhecimento aos fenômenos e negar conhecimento teórico da coisa em si, os idealistas alemães procuraram superar esse dualismo integrando sujeito, natureza e razão em um processo histórico." }
          ]
        },
        {
          id: "filosofos",
          titulo: "Filósofos e suas contribuições",
          paragrafos: [
            "No <b>Renascimento e início da Revolução Científica</b>, Nicolau Maquiavel (1469–1527) analisou a política a partir da “verdade efetiva das coisas”; Michel de Montaigne (1533–1592) reavivou o ceticismo pirrônico e examinou a condição humana; Francis Bacon (1561–1626) propôs um novo método indutivo voltado ao domínio técnico da natureza; e Thomas Hobbes (1588–1679) aplicou o materialismo mecanicista à psicologia e à teoria do Estado.",
            "No <a href='../correntes/racionalismo.html'>racionalismo</a> continental, René Descartes (1596–1650) empregou a dúvida metódica para alcançar a certeza do <i>cogito</i> e fundamentar a ciência; Baruch Spinoza (1632–1677) identificou Deus e Natureza (<i>Deus sive Natura</i>) numa única substância infinita e defendeu a liberdade de pensamento; e Gottfried Wilhelm Leibniz (1646–1716) concebeu o universo como composto de substâncias simples (mônadas) regidas pelo princípio de razão suficiente.",
            "No <a href='../correntes/empirismo.html'>empirismo</a> britânico, John Locke (1632–1704) criticou as ideias inatas, analisou os limites do entendimento e formulou o liberalismo político constitucional; George Berkeley (1685–1753) rejeitou a substância material independente da percepção; e David Hume (1711–1776) levou o empirismo a uma crítica radical da metafísica tradicional, da substância e da causalidade.",
            "No <a href='../correntes/iluminismo.html'>Iluminismo</a>, Montesquieu (1689–1755) teorizou a separação dos poderes; Jean-Jacques Rousseau (1712–1778) criticou a desigualdade civil e formulou a soberania popular; e Immanuel Kant (1724–1804) operou uma síntese crítica entre racionalismo e empirismo, distinguindo fenômeno e coisa em si e fundamentando a moral na autonomia da razão prática. Na sequência, o <b>idealismo alemão</b> — com Johann Gottlieb Fichte, Friedrich Schelling e Georg Wilhelm Friedrich Hegel (1770–1831) — concebeu a razão e a liberdade como processos dialéticos realizados na história."
          ]
        },
        {
          id: "escolas-correntes",
          titulo: "Escolas e correntes relevantes",
          paragrafos: [
            "Na modernidade, o modelo antigo de escolas fechadas deu lugar a correntes intelectuais articuladas por correspondência epistolar, academias científicas, periódicos e cátedras universitárias."
          ],
          itens: [
            { termo: "Humanismo renascentista e ceticismo moderno", texto: "Movimento de renovação filológica, ética e política dos séculos XV e XVI, associado a Erasmo, Maquiavel, Thomas More e Montaigne." },
            { termo: "<a href='../correntes/racionalismo.html'>Racionalismo</a>", texto: "Orientação epistemológica e metafísica associada a Descartes, Spinoza e Leibniz, que atribui à razão papel central na fundamentação de verdades necessárias." },
            { termo: "<a href='../correntes/empirismo.html'>Empirismo</a>", texto: "Tradição ligada a Bacon, Locke, Berkeley e Hume, segundo a qual a experiência sensível é a fonte e o critério do conhecimento sobre o mundo." },
            { termo: "<a href='../correntes/iluminismo.html'>Iluminismo</a>", texto: "Movimento intelectual do século XVIII comprometido com o uso público da razão, a crítica do dogmatismo, os direitos civis e o progresso científico." },
            { termo: "Criticismo kantiano e Idealismo alemão", texto: "Projeto transcendental de Kant e seus desdobramentos sistemáticos e dialéticos em Fichte, Schelling e Hegel." }
          ]
        },
        {
          id: "obras",
          titulo: "Obras fundamentais",
          paragrafos: [
            "A filosofia moderna consolidou o tratado sistemático, o ensaio crítico e a dissertação científica em línguas vernáculas (francês, inglês, alemão) ao lado do latim.",
            "Entre as obras centrais encontram-se <i>O Príncipe</i> (Maquiavel), <i>Ensaios</i> (Montaigne), <i>Novum Organum</i> (Bacon), <i>Discurso do Método</i> e <i>Meditações sobre Filosofia Primeira</i> (Descartes), <i>Leviatã</i> (Hobbes), <i>Ética</i> (Spinoza), <i>Monadologia</i> (Leibniz), <i>Ensaio acerca do Entendimento Humano</i> (Locke), <i>Tratado da Natureza Humana</i> (Hume), <i>O Espírito das Leis</i> (Montesquieu), <i>Do Contrato Social</i> (Rousseau), <a href='../obras/critica-da-razao-pura.html'><i>Crítica da Razão Pura</i></a> (Kant) e <i>Fenomenologia do Espírito</i> (Hegel)."
          ]
        },
        {
          id: "influencias",
          titulo: "Influências e transformações",
          paragrafos: [
            "A historiografia recente observa que o contraste rígido entre “racionalistas continentais” e “empiristas britânicos” é uma esquematização didática posterior (consolidada no século XIX): Descartes realizou experimentos anatômicos e ópticos, Leibniz valorizou as verdades de fato empíricas, e Locke e Hume compartilharam com os racionalistas a teoria representacional das ideias.",
            "Ainda assim, a tensão entre esses programas motivou a revolução crítica de Kant, que redefiniu os limites da metafísica e estabeleceu o vocabulário epistemológico, ético e político de grande parte da filosofia posterior."
          ]
        },
        {
          id: "transicao",
          titulo: "Transição para o período seguinte",
          paragrafos: [
            "Após a morte de Hegel em 1831, a ambição de abarcar a totalidade do real em um sistema racional unificado entrou em crise diante da Revolução Industrial, da ascensão das ciências empíricas e históricas e dos conflitos sociais do século XIX.",
            "A desagregação do hegelianismo (entre pensadores conservadores e os chamados jovens hegelianos, como Ludwig Feuerbach e Karl Marx), somada às críticas existenciais de Søren Kierkegaard e genealógicas de Friedrich Nietzsche, inaugurou o horizonte plural da filosofia contemporânea."
          ]
        }
      ],
      referencias: [
        "Cottingham, J. <i>The Rationalists</i>. Oxford University Press, 1988.",
        "Woolhouse, R. S. <i>The Empiricists</i>. Oxford University Press, 1988.",
        "Cassirer, E. <i>A Filosofia do Iluminismo</i>. Trad. Álvaro Cabral. Editora da Unicamp, 1992.",
        "Beiser, F. C. <i>German Idealism: The Struggle against Subjectivism, 1781–1801</i>. Harvard University Press, 2002.",
        "Nadler, S. (org.). <i>A Companion to Early Modern Philosophy</i>. Blackwell, 2002.",
        "Garber, D.; Ayers, M. (orgs.). <i>The Cambridge History of Seventeenth-Century Philosophy</i>. 2 vols. Cambridge University Press, 1998.",
        "Haakonssen, K. (org.). <i>The Cambridge History of Eighteenth-Century Philosophy</i>. 2 vols. Cambridge University Press, 2006.",
        "Verbetes “Rationalism vs. Empiricism”, “Enlightenment” e “Immanuel Kant” na <i>Stanford Encyclopedia of Philosophy</i> (edições vigentes)."
      ],
      relacionados: [
        "corrente:racionalismo",
        "corrente:empirismo",
        "corrente:iluminismo",
        "obra:critica-da-razao-pura"
      ]
    },
    {
      slug: "contemporanea",
      nome: "Filosofia Contemporânea",
      ordem: 4,
      recorte: "séc. XIX – séc. XXI",
      abrangencia: "Europa, Américas e diálogos filosóficos globais",
      resumo: "Dos desdobramentos do século XIX (marxismo, positivismo e crítica nietzschiana) à pluralidade dos séculos XX e XXI: fenomenologia, existencialismo, pragmatismo, filosofia analítica, teoria crítica, estruturalismo e debates globais atuais.",
      metadados: [
        { rotulo: "Recorte aproximado", valor: "Século XIX (pós-idealismo alemão, Revolução Industrial) até o século XXI (debates contemporâneos em curso)." },
        { rotulo: "Centros e regiões", valor: "Europa continental, mundo anglófono, América Latina, África e Ásia, em crescente integração acadêmica internacional." },
        { rotulo: "Eixos temáticos", valor: "Linguagem e lógica, crítica social e poder, existência e consciência, epistemologia da ciência, justiça política, ética aplicada e tecnologia." },
        { rotulo: "Marcos de passagem", valor: "Crise dos sistemas idealistas (após 1831); revolução lógica e “virada linguística”; experiências totalitárias do séc. XX; globalização intelectual e era digital." }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "A Filosofia Contemporânea desenvolveu-se num mundo transformado pela Revolução Industrial, pela expansão do capitalismo, pela urbanização e pelos movimentos sociais do século XIX. No plano científico, a teoria da evolução de Charles Darwin, o avanço da física (termodinâmica, relatividade, mecânica quântica), a criação da lógica matemática moderna e a autonomização das ciências humanas (sociologia, psicologia, antropologia, linguística) desafiaram o papel tradicional da filosofia como fundamento único do saber.",
            "No século XX, duas Guerras Mundiais, a ascensão de regimes totalitários, o Holocausto e a ameaça nuclear provocaram profundo questionamento sobre a ideia iluminista de progresso técnico e moral. Simultaneamente, os processos de descolonização na África e na Ásia, os movimentos pelos direitos civis e os feminismos ampliaram o repertório filosófico para além do cânone europeu tradicional.",
            "Na transição para o século XXI, a globalização das redes de pesquisa, a revolução digital, a inteligência artificial, a biotecnologia e a crise ecológica trouxeram novos problemas éticos, epistemológicos e políticos."
          ]
        },
        {
          id: "caracteristicas",
          titulo: "Características filosóficas",
          paragrafos: [
            "Ao contrário de períodos marcados por um eixo metafísico dominante, a filosofia contemporânea caracteriza-se pelo pluralismo metodológico e pela autocrítica radical da própria tradição filosófica. A suspeita diante de sistemas totalizantes acompanhou tanto a crítica materialista e genealógica do século XIX quanto a análise lógica da linguagem no século XX.",
            "Outra marca decisiva é a chamada “virada linguística”: a compreensão de que problemas filosóficos sobre mente, conhecimento, verdade e ser não podem ser separados da análise rigorosa da linguagem, dos signos e das práticas discursivas. No século XX, consolidou-se também uma divisão institucional entre filosofia analítica (predominante no mundo anglófono) e filosofia continental (predominante na Europa continental), distinção que muitos historiadores atuais consideram parcialmente artificial e hoje em processo de aproximação."
          ]
        },
        {
          id: "problemas",
          titulo: "Principais problemas e questões debatidas",
          paragrafos: [
            "A diversidade de tradições refletiu-se numa multiplicidade de problemas interdependentes."
          ],
          itens: [
            { termo: "Linguagem, sentido e verdade", texto: "Como as expressões linguísticas se referem ao mundo, qual o papel da lógica formal na clarificação conceitual e em que medida o significado depende do uso em formas de vida sociais." },
            { termo: "Ciência, demarcação e mudança teórica", texto: "O que distingue a ciência da metafísica ou da pseudociência (verificabilidade, falseabilidade), como teorias científicas evoluem por paradigmas e qual o estatuto do realismo científico." },
            { termo: "Existência, intencionalidade e ser", texto: "Como descrever rigorosamente os fenômenos da consciência intencional, a corporeidade, a temporalidade humana e o sentido do ser antes das abstrações objetivistas." },
            { termo: "Ideologia, poder e racionalidade instrumental", texto: "Como estruturas econômicas, discursos e instituições moldam subjetividades e relações de dominação, e se a razão moderna se reduziu ao cálculo técnico de meios." },
            { termo: "Justiça, reconhecimento e pluralismo", texto: "Quais princípios de justiça devem reger sociedades democráticas pluralistas (distribuição de bens, liberdades básicas, reconhecimento identitário e justiça global)." },
            { termo: "Mente, consciência, técnica e ética aplicada", texto: "Qual a relação entre processos cerebrais, inteligência artificial e experiência consciente, e como enfrentar dilemas bioéticos, ambientais e tecnológicos no século XXI." }
          ]
        },
        {
          id: "filosofos",
          titulo: "Filósofos e suas contribuições",
          paragrafos: [
            "No <b>século XIX</b>, Auguste Comte (1798–1857) formulou o positivismo e a lei dos três estados; John Stuart Mill (1806–1873) refinou o utilitarismo e a defesa das liberdades individuais; Søren Kierkegaard (1813–1855) criticou o sistema hegeliano em nome da existência singular, da escolha e da angústia; Karl Marx (1818–1883) desenvolveu o materialismo histórico e a crítica da economia política e da ideologia; e Friedrich Nietzsche (1844–1900) empreendeu uma crítica genealógica da moral, da verdade e da metafísica ocidental.",
            "Na <b>fenomenologia e no existencialismo</b>, Edmund Husserl (1859–1938) fundou a fenomenologia como descrição rigorosa da consciência intencional; Martin Heidegger (1889–1976) reabriu a questão do ser a partir da análise da existência humana (<i>Dasein</i>) e criticou a essência da técnica moderna; Jean-Paul Sartre (1905–1980) articulou o existencialismo da liberdade situada; Simone de Beauvoir (1908–1986) analisou a alteridade e a opressão de gênero em <i>O Segundo Sexo</i>; e Maurice Merleau-Ponty investigou o corpo próprio e a percepção.",
            "No <b>pragmatismo e na filosofia analítica</b>, Charles Sanders Peirce, William James e John Dewey vincularam significado e verdade à investigação e à prática; Gottlob Frege (1848–1925) e Bertrand Russell (1872–1970) revolucionaram a lógica formal e a análise filosófica; Ludwig Wittgenstein (1889–1951) transformou duas vezes a filosofia da linguagem, primeiro com o atomismo lógico do <i>Tractatus</i> e depois com os “jogos de linguagem” das <i>Investigações Filosóficas</i>; e autores como Rudolf Carnap, Karl Popper, W. V. O. Quine, Thomas Kuhn, Elizabeth Anscombe e Saul Kripke redefiniram a epistemologia, a ética e a metafísica analítica.",
            "Na <b>teoria crítica, no pós-estruturalismo e na filosofia política contemporânea</b>, Theodor W. Adorno, Max Horkheimer, Walter Benjamin e Jürgen Habermas analisaram as ambivalências da modernidade e a razão comunicativa; Michel Foucault (1926–1984) investigou as relações entre saber, poder e subjetivação; Jacques Derrida (1930–2004) desenvolveu a desconstrução; Hannah Arendt (1906–1975) refletiu sobre o totalitarismo, a ação política e a banalidade do mal; John Rawls (1921–2002) revitalizou a filosofia política normativa com <i>Uma Teoria da Justiça</i>; e pensadores como Amartya Sen, Martha Nussbaum, Charles Taylor, Kwame Anthony Appiah e Achille Mbembe ampliaram o debate para as capacidades humanas, o multiculturalismo e a crítica pós-colonial."
          ]
        },
        {
          id: "escolas-correntes",
          titulo: "Escolas e correntes relevantes",
          paragrafos: [
            "A filosofia contemporânea organiza-se em movimentos e tradições metodológicas frequentemente cruzadas entre si."
          ],
          itens: [
            { termo: "Marxismo e Escola de Frankfurt (Teoria Crítica)", texto: "Tradição iniciada com Marx e Engels e renovada pelo Instituto para Pesquisa Social (Horkheimer, Adorno, Marcuse, Benjamin, Habermas, Honneth), articulando filosofia, sociologia e crítica da cultura." },
            { termo: "Positivismo e Empirismo lógico", texto: "Do positivismo oitocentista de Comte ao Círculo de Viena (Schlick, Carnap, Neurath), voltado à unidade da ciência, à análise lógica e à crítica da metafísica especulativa." },
            { termo: "Pragmatismo", texto: "Tradição surgida nos Estados Unidos (Peirce, James, Dewey) e retomada no século XX (Richard Rorty, Hilary Putnam), que avalia conceitos por suas consequências práticas e investigativas." },
            { termo: "Fenomenologia, Hermenêutica e Existencialismo", texto: "Movimento que vai de Husserl, Heidegger e Gadamer a Sartre, Beauvoir e Merleau-Ponty, centrado na experiência vivida, na interpretação histórica e na liberdade humana." },
            { termo: "Filosofia analítica", texto: "Estilo filosófico caracterizado pela clareza argumentativa, uso da lógica moderna e diálogo com as ciências, abrangendo filosofia da linguagem, da mente, da ciência e metaética." },
            { termo: "Estruturalismo e Pós-estruturalismo", texto: "Influenciados pela linguística de Saussure, examinaram as estruturas simbólicas da cultura (Lévi-Strauss) e posteriormente sua instabilidade histórica e política (Foucault, Derrida, Deleuze)." }
          ]
        },
        {
          id: "obras",
          titulo: "Obras fundamentais",
          paragrafos: [
            "O cânone contemporâneo reúne tratados sistemáticos, coleções de aforismos, artigos fundadores em periódicos especializados e ensaios filosófico-políticos.",
            "Entre as referências essenciais estão <i>O Capital</i> (Karl Marx), <i>Para a Genealogia da Moral</i> (Friedrich Nietzsche), <i>Investigações Lógicas</i> (Edmund Husserl), <i>Ser e Tempo</i> (Martin Heidegger), <i>O Ser e o Nada</i> (Jean-Paul Sartre), <i>O Segundo Sexo</i> (Simone de Beauvoir), <i>Tractatus Logico-Philosophicus</i> e <i>Investigações Filosóficas</i> (Ludwig Wittgenstein), <i>Dialética do Esclarecimento</i> (Adorno e Horkheimer), <i>A Condição Humana</i> (Hannah Arendt), <i>A Estrutura das Revoluções Científicas</i> (Thomas Kuhn), <i>As Palavras e as Coisas</i> e <i>Vigiar e Punir</i> (Michel Foucault), <i>Gramatologia</i> (Jacques Derrida), <i>Uma Teoria da Justiça</i> (John Rawls) e <i>Teoria do Agir Comunicativo</i> (Jürgen Habermas)."
          ]
        },
        {
          id: "influencias",
          titulo: "Influências e transformações",
          paragrafos: [
            "Ao longo do século XX, cada tradição reformulou seus próprios pressupostos: o positivismo lógico foi criticado por dentro por Quine, Wittgenstein e Kuhn; a fenomenologia desdobrou-se na hermenêutica filosófica e na filosofia da corporeidade; e a filosofia política normativa renasceu após Rawls em diálogo com críticos libertários (Robert Nozick), comunitaristas, feministas e teóricos do Sul Global.",
            "Nas últimas décadas, o diálogo entre filosofia analítica e filosofia continental tornou-se mais frequente em áreas como filosofia da mente, epistemologia social, filosofia do direito e ética aplicada."
          ]
        },
        {
          id: "transicao",
          titulo: "Transição e horizontes do século XXI",
          paragrafos: [
            "Por tratar de um período em curso, a Filosofia Contemporânea não possui encerramento definido, mas exibe deslocamentos claros no início do século XXI.",
            "Destacam-se três movimentos em aberto: a superação gradual do eurocentrismo mediante o estudo comparativo das filosofias africana, latino-americana, islâmica, indiana e chinesa; a colaboração interdisciplinar com ciências cognitivas, biologia e ciência da computação; e a urgência normativa imposta pela inteligência artificial, pelas transformações da esfera pública digital e pela crise climática global."
          ]
        }
      ],
      referencias: [
        "Baldwin, T. (org.). <i>The Cambridge History of Philosophy 1870–1945</i>. Cambridge University Press, 2003.",
        "Critchley, S. <i>Continental Philosophy: A Very Short Introduction</i>. Oxford University Press, 2001.",
        "Soames, S. <i>Philosophical Analysis in the Twentieth Century</i>. 2 vols. Princeton University Press, 2003.",
        "Glock, H.-J. <i>What is Analytic Philosophy?</i> Cambridge University Press, 2008.",
        "Moran, D. <i>Introduction to Phenomenology</i>. Routledge, 2000.",
        "Gutting, G. <i>French Philosophy in the Twentieth Century</i>. Cambridge University Press, 2001.",
        "Kymlicka, W. <i>Filosofia Política Contemporânea</i>. Trad. Luís Carlos Borges. Martins Fontes, 2006.",
        "Verbetes “Phenomenology”, “Existentialism”, “Pragmatism”, “Critical Theory” e “Comparative Philosophy” na <i>Stanford Encyclopedia of Philosophy</i> (edições vigentes)."
      ],
      relacionados: []
    }
  ];

  /*
   * Marcos cronológicos para a Linha do Tempo interativa.
   * Cada item referencia o período ("antiga", "medieval", "moderna", "contemporanea"),
   * uma seção específica dentro da página do período, e eventuais verbetes já existentes.
   */
  ns.data.linhaDoTempo = [
    {
      data: "c. 585 a.C.",
      periodo: "antiga",
      regiao: "Jônia (Mileto)",
      titulo: "Tales de Mileto e os primórdios da investigação da <i>physis</i>",
      descricao: "Marco tradicional do início da filosofia grega: busca de princípios naturais inteligíveis para explicar a ordem do cosmos sem apelo exclusivo à genealogia mítica.",
      secao: "contexto",
      relacionados: []
    },
    {
      data: "séc. VI–V a.C.",
      periodo: "antiga",
      regiao: "Índia e China antigas",
      titulo: "<i>Upanishads</i>, Buda, Confúcio e o taoismo inicial",
      descricao: "Em paralelo aos pré-socráticos gregos, consolidam-se na Índia e na China tradições filosóficas sobre ética, ordem cósmica, sofrimento, linguagem e governo.",
      secao: "contexto",
      relacionados: []
    },
    {
      data: "c. 500–470 a.C.",
      periodo: "antiga",
      regiao: "Éfeso e Eleia",
      titulo: "Heráclito e Parmênides: devir contra permanência",
      descricao: "O contraste entre o fluxo governado pelo <i>logos</i> (Heráclito) e a unidade imutável do ser (Parmênides) formula o problema ontológico central da Antiguidade.",
      secao: "problemas",
      relacionados: []
    },
    {
      data: "399 a.C.",
      periodo: "antiga",
      regiao: "Atenas",
      titulo: "Julgamento e morte de Sócrates",
      descricao: "A condenação de Sócrates pela democracia ateniense restaura a urgência ética e política da filosofia e impulsiona a obra escrita de Platão.",
      secao: "filosofos",
      relacionados: ["filosofo:socrates", "filosofo:platao"]
    },
    {
      data: "c. 387 a.C.",
      periodo: "antiga",
      regiao: "Atenas",
      titulo: "Fundação da Academia de Platão",
      descricao: "Criação de uma das instituições filosóficas mais duradouras da Antiguidade, centro de debates sobre dialética, matemática, ética e política.",
      secao: "escolas-correntes",
      relacionados: ["filosofo:platao", "escola:platonismo"]
    },
    {
      data: "c. 380–370 a.C.",
      periodo: "antiga",
      regiao: "Atenas",
      titulo: "Composição de <i>A República</i>",
      descricao: "Platão articula justiça na alma e na cidade, a teoria das Formas, a ideia do Bem e a alegoria da caverna.",
      secao: "obras",
      relacionados: ["filosofo:platao", "obra:republica"]
    },
    {
      data: "c. 335 a.C.",
      periodo: "antiga",
      regiao: "Atenas",
      titulo: "Fundação do Liceu por Aristóteles",
      descricao: "Sistematização da lógica, da física, da metafísica, da biologia, da ética das virtudes e da ciência política na Escola Peripatética.",
      secao: "escolas-correntes",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "c. 306–300 a.C.",
      periodo: "antiga",
      regiao: "Atenas",
      titulo: "Surgimento do Jardim de Epicuro e da Stoa de Zenão",
      descricao: "No mundo helenístico, epicurismo, estoicismo e ceticismo reorientam a filosofia para a <i>ataraxia</i>, o dever cosmopolita e a orientação prática da vida.",
      secao: "escolas-correntes",
      relacionados: ["escola:estoicismo"]
    },
    {
      data: "c. 170–180",
      periodo: "antiga",
      regiao: "Império Romano",
      titulo: "Marco Aurélio redige as <i>Meditações</i>",
      descricao: "Anotações pessoais em grego escritas durante campanhas militares exemplificam a prática cotidiana do estoicismo imperial romano.",
      secao: "obras",
      relacionados: ["escola:estoicismo", "obra:meditacoes"]
    },
    {
      data: "529",
      periodo: "antiga",
      regiao: "Atenas",
      titulo: "Edito de Justiniano e marco de passagem à Idade Média",
      descricao: "O encerramento do ensino filosófico pagão em Atenas simboliza (como marco didático, não ruptura absoluta) o fim da Antiguidade filosófica grega.",
      secao: "transicao",
      relacionados: ["escola:platonismo"]
    },
    {
      data: "c. 397–426",
      periodo: "medieval",
      regiao: "Norte da África",
      titulo: "Santo Agostinho escreve <i>Confissões</i> e <i>A Cidade de Deus</i>",
      descricao: "Síntese fundadora da Patrística latina, articulando interioridade, tempo, livre-arbítrio e teologia da história em diálogo com o neoplatonismo.",
      secao: "filosofos",
      relacionados: ["escola:platonismo"]
    },
    {
      data: "séc. IX–X",
      periodo: "medieval",
      regiao: "Bagdá (Califado Abássida)",
      titulo: "Movimento de traduções greco-árabes e início da <i>falsafa</i>",
      descricao: "Obras de Aristóteles e comentadores neoplatônicos são traduzidas para o árabe; Al-Kindi e Al-Farabi inauguram a filosofia islâmica clássica.",
      secao: "contexto",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "c. 1027",
      periodo: "medieval",
      regiao: "Pérsia",
      titulo: "Avicena conclui o <i>Livro da Cura</i> (<i>Al-Shifā’</i>)",
      descricao: "Distinção decisiva entre essência e existência e formulação da metafísica do Ser Necessário, com profundo impacto posterior no mundo islâmico, judaico e latino.",
      secao: "filosofos",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "c. 1077–1078",
      periodo: "medieval",
      regiao: "Normandia",
      titulo: "Anselmo de Cantuária formula o argumento do <i>Proslogion</i>",
      descricao: "Sob o lema <i>fides quaerens intellectum</i>, apresenta a célebre prova ontológica da existência de Deus a partir da ideia de um ser maior que o qual nada pode ser pensado.",
      secao: "problemas",
      relacionados: []
    },
    {
      data: "c. 1179–1190",
      periodo: "medieval",
      regiao: "Al-Andalus e Cairo",
      titulo: "<i>Tratado Decisivo</i> de Averróis e <i>Guia dos Perplexos</i> de Maimônides",
      descricao: "Apogeu da filosofia aristotélica em Córdoba e no Cairo, debatendo a harmonia entre razão demonstrativa, lei religiosa e teologia negativa.",
      secao: "obras",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "c. 1265–1273",
      periodo: "medieval",
      regiao: "Paris e Itália",
      titulo: "Tomás de Aquino redige a <i>Suma Teológica</i>",
      descricao: "Auge da Escolástica universitária: integração sistemática entre a metafísica e a ética de Aristóteles e a teologia cristã.",
      secao: "obras",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "séc. XIV",
      periodo: "medieval",
      regiao: "Oxford e Paris",
      titulo: "Nominalismo de Guilherme de Ockham e crítica à física aristotélica",
      descricao: "A navalha de Ockham, o nominalismo semântico e os estudos de movimento em Oxford e Paris abalam a síntese escolástica e preparam novos métodos.",
      secao: "transicao",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "1543",
      periodo: "moderna",
      regiao: "Europa",
      titulo: "Publicação de <i>De revolutionibus</i>, de Nicolau Copérnico",
      descricao: "O modelo heliocêntrico inaugura a Revolução Científica, deslocando a cosmologia aristotélico-ptolomaica e exigindo novos fundamentos para o saber.",
      secao: "contexto",
      relacionados: ["escola:aristotelismo"]
    },
    {
      data: "1637–1641",
      periodo: "moderna",
      regiao: "Países Baixos e França",
      titulo: "<i>Discurso do Método</i> e <i>Meditações</i>, de René Descartes",
      descricao: "Marco da virada epistemológica moderna: a dúvida metódica, o <i>cogito</i> e o dualismo mente-corpo redefinem o ponto de partida da filosofia.",
      secao: "filosofos",
      relacionados: ["corrente:racionalismo"]
    },
    {
      data: "1677",
      periodo: "moderna",
      regiao: "Amsterdã",
      titulo: "Publicação póstuma da <i>Ética</i> de Baruch Spinoza",
      descricao: "Demonstração geométrica do monismo da substância (<i>Deus sive Natura</i>), articulando metafísica, teoria dos afetos e liberdade racional.",
      secao: "obras",
      relacionados: ["corrente:racionalismo"]
    },
    {
      data: "1689–1690",
      periodo: "moderna",
      regiao: "Inglaterra",
      titulo: "<i>Ensaio acerca do Entendimento Humano</i> e <i>Dois Tratados</i>, de Locke",
      descricao: "Consolidação do empirismo epistemológico e do contratualismo liberal fundado em direitos naturais e governo consentido.",
      secao: "filosofos",
      relacionados: ["corrente:empirismo", "corrente:iluminismo"]
    },
    {
      data: "1739–1740",
      periodo: "moderna",
      regiao: "Escócia",
      titulo: "David Hume publica o <i>Tratado da Natureza Humana</i>",
      descricao: "Análise empirista radical das impressões, do eu e da causalidade, despertando Kant de seu “sono dogmático”.",
      secao: "problemas",
      relacionados: ["corrente:empirismo"]
    },
    {
      data: "1781 (2ª ed., 1787)",
      periodo: "moderna",
      regiao: "Königsberg e Riga",
      titulo: "Immanuel Kant publica a <i>Crítica da Razão Pura</i>",
      descricao: "O idealismo transcendental investiga as condições e os limites do conhecimento, superando o impasse entre racionalismo dogmático e empirismo cético.",
      secao: "obras",
      relacionados: ["corrente:racionalismo", "corrente:empirismo", "corrente:iluminismo", "obra:critica-da-razao-pura"]
    },
    {
      data: "1807",
      periodo: "moderna",
      regiao: "Jena e Bamberg",
      titulo: "Hegel publica a <i>Fenomenologia do Espírito</i>",
      descricao: "Apogeu do idealismo alemão: a consciência e a razão são compreendidas como desenvolvimento dialético e histórico.",
      secao: "transicao",
      relacionados: []
    },
    {
      data: "1867",
      periodo: "contemporanea",
      regiao: "Londres e Hamburgo",
      titulo: "Publicação do Livro I de <i>O Capital</i>, de Karl Marx",
      descricao: "Crítica da economia política, do fetichismo da mercadoria e das estruturas sociais do capitalismo industrial, marco para o marxismo e a teoria crítica.",
      secao: "filosofos",
      relacionados: []
    },
    {
      data: "1887",
      periodo: "contemporanea",
      regiao: "Alemanha e Suíça",
      titulo: "Friedrich Nietzsche publica <i>Para a Genealogia da Moral</i>",
      descricao: "Investigação histórica e psicológica dos valores morais e crítica radical à tradição metafísica platônico-cristã.",
      secao: "problemas",
      relacionados: []
    },
    {
      data: "1921–1927",
      periodo: "contemporanea",
      regiao: "Áustria e Alemanha",
      titulo: "<i>Tractatus</i> de Wittgenstein (1921) e <i>Ser e Tempo</i> de Heidegger (1927)",
      descricao: "Dois marcos inaugurais das principais vertentes do século XX: a análise lógica da linguagem e a ontologia fenomenológica da existência.",
      secao: "escolas-correntes",
      relacionados: []
    },
    {
      data: "1949–1971",
      periodo: "contemporanea",
      regiao: "França e Estados Unidos",
      titulo: "<i>O Segundo Sexo</i> (1949), de Beauvoir, e <i>Uma Teoria da Justiça</i> (1971), de Rawls",
      descricao: "Renovação profunda da filosofia ética e política contemporânea, abrangendo a crítica da alteridade de gênero e a teoria normativa da justiça social.",
      secao: "obras",
      relacionados: []
    }
  ];
})((window.PalasAtena = window.PalasAtena || {}));
