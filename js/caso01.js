/* CASO 01 · O RELOJOEIRO DE CAMPDEN HILL (original, ambientado em Londres, 1889).
   Sherlock Holmes e Dr. Watson são personagens de domínio público; tudo o mais é inventado.
   ATENÇÃO: no protótipo o gabarito vai como hash (SHA-256). No servidor ele sai do navegador. */
window.CASO = {
  id: "caso-01",
  numero: 1,
  titulo: "O Relojoeiro de Campden Hill",
  local: "Campden Hill, Kensington · Londres",
  ano: 1889,
  /* história de entrada (páginas, uma por tela) */
  historia: [
    { tit: "A CAIXA", txt: "Você foi detetive durante vinte e dois anos. Aposentou-se há três, com uma pensão que não cobre nem o aluguel.\n\nNesta terça-feira, o carteiro deixou na porta uma caixa de papelão sem remetente. Dentro, embrulhado em jornal velho, um notebook antigo, de bateria inchada e teclas gastas. E um bilhete." },
    { tit: "O BILHETE", txt: "\"Este aparelho guarda o Arquivo Central: casos que foram dados como encerrados e nunca deveriam ter sido.\n\nResolva-os. Cada solução comprovada será paga em honorários. Quanto mais rápido e mais limpo o seu trabalho, maior o pagamento.\n\nNão responda esta carta. Não procure o remetente.\n\n— Fundação Reabertura\"" },
    { tit: "A CONTA", txt: "Você olha a pilha de boletos na mesa. O aluguel vence na sexta: R$ 3.000.\n\nNinguém manda um notebook de presente a um aposentado por simpatia. Mas ninguém recusa um trabalho que paga quando a geladeira está vazia.\n\nVocê aperta o botão de ligar. A tela demora, tosse, e acende em verde." },
    { tit: "ARQUIVO CENTRAL", txt: "BIOS v1.0 ........ OK\nMEMÓRIA ........... OK\nARQUIVO CENTRAL ... 1 CASO DISPONÍVEL\n\nHONORÁRIO BASE POR CASO: R$ 1.500\nDESCONTO POR TEMPO, DICAS E PALPITES ERRADOS\nPISO: R$ 200\n\nPRIMEIRO CASO: Londres, 1889. Encerrado como suicídio.\nUm detetive de nome conhecido escreveu na capa: \"Não me convence.\"" }
  ],
  economia: { base: 1500, porMinuto: 12, piso: 200, aluguel: 3000 },
  abertura: [
    "ARQUIVO CENTRAL · SCOTLAND YARD · TERMINAL 07",
    "",
    "CASO 01 · O RELOJOEIRO DE CAMPDEN HILL",
    "Encerrado em 15/11/1889 como SUICÍDIO.",
    "Reaberto em 09/02/1891 a pedido do Sr. Sherlock Holmes,",
    "que escreveu na capa da pasta apenas: \"Não me convence.\"",
    "",
    "Sir Edmund Vane, 67 anos, armador aposentado e colecionador de",
    "cronômetros, foi achado morto em seu gabinete, a porta trancada",
    "por dentro, uma bala na têmpora e o revólver na mão.",
    "",
    "Sua missão: descobrir QUEM, COMO, POR QUÊ, por onde o culpado SAIU",
    "e qual documento é a PROVA DECISIVA. Quanto mais rápido, melhor.",
    "Cada dica, diligência e palpite errado soma minutos ao seu tempo."
  ],
  /* ---------- documentos ---------- */
  docs: [
    { id: "D01", tipo: "CAPA", titulo: "Capa da pasta (notas de S. Holmes)", data: "09/02/1891",
      texto: "Pasta nº 4471/89 · Vane, Sir E. · Encerrada como suicídio.\n\nNotas a lápis na margem, letra de S. H.:\n\n\"Não me convence.\n1. Ninguém perguntou com que mão o homem escrevia.\n2. Uma chave que gira sozinha do lado de dentro tem sempre um dono do lado de fora.\n3. Rico, saudável e prestes a refazer o testamento: por que se mataria na véspera?\nWatson, as respostas estão nos papéis. E, como de hábito, naquilo que os papéis não dizem.\"" },
    { id: "D02", tipo: "RELATÓRIO", titulo: "Relatório do Inspetor Lestrade", data: "13/11/1889",
      texto: "SCOTLAND YARD · Divisão B · Relatório nº 4471\nInspetor: G. Lestrade\n\nLocal: Vane House, Campden Hill, Kensington. Gabinete do 1º andar.\n\nO mordomo, Sr. Hodges, deu pela falta do patrão às 07h10 de quarta-feira, 13 de novembro. A porta do gabinete estava TRANCADA POR DENTRO, com a chave na fechadura. Foi arrombada por Hodges e um lacaio. A janela estava fechada e travada.\n\nSir Edmund jazia junto à escrivaninha. Um único tiro na têmpora direita. Um revólver Webley, de sua propriedade, na mão direita; uma câmara disparada. Sem bilhete.\n\nO mordomo diz ter ouvido um estampido por volta das 23h40 e julgado vir da rua.\n\nA porta da frente estava trancada e com a corrente, como Hodges a deixara às 22h. A porta de serviço dos fundos foi achada DESTRANCADA pela manhã (atribuído a descuido da criadagem).\n\nCONCLUSÃO: suicídio. Sir Edmund andava ansioso e brigou com o sobrinho na noite anterior. Nada mais a investigar.\n\n— G. Lestrade" },
    { id: "D03", tipo: "LAUDO", titulo: "Laudo médico (Dr. Pelham)", data: "13/11/1889",
      texto: "Exame do corpo de Sir Edmund Vane, 67 anos.\n\nFerimento de entrada na têmpora direita, com tatuagem de pólvora ao redor: tiro à queima-roupa. Sem orifício de saída; projétil alojado. Morte instantânea.\n\nMão direita: limpa. Não encontrei fuligem nem pólvora (julgo ter sido a limpeza do corpo).\nMão esquerda: dedos indicador e polegar manchados de tinta azul-preta.\n\nRigidez e temperatura compatíveis com morte entre 23h e 01h.\nNão há sinais de luta, nem de veneno aparente.\n\n— Dr. R. Pelham" },
    { id: "D04", tipo: "INQUÉRITO", titulo: "Resumo do inquérito do legista", data: "15/11/1889",
      texto: "Inquérito sobre a morte de Sir Edmund Vane, realizado em Kensington.\n\nO júri ouviu o mordomo, o médico e o inspetor. Considerou o gabinete trancado por dentro, a arma do próprio falecido e o estado de espírito do morto (ansioso, em discussão com o herdeiro).\n\nVEREDICTO: suicídio durante perturbação mental. Arquivar." },
    { id: "D05", tipo: "LIVRO", titulo: "Caderno de entradas e saídas da casa", data: "12/11/1889",
      texto: "Caderno mantido pelo Sr. Hodges, mordomo.\n\nTerça-feira, 12 de novembro\n09:00  Sr. Silas Brandt (avaliador) trouxe papel ao patrão e saiu 09:40.\n17:00  Sr. T. Ridley (relojoeiro) chegou para dar corda e limpar os mecanismos, como todas as terças.\n19:10  Sr. Ridley saiu. Patrão ordenou NÃO SER INCOMODADO até a manhã.\n19:30  Srta. Orme (secretária) saiu para o trem.\n21:00  Voz alta no gabinete: patrão e Sr. Charles.\n21:30  Sr. Charles saiu.\n22:00  Frente trancada e encadeada por mim.\n23:40  Estampido. Julguei ser carroça na rua.\n\nQuarta, 13:  07:10, patrão achado morto." },
    { id: "D06", tipo: "DIÁRIO", titulo: "Diário de Sir Edmund (terça, 12/11)", data: "12/11/1889",
      texto: "Terça, 12 de novembro. Chuva fina.\n\nBrandt voltou esta manhã com o veredicto que eu temia. Das catorze peças da coleção, TRÊS não são o que parecem. Boas cópias, de mão firme. Quem as fez conhece movimentos como eu conheço meu nome.\n\nSó duas pessoas põem as mãos nas vitrines: eu, e o homem que limpa os mecanismos. Não suspeito de mim. Falarei com ele esta noite, quando acabar o serviço, e lhe darei até sexta para devolver o que for devolvível. Não quero escândalo; quero meus relógios.\n\nO rapaz (Charles) virá pedir dinheiro outra vez. Direi não. Nova redação do testamento: a coleção irá ao Museu. Helen já copiou o rascunho." },
    { id: "D07", tipo: "FATURA", titulo: "Fatura do alfaiate Morley & Cia.", data: "03/09/1889",
      texto: "Morley & Cia., alfaiates, Savile Row.\nCliente: Sir E. Vane.\n\n1 casaco de lã escura, medidas conforme ficha anterior.\nObservações da oficina: manga esquerda com reforço no punho, pois o cliente é CANHOTO e a apoia sobre o papel ao escrever. Bolso interno do lado DIREITO, que é o lado menos usado.\n\nTotal: 7 libras e 10 xelins." },
    { id: "D08", tipo: "CARTA", titulo: "Carta de Sir Edmund a S. Brandt", data: "05/11/1889",
      texto: "Prezado Sr. Brandt,\n\nPeço que avalie com a maior discrição a coleção de catorze cronômetros e relógios de bolso, inclusive o estado dos movimentos. Tenho razões, que não escrevo, para desejar um parecer independente.\n\nPeço que venha com a lista em mãos e fale somente comigo.\n\nSeu,\nEdmund Vane\n(ditada à Srta. Orme)" },
    { id: "D09", tipo: "PAPÉIS", titulo: "Papéis de Charles Vane (banco e clube)", data: "11/1889",
      texto: "EXTRATO · Banco Coutts, conta de Sr. Charles Vane: saldo negativo de 2.300 libras, dívidas de jogo.\n\nDECLARAÇÃO · Clube Meridian, Pall Mall:\n\"Certifico que o Sr. Charles Vane entrou às 22h10 de 12/11 e permaneceu na sala de jogo até as 02h, em companhia de cinco sócios.\"\n— J. Hart, porteiro." },
    { id: "D10", tipo: "RASCUNHO", titulo: "Rascunho do novo testamento (não assinado)", data: "11/1889",
      texto: "RASCUNHO, letra da Srta. Orme, sem assinatura nem testemunhas.\n\nO Sr. Charles Vane deixa de ser herdeiro universal. A coleção de relógios irá ao Museu Britânico; o restante, dividido em três partes iguais: sobrinho, criadagem e asilo de marinheiros.\n\nObs. à margem, a lápis: \"A discutir na sexta.\"" },
    /* --- liberados por diligência --- */
    { id: "D11", tipo: "LAUDO", titulo: "Laudo do chaveiro (Sr. Brand)", data: "10/02/1891", oculto: true,
      texto: "Examinei a chave do gabinete de Sir Edmund Vane.\n\nA haste da chave projeta cerca de dois milímetros pelo lado de fora da fechadura. Na ponta, riscos finos e paralelos, com brilho de latão recente: o desgaste de uma PINÇA FINA, dessas que seguram e giram uma chave por fora.\n\nNo mesmo ponto, resíduo de um óleo claro e fino, do tipo usado em mecanismos de relógio. Não é óleo de lampião, nem graxa de dobradiça (que é escura e grossa).\n\nA chave foi girada de fora para dentro por quem trazia esse óleo nos dedos ou na ferramenta.\n\n— J. Brand, chaveiro" },
    { id: "D12", tipo: "INVENTÁRIO", titulo: "Parecer do avaliador (S. Brandt)", data: "12/11/1889", oculto: true,
      texto: "Parecer sobre a coleção de relógios de Sir Edmund Vane (14 peças).\n\nTRÊS peças não são autênticas: o cronômetro de marinha nº 4 (Arnold), o nº 9 (Earnshaw) e o nº 11 (Mudge). São cópias de execução excelente, de movimento recente, montadas em caixas e mostradores originais. Os originais foram retirados.\n\nO trabalho exige oficina e prática de relojoaria fina. Não é obra de amador.\n\nFalei apenas com Sir Edmund, como pediu.\n\n— S. Brandt, avaliador" },
    { id: "D13", tipo: "LIVRO", titulo: "Livro da casa de penhores (Clerkenwell)", data: "10/1889", oculto: true,
      texto: "Casa de penhores J. Moss & Filho, Clerkenwell.\n\n02/10  1 cronômetro de marinha, mov. Earnshaw ... 85 libras ... T. Ridley, St John Street 41.\n09/10  1 cronômetro de marinha, mov. Arnold ... 120 libras ... T. Ridley, St John Street 41.\n17/10  1 cronômetro de marinha, mov. Mudge ... 140 libras ... T. Ridley, St John Street 41.\n\nNota do balconista: \"Homem ruivo, de bigode, conhece o ofício; não regateou.\"" },
    { id: "D14", tipo: "DEPOIMENTO", titulo: "Depoimento do cocheiro Jenkins", data: "11/02/1891", oculto: true,
      texto: "Eu, Samuel Jenkins, cocheiro de praça nº 3318, digo:\n\nNa noite de 12 para 13 de novembro de 1889, às 00h10 ou pouco depois, peguei um homem na Kensington Church Street, não longe do portão do jardim dos fundos de Campden Hill. Bigode ruivo, chapéu-coco, uma maleta de couro comprida que tilintava a cada solavanco.\n\nPediu para ir a Farringdon. Não falou, pagou meia coroa. As mãos cheiravam a óleo fino, desses de relojoeiro. Lembro porque o cavalo estranhou o cheiro.\n\nNunca me perguntaram nada, até hoje." },
    { id: "D15", tipo: "PLANTA", titulo: "Planta de Vane House (1º andar e térreo)", data: "02/1891", oculto: true,
      texto: "  1º ANDAR                          TÉRREO\n\n  [ESCADA DE SERVIÇO]--corredor--[GABINETE]      [COPA]--[COZINHA]--(PORTA DOS FUNDOS)--jardim\n          |           |         janela p/ jardim      |\n          |      [ESCADA PRINCIPAL]                  [HALL]--(PORTA DA FRENTE, trancada e encadeada)\n          v\n   desce à passagem da cozinha\n\nO gabinete tem UMA porta, que dá para o corredor, e uma janela, travada por dentro e quatro metros acima do jardim.\nAs duas escadas ficam em extremos opostos do corredor. A escada de serviço desce direto à passagem da cozinha, perto da porta dos fundos.\nA chave reserva do gabinete fica no quadro de chaves da copa do mordomo." }
  ],
  /* ---------- pessoas ---------- */
  pessoas: [
    { id: "hodges", nome: "Sr. Hodges", papel: "mordomo", ret: { cabelo: "ralo", barba: "costeletas", chapeu: 0, oculos: 0, colarinho: 1 },
      perguntas: [
        { q: "O que o senhor ouviu na noite de terça?", a: "Um estampido, mais ou menos às onze e quarenta. Achei que era carroça na rua. O patrão tinha mandado não ser incomodado, então não bati. Foi o que contei ao inspetor." },
        { q: "Quem tinha chave do gabinete?", a: "Só o patrão. A reserva fica no quadro de chaves da minha copa. Verifiquei na manhã seguinte: estava no gancho, sem ninguém ter mexido." },
        { q: "Quem cuida da coleção de relógios?", a: "Tem uma regra: só o patrão e o Sr. Ridley mexem nas vitrines. O Sr. Ridley vem toda terça dar corda e limpar os mecanismos, desde 1881. Tem chave das vitrines." },
        { q: "As portas da casa estavam trancadas?", a: "A da frente, por mim, às dez: trancada e com corrente, e assim a achei de manhã. Os fundos são com a cozinha. Foi achada destrancada, sim." },
        { q: "(Apresentar o caderno de entradas)", req: { doc: "D05" }, a: "...Confesso, senhor. Depois das dez e meia tomei um cálice de porto a mais na copa e adormeci na poltrona. Por isso não fui ver o gabinete. Peço discrição." }
      ] },
    { id: "charles", nome: "Charles Vane", papel: "sobrinho e herdeiro", ret: { cabelo: "cheio", barba: "bigode", chapeu: 0, oculos: 0, colarinho: 1 },
      perguntas: [
        { q: "O senhor brigou com seu tio?", a: "Brigamos, sim, às nove. Dinheiro, como sempre. Disse coisas que não devia. Saí às nove e meia e fui direto para o clube." },
        { q: "Onde esteve depois das 22h?", a: "No Clube Meridian, com meia dúzia de sócios, até as duas. Perguntem ao porteiro." },
        { q: "Seu tio escrevia com qual mão?", a: "A esquerda, sempre. Vivia com a manga suja de tinta. Mas por que pergunta isso?" },
        { q: "O senhor sabia do novo testamento?", a: "Helen me contou por alto. Me tiraria a parte maior, imagino. Mas eu não tocaria num fio de cabelo do velho." },
        { q: "(Apresentar os papéis do banco e do clube)", req: { doc: "D09" }, a: "Duas mil e trezentas libras, sim. Sou um tolo, não um assassino. O porteiro do Meridian jura que eu estava lá." }
      ] },
    { id: "helen", nome: "Helen Orme", papel: "secretária", ret: { cabelo: "coque", barba: 0, chapeu: 0, oculos: 1, colarinho: 1 },
      perguntas: [
        { q: "Quando a senhorita deixou a casa na terça?", a: "Às sete e meia, para o trem das sete e quarenta e dois. Ainda copiei o rascunho do testamento naquela tarde." },
        { q: "Sir Edmund parecia desesperado?", a: "De modo algum. Preocupado com \"uma conta a acertar\", mas disse que resolveria na sexta. Não é quem planeja morrer." },
        { q: "A senhorita sabe de algo sobre a coleção de relógios?", a: "Datilografei a carta a Mr. Brandt, dia 5. O patrão não me disse o resultado. Só comentou: \"quando se tem dois pares de mãos nas vitrines, convém saber de quem são.\"" },
        { q: "Com que mão Sir Edmund escrevia?", a: "Esquerda. A letra dele ficava inclinada para trás, como a de todo canhoto. Eu tinha que alinhar o mata-borrão do outro lado." }
      ] },
    { id: "maisie", nome: "Maisie Dunn", papel: "copeira", ret: { cabelo: "touca", barba: 0, chapeu: 0, oculos: 0, colarinho: 0 },
      perguntas: [
        { q: "A senhorita trancou os fundos na terça?", a: "Passei o ferrolho às dez, sim senhor. E ainda assim de manhã estava aberto, não sei explicar." },
        { q: "Ouviu algo durante a noite?", a: "Não, a cozinha é longe. Fui dormir às onze." },
        { q: "(Apresentar o caderno de entradas)", req: { doc: "D05" }, a: "O caderno diz que o Sr. Ridley saiu às sete e dez... Mas ele bateu na porta dos fundos às dez e trinta e cinco, pedindo as luvas que tinha esquecido na sala dos relógios. Deixei entrar. Subiu pela escada de serviço e desceu uns quinze minutos depois. Eu não rearrumei o ferrolho. Ninguém me perguntou, e tive medo de perder o emprego.", flag: "maisieRidley" }
      ] },
    { id: "ridley", nome: "Thomas Ridley", papel: "relojoeiro", ret: { cabelo: "ruivo", barba: "bigode", chapeu: 1, oculos: 0, colarinho: 1 },
      perguntas: [
        { q: "Onde o senhor esteve na noite de terça?", a: "Saí de Campden Hill às sete e dez, direto para casa, em Clerkenwell. Minha mulher pode confirmar. Passei a noite na oficina." },
        { q: "Há quanto tempo cuida da coleção?", a: "Desde 1881. Sir Edmund confiava em mim como num irmão. Conheço aqueles movimentos como a palma da mão." },
        { q: "O senhor sabe de falsificações na coleção?", a: "Falsificações! Absurdo. Quem diz isso não entende de relógios." },
        { q: "Pode me falar sobre a noite do tiro, depois das dez?", req: { flag: "maisieRidley" }, a: "Ah, isso. Voltei porque esqueci as luvas. Subi, peguei, e saí em dez minutos. Pela porta dos fundos, que a copeira me abriu. Nem passei perto do gabinete. Meia hora depois eu estava em casa." },
        { q: "(Apresentar o parecer do avaliador)", req: { doc: "D12" }, a: "Não sei de quê o senhor está falando. Quem trocou aquilo, trocou... Quem sabe o mordomo? Eu cuido do que é ESTRAGADO, não do que é roubado." },
        { q: "(Apresentar o livro da casa de penhores)", req: { doc: "D13" }, a: "Há muitos Ridley em Londres. E nenhum prova que o nome no livro seja meu. Meu endereço qualquer um copia." },
        { q: "(Apresentar o laudo do chaveiro)", req: { doc: "D11" }, a: "Óleo fino! Todo relojoeiro de Londres usa, e metade dos armários da cidade! Isso não prova nada." }
      ] },
    { id: "pelham", nome: "Dr. Pelham", papel: "médico", ret: { cabelo: "grisalho", barba: "barba", chapeu: 0, oculos: 1, colarinho: 1 },
      perguntas: [
        { q: "Qual a hora da morte?", a: "Entre onze da noite e uma da manhã. Não consigo ser mais exato, nem a medicina de hoje." },
        { q: "A mão direita não tinha pólvora. Isso o incomodou?", a: "Quem segura a arma costuma levar pólvora e fuligem. Atribuí a ausência à lavagem do corpo. Hoje, não tenho tanta certeza: Hodges jura que ninguém lavou o patrão." },
        { q: "Sir Edmund tinha problemas de saúde?", a: "Reumatismo leve e pressão alta. Nada que justificasse o desespero." }
      ] }
  ],
  /* ---------- diligências ---------- */
  diligencias: [
    { id: "L1", titulo: "Levar a chave do gabinete ao chaveiro", custo: 8, libera: "D11" },
    { id: "L2", titulo: "Consultar o avaliador Brandt sobre a coleção", custo: 8, libera: "D12" },
    { id: "L3", titulo: "Vasculhar casas de penhores de Clerkenwell", custo: 10, libera: "D13", req: { doc: "D12" }, dica: "Só vale a pena depois de saber o que sumiu da coleção." },
    { id: "L4", titulo: "Procurar cocheiros que servem Kensington de madrugada", custo: 10, libera: "D14", req: { flag: "maisieRidley" }, dica: "Só vale a pena se alguém deixou a casa tarde da noite." },
    { id: "L5", titulo: "Levantar a planta da casa", custo: 5, libera: "D15" }
  ],
  dicas: [
    { custo: 3, texto: "Compare a mão com que Sir Edmund escrevia com a mão que segurava a arma." },
    { custo: 5, texto: "Uma chave girada por fora deixa marcas. Quem podia fazer isso, e com qual ferramenta? Peça o laudo do chaveiro." },
    { custo: 8, texto: "Quem tinha acesso às vitrines e esteve na casa depois das 22h? O caderno do mordomo omite uma visita. Pergunte à copeira." }
  ],
  /* ---------- acusação ---------- */
  campos: [
    { id: "quem", rotulo: "QUEM matou Sir Edmund?", opcoes: [
      ["charles", "Charles Vane, o sobrinho"], ["helen", "Helen Orme, a secretária"], ["hodges", "Sr. Hodges, o mordomo"],
      ["maisie", "Maisie Dunn, a copeira"], ["ridley", "Thomas Ridley, o relojoeiro"], ["pelham", "Dr. Pelham, o médico"], ["ninguem", "Ninguém: foi suicídio"] ] },
    { id: "como", rotulo: "COMO foi feito?", opcoes: [
      ["tiro-simulado", "Tiro simulando suicídio; porta trancada por fora com uma pinça"],
      ["veneno", "Envenenado antes; o tiro foi só encenação"],
      ["janela", "Atiraram pela janela do gabinete"],
      ["dentro", "O culpado estava dentro do gabinete e saiu pela janela"],
      ["suicidio", "Suicídio verdadeiro, sem terceiros"] ] },
    { id: "porque", rotulo: "POR QUÊ?", opcoes: [
      ["troca", "Esconder a troca de relógios da coleção por cópias"],
      ["heranca", "Impedir o novo testamento que cortava a herança"],
      ["dividas", "Dívidas de jogo"],
      ["chantagem", "Chantagem"],
      ["ciume", "Ciúme"] ] },
    { id: "saida", rotulo: "POR ONDE o culpado saiu?", opcoes: [
      ["servico", "Escada de serviço e porta dos fundos"],
      ["janela", "Janela do gabinete"],
      ["frente", "Porta da frente"],
      ["ficou", "Não saiu: ficou escondido na casa"],
      ["chamine", "Chaminé"] ] },
    { id: "prova", rotulo: "PROVA DECISIVA (documento)?", opcoes: "DOCS" }
  ],
  /* respostas (hash de "caso-01|campo|valor"); "prova" aceita D11 ou D14 */
  gabarito: {
    "quem": [
      "02d651f4ae1b3ece6c313b9a0a21b79c3cffd7a584c059cbbd2af24639ca4de1"
    ],
    "como": [
      "2ef0410e75e81e79dae21cca6b3c7dfafa680dfc4182d7e8ce560e7b2ee1f112"
    ],
    "porque": [
      "3dff36158283ec375e36dd6c5c76ca6318588e27036ac26f094cd9b950fdee21"
    ],
    "saida": [
      "f7cf50a1ecbd04b9b6c21e4451c6c32ca8fb218f5ad8457a95101799ce1c5cd5"
    ],
    "prova": [
      "058171d9ce984bdbbe8609e09284c0bd100617d3fc3cc6526ba2fa2bebf9b679",
      "ab40c6aa40bb2e9afeab3bdf2c5cfb6a8e924226b3668fee256ed56d3cd6ff99"
    ]
  },
  solucao: [
    "SOLUÇÃO",
    "",
    "O assassino foi THOMAS RIDLEY, o relojoeiro.",
    "",
    "Há anos Ridley trocava cronômetros autênticos da coleção por cópias de sua própria fatura e empenhava os originais em Clerkenwell. Na terça, Sir Edmund, que recebera o parecer de Brandt, avisou que falaria com ele e daria até sexta para devolver tudo. Ridley fingiu sair às 19h10, voltou às 22h35 pela porta dos fundos (a copeira abriu para ele) e subiu pela escada de serviço.",
    "",
    "Às 23h40 atirou em Sir Edmund, que era CANHOTO, na têmpora direita, e pôs o revólver na mão direita: por isso não havia pólvora na mão. Trancou a porta do lado de fora girando a chave com uma pinça de relojoeiro, que deixou riscos e óleo fino na haste. Desceu pela escada de serviço e saiu pela porta dos fundos, que ficou destrancada. Às 00h10 tomou o cabriolé de Jenkins, com a maleta de ferramentas, rumo a Farringdon.",
    "",
    "Charles tinha o motivo mais visível (dívidas, testamento), mas estava no Clube Meridian; Helen foi embora às 19h30; o mordomo apenas cochilou. As provas decisivas: o laudo do chaveiro e o depoimento do cocheiro.",
    "",
    "\"Eliminado o impossível, o que resta, por improvável que pareça, é a verdade.\" Bom trabalho, detetive."
  ]
};
