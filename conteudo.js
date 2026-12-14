/* =====================================================================
   CONTEÚDO DO GUIA
   ---------------------------------------------------------------------
   Todo o texto que muda de um apartamento para outro está neste arquivo.

   Tudo que está entre {{chaves duplas}} é DEMONSTRATIVO.
   Para publicar: troque o texto e apague as chaves. Esses trechos são
   os que acendem na página ao tocar em "Destacar o que será substituído".
   Para achar o que falta, procure por {{ neste arquivo.
   ===================================================================== */

const GUIA = {

  nome: "{{Apartamento Sudoeste}}",

  // Opcional: nome do hóspede na saudação. Também funciona pelo link:
  // index.html?hospede=Nome
  hospede: "",

  anfitriao: "{{Nome do anfitrião}}",
  whatsapp: {
    numero: "5561000000000",              // SUBSTITUIR: país + DDD + número, só algarismos
    exibicao: "{{(61) 00000-0000}}",
    mensagem: "Olá! Estou hospedado no apartamento do Sudoeste e gostaria de falar com você."
  },

  boasVindas: "Que bom ter você aqui. Este guia foi preparado para que você chegue com calma, encontre tudo com facilidade e aproveite Brasília no ritmo de quem mora no bairro.",

  /* ---------- 2. Sobre a hospedagem ---------- */
  hospedagem: {
    checkin:  { hora: "{{15h}}", nota: "{{A partir deste horário, o apartamento é seu.}}" },
    checkout: { hora: "{{11h}}", nota: "{{Precisa de mais tempo? Fale conosco na véspera.}}" },

    endereco: {
      linhas: "{{SQSW 000, Bloco X, Apartamento 000}}",
      nota: "Sudoeste, Brasília, DF",
      mapa: "Sudoeste, Brasília, DF"      // SUBSTITUIR pelo endereço completo
    },
    wifi: {
      rede: "{{Nome da rede}}",
      senha: "{{senha-da-rede}}"
    },
    garagem: {
      vaga: "{{Vaga 00, subsolo}}",
      nota: "{{Entrada pela lateral do bloco. O controle do portão fica no aparador da sala.}}"
    },

    acesso: [
      "{{Na portaria, informe seu nome e o número do apartamento. Seu cadastro já estará feito.}}",
      "{{Suba ao andar indicado e siga pelo corredor até a porta.}}",
      "{{Digite o código enviado por mensagem no dia da chegada.}}",
      "{{Ao sair, feche a porta e aguarde o sinal da fechadura.}}"
    ],
    regras: [
      "{{Silêncio entre 22h e 8h, em respeito aos vizinhos.}}",
      "{{Não é permitido fumar dentro do apartamento.}}",
      "{{Visitas e animais, só com combinado prévio.}}",
      "{{Festas e eventos não são permitidos.}}"
    ],
    saida: [
      "{{Desligue o ar-condicionado e as luzes.}}",
      "{{Feche as janelas.}}",
      "{{Deixe a louça usada na pia e o controle do portão no aparador.}}"
    ]
  },

  /* ---------- 3. O apartamento ---------- */
  comodos: [
    {
      nome: "Sala", foto: "sala.jpg", alt: "Sala clara com sofá de linho, manta caramelo e mesa de pedra",
      itens: [
        ["Televisão", "{{Ligue pelo controle preto. Os aplicativos abrem na tela inicial; use sua própria conta e saia dela antes de ir.}}"],
        ["Ar-condicionado", "{{O controle fica no suporte ao lado da porta. Recomendamos 23 graus e janelas fechadas.}}"],
        ["Iluminação", "{{O interruptor da entrada acende a luz geral. A luminária de leitura tem botão no próprio fio.}}"],
        ["Sofá-cama", "{{Retire as almofadas e puxe a alça central. A roupa de cama extra está no armário do corredor.}}"]
      ]
    },
    {
      nome: "Cozinha", foto: "cozinha.jpg", alt: "Armário aberto com xícaras e louça branca",
      itens: [
        ["Cooktop", "{{Pressione o botão de ligar por dois segundos e escolha a boca. Use as panelas da primeira gaveta.}}"],
        ["Cafeteira", "{{Encha o reservatório, coloque a cápsula e aperte o botão. As primeiras cápsulas são por nossa conta.}}"],
        ["Geladeira e filtro", "{{A água filtrada sai da torneira menor. Há garrafas limpas na geladeira.}}"],
        ["Lixo", "{{Separe orgânicos e recicláveis. As lixeiras do prédio ficam no térreo.}}"]
      ]
    },
    {
      nome: "Quarto", foto: "quarto.jpg", alt: "Quarto visto pela porta entreaberta, com luminária de palha e roupa de cama branca",
      itens: [
        ["Cama e enxoval", "{{Travesseiros extras e uma manta ficam na parte alta do armário.}}"],
        ["Cortina blackout", "{{Puxe a corrente da direita para fechar e a da esquerda para abrir.}}"],
        ["Cofre", "{{Com a porta aberta, digite quatro números e confirme. Deixe o cofre aberto ao sair.}}"]
      ]
    },
    {
      nome: "Banho e roupas", foto: "banheiro.jpg", alt: "Frascos âmbar sobre bandeja de madeira, ao lado da torneira preta",
      itens: [
        ["Chuveiro", "{{Gire o registro da esquerda e aguarde alguns segundos até a água aquecer.}}"],
        ["Toalhas", "{{Há um jogo por hóspede sobre a cama. As reservas estão no gabinete da pia.}}"],
        ["Máquina de lavar", "{{Use o ciclo rápido para poucas peças. O sabão está no armário acima da máquina.}}"],
        ["Secador e ferro", "{{Primeira gaveta do banheiro e armário do corredor.}}"]
      ]
    }
  ],

  /* ---------- 4. Guia do bairro ----------
     Cada lugar: [nome, descrição, busca ou endereço no Google Maps]      */
  bairro: [
    { id: "mercados", nome: "Mercados", foto: "mercado.jpg", alt: "Caixote de madeira com frutas", lugares: [
      ["{{Nome do mercado}}", "{{Para a primeira compra da estadia. Diga aqui o que vale levar.}}", "supermercado Sudoeste Brasília"],
      ["{{Nome do hortifrúti}}", "{{Frutas, verduras e itens frescos.}}", "hortifruti Sudoeste Brasília"] ] },
    { id: "padarias", nome: "Padarias", foto: "padaria.jpg", alt: "Pães artesanais sob luz natural", lugares: [
      ["{{Nome da padaria}}", "{{Pão quente cedo. Conte qual é o pedido que você faria.}}", "padaria Sudoeste Brasília"],
      ["{{Nome da confeitaria}}", "{{Para um café da tarde demorado ou um doce para levar.}}", "confeitaria Sudoeste Brasília"] ] },
    { id: "cafeterias", nome: "Cafeterias", foto: "cafe.jpg", alt: "Xícara de café à mesa, contra a luz da janela", lugares: [
      ["{{Nome da cafeteria}}", "{{Bom lugar para trabalhar algumas horas.}}", "cafeteria Sudoeste Brasília"],
      ["{{Nome do café}}", "{{Cafés especiais e mesas ao ar livre.}}", "café especial Sudoeste Brasília"] ] },
    { id: "restaurantes", nome: "Restaurantes", foto: "restaurante.jpg", alt: "Mãos arrumando uma mesa posta com louça branca", lugares: [
      ["{{Nome do restaurante}}", "{{Para jantar perto de casa, sem pressa.}}", "restaurante Sudoeste Brasília"],
      ["{{Nome do restaurante}}", "{{Almoço de dia de semana, simples e bem feito.}}", "restaurante almoço Sudoeste Brasília"] ] },
    { id: "farmacias", nome: "Farmácias", foto: "farmacia.jpg", alt: "Frascos antigos de botica", lugares: [
      ["{{Nome da farmácia}}", "{{Informe aqui se funciona 24 horas e se entrega.}}", "farmácia Sudoeste Brasília"] ] },
    { id: "academias", nome: "Academias", foto: "academia.jpg", alt: "Barra com anilha sobre piso de madeira", lugares: [
      ["{{Nome da academia}}", "{{Aceita diária? Indique o valor e como agendar.}}", "academia Sudoeste Brasília"] ] },
    { id: "lavanderias", nome: "Lavanderias", foto: "lavanderia.jpg", alt: "Prendedores de madeira no varal", lugares: [
      ["{{Nome da lavanderia}}", "{{Autosserviço ou entrega no mesmo dia.}}", "lavanderia Sudoeste Brasília"] ] }
  ],
  servicos: [
    ["{{Caixa eletrônico}}", "{{Banco e localização}}", "caixa eletrônico Sudoeste Brasília"],
    ["{{Posto de combustível}}", "{{Nome e localização}}", "posto de combustível Sudoeste Brasília"],
    ["{{Hospital ou pronto atendimento}}", "{{Nome e localização}}", "pronto atendimento Sudoeste Brasília"],
    ["{{Pet shop}}", "{{Nome e localização}}", "pet shop Sudoeste Brasília"]
  ],

  /* ---------- 5. Explore Brasília ----------
     Pontos turísticos são reais. Confirme horários antes de publicar.    */
  passeios: [
    { nome: "Parque da Cidade", foto: "parque.jpg", l: 1.5, texto: "Vizinho do Sudoeste. Pistas para caminhar, correr e pedalar entre os jardins de Burle Marx.", mapa: "Parque da Cidade Sarah Kubitschek, Brasília" },
    { nome: "Catedral Metropolitana", foto: "catedral.jpg", l: 1.2, texto: "Dezesseis colunas curvas de Oscar Niemeyer e, por dentro, os vitrais de Marianne Peretti.", mapa: "Catedral Metropolitana de Brasília" },
    { nome: "Torre de TV", foto: "torre.jpg", l: .75, texto: "Projeto de Lucio Costa, com mirante para o Eixo Monumental e feira de artesanato ao lado.", mapa: "Torre de TV de Brasília" },
    { nome: "Palácio Itamaraty", foto: "itamaraty.jpg", l: 1.5, texto: "Arcos de concreto sobre o espelho d’água. Consulte as datas de visita guiada.", mapa: "Palácio Itamaraty, Brasília" },
    { nome: "Congresso Nacional", foto: "congresso.jpg", l: 1.3, texto: "As duas torres e as duas cúpulas que desenham o horizonte da cidade.", mapa: "Congresso Nacional, Brasília" },
    { nome: "Ponte JK", foto: "ponte.jpg", l: 1.4, texto: "Três arcos sobre o Lago Paranoá. Bonita de atravessar, melhor ainda vista da margem.", mapa: "Ponte JK, Brasília" },
    { nome: "Ermida Dom Bosco", foto: "ermida.jpg", l: .75, texto: "Uma capela pequena à beira do lago, com a cidade inteira do outro lado.", mapa: "Ermida Dom Bosco, Brasília" }
  ],
  poente: [
    ["Ermida Dom Bosco", "Ermida Dom Bosco, Brasília"],
    ["Praça do Cruzeiro", "Praça do Cruzeiro, Brasília"],
    ["Pontão do Lago Sul", "Pontão do Lago Sul, Brasília"]
  ],
  mesas: [
    ["{{Nome do restaurante}}", "{{Cozinha brasileira}}", "{{Para uma noite especial. Reserve com antecedência.}}", "restaurante cozinha brasileira Brasília"],
    ["{{Nome do restaurante}}", "{{À beira do lago}}", "{{Chegue antes do pôr do sol e peça uma mesa do lado de fora.}}", "restaurante Lago Paranoá Brasília"],
    ["{{Nome do restaurante}}", "{{Na Asa Sul}}", "{{Um clássico da cidade, bom para ir sem reserva.}}", "restaurante Asa Sul Brasília"]
  ],

  /* ---------- Créditos das fotos demonstrativas ---------- */
  creditos: [
    ["Apartamento (porta, sala, quarto, banho, bandeja)", "Imagens de referência enviadas para o protótipo. Pertencem a seus autores e devem ser trocadas pelas fotos reais do apartamento."],
    ["Bairro e cozinha", "Acervos StockSnap e Library of Congress, domínio público (CC0)."],
    ["Catedral Metropolitana", "enioprado, CC BY-SA 3.0, via Wikimedia Commons."],
    ["Ponte JK", "Agência Brasília, CC BY 2.0, via Wikimedia Commons."],
    ["Ermida Dom Bosco", "May F., CC BY 2.0, via Wikimedia Commons."],
    ["Pôr do sol na Ermida", "Marcela Guimarães Landim, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Palácio Itamaraty", "Fwsbsb, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Congresso Nacional", "Senado Federal, CC BY 2.0, via Wikimedia Commons."],
    ["Parque da Cidade", "Túllio F, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Torre de TV", "Daderot, domínio público (CC0), via Wikimedia Commons."]
  ]
};
