/* =====================================================================
   CONTEÚDO DO GUIA · STUDIO VILLA VERDE
   ---------------------------------------------------------------------
   Todo o texto do guia está neste arquivo. Fonte: formulário da
   anfitriã (STUDIO VILLA VERDE INFORMAÇÕES.pdf) e indicações do bairro
   enviadas pela Cris.

   SEGURANÇA: este site é público. Nunca coloque aqui senha do Wi-Fi,
   senha da fechadura, códigos, número da unidade ou dados de hóspedes.
   ===================================================================== */

const GUIA = {

  nome: "Studio Villa Verde",
  anfitria: "Lucy Magalhães",

  boasVindas: "Olá, sou Lucy Magalhães, anfitriã do Studio Villa Verde. É um prazer receber você aqui! Preparei o espaço com carinho para que você se sinta em casa. Desejo que sua estadia seja prática, aconchegante e especial. Estou à disposição para o que precisar. Seja bem-vindo(a) e aproveite sua experiência em nosso studio.",

  atendimento: "todos os dias, das 8h às 22h",
  whatsapp: {
    numero: "5561991117916",
    exibicao: "(61) 99111-7916",
    mensagem: "Olá, Lucy! Estou hospedado(a) no Studio Villa Verde e preciso de ajuda."
  },
  portaria: { numero: "+556133449049", exibicao: "(61) 3344-9049" },

  /* ---------- Informações essenciais ---------- */
  checkin: "15h",
  checkout: "12h",
  flexivel: "Check-in antecipado e late check-out dependem de disponibilidade. Peça com antecedência pelo chat da plataforma. O valor é R$ 30.",

  endereco: {
    linhas: "QMSW 06, Lote 02",
    nota: "Sudoeste, Brasília, DF",
    mapa: "QMSW 06 Lote 02, Sudoeste, Brasília, DF"
  },
  wifi: {
    rede: "VILLAVERDE",
    nota: "Por segurança, a senha não aparece neste guia. Se ainda não a recebeu, peça pelo chat da plataforma."
  },
  garagem: {
    vaga: "Vaga coberta",
    nota: "O controle do portão fica guardado dentro do studio. Faça primeiro o cadastro na recepção, entre no studio e pegue o controle."
  },

  chegada: [
    "Na portaria, que funciona 24 horas, faça o cadastro de acesso com nome completo, CPF e foto de um documento.",
    "O cadastro inclui biometria facial, que libera sua entrada nas áreas do condomínio.",
    "A entrada no studio é por self check-in, com fechadura eletrônica. A senha de acesso chega no dia da hospedagem, perto das 15h.",
    "Dentro do studio está o controle do portão da garagem."
  ],
  regras: [
    "Não é permitido fumar.",
    "Silêncio a partir das 22h, conforme a lei do silêncio.",
    "Festas e comemorações não são permitidas.",
    "Visitas, só com autorização da anfitriã.",
    "Animais de pequeno porte são bem-vindos, desde que informados e incluídos na reserva pela plataforma."
  ],
  saida: [
    "Apague todas as luzes e desligue o ar-condicionado.",
    "Feche a janela e a porta.",
    "Deixe o controle da garagem dentro do studio.",
    "Leve o lixo até a lixeira do corredor."
  ],

  /* ---------- O Studio ---------- */
  studio: [
    { nome: "Quarto", foto: "cama.jpg", alt: "Cama de casal com roupa de cama branca, peseira e almofada cor de terracota, sob a cabeceira de madeira iluminada",
      texto: "Cama de casal com enxoval completo. A cabeceira de madeira tem luz indireta e arandelas dos dois lados." },
    { nome: "Área da TV", foto: "tv.jpg", alt: "Smart TV presa a uma coluna, sobre o móvel branco, com o sofá escuro ao fundo",
      texto: "A Smart TV fica entre a cama e o sofá, com Netflix e YouTube. Entre com a sua própria conta." },
    { nome: "Sofá-cama", foto: "sofa-cama.jpg", alt: "Sofá aberto como cama, com lençóis brancos, toalhas dobradas e manta bege",
      texto: "Aberto, o sofá vira uma segunda cama. Roupa de cama e toalhas extras ficam no armário." },
    { nome: "Cozinha e café", foto: "cozinha.jpg", alt: "Cozinha com armários de madeira, bancada clara, cooktop, máquina lava e seca e geladeira de inox",
      foto2: "cafe.jpg", alt2: "Cafeteira Nespresso em bandeja de madeira, com cápsulas e sachês num pote de vidro",
      texto: "Cozinha completa, com geladeira, micro-ondas, airfryer, sanduicheira, liquidificador, filtro de água e máquina lava e seca. Na bancada, a Nespresso com cápsulas de cortesia." },
    { nome: "Mesa", foto: "mesa.jpg", alt: "Mesa de vidro posta para o café, com cadeiras claras, junto à parede de madeira",
      texto: "Mesa de vidro junto à cozinha, para as refeições ou para trabalhar." },
    { nome: "Banheiro", foto: "banheiro.jpg", alt: "Pia de mármore claro com saboneteira, toalhas brancas dobradas e papel higiênico na prateleira de baixo",
      texto: "Toalhas de banho e kit de higiene completo: sabonete, papel higiênico, shampoo e condicionador." },
    { nome: "Armários", foto: "armario.jpg", alt: "Interior do armário com secador de cabelo pendurado e cabides pretos no varão",
      texto: "Cabides e secador de cabelo. As toalhas e a roupa de cama extras também ficam aqui." }
  ],

  /* ---------- Como usar ---------- */
  uso: [
    { titulo: "Cozinha", itens: ["Geladeira, micro-ondas e airfryer", "Sanduicheira e liquidificador", "Filtro de água", "Cafeteira Nespresso, com cápsulas de cortesia"] },
    { titulo: "Roupas", itens: ["Máquina lava e seca, na cozinha", "Ferro de passar", "Secador de cabelo, no armário", "O prédio não tem lavanderia"] },
    { titulo: "Conforto", itens: ["Ar-condicionado", "Smart TV com Netflix e YouTube: entre com a sua conta", "Wi-Fi"] },
    { titulo: "Enxoval e higiene", itens: ["Toalhas e roupa de cama extras no armário", "Sabonete e papel higiênico", "Shampoo e condicionador"] }
  ],
  bomSaber: "O studio não tem Alexa nem chaleira elétrica.",

  /* ---------- Condomínio ---------- */
  condominio: [
    ["Portaria 24 horas", "É ali que você faz o cadastro de acesso e a biometria facial."],
    ["Loja de conveniência", "Um mercadinho 24 horas dentro do condomínio."],
    ["Garagem", "Vaga coberta, com o controle do portão guardado no studio."]
  ],
  semLazer: "O condomínio não tem academia, piscina ou área de lazer.",

  /* ---------- Pelo bairro ----------
     Cada lugar: [nome, endereço, descrição, busca no Google Maps]      */
  bairro: [
    { id: "mercados", nome: "Mercados e farmácias", lugares: [
      ["Loja de conveniência", "No condomínio", "Mercadinho aberto 24 horas.", ""],
      ["Big Box", "CLSW 301", "Supermercado.", "Big Box CLSW 301 Sudoeste Brasília"],
      ["Oba", "CLSW 302", "Supermercado.", "Oba CLSW 302 Sudoeste Brasília"],
      ["Drogasil", "CLSW 302", "Farmácia.", "Drogasil CLSW 302 Sudoeste Brasília"],
      ["Drogaria Brasil", "CLSW 302", "Farmácia.", "Drogaria Brasil CLSW 302 Sudoeste Brasília"] ] },
    { id: "cafes", nome: "Cafés e padarias", lugares: [
      ["Pães e Vinhos Padaria", "CLSW 103", "Padaria.", "Pães e Vinhos Padaria CLSW 103 Sudoeste Brasília"],
      ["Casa de Biscoitos Mineiros", "", "Café, biscoitos e quitandas.", "Casa de Biscoitos Mineiros Sudoeste Brasília"],
      ["Café e um Chêro", "", "Cafeteria.", "Café e um Chêro Sudoeste Brasília"],
      ["Studio Grão Coffee Roasters", "", "Cafés especiais.", "Studio Grão Coffee Roasters Sudoeste Brasília"] ] },
    { id: "restaurantes", nome: "Restaurantes", lugares: [
      ["Faro Restaurante", "SIG, Quadra 8", "Gastronomia mais elaborada.", "Faro Restaurante SIG Quadra 8 Brasília"],
      ["Caminito Parrilla", "SIG, Quadra 8", "Carnes e parrilla argentina.", "Caminito Parrilla SIG Quadra 8 Brasília"],
      ["Minas Bistrô", "CLSW 300B", "Comida mineira.", "Minas Bistrô CLSW 300B Sudoeste Brasília"],
      ["Nazo Japanese Food", "SIG, Quadra 8", "Japonês e rodízio.", "Nazo Japanese Food SIG Quadra 8 Brasília"] ] },
    { id: "pizzarias", nome: "Pizzarias", lugares: [
      ["Notte D’Incanto", "CLSW 102, Bloco A", "", "Notte D'Incanto CLSW 102 Sudoeste Brasília"],
      ["Sesconetto’s Pizzaria", "SIG, Quadra 8", "", "Sesconetto's Pizzaria SIG Quadra 8 Brasília"],
      ["Pizzas Dom Bosco", "CLSW 303, Bloco A", "", "Pizzas Dom Bosco CLSW 303 Sudoeste Brasília"],
      ["Pizza César", "CLSW 302, Bloco B", "", "Pizza César CLSW 302 Sudoeste Brasília"] ] },
    { id: "hamburguerias", nome: "Hambúrgueres", lugares: [
      ["Brazilian American Burgers", "CLSW 301, Avenida Shopping", "", "Brazilian American Burgers CLSW 301 Sudoeste Brasília"],
      ["Meatz Burger", "CLSW 101, Bloco A", "", "Meatz Burger CLSW 101 Sudoeste Brasília"] ] },
    { id: "bares", nome: "Bares e happy hour", lugares: [
      ["Abençoado Bar", "SQSW 105, lojas 82/86", "Bar, petiscos e música ao vivo.", "Abençoado Bar Sudoeste Brasília"],
      ["Fausto & Manoel", "CLSW 101, Bloco C", "Chope, petiscos e comida brasileira.", "Fausto & Manoel CLSW 101 Sudoeste Brasília"],
      ["Buteko 101", "CLSW 101", "Boteco tradicional, chope e feijoada.", "Buteko 101 CLSW 101 Sudoeste Brasília"],
      ["Boteco Caju Limão", "SIG, Quadra 8", "Drinks e petiscos.", "Boteco Caju Limão SIG Quadra 8 Brasília"] ] }
  ],

  /* ---------- Descubra Brasília ---------- */
  passeios: [
    { nome: "Esplanada dos Ministérios", foto: "congresso.jpg", l: 1.3, texto: "O gramado entre os ministérios termina no Congresso Nacional, com as duas torres e as duas cúpulas.", mapa: "Esplanada dos Ministérios, Brasília" },
    { nome: "Catedral Metropolitana", foto: "catedral.jpg", l: 1.2, texto: "Dezesseis colunas curvas de Oscar Niemeyer e, por dentro, os vitrais de Marianne Peretti.", mapa: "Catedral Metropolitana de Brasília" },
    { nome: "Museu Nacional", foto: "museu.jpg", l: 1.6, texto: "A cúpula branca de Niemeyer no Setor Cultural Sul, ao lado da Catedral.", mapa: "Museu Nacional da República, Brasília" },
    { nome: "Torre de TV", foto: "torre.jpg", l: .75, texto: "Projeto de Lucio Costa, com mirante para o Eixo Monumental e feira de artesanato ao lado.", mapa: "Torre de TV de Brasília" },
    { nome: "Estádio Mané Garrincha", foto: "estadio.jpg", l: 1.45, texto: "A arena do Eixo Monumental, que recebe jogos e grandes shows.", mapa: "Estádio Nacional Mané Garrincha, Brasília" },
    { nome: "Parque da Cidade", foto: "parque.jpg", l: 1.5, texto: "Vizinho do Sudoeste. Pistas para caminhar, correr e pedalar entre os jardins.", mapa: "Parque da Cidade Sarah Kubitschek, Brasília" },
    { nome: "Ponte JK", foto: "ponte.jpg", l: 1.4, texto: "Três arcos sobre o Lago Paranoá. Bonita de atravessar, melhor ainda vista da margem.", mapa: "Ponte JK, Brasília" },
    { nome: "Ermida Dom Bosco", foto: "ermida.jpg", l: .75, texto: "Uma capela pequena à beira do lago, com a cidade inteira do outro lado.", mapa: "Ermida Dom Bosco, Brasília" }
  ],
  poente: [
    ["Pontão do Lago Sul", "Pontão do Lago Sul, Brasília"],
    ["Ermida Dom Bosco", "Ermida Dom Bosco, Brasília"],
    ["Praça do Cruzeiro", "Praça do Cruzeiro, Brasília"]
  ],

  /* ---------- Créditos das fotografias ---------- */
  creditos: [
    ["Studio e condomínio", "acervo do Studio Villa Verde."],
    ["Catedral Metropolitana", "enioprado, CC BY-SA 3.0, via Wikimedia Commons."],
    ["Museu Nacional", "Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0, via Wikimedia Commons."],
    ["Estádio Mané Garrincha", "Adriel Marcos, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Ponte JK", "Agência Brasília, CC BY 2.0, via Wikimedia Commons."],
    ["Ermida Dom Bosco", "May F., CC BY 2.0, via Wikimedia Commons."],
    ["Pôr do sol na Ermida", "Marcela Guimarães Landim, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Palácio Itamaraty", "Fwsbsb, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Congresso Nacional", "Senado Federal, CC BY 2.0, via Wikimedia Commons."],
    ["Parque da Cidade", "Túllio F, CC BY-SA 4.0, via Wikimedia Commons."],
    ["Torre de TV", "Daderot, domínio público (CC0), via Wikimedia Commons."]
  ]
};
