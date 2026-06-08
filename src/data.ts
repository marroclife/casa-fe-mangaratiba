import { CatalogItem, Review } from "./types";

export const CATEGORIES = [
  {
    id: "luz-purificacao",
    name: "Luz e Purificação",
    description: "Velas de firmeza, defumadores artesanais e incensos de purificação para elevar o plano vibratório do seu ambiente.",
    icon: "Flame",
    bgPattern: "bg-radial from-burgundy/10 to-transparent",
  },
  {
    id: "conexao-protecao",
    name: "Conexão e Proteção",
    description: "Guias tecidas com axé, patuás sagrados e amuletos de blindagem física e espiritual sob a guarda ancestral.",
    icon: "ShieldCheck",
    bgPattern: "bg-radial from-gold/10 to-transparent",
  },
  {
    id: "sagrado-imagens",
    name: "Sagrado e Imagens",
    description: "Esculturas finas de santos, orixás e entidades consagradas, pintadas à mão com profundo respeito artístico e ritualístico.",
    icon: "Sparkles",
    bgPattern: "bg-radial from-mystic/10 to-transparent",
  },
  {
    id: "forca-natureza",
    name: "Força da Natureza",
    description: "Cristais brutos de alta pureza energética e banhos de ervas sagradas desidratadas sob as fases da lua.",
    icon: "Leaf",
    bgPattern: "bg-radial from-emerald-500/10 to-transparent",
  },
] as const;

