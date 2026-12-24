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
  flexivel: "Check-in antecipado e late check-out dependem de disponibilidade. Solicite com antecedência pelo chat da plataforma. O custo é de R$ 30,00.",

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
    vaga: "Vaga coberta 203D",
    nota: "A vaga de garagem coberta do apartamento está localizada no segundo subsolo, ao lado da rampa, e é identificada pelo número 203D. O controle remoto do portão fica dentro do Studio. Primeiro, faça seu cadastro na portaria, entre no Studio e retire o controle para acessar a garagem."
  },

  chegada: [
    "Na portaria, que funciona 24 horas, faça o cadastro de acesso com nome completo, CPF e foto de um documento.",
    "O cadastro inclui biometria facial, que libera sua entrada nas áreas do condomínio.",
    "A entrada no studio é por self check-in, com fechadura eletrônica. A senha de acesso chega no dia da hospedagem, perto das 15h.",
    "Dentro do studio está o controle do portão da garagem."
  ],
  regras: [
    "Não é permitido fumar.",
    "Silêncio a partir das 22h, conforme a lei.",
    "Festas e comemorações não são permitidas.",
    "Visitas, só com autorização da anfitriã.",
    "Animais de pequeno porte são bem-vindos, desde que informados e incluídos na reserva pela plataforma."
  ],
  saida: [
    "Apagar todas as luzes e desligar o ar-condicionado e a televisão.",
    "Deixar o controle remoto de acesso ao portão da garagem dentro do Studio, no local onde foi encontrado.",
    "Por gentileza, descartar o lixo na lixeira do corredor.",
    "Verificar se todas as janelas e a porta de saída estão devidamente fechadas."
  ],

  /* ---------- O Studio ----------
     Cada ambiente: nome, foto, texto alternativo (para leitores de tela) e texto. */
  studio: [
    { nome: "Quarto", foto: "cama.jpg", w: 1500, h: 1000, alt: "Cama de casal com roupa de cama branca, peseira e almofada cor de terracota, sob a cabeceira de madeira com luz indireta e quadros de folhagens",
      texto: "O quarto dispõe de uma confortável cama de casal, com colchão de excelente qualidade e enxoval completo. Para uma noite de descanso ainda mais agradável, oferecemos duas opções de travesseiros: um mais macio e outro mais firme, para atender às diferentes preferências. O ambiente conta também com armário para acomodar seus pertences." },
    { nome: "Espelho", foto: "espelho.jpg", w: 1500, h: 1000, alt: "Espelho de formas orgânicas refletindo a cama iluminada pelas arandelas",
      texto: "Um espelho de corpo inteiro, de contorno orgânico, perto da cama." },
    { nome: "Área da TV", foto: "tv.jpg", w: 1400, h: 934, alt: "Smart TV presa a uma coluna, sobre o móvel branco, com o sofá escuro ao fundo",
      texto: "A Smart TV está posicionada entre a cama e o sofá e possui suporte giratório, permitindo ajustar a tela para assistir confortavelmente de ambos os ambientes. Para acessar Netflix, YouTube e demais aplicativos, entre com sua própria conta." },
    { nome: "Sofá-cama / Berço / Colchão extra", foto: "sofa-cama.jpg", w: 1400, h: 934, alt: "Sofá aberto como cama, com lençóis brancos, toalhas dobradas e manta bege",
      texto: "O sofá se transforma em uma segunda cama, oferecendo uma opção confortável para hóspedes adicionais. O enxoval e as toalhas extras estão disponíveis no armário para sua comodidade.\nTambém disponibilizamos um berço para bebês e um colchão extra para acomodar um quinto hóspede, ambos mediante solicitação prévia.",
      foto2: "berco.jpg", livre2: true, alt2: "Berço portátil cinza com tela de proteção, disponível mediante solicitação" },
    { nome: "Cozinha", foto: "cozinha.jpg", w: 1500, h: 1000, alt: "Cozinha com armários de madeira, bancada clara, airfryer, filtro de água e geladeira de inox",
      texto: "Cozinha completa e equipada para proporcionar todo o conforto e praticidade durante sua estadia. \nO espaço conta com geladeira, micro-ondas, air fryer, sanduicheira, liquidificador, filtro de água gelada, cafeteira elétrica e fogão cooktop de duas bocas, além de máquina de lavar e secar roupas, ferro a vapor e tábua de passar roupa.\nCafeteira Nespresso com cápsulas de cortesia.\n Você também encontrará todos os utensílios necessários para preparar suas refeições, como louças, talheres, copos, xícaras, taças de vinho, panelas e demais acessórios de cozinha.\nPara maior comodidade, disponibilizamos sachês individuais de sal, açúcar e adoçante." },
    { nome: "Café", foto: "cafe.jpg", w: 1400, h: 934, alt: "Cafeteira Nespresso em bandeja de madeira, com cápsulas e sachês em potes de vidro e um vaso de planta",
      texto: "Na bancada, a cafeteira Nespresso, com cápsulas de cortesia." },
    { nome: "Mesa multiuso", foto: "mesa.jpg", w: 1500, h: 1000, alt: "Mesa de vidro posta para o café da manhã, com croissant, suco e taças, ao lado do sofá",
      texto: "Um espaço confortável para suas refeições ou para trabalhar, com tomadas de fácil acesso para conectar seus dispositivos." },
    { nome: "Banheiro", foto: "banheiro.jpg", w: 1400, h: 934, alt: "Pia de mármore claro com saboneteira, toalhas brancas dobradas e papel higiênico na prateleira de baixo",
      foto2: "amenidades.jpg", alt2: "Dois frascos âmbar de shampoo e condicionador num nicho do banheiro",
      texto: "Toalhas e kit de higiene completo, incluindo sabonete, papel higiênico, shampoo e condicionador.\nSecador de cabelo disponível." },
    { nome: "Entrada", foto: "entrada.jpg", w: 1100, h: 1650, alt: "Porta de madeira entreaberta, com fechadura eletrônica, mostrando o studio por dentro",
      texto: "A porta possui fechadura eletrônica. A senha de acesso será disponibilizada por mensagem no dia da hospedagem, por volta das 15h." }
  ],

  /* ---------- Galeria do studio: fotos em fotos/galeria (gNN.jpg grande, gNN-p.jpg leve) ----------
     forma: "h" horizontal, "v" vertical, "l" panorâmica */
  galeria: [
    { foto: "g01", forma: "l", legenda: "O studio visto da entrada: cozinha, mesa, sofá e, ao fundo, a cama." },
    { foto: "g02", forma: "h", legenda: "A cabeceira em madeira, com arandelas e quadros." },
    { foto: "g03", forma: "v", legenda: "Almofada e peseira em tom terracota." },
    { foto: "g04", forma: "v", legenda: "Luz quente ao lado da cama." },
    { foto: "g05", forma: "h", legenda: "Enxoval branco." },
    { foto: "g07", forma: "v", legenda: "Aromatizador e controles no móvel da TV." },
    { foto: "g06", forma: "h", legenda: "A cama vista do móvel da TV." },
    { foto: "g08", forma: "l", legenda: "Da cama: TV, sofá, mesa e, à direita, o banheiro." },
    { foto: "g09", forma: "v", legenda: "Mesa posta." },
    { foto: "g10", forma: "h", legenda: "Detalhe da mesa de vidro." },
    { foto: "g11", forma: "h", legenda: "A bandeja do café, com cápsulas e sachês." },
    { foto: "g13", forma: "h", legenda: "A bancada da cozinha." },
    { foto: "g12", forma: "h", legenda: "Armário com micro-ondas e liquidificador." },
    { foto: "g16", forma: "v", legenda: "Sofá-cama aberto, com toalhas." },
    { foto: "g17", forma: "v", legenda: "Prateleiras com plantas, no banheiro." },
    { foto: "g14", forma: "h", legenda: "Pia do banheiro." },
    { foto: "g15", forma: "h", legenda: "Toalhas e papel higiênico sob a pia." }
  ],

  /* ---------- Como usar ---------- */
  uso: [
    { titulo: "Cozinha", itens: ["Geladeira, micro-ondas, air fryer, sanduicheira, liquidificador, filtro de água gelada, cafeteira elétrica e fogão cooktop de duas bocas.", "Cafeteira Nespresso com cápsulas de cortesia."] },
    { titulo: "Roupas", itens: ["Máquina lava e seca", "Tábua e ferro de passar"] },
    { titulo: "Conforto", itens: ["Ar-condicionado", "Smart TV com Netflix e YouTube: entre com a sua conta", "Wi-Fi"] },
    { titulo: "Enxoval e higiene", itens: ["Toalhas e roupa de cama extras no armário", "Secador de cabelo", "Sabonete e papel higiênico", "Shampoo e condicionador"] }
  ],
  bomSaber: "",

  /* ---------- Condomínio ---------- */
  condominio: [
    ["Portaria 24 horas", "A portaria funciona 24 horas. É lá que você realiza seu cadastro de acesso e a biometria facial. A equipe também está disponível para esclarecer dúvidas e prestar orientações sobre o condomínio e suas dependências, inclusive sobre o funcionamento da loja de conveniência."],
    ["Loja de conveniência", "Um mercadinho 24 horas dentro do condomínio. O acesso é feito por biometria facial. O espaço funciona no sistema de autoatendimento: você escolhe os produtos e realiza o pagamento nas maquininhas disponíveis no local."],
    ["Garagem", "A vaga de garagem coberta do apartamento está localizada no segundo subsolo, ao lado da rampa, e é identificada pelo número 203D. O controle remoto do portão fica dentro do Studio."]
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
      ["Pão Dourado", "CLSW 302", "Padaria e confeitaria.", "Pão Dourado CLSW 302 Sudoeste Brasília"],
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
    { nome: "Congresso Nacional", foto: "bsb-congresso.jpg", w: 1800, h: 1098, alt: "As duas torres e as cúpulas do Congresso Nacional sob o céu azul",
      texto: "No fim da Esplanada dos Ministérios, as duas torres e as duas cúpulas de Oscar Niemeyer.", mapa: "Congresso Nacional, Brasília" },
    { nome: "Catedral Metropolitana", foto: "bsb-catedral.jpg", w: 1400, h: 933, alt: "As colunas curvas e brancas da Catedral de Brasília contra o céu",
      foto2: "bsb-vitrais.jpg", alt2: "Vitrais azuis, verdes e brancos vistos de dentro da Catedral",
      texto: "Dezesseis colunas curvas de Niemeyer e, por dentro, os vitrais de Marianne Peretti.", mapa: "Catedral Metropolitana de Brasília" },
    { nome: "Museu Nacional", foto: "bsb-museu.jpg", w: 1100, h: 1650, alt: "A rampa branca do Museu Nacional, com a Catedral ao fundo",
      texto: "A cúpula branca do Setor Cultural Sul, ao lado da Catedral, com a rampa que contorna o prédio.", mapa: "Museu Nacional da República, Brasília" },
    { nome: "Palácio Itamaraty", foto: "bsb-itamaraty.jpg", w: 1500, h: 1000, alt: "Os arcos do Palácio Itamaraty refletidos no espelho d'água",
      texto: "O palácio dos arcos sobre o espelho d'água, sede do Ministério das Relações Exteriores.", mapa: "Palácio Itamaraty, Brasília" },
    { nome: "Torre de TV", foto: "bsb-eixo.jpg", w: 1500, h: 1124, alt: "Vista do alto do Eixo Monumental, com a Esplanada e o Congresso ao fundo",
      texto: "Do mirante, o Eixo Monumental inteiro até o Congresso. Ao lado, a feira de artesanato.", mapa: "Torre de TV de Brasília" },
    { nome: "Estádio Mané Garrincha", foto: "bsb-estadio.jpg", w: 1500, h: 994, alt: "O Estádio Nacional Mané Garrincha visto de longe, com sua cobertura circular",
      texto: "A arena do Eixo Monumental, que recebe jogos e grandes shows.", mapa: "Estádio Nacional Mané Garrincha, Brasília" },
    { nome: "Ponte JK", foto: "bsb-ponte.jpg", w: 1600, h: 567, alt: "Os três arcos da Ponte JK sobre o Lago Paranoá",
      texto: "Três arcos sobre o Lago Paranoá. Bonita de atravessar, melhor ainda vista da margem.", mapa: "Ponte JK, Brasília" },
    { nome: "Lago Paranoá", foto: "bsb-lago.jpg", w: 1600, h: 1067, alt: "Pessoa numa espreguiçadeira à beira do Lago Paranoá, com a Ponte JK ao fundo",
      texto: "A orla tem bares, restaurantes e o Pontão do Lago Sul, para ver o dia acabar perto da água.", mapa: "Pontão do Lago Sul, Brasília" }
  ],
  maisPasseios: [
    ["Bosque do Sudoeste", "Fica exatamente ao lado do studio.", "Bosque do Sudoeste, Brasília"],
    ["Parque da Cidade", "Vizinho do Sudoeste, com pistas para caminhar, correr e pedalar.", "Parque da Cidade Sarah Kubitschek, Brasília"],
    ["Ermida Dom Bosco", "Uma capela pequena à beira do lago, com a cidade do outro lado.", "Ermida Dom Bosco, Brasília"]
  ],
  poente: [
    ["Pontão do Lago Sul", "Pontão do Lago Sul, Brasília"],
    ["Ermida Dom Bosco", "Ermida Dom Bosco, Brasília"],
    ["Praça do Cruzeiro", "Praça do Cruzeiro, Brasília"]
  ],

  /* ---------- Créditos das fotografias ---------- */
  creditos: [
    ["Studio e condomínio", "acervo do Studio Villa Verde."],
    ["Congresso Nacional", "@anitamonteiro, via Unsplash."],
    ["Congresso ao pôr do sol", "@telmofilho, via Unsplash."],
    ["Catedral Metropolitana", "@aanapaes, via Unsplash."],
    ["Vitrais da Catedral", "@danielpcosta, via Unsplash."],
    ["Museu Nacional", "@jballa, via Unsplash."],
    ["Palácio Itamaraty", "@gfrshoots, via Unsplash."],
    ["Eixo Monumental", "@danielpcosta, via Unsplash."],
    ["Estádio Mané Garrincha", "@weigler, via Unsplash."],
    ["Ponte JK", "@roinuj16, via Unsplash."],
    ["Lago Paranoá", "@slumki, via Unsplash."]
  ]
};
