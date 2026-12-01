/*
 * obras.js — conteúdo dos verbetes de obras filosóficas.
 *
 * Formato (diferente dos pensadores nos metadados, igual nas seções):
 *   slug, nome (título em português), autor, data (curta, usada nos cartões), resumo
 *   metadados: [{ rotulo, valor }]   -> ficha exibida no topo do verbete
 *   secoes: [{ id, titulo, paragrafos?, itens? }]  -> três seções: contexto, temas, importância
 *   referencias, relacionados ("colecao:slug", ex.: "filosofo:platao")
 *
 * Links dentro dos textos são relativos a pages/obras/ (ex.: ../filosofos/platao.html).
 * Marco Aurélio e Kant ainda não têm verbete próprio: aparecem sem link. Quando forem
 * cadastrados em data/filosofos.js, acrescente o link no campo "Autor" e em "relacionados".
 */
(function (ns) {
  "use strict";

  ns.data = ns.data || {};

  ns.data.obras = [
    {
      slug: "republica",
      nome: "A República",
      autor: "Platão",
      data: "c. 380–370 a.C.",
      resumo: "Diálogo de Platão em dez livros sobre a justiça na alma e na cidade, que apresenta a alegoria da caverna e a figura do filósofo-rei.",
      metadados: [
        { rotulo: "Título original", valor: "<i>Politeia</i> (Πολιτεία), “constituição” ou “regime”. O título “República” vem da versão latina <i>res publica</i>." },
        { rotulo: "Autor", valor: "<a href='../filosofos/platao.html'>Platão</a> (c. 428/427–348/347 a.C.)" },
        { rotulo: "Data", valor: "Composição: provavelmente entre 380 e 370 a.C. (estimativa; a datação não é consensual). Circulação: em cópias manuscritas desde a Antiguidade; não houve “publicação” no sentido moderno. Impressão: a edição aldina de 1513 foi a primeira edição impressa do conjunto das obras de Platão em grego, e não uma edição isolada da <i>República</i>." },
        { rotulo: "Período filosófico", valor: "Filosofia antiga (Grécia clássica)" },
        { rotulo: "Gênero", valor: "Diálogo filosófico em dez livros" }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "A <i>República</i> é obra de <a href='../filosofos/platao.html'>Platão</a>, escrita, provavelmente entre 380 e 370 a.C., na maturidade do autor (ver <a href='../escolas/platonismo.html'>Platonismo</a>). Não há data precisa nem consenso absoluto: as estimativas se baseiam sobretudo em estudos de estilo e na relação com outros diálogos. Alguns estudiosos acreditam que o Livro I foi composto antes, como diálogo independente, e depois incorporado ao conjunto; a hipótese é discutida.",
            "O texto não foi “publicado” no sentido moderno. Circulou em cópias manuscritas na Antiguidade e foi transmitido por manuscritos medievais, além de fragmentos em papiro. O título grego, <i>Politeia</i>, significa algo como “constituição” ou “regime”; a tradução latina <i>res publica</i> deu o título tradicional em português, que não deve ser confundido com a oposição moderna entre república e monarquia.",
            "O cenário histórico é a Atenas de Platão. A Guerra do Peloponeso (431–404 a.C.), o regime dos Trinta Tiranos (404–403 a.C.), a restauração da democracia e a condenação de <a href='../filosofos/socrates.html'>Sócrates</a>, em 399 a.C., marcaram a juventude do autor e a pergunta sobre o que é uma cidade justa. No plano intelectual, pensadores como os sofistas debatiam, com posições diferentes entre si, as relações entre justiça, natureza, convenção e poder, e esse debate atravessa o diálogo, sobretudo nos desafios de Trasímaco, de Glauco e de Adimanto.",
            "A cena é narrada por Sócrates, o personagem central, e se passa na casa de Céfalo, no Pireu, o porto de Atenas. Participam Céfalo, seu filho Polemarco, o sofista Trasímaco e os irmãos de Platão, Glauco e Adimanto. Como em outros diálogos, discute-se quanto das teses atribuídas a Sócrates reflete o Sócrates histórico; na <i>República</i>, as doutrinas centrais costumam ser atribuídas ao próprio Platão."
          ]
        },
        {
          id: "temas",
          titulo: "Temas e argumentos centrais",
          paragrafos: [
            "<b>O problema.</b> A pergunta que organiza a obra é o que é a justiça e se vale a pena ser justo, mesmo sem recompensas ou boa reputação. Em vez de responder diretamente, Sócrates propõe examinar a justiça primeiro na cidade, onde ela seria vista “em letras maiores”, e depois na alma (II, 368c–369a).",
            "<b>A tese central.</b> Na cidade, a justiça consiste em cada classe exercer a função que lhe cabe, sem interferir indevidamente nas funções das demais. Os governantes e os auxiliares integram a classe dos guardiões, e os produtores constituem outra classe. Na alma, consiste em razão, ânimo e desejo cumprirem cada um sua função, sob a orientação da razão (IV, 435–444). O justo é, assim, quem tem a alma bem ordenada, e essa ordem é condição de sua felicidade. O injusto, ao contrário, viveria em desordem interior, mesmo quando tem poder (IX).",
            "<b>Conhecimento e governo.</b> Para que a cidade seja bem governada, seus governantes devem conhecer o Bem. Daí a tese de que as cidades só se livrarão de seus males quando filósofos governarem ou governantes filosofarem (V, 473c–d). Ela se apoia na distinção entre conhecimento e opinião (V, 476–480), na imagem do sol, que representa o Bem (VI, 507–509), na linha dividida (VI, 509d–511e) e na alegoria da caverna (VII, 514a–520a).",
            "<b>Mitos e imagens.</b> A obra usa narrativas e imagens como instrumentos de argumento: o anel de Giges (II, 359d–360b), a chamada “nobre mentira”, sobre a origem das classes (III, 414b–415d), a caverna e o mito de Er (X, 614–621). Os estudiosos discutem o estatuto e o sentido dessas imagens.",
            "<b>Organização.</b> A obra tem dez livros, resumidos a seguir."
          ],
          itens: [
            { termo: "Livro I", texto: "Definições tradicionais da justiça (Céfalo, Polemarco) são examinadas, e Trasímaco sustenta que a justiça é a vantagem do mais forte (338c). O livro termina sem solução, como nos diálogos socráticos." },
            { termo: "Livros II a IV", texto: "Glauco e Adimanto retomam o desafio de Trasímaco e pedem a Sócrates que mostre que a justiça vale por si mesma. Constrói-se uma cidade em discurso, com a educação dos guardiões, uma vida sem propriedade privada para eles e a análise das virtudes da cidade e da alma." },
            { termo: "Livro V", texto: "Propõe que as mulheres possam ser guardiãs, que mulheres e filhos sejam comuns entre os guardiões e que filósofos governem. Introduz a distinção entre conhecimento e opinião." },
            { termo: "Livros VI e VII", texto: "Tratam do Bem como princípio supremo, com o sol, a linha dividida e a caverna, e da educação dos futuros governantes, com matemática e dialética." },
            { termo: "Livros VIII e IX", texto: "Descrevem a degeneração dos regimes (timocracia, oligarquia, democracia e tirania) e os tipos de alma correspondentes, e retomam o argumento de que o justo é mais feliz que o injusto." },
            { termo: "Livro X", texto: "Critica a poesia imitativa, apresenta argumentos sobre a imortalidade da alma e termina com o mito de Er, sobre as recompensas e punições após a morte e a escolha das vidas." }
          ]
        },
        {
          id: "importancia",
          titulo: "Importância histórica",
          paragrafos: [
            "<b>Recepção antiga.</b> Aristóteles discutiu criticamente a proposta de comunidade de bens, de mulheres e de filhos entre os guardiões (<i>Política</i>, II.1–5). A tradição platônica leu a obra à luz da teoria das Formas e do Bem (ver <a href='../escolas/platonismo.html'>Platonismo</a>), e Proclo escreveu ensaios sobre ela. Cícero retomou o título e a forma de diálogo em <i>Da República</i>, mas com orientação própria, voltada à história de Roma.",
            "<b>Influência posterior.</b> Na Europa latina, a tradução de Marsílio Ficino das obras de Platão (1484) ampliou o acesso ao texto. Thomas More dialoga com a <i>República</i> na <i>Utopia</i> (1516), entre outros pontos na discussão sobre a propriedade. Rousseau afirma, no <i>Emílio</i> (livro I), que a obra não é um livro de política, como alguns julgam pelo título, e sim um tratado de educação.",
            "<b>Importância para a filosofia.</b> A <i>República</i> é considerada um dos textos fundamentais da filosofia política e da teoria da educação. A alegoria da caverna tornou-se uma das imagens mais conhecidas da filosofia, e a ideia do Bem e a doutrina das Formas foram centrais para a tradição platônica.",
            "<b>Proposta ou paradigma?</b> Karl Popper (<i>A Sociedade Aberta e Seus Inimigos</i>, 1945) propôs uma leitura influente e controversa, segundo a qual a cidade ideal teria caráter totalitário, por causa do controle da educação, da censura da poesia e da “nobre mentira”; muitos intérpretes a contestam. Julia Annas (1981), entre outros, sustenta que o projeto político serve sobretudo para esclarecer a justiça na alma. Um ponto de apoio textual possível para essa leitura é a passagem em que Sócrates fala de um modelo “no céu” para quem queira ordenar a si mesmo (IX, 592b). Leo Strauss e seus seguidores veem na obra um texto irônico, cujo sentido político não se esgota nas teses explícitas, leitura contestada.",
            "<b>O argumento da justiça.</b> Discute-se se Platão mostra que a justiça entendida como harmonia da alma implica agir justamente no sentido comum, como não roubar ou trair. A objeção, associada a David Sachs (1963), é um problema clássico dos intérpretes.",
            "<b>Mulheres e hierarquia.</b> O Livro V admite mulheres entre os guardiões, o que alguns leitores consideram surpreendente para a época; outros observam que a proposta serve à finalidade da cidade, e não a uma defesa de igualdade em sentido moderno. Também se criticam a rígida divisão em classes e o lugar dos trabalhadores."
          ]
        }
      ],
      referencias: [
        "Platão. <i>República</i>. Edição do texto grego: Burnet, J. (org.), <i>Platonis Opera</i>, vol. IV. Oxford Classical Texts, 1902; Slings, S. R. (org.), <i>Platonis Rempublicam</i>. Oxford Classical Texts, 2003. Passagens indicadas pela numeração de Stephanus.",
        "Aristóteles. <i>Política</i>, II.1–5. Cícero. <i>Da República</i>. Rousseau, J.-J. <i>Emílio</i>, livro I. More, T. <i>Utopia</i> (1516).",
        "Annas, J. <i>An Introduction to Plato’s Republic</i>. Oxford University Press, 1981.",
        "Ferrari, G. R. F. (org.). <i>The Cambridge Companion to Plato’s Republic</i>. Cambridge University Press, 2007.",
        "Reeve, C. D. C. <i>Philosopher-Kings: The Argument of Plato’s Republic</i>. Princeton University Press, 1988.",
        "Schofield, M. <i>Plato: Political Philosophy</i>. Oxford University Press, 2006.",
        "White, N. <i>A Companion to Plato’s Republic</i>. Hackett, 1979.",
        "Popper, K. <i>The Open Society and Its Enemies</i>, vol. 1, 1945. Strauss, L. <i>The City and Man</i>. Rand McNally, 1964. Sachs, D. “A Fallacy in Plato’s Republic”. <i>Philosophical Review</i> 72, 1963.",
        "Kraut, R. “Plato”. Em: <i>Stanford Encyclopedia of Philosophy</i> (verbete; consultar a edição vigente)."
      ],
      relacionados: ["filosofo:platao", "escola:platonismo"]
    },
    {
      slug: "meditacoes",
      nome: "Meditações",
      autor: "Marco Aurélio",
      data: "c. 170–180",
      resumo: "Anotações pessoais de Marco Aurélio, escritas em grego durante as campanhas militares, nas quais o imperador exercita ideias estoicas sobre o que depende de nós, o dever e a morte.",
      metadados: [
        { rotulo: "Título original", valor: "<i>Ta eis heauton</i> (Τὰ εἰς ἑαυτόν), “para si mesmo”, título tradicionalmente atestado, mas sem certeza de que tenha sido escolhido pelo próprio Marco Aurélio. “Meditações” é um nome tradicional e posterior." },
        { rotulo: "Autor", valor: "Marco Aurélio (121–180), imperador romano de 161 a 180" },
        { rotulo: "Data", valor: "Composição: c. 170–180, em grande parte durante as campanhas militares (a cronologia de composição dos livros é incerta). Circulação: poucos testemunhos antigos e bizantinos. Primeira edição impressa: 1559 (algumas referências indicam 1558–1559)." },
        { rotulo: "Período filosófico", valor: "Filosofia antiga (época imperial romana; estoicismo romano)" },
        { rotulo: "Gênero", valor: "Anotações pessoais em grego, em doze livros; não é um tratado sistemático" }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "As <i>Meditações</i> são anotações pessoais em grego atribuídas a Marco Aurélio (121–180), imperador romano de 161 a 180. O título grego, <i>Ta eis heauton</i> (“para si mesmo”), é tradicionalmente atestado, mas não há certeza de que tenha sido escolhido pelo próprio Marco Aurélio; “Meditações” é um nome mais tardio.",
            "O reinado de Marco Aurélio foi marcado por crises: a guerra contra os partos (161–166), a peste que se espalhou pelo Império a partir de 165, as guerras do Danúbio contra povos germânicos, como marcomanos e quados (a partir de 166), e a revolta do general Avídio Cássio (175). Ele passou grande parte do reinado em campanha. Indicações transmitidas nos manuscritos associam o Livro II à campanha entre os quados, junto ao rio Gran, e o Livro III a Carnunto, no Danúbio, mas sua autoridade é discutida.",
            "No plano intelectual, Marco pertence ao estoicismo romano (ver <a href='../escolas/estoicismo.html'>Estoicismo</a>), voltado sobretudo à ética prática. Teve mestres de retórica, como Frontão, e de filosofia, e foi Júnio Rústico quem o apresentou aos ensinamentos de Epicteto (I.7). O Livro I é uma lista de agradecimentos a familiares, mestres e deuses e mostra quem formou seu caráter.",
            "Não há indício claro de que o texto tenha sido escrito para ser lido por outros: o autor se dirige a si mesmo, com exortações, repetições e citações. A ordem em que os livros foram escritos é incerta, e o texto, transmitido por poucos manuscritos, tem passagens duvidosas. Por isso as <i>Meditações</i> não são um tratado sistemático convencional, e sim um conjunto de reflexões pessoais, provavelmente escritas em períodos distintos."
          ]
        },
        {
          id: "temas",
          titulo: "Temas e argumentos centrais",
          paragrafos: [
            "<b>Como ler.</b> Como o texto não desenvolve argumentos em sequência, os temas reaparecem em formulações variadas, e o que se segue é uma síntese organizada por quem lê, e não a estrutura do livro. Dos doze livros, o primeiro reúne agradecimentos, e os demais não seguem ordem temática evidente. Pierre Hadot propôs ler a obra como exercícios espirituais, voltados ao juízo, à ação e ao desejo, e essa é uma leitura influente, mas uma entre outras."
          ],
          itens: [
            { termo: "O que depende de nós", texto: "Dependem de nós os juízos, os impulsos e os desejos; não dependem o corpo, a saúde, a fama e as ações alheias. A distinção vem de Epicteto (<i>Encheirídio</i> 1), que Marco aplica. Para ele, o que nos perturba é o juízo que fazemos das coisas, e é possível apagá-lo (VIII.47); a mente que não se deixa dominar é uma cidadela interior (VIII.48)." },
            { termo: "Impressão, assentimento e descrição simples", texto: "O exercício central é examinar as impressões antes de lhes dar assentimento. Uma técnica é descrever as coisas em termos simples: a carne assada é um animal morto, o manto de púrpura é lã tingida com sangue de molusco (VI.13). A ética estoica não se reduz à repressão emocional: trata-se de examinar os juízos associados às experiências emocionais e de procurar evitar as paixões irracionais, isto é, as que nascem de juízos falsos, como “isto é terrível”." },
            { termo: "Natureza, logos e hipóteses sobre o cosmos", texto: "Seguindo os estoicos, Marco vê o universo como um todo ordenado pela razão (<i>logos</i>), da qual o ser humano participa. Em vários trechos, porém, considera duas possibilidades cosmológicas, um cosmos providencial ou átomos em movimento (IV.3, VI.10), e conclui que, em ambos os casos, é preciso agir bem. Essas passagens são possibilidades consideradas no texto, e não uma exposição sistemática de física; por isso as <i>Meditações</i> não apresentam uma física fechada." },
            { termo: "Dever social e comunidade racional", texto: "Somos feitos para cooperar, como as mãos ou os pés (II.1), e o que não beneficia a colmeia não beneficia a abelha (VI.54). Ao acordar, Marco lembra a si mesmo que se levanta para o trabalho de um ser humano (V.1). Diz também que não se deve esperar a República de Platão (IX.29): trata-se de agir com as pessoas que existem." },
            { termo: "Impermanência e morte", texto: "Tudo muda e se dissolve: corpos, impérios, fama (IV.43, IV.48). A morte é um processo natural. O tema serve para dar peso ao presente, o único tempo que temos (II.14), e para reduzir a importância da vaidade, e não para alimentar o desespero." },
            { termo: "A visão do alto", texto: "Exercício de imaginar a Terra e as ações humanas observadas de cima, para reduzir o peso dos conflitos e da vaidade (IX.30, XII.24)." }
          ]
        },
        {
          id: "importancia",
          titulo: "Importância histórica",
          paragrafos: [
            "<b>Transmissão e recepção.</b> Há poucos testemunhos antigos e bizantinos da obra, e o texto chegou por poucos manuscritos medievais. A primeira edição impressa apareceu em 1559, em Zurique, embora algumas referências indiquem 1558–1559. Desde então, as <i>Meditações</i> foram admiradas por leitores como Frederico II da Prússia, e Matthew Arnold escreveu sobre Marco Aurélio em 1863. No século XX, Pierre Hadot a revalorizou como prática filosófica, e hoje é uma das obras estoicas mais lidas.",
            "<b>Importância para a história da filosofia.</b> É um dos poucos textos completos do estoicismo romano, ao lado das obras de Sêneca e das lições de Epicteto registradas por Arriano. Não traz doutrina nova: mostra como um estoico do século II aplicava ideias aprendidas e é testemunho valioso da prática da escola (ver <a href='../escolas/estoicismo.html'>Estoicismo</a>).",
            "<b>Debates.</b> Discute-se se Marco segue o estoicismo ortodoxo ou se é mais pessoal e eclético: ele pouco trata de lógica, considera hipóteses alternativas sobre o cosmos e expressa mais exercício e luta interior do que doutrina. R. B. Rutherford e Hadot oferecem leituras diferentes, o primeiro em seu contexto literário e filosófico, o segundo como exercícios espirituais. Críticos veem no ideal estoico uma frieza que sufocaria afetos, e intérpretes respondem que o alvo é o juízo falso, e não os afetos.",
            "<b>O filósofo-imperador.</b> A distância entre o ideal e a prática é debatida. Durante seu reinado ocorreram perseguições a cristãos, como a de Lyon, em 177. O episódio envolveu decisões de autoridades locais, e os historiadores discutem o papel do imperador, de modo que não se deve atribuir a Marco Aurélio, sem mais, a responsabilidade pessoal por elas. Ele também associou Cômodo ao poder, cujo governo foi muito criticado. Biógrafos como Anthony Birley o descrevem como governante dedicado ao dever em circunstâncias difíceis, e lembram que as fontes sobre seu reinado, como a <i>História Augusta</i>, são problemáticas. A popularidade atual da obra é também criticada por reduzi-la a lemas motivacionais."
          ]
        }
      ],
      referencias: [
        "Marco Aurélio. <i>Meditações</i> (<i>Ta eis heauton</i>). Edição do texto grego: Dalfen, J. (org.), Teubner, 1987. Tradução inglesa: Hard, R., com introdução de C. Gill. Oxford University Press, 2011.",
        "Epicteto. <i>Encheirídio</i> e <i>Discursos</i> (registrados por Arriano).",
        "Hadot, P. <i>The Inner Citadel: The Meditations of Marcus Aurelius</i>. Harvard University Press, 1998 (original francês, 1992).",
        "Rutherford, R. B. <i>The Meditations of Marcus Aurelius: A Study</i>. Oxford University Press, 1989.",
        "Birley, A. <i>Marcus Aurelius: A Biography</i>. Routledge, 1987.",
        "Long, A. A. <i>Epictetus: A Stoic and Socratic Guide to Life</i>. Oxford University Press, 2002.",
        "Sellars, J. <i>Stoicism</i>. Acumen, 2006.",
        "Baltzly, D. “Stoicism”. Em: <i>Stanford Encyclopedia of Philosophy</i> (verbete; consultar a edição vigente)."
      ],
      relacionados: ["escola:estoicismo"]
    },
    {
      slug: "critica-da-razao-pura",
      nome: "Crítica da Razão Pura",
      autor: "Immanuel Kant",
      data: "1781 (2ª ed., 1787)",
      resumo: "Obra central de Kant, que investiga as condições e os limites do conhecimento e propõe o idealismo transcendental como resposta a racionalistas e empiristas.",
      metadados: [
        { rotulo: "Título original", valor: "<i>Kritik der reinen Vernunft</i>" },
        { rotulo: "Autor", valor: "Immanuel Kant (1724–1804)" },
        { rotulo: "Data", valor: "Primeira edição (A): 1781, em Riga. Segunda edição (B): 1787, reelaborada. Composição: após um período de poucas publicações (1770–1781), a chamada “década silenciosa”, que não significa ausência de atividade intelectual. As citações costumam indicar a paginação das duas edições (A/B)." },
        { rotulo: "Período filosófico", valor: "Filosofia moderna (Iluminismo alemão)" },
        { rotulo: "Gênero", valor: "Tratado filosófico sistemático, de crítica da razão" }
      ],
      secoes: [
        {
          id: "contexto",
          titulo: "Contexto histórico",
          paragrafos: [
            "A <i>Crítica da Razão Pura</i> é a obra central de Immanuel Kant (1724–1804), professor em Königsberg, na Prússia. Foi publicada em Riga, em 1781 (edição A), e reelaborada em 1787 (edição B), com novo prefácio e mudanças em passagens importantes, como a dedução transcendental. Por isso as citações indicam as duas paginações.",
            "Kant formou-se no ambiente do racionalismo escolar alemão, ligado a Leibniz e a Christian Wolff, e na ciência de Newton. Tornou-se professor de lógica e metafísica em 1770, com uma dissertação latina em que já aparecem ideias sobre o espaço e o tempo como formas da sensibilidade. Entre 1770 e 1781 publicou pouco, período conhecido como “década silenciosa”, o que não significa ausência de atividade intelectual: ele seguiu ensinando e elaborando as ideias da obra. Nos <i>Prolegômenos</i> (1783), Kant relata que a leitura de Hume o despertou do “sono dogmático”, mas a origem da filosofia crítica não se reduz a Hume: pesaram também a formação racionalista e a ciência newtoniana. Segundo ele próprio, em carta de 1783, a obra resultou de cerca de doze anos de reflexão e foi concluída em poucos meses.",
            "O contexto intelectual é o do Iluminismo alemão (ver <a href='../correntes/iluminismo.html'>Iluminismo</a>) e de uma disputa entre duas orientações: o racionalismo dogmático, que pretendia conhecer Deus, a alma e o mundo por conceitos puros (ver <a href='../correntes/racionalismo.html'>Racionalismo</a>), e o empirismo de Locke e de Hume, que restringia o conhecimento à experiência (ver <a href='../correntes/empirismo.html'>Empirismo</a>). Kant descreve a metafísica, no Prefácio da primeira edição, como um campo de batalha de disputas intermináveis, em contraste com o progresso da matemática e da física."
          ]
        },
        {
          id: "temas",
          titulo: "Temas e argumentos centrais",
          paragrafos: [
            "<b>O problema.</b> Kant pergunta se a metafísica é possível como ciência e reformula a questão: como são possíveis juízos sintéticos a priori? (B19). Um juízo é a priori se independe da experiência e sintético se o predicado acrescenta algo ao sujeito. Para Kant, a matemática (como 7 + 5 = 12) e princípios da física, como o da causalidade, desenvolvido por Kant na Segunda Analogia da Experiência (toda alteração ocorre segundo a lei da ligação de causa e efeito), são sintéticos a priori: ampliam o conhecimento e valem necessariamente.",
            "<b>A mudança de perspectiva.</b> Em vez de supor que o conhecimento se regula pelos objetos, Kant propõe que os objetos, ao serem conhecidos, se regulam pelas formas de nossa capacidade de conhecer (Prefácio da segunda edição, B xvi). Assim, podemos saber a priori das coisas o que nós mesmos pomos nelas. Kant compara essa mudança ao procedimento de Copérnico, e “revolução copernicana” é a denominação consolidada para ela na tradição de leitura, e não o nome de uma seção técnica da obra.",
            "<b>Alcance e limites.</b> O resultado é duplo: o conhecimento é possível e seguro dentro dos limites da experiência possível, mas a razão pura não pode, por si só, conhecer o que está além dela. Em particular, Kant nega que Deus, a liberdade e a imortalidade da alma sejam objetos de conhecimento teórico pela razão especulativa. Ele diz que foi preciso limitar o saber para dar lugar à fé (B xxx), e essas ideias passam a ter outra função em sua filosofia prática, como postulados da razão prática (desenvolvidos na <i>Crítica da Razão Prática</i>, 1788).",
            "<b>Organização.</b> Depois dos prefácios e da introdução, a obra divide-se em duas grandes partes. A Doutrina Transcendental dos Elementos contém a Estética Transcendental (sobre o espaço e o tempo) e a Lógica Transcendental, que se divide em Analítica (conceitos e princípios do entendimento) e Dialética (as ilusões da razão pura). A Doutrina Transcendental do Método trata da disciplina, do cânone, da arquitetônica e da história da razão pura."
          ],
          itens: [
            { termo: "Sensibilidade e entendimento", texto: "Conhecer exige duas faculdades: a sensibilidade, que recebe dados sob as formas puras do espaço e do tempo, e o entendimento, que os organiza por conceitos puros, as categorias, como substância e causalidade. Pensamentos sem conteúdo são vazios, e intuições sem conceitos são cegas (A51/B75)." },
            { termo: "Espaço e tempo", texto: "Na Estética Transcendental, Kant sustenta que espaço e tempo não são propriedades das coisas em si, mas formas de nossa sensibilidade." },
            { termo: "Dedução transcendental", texto: "Argumento de que as categorias são condições da experiência: só por elas nossas representações podem pertencer a uma única consciência, a unidade do “eu penso” (B, § 16). É o trecho mais difícil da obra e um dos mais discutidos." },
            { termo: "Fenômeno e coisa em si", texto: "Conhecemos as coisas como nos aparecem (fenômenos), e não como são em si. A coisa em si pode ser pensada, mas não conhecida. A doutrina chama-se idealismo transcendental, que Kant distingue do idealismo de Berkeley na Refutação do Idealismo, acrescentada na segunda edição. Como essa distinção deve ser entendida é objeto de interpretações acadêmicas distintas: para uns, trata-se de dois mundos de objetos; para outros, de duas maneiras de considerar os mesmos objetos." },
            { termo: "Ilusão transcendental e antinomias", texto: "Quando a razão tenta ir além da experiência, cai em ilusões inevitáveis. Na Dialética, Kant analisa os paralogismos sobre a alma, as antinomias sobre o mundo (por exemplo, se o mundo tem ou não começo no tempo) e o ideal da razão pura, que inclui a crítica das provas da existência de Deus, entre elas o argumento ontológico, com a tese de que a existência não é um predicado real (A598/B626)." },
            { termo: "Uso regulativo das ideias", texto: "As ideias da razão (alma, mundo, Deus) não dão conhecimento de objetos, mas têm uso regulativo: orientam a investigação, ao pedir unidade e sistematicidade (Apêndice à Dialética Transcendental). Esse uso regulativo não transforma as ideias em objetos de conhecimento." }
          ]
        },
        {
          id: "importancia",
          titulo: "Importância histórica",
          paragrafos: [
            "<b>Recepção inicial.</b> A recepção foi difícil: a obra era longa e árida, e a primeira resenha importante, publicada em Göttingen em 1782 (de Garve, reelaborada por Feder), associou-a ao idealismo de Berkeley. Kant respondeu nos <i>Prolegômenos</i> (1783), uma exposição mais curta, e reelaborou o texto na segunda edição (1787). As <i>Cartas sobre a Filosofia Kantiana</i>, de Karl Leonhard Reinhold (1786–1787), ajudaram a difundi-la.",
            "<b>Influência.</b> A obra foi o ponto de partida do idealismo alemão (Fichte, Schelling e Hegel), que procurou superar a coisa em si, e influenciou Schopenhauer e o neokantismo do século XIX. No século XX, discussões sobre o conhecimento a priori, a estrutura da experiência e a filosofia da ciência retomaram suas teses, como em Strawson (<i>The Bounds of Sense</i>, 1966). Ela redefiniu o debate entre racionalismo e empirismo, ao reter elementos de ambos e rejeitar o dogmatismo e o ceticismo.",
            "<b>Iluminismo.</b> Kant descreve a obra como um tribunal em que a razão examina suas próprias pretensões, e chama sua época de época da crítica (Prefácio A). Esse projeto liga a obra ao ideal iluminista de exame crítico da autoridade e do dogmatismo, que ele resumiria em 1784 no lema <i>sapere aude</i> (ver <a href='../correntes/iluminismo.html'>Iluminismo</a>).",
            "<b>Dois mundos ou dois aspectos?</b> Os intérpretes discutem se a distinção entre fenômeno e coisa em si separa dois mundos de objetos ou duas maneiras de considerar os mesmos objetos, como defende Henry Allison. Jacobi (1787) observou que, sem a coisa em si, não se entra no sistema kantiano e, com ela, não se permanece nele; Fichte e Hegel procuraram superar essa dificuldade.",
            "<b>Espaço e geometria.</b> O surgimento das geometrias não euclidianas e da teoria da relatividade colocou desafios às interpretações kantianas do espaço e do tempo, em especial à ideia de que o espaço euclidiano seja forma a priori de nossa intuição. Os intérpretes discutem se e como a posição de Kant pode ser reformulada, e não se pode dizer que esses desenvolvimentos simplesmente a refutaram.",
            "<b>As duas edições.</b> Estudiosos discutem como se relacionam a primeira e a segunda edições, em particular a dedução transcendental, que Kant reescreveu, e se a segunda muda a doutrina ou apenas a exposição; o debate não está encerrado."
          ]
        }
      ],
      referencias: [
        "Kant, I. <i>Kritik der reinen Vernunft</i> (1781; 2ª ed., 1787). Edição de referência: <i>Kants gesammelte Schriften</i>, Academia de Berlim, vols. III (2ª ed.) e IV (1ª ed.). Tradução inglesa: Guyer, P.; Wood, A. W. (orgs. e trads.), <i>Critique of Pure Reason</i>. Cambridge University Press, 1998.",
        "Kant, I. <i>Prolegomena zu einer jeden künftigen Metaphysik</i> (1783). Reinhold, K. L. <i>Briefe über die Kantische Philosophie</i> (1786–1787). Jacobi, F. H. <i>David Hume über den Glauben</i> (1787).",
        "Allison, H. <i>Kant’s Transcendental Idealism</i>. Yale University Press, 1983 (ed. rev. 2004).",
        "Guyer, P. <i>Kant and the Claims of Knowledge</i>. Cambridge University Press, 1987.",
        "Guyer, P. (org.). <i>The Cambridge Companion to Kant’s Critique of Pure Reason</i>. Cambridge University Press, 2010.",
        "Strawson, P. F. <i>The Bounds of Sense</i>. Methuen, 1966.",
        "Kuehn, M. <i>Kant: A Biography</i>. Cambridge University Press, 2001.",
        "Rohlf, M. “Immanuel Kant”. Em: <i>Stanford Encyclopedia of Philosophy</i> (verbete; consultar a edição vigente)."
      ],
      relacionados: ["corrente:racionalismo", "corrente:empirismo", "corrente:iluminismo"]
    }
  ];
})((window.PalasAtena = window.PalasAtena || {}));