export const LINEAGES = [
  "Todos",
  "Exus e Pombagiras (Guarda)",
  "Oxalá e Iemanjá (Paz)",
  "Caboclos e Ervas (Cura)",
  "Ciganos e Prosperidade (Brilho)",
  "Devocional e Universal"
] as const;

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "1",
    name: "Guia Real Exu Caveira de Miçangas",
    description: "Guia de proteção tecida manualmente, cordão reforçado de 7 linhas, com miçangas selecionadas em vermelho e preto e firma central resinada.",
    category: "Conexão e Proteção",
    lineage: "Exus e Pombagiras (Guarda)",
    price: 58.00,
    imageUrl: "https://picsum.photos/seed/guiacaveira/400/300",
    spiritualMeaning: "Escudo psíquico contra inveja extrema, demandas ocultas e vibrações invasoras. Conecta o portador à sabedoria ancestral da transmutação espiritual de Exu Caveira.",
    popularUse: "Recomenda-se utilizar cruzada no peito em momentos de vulnerabilidade ou pendurar na cabeceira da cama para um sono sem pesadelos.",
    isPopular: true
  },
  {
    id: "2",
    name: "Imagem Exu Caveira em Resina Fina (25cm)",
    description: "Estátua esculpida com alto nível de detalhamento e acabamento em preto profundo e contrastes dourados imperiais. Resistente e durável.",
    category: "Sagrado e Imagens",
    lineage: "Exus e Pombagiras (Guarda)",
    price: 160.00,
    imageUrl: "https://picsum.photos/seed/exucaveira/400/300",
    spiritualMeaning: "A energia de proteção e quebra de ilusões materiais. Serve de âncora sagrada de firmeza, trazendo justiça, clareza mental e fechamento de ciclos destrutivos.",
    popularUse: "Pode ser posicionada em altares domésticos dedicados aos Guardiões ou guardada em um espaço consagrado na entrada do lar com uma vela de firmeza.",
    isPopular: true
  },
  {
    id: "3",
    name: "Banho de Descarrego Forte - 7 Ervas Sagradas",
    description: "Composto artesanal de folhas rituais desidratadas na sombra: arruda, guiné, espada-de-são-jorge, alecrim, manjericão, sálvia e alfazema.",
    category: "Força da Natureza",
    lineage: "Caboclos e Ervas (Cura)",
    price: 18.00,
    imageUrl: "https://picsum.photos/seed/7ervas/400/300",
    spiritualMeaning: "Limpeza fulminante do invólucro áurico, dissolvendo larvas astrais e miasmas mentais que causam desânimo exagerado e peso nas costas.",
    popularUse: "Infunda em 1 litro de água morna por 10 minutos. Coe e despeje respeitosamente do pescoço para baixo após o banho convencional, mentalizando proteção."
  },
  {
    id: "4",
    name: "Vela de 7 Dias Sagrada Exu Caveira",
    description: "Vela de altíssima pureza com parafina testada e sem fumaça preta nociva. Listrada simetricamente em preto e vermelho escarlate.",
    category: "Luz e Purificação",
    lineage: "Exus e Pombagiras (Guarda)",
    price: 32.00,
    imageUrl: "https://picsum.photos/seed/velasete/400/300",
    spiritualMeaning: "Representa a chama inextinguível dos Guardiões e a proteção ativa do elemento terra e fogo em sintonia de defesa.",
    popularUse: "Acenda em superfície segura e abaixo da linha dos olhos, oferecendo com respeito à egrégora do Exu Caveira para abertura de caminhos e blindagem de ataques ocultos.",
    isPopular: true
  },
  {
    id: "5",
    name: "Imagem de Iemanjá Rainha das Ondas (25cm)",
    description: "Escultura decorativa perolada com mantos azuis cintilantes e estrelas marinhas de gesso resinado e pintura manual delicada.",
    category: "Sagrado e Imagens",
    lineage: "Oxalá e Iemanjá (Paz)",
    price: 145.00,
    imageUrl: "https://picsum.photos/seed/iemanja/400/300",
    spiritualMeaning: "A Grande Mãe gera harmonia doméstica, cura feridas emocionais profundas provocadas pela rejeição ou luto e acalma mentes em turbilhão.",
    popularUse: "Perfeita para altares de cabeceira ou sala de estar. Acenda um incenso de jasmim ou oferte rosas brancas ao redor para atrair paz familiar."
  },
  {
    id: "6",
    name: "Defumador Natural de Arruda e Alecrim",
    description: "Pastilhas secas concentradas para defumação sem carvão. Pacote com 10 tabletes de queima gradual duradoura.",
    category: "Luz e Purificação",
    lineage: "Caboclos e Ervas (Cura)",
    price: 22.00,
    imageUrl: "https://picsum.photos/seed/defumador/400/300",
    spiritualMeaning: "Quebra mau-olhado instantâneo e purifica o ar de energias estagnadas deixadas por brigas, visitas invejosas ou melancolia.",
    popularUse: "Coloque em um pires resistente ao calor, acenda a ponta até brasa e circule respeitosamente pelos cantos de cada cômodo, de dentro para fora."
  },
  {
    id: "7",
    name: "Quartzo Verde Bruto - Conexão Vital",
    description: "Cristal sem lapidação de origem 100% natural, do tamanho ideal para ser carregado ou colocado no altar da saúde.",
    category: "Força da Natureza",
    lineage: "Devocional e Universal",
    price: 25.00,
    imageUrl: "https://picsum.photos/seed/quartzo/400/300",
    spiritualMeaning: "Poderoso modulador energético de saúde física e mental. Irradia a cor verde calmante, auxiliando no alinhamento do Chacra Cardíaco.",
    popularUse: "Lave em água corrente com sal grosso para limpar, e em seguida segure na mão esquerda durante respirações profundas para recarregar sua vitalidade."
  },
  {
    id: "8",
    name: "Gargantilha Amuleto São Jorge em Aço Escovado",
    description: "Pingente finamente esculpido com a imagem de São Jorge Guerreiro montado derrotando o dragão, acompanha corrente inoxidável de 60cm.",
    category: "Conexão e Proteção",
    lineage: "Devocional e Universal",
    price: 69.00,
    imageUrl: "https://picsum.photos/seed/saojorge/400/300",
    spiritualMeaning: "O sincretismo de Ogum. Traz o espírito indomável do herói impenetrável, protegendo contra inimigos visíveis e invisíveis e perigos em trânsito.",
    popularUse: "Uso diário sob ou sobre o vestuário. É um poderoso lembrete material de que você nunca está desamparado nas batalhas diárias da vida."
  },
  {
    id: "9",
    name: "Incenso Artesanal de Sândalo Real e Mel",
    description: "Varetas de queima limpa com pó de madeira pura e resinas selecionadas. Caixa contendo 9 varetas de longa duração.",
    category: "Luz e Purificação",
    lineage: "Ciganos e Prosperidade (Brilho)",
    price: 35.00,
    imageUrl: "https://picsum.photos/seed/incenso/400/300",
    spiritualMeaning: "O sândalo eleva a meditação à egrégora cósmica superior, enquanto o mel suaviza conflitos e gera magnetismo para atração de dinheiro e bem-estar sagrado.",
    popularUse: "Acenda ao amanhecer mentalizando expansão material e o perfume da prosperidade ciganos em seu ambiente de trabalho ou negócios.",
    isPopular: true
  },
  {
    id: "10",
    name: "Patuá de Seda Consagrado de Ogum",
    description: "Saquinho vermelho tradicional em cetim contendo folhas de guiné desidratadas, pedaço de espada-de-são-jorge ritualizada e miniatura de lança de metal.",
    category: "Conexão e Proteção",
    lineage: "Caboclos e Ervas (Cura)",
    price: 15.00,
    imageUrl: "https://picsum.photos/seed/patua/400/300",
    spiritualMeaning: "Blindagem de caminhos, escudo energético contra inveja, fofoca profissional e sentimentos de frustração diante de obstáculos duros.",
    popularUse: "Manter em local oculto, como bolso secreto de jaqueta, carteira ou porta-luvas do carro. Evitar que terceiros peguem sem autorização."
  },
  {
    id: "11",
    name: "Taça Sagrada da Cigana Esmeralda",
    description: "Taça em vidro lapidado com tons verdes e dourados vibrantes, decorada com pedrarias e fitas místicas de alta resistência.",
    category: "Sagrado e Imagens",
    lineage: "Ciganos e Prosperidade (Brilho)",
    price: 88.00,
    imageUrl: "https://picsum.photos/seed/taca/400/300",
    spiritualMeaning: "Canalizador de fartura, sensualidade nobre, auto-estima expandida e intuição fina. Dedicada à egrégora do Povo Cigano do Oriente.",
    popularUse: "Colocar no altar com moedas douradas ou água de fonte natural com uma pitada de açúcar e sementes de girassol para atrair riqueza sincera."
  },
  {
    id: "12",
    name: "Turmalina Negra Magnética de Proteção",
    description: "Pedra bruta selecionada conhecida por suas estrias cristalinas longitudinais e alto magnetismo dissipador.",
    category: "Força da Natureza",
    lineage: "Exus e Pombagiras (Guarda)",
    price: 45.00,
    imageUrl: "https://picsum.photos/seed/turmalina/400/300",
    spiritualMeaning: "Aterramento poderoso. Atua como um verdadeiro para-raios de negatividade externa, convertendo ataques espirituais em terra inerte.",
    popularUse: "Mantenha sempre de forma imponente sobre a mesa de escrivaninha ou logo atrás da porta de entrada principal de sua residência."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Mãe Luciana de Yemanjá",
    role: "Yalorixá - Mangaratiba, RJ",
    text: "Encontrar uma loja tão respeitosa e com produtos consagrados prontos em nossa região foi uma bênção. A imagem de Iemanjá é de uma delicadeza sem igual, e os banhos de ervas são extremamente frescos, colhidos de forma respeitosa.",
    rating: 5
  },
  {
    id: "r2",
    name: "Thiago de Souza",
    role: "Filho de Fé - Praia do Saco",
    text: "O atendimento e a entrega cuidadosa em Mangaratiba superam expectativas. Encomendei minha guia de Exu Caveira e senti a energia fortíssima assim que abri a embalagem aromatizada com defumador. Recomendo de coração!",
    rating: 5
  },
  {
    id: "r3",
    name: "Mariana Alencar",
    role: "Buscadora Espiritual - Muriqui",
    text: "Não conhecia muito e fui super bem acolhida. Os atendentes me indicaram o Quartzo Verde e o incenso aromático corretos para o que eu estava sentindo. Casa Fé realmente é um lar espiritual onde encontramos segurança e discernimento.",
    rating: 5
  }
];
