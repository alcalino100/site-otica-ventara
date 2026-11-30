export interface AdminLensItem {
  id: string;
  name: string;
  category: "visao-simples" | "multifocal" | "tratamentos" | "coloridas";
  brandName: string;
  brandLogo: string;
  boxImage?: string;
  treatment: string;
  badge?: string;
  startingPrice: string;
  originalPrice?: string;
  showDiscountBadge?: boolean;
  /** Destaca a lente como "Super Oferta" (fita, borda dourada e topo da lista). */
  superOffer?: boolean;
  installment: string;
  leadTime: string;
  description: string;
  features: string[];
  isActive?: boolean;
  colorHex?: string;
  colorName?: string;
  lensColorId?: string;
  discImage?: string;
  heroImage?: string;
  categoryTag?: string;
  bestFor?: string;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  showInGeneralCatalog?: boolean;
  showInColorSection?: boolean;
  colorSectionOrder?: number;
  /**
   * Recursos marcados no admin para o filtro "recursos desejados" do site.
   * Quando definido, vale no lugar da dedução automática pelo texto da lente.
   */
  featureFilters?: LensFeatureFilter[];
}

export interface ColoredLensPreset {
  id: string;
  name: string;
  colorName: string;
  colorHex: string;
  discImage?: string;
  heroImage?: string;
  badge: string;
  categoryTag: string;
  description: string;
  benefits: string[];
  bestFor: string;
  priceFormatted: string;
  installmentFormatted: string;
  leadTime: string;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  showInGeneralCatalog?: boolean;
  showInColorSection?: boolean;
  colorSectionOrder?: number;
}

export const COLORED_LENSES_LIST: ColoredLensPreset[] = [
  // ---------------- LINHA 1 (REFERÊNCIA OFICIAL DO CLIENTE - 3 CORES) ----------------
  {
    id: "lente-cor-cinza",
    name: "Cinza Fumê Neutro Polarizado",
    colorName: "Cinza Fumê",
    colorHex: "#475569",
    gradientFrom: "#64748b",
    gradientVia: "#475569",
    gradientTo: "#1e293b",
    discImage: "/images/lenses/solar/organic-cinza-fume.png",
    heroImage: "/images/lenses/solar/hero-lens-cinza-fume.png",
    badge: "Fidelidade Cromática",
    categoryTag: "NEUTRALIDADE ABSOLUTA • SOL INTENSO",
    description:
      "A cor mais neutra e recomendada mundialmente por oftalmologistas. Reduz a intensidade luminosa mantendo as cores 100% fiéis à realidade.",
    benefits: [
      "Zero distorção de cores: equilíbrio cromático absoluto",
      "Atenua reflexos cegantes de asfalto e superfícies metálicas",
      "Conforto prolongado para sol intenso e claridade urbana",
      "Montagem sob medida para qualquer armação com ou sem grau",
    ],
    bestFor: "Uso diário ao ar livre, praia e sol intenso",
    priceFormatted: "R$ 139,90",
    installmentFormatted: "10x de R$ 13,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
  {
    id: "lente-cor-marrom",
    name: "Marrom Âmbar de Alto Contraste",
    colorName: "Marrom",
    colorHex: "#78350f",
    gradientFrom: "#92400e",
    gradientVia: "#78350f",
    gradientTo: "#451a03",
    discImage: "/images/lenses/solar/organic-marrom.png",
    heroImage: "/images/lenses/solar/hero-lens-marrom.png",
    badge: "Conforto para Direção",
    categoryTag: "PROFUNDIDADE • ALTO CONTRASTE DIURNO",
    description:
      "Aumenta sensivelmente a percepção de profundidade e o contraste entre verde e vermelho. Ideal para quem dirige sob luz solar contínua.",
    benefits: [
      "Melhor percepção de distância e relevo de pista",
      "Bloqueio da luz azul dispersa na atmosfera",
      "Conforto para olhos sensíveis a claridade",
      "Disponível com ou sem graduação médica",
    ],
    bestFor: "Direção diurna, viagens e esportes ao ar livre",
    priceFormatted: "R$ 149,90",
    installmentFormatted: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
  {
    id: "lente-cor-verde",
    name: "Verde G-15 Clássico Militar",
    colorName: "Verde",
    colorHex: "#15803d",
    gradientFrom: "#16a34a",
    gradientVia: "#15803d",
    gradientTo: "#14532d",
    discImage: "/images/lenses/solar/organic-verde.png",
    heroImage: "/images/lenses/solar/hero-lens-verde.png",
    badge: "Clássico da Óptica",
    categoryTag: "FÓRMULA G-15 • CONFORTO LENDÁRIO",
    description:
      "A consagrada tonalidade militar G-15 que transmite 15% da luz visível, bloqueando o brilho prejudicial e acalmando a retina instantaneamente.",
    benefits: [
      "Transmissão luminosa balanceada na faixa verde-amarela",
      "Sensação imediata de repouso ocular sob luz forte",
      "Harmoniza perfeitamente com armações solares e de grau",
      "Montagem expressa no laboratório digital próprio",
    ],
    bestFor: "Pilotos, passeios, praia e elegância atemporal",
    priceFormatted: "R$ 139,90",
    installmentFormatted: "10x de R$ 13,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },

  // ---------------- LINHA 2 (REFERÊNCIA OFICIAL DO CLIENTE - 4 CORES) ----------------
  {
    id: "lente-cor-amarelo",
    name: "Amarelo Night Driver & Contraste",
    colorName: "Amarelo",
    colorHex: "#eab308",
    gradientFrom: "#fde047",
    gradientVia: "#eab308",
    gradientTo: "#a16207",
    discImage: "/images/lenses/solar/organic-amarelo.png",
    heroImage: "/images/lenses/solar/hero-lens-amarelo.png",
    badge: "Visão Noturna & Chuva",
    categoryTag: "SEGURANÇA NOTURNA • ANTI-OFUSCAMENTO LED",
    description:
      "Lente amarela fototécnica que neutraliza o ofuscamento dos faróis de LED brancos e postes modernos, ampliando a nitidez na chuva e neblina.",
    benefits: [
      "Reduz ofuscamento de faróis altos e LEDs modernos",
      "Amplia o contraste em noites escuras e pistas molhadas",
      "Alívio imediato contra cansaço visual em longas viagens",
      "Aprovada para direção noturna, neblina e estilo",
    ],
    bestFor: "Motoristas de estrada, chuva, neblina e estilo",
    priceFormatted: "R$ 139,90",
    installmentFormatted: "10x de R$ 13,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
  {
    id: "lente-cor-azul",
    name: "Azul Espelhado Safira Mirror",
    colorName: "Azul Espelhado",
    colorHex: "#0284c7",
    gradientFrom: "#38bdf8",
    gradientVia: "#0284c7",
    gradientTo: "#0369a1",
    discImage: "/images/lenses/solar/organic-azul-espelhado.png",
    heroImage: "/images/lenses/solar/hero-lens-azul-espelhado.png",
    badge: "Mirror Premium",
    categoryTag: "ESTILO ESPORTIVO • REFLEXOS AQUÁTICOS",
    description:
      "Tonalidade azul safira espelhada com corte de luz branca e reflexos em superfícies molhadas. Estilo vibrante e conforto para o dia a dia.",
    benefits: [
      "Filtro UV400 completo UVA/UVB",
      "Realce de contornos e contraste urbano",
      "Disponível com grau ou neutra solar",
      "Montagem expressa no laboratório próprio",
    ],
    bestFor: "Esportes náuticos, praia, piscina e dias claros",
    priceFormatted: "R$ 159,90",
    installmentFormatted: "10x de R$ 15,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
  {
    id: "lente-cor-vermelho",
    name: "Vermelho Espelhado Ruby Fire",
    colorName: "Vermelho Espelhado",
    colorHex: "#ea580c",
    gradientFrom: "#f97316",
    gradientVia: "#ea580c",
    gradientTo: "#c2410c",
    discImage: "/images/lenses/solar/organic-vermelho-espelhado.png",
    heroImage: "/images/lenses/solar/hero-lens-vermelho-espelhado.png",
    badge: "Destaque & Ação",
    categoryTag: "CONTRASTE AGUDO • VELOCIDADE & TRILHA",
    description:
      "Filtra o espectro luminoso para oferecer um contraste agudo de terrenos, copas de árvores e pistas de asfalto em velocidade.",
    benefits: [
      "Contraste agudo em esportes dinâmicos",
      "Adaptação rápida em alternâncias de sombra e luz",
      "Tratamento de alta resistência contra arranhões",
      "Compatível com armações solares esportivas",
    ],
    bestFor: "Ciclismo, corrida, kart, trilha e dias ensolarados",
    priceFormatted: "R$ 159,90",
    installmentFormatted: "10x de R$ 15,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
  {
    id: "lente-cor-degrade",
    name: "Degradê Fumê Âmbar Sofisticado",
    colorName: "Degradê",
    colorHex: "#64748b",
    gradientFrom: "#475569",
    gradientVia: "#64748b",
    gradientTo: "#d97706",
    discImage: "/images/lenses/solar/organic-degrade.png",
    heroImage: "/images/lenses/solar/hero-lens-degrade.png",
    badge: "Elegância Urbana",
    categoryTag: "TRANSIÇÃO GRADIENTE • CONFORTO TOTAL",
    description:
      "Transição suave de cinza escuro no topo para âmbar translúcido embaixo. Protege contra o sol superior e facilita a visão de perto e painéis.",
    benefits: [
      "Parte superior escura protege contra sol a pino",
      "Parte inferior translúcida facilita leitura e painel",
      "Estética refinada e elegante para o dia todo",
      "Disponível com ou sem grau para qualquer armação",
    ],
    bestFor: "Uso diário cosmético, leitura ao ar livre e eventos",
    priceFormatted: "R$ 149,90",
    installmentFormatted: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },

  // ---------------- CORES ADICIONAIS CATALOGADAS ----------------
  {
    id: "lente-cor-rosa",
    name: "Rosa Blush Sunset Suave",
    colorName: "Rosa",
    colorHex: "#be185d",
    gradientFrom: "#f472b6",
    gradientVia: "#db2777",
    gradientTo: "#831843",
    discImage: "/images/lenses/solar/organic-rosa.png",
    heroImage: "/images/lenses/solar/hero-lens-degrade.png",
    badge: "Degradê Solar",
    categoryTag: "CONFORTO VISUAL • ESTILO E LEVEZA",
    description:
      "Tonalidade cosmética sofisticada que acalma a vista sob iluminação forte e telas, conferindo luminosidade suave, aconchegante e estética contemporânea.",
    benefits: [
      "Efeito relaxante comprovado contra fadiga visual",
      "Excelente contraste em ambientes de meia-luz e sunset",
      "Visual autoral e cosmético de altíssimo requinte",
      "Tratamento antirrisco e proteção UV400 certificada",
    ],
    bestFor: "Finais de tarde, eventos ao ar livre e uso cosmético premium",
    priceFormatted: "R$ 149,90",
    installmentFormatted: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
  {
    id: "lente-cor-roxo",
    name: "Roxo Ametista Royal Degradê",
    colorName: "Roxo",
    colorHex: "#581c87",
    gradientFrom: "#7e22ce",
    gradientVia: "#581c87",
    gradientTo: "#2e1065",
    discImage: "/images/lenses/solar/organic-roxo.png",
    heroImage: "/images/lenses/solar/hero-lens-degrade.png",
    badge: "Degradê Solar",
    categoryTag: "ELEGÂNCIA NOBRE • CONTRASTE SELETIVO",
    description:
      "Tonalidade nobre que neutraliza reflexos amarelos ofuscantes e ressalta tons frios, garantindo conforto óptico e sofisticação única.",
    benefits: [
      "Absorção seletiva de comprimentos de onda ofuscantes",
      "Realce de contornos contra fundos verdes ou azuis",
      "Acabamento nobre com biselamento digital computadorizado",
      "Proteção UV400 total e garantia de 12 meses",
    ],
    bestFor: "Eventos sociais, passeios urbanos e dias ensolarados",
    priceFormatted: "R$ 159,90",
    installmentFormatted: "10x de R$ 15,99 sem juros",
    leadTime: "Pronto em até 1 hora",
  },
];

export const DEFAULT_LENSES: AdminLensItem[] = [
  // ---------------- VISÃO SIMPLES ----------------
  {
    id: "byvision-audax",
    name: "ByVISION",
    category: "visao-simples",
    brandName: "AUDAX",
    brandLogo: "/logos/optisync.svg",
    boxImage: "/images/lenses/byvision-box.jpg",
    treatment: "Antirreflexo Premium + Anti Risco",
    badge: "AUDAX",
    startingPrice: "R$ 179,90",
    originalPrice: "R$ 249,90",
    showDiscountBadge: true,
    installment: "10x de R$ 17,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    description:
      "Lente óptica de alta precisão com certificado de garantia de laboratório.",
    features: [
      "Antirreflexo multicamadas antirrisco",
      "Proteção integral contra radiação UV400",
      "Montagem de alta precisão em facetadora digital",
    ],
    isActive: true,
  },
  {
    id: "lente-transitions",
    name: "LENTE TRANSITIONS",
    category: "visao-simples",
    brandName: "TRANSITIONS",
    brandLogo: "/logos/transitions.svg",
    boxImage: "/images/lenses/transitions-box.png",
    treatment: "Antirreflexo Multicamadas + Proteção UV400",
    badge: "TRANSITIONS",
    startingPrice: "R$ 679,60",
    installment: "10x de R$ 67,96 sem juros",
    leadTime: "Pronto em até 4 dias",
    description:
      "Lente fotossensível original Transitions com escurecimento inteligente e tecnologia antirreflexo multicamadas.",
    features: [
      "Tecnologia fotossensível original Transitions",
      "Antirreflexo multicamadas antirrisco",
      "100% de bloqueio UV400 e conforto diurno",
    ],
    isActive: true,
  },
  {
    id: "optisync-hd-ar",
    name: "OPTiSYNC HD Antirreflexo",
    category: "visao-simples",
    brandName: "OPTiSYNC HD",
    brandLogo: "/logos/optisync.svg",
    boxImage: "/images/lenses/optisync-box.jpg",
    treatment: "Antirreflexo Super AR + Proteção UV400",
    badge: "Ventara Exclusivo",
    startingPrice: "R$ 129,90",
    installment: "10x de R$ 12,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    description:
      "Visão cristalina com antirreflexo de alta transparência. Cortada e montada na hora em nosso laboratório próprio de Araçatuba.",
    features: [
      "Antirreflexo multicamadas de alta clareza",
      "Proteção total contra radiação UVA/UVB 400nm",
      "Sem intermediários: preço direto da ótica",
      "Montagem expressa em até 1h na biseladora digital",
    ],
    isActive: true,
  },
  {
    id: "optisync-hd-blue",
    name: "OPTiSYNC HD Blue Protect",
    category: "visao-simples",
    brandName: "OPTiSYNC HD",
    brandLogo: "/logos/optisync.svg",
    boxImage: "/images/lenses/optisync-box.jpg",
    treatment: "Filtro Luz Azul Digital + Antirreflexo AR Super",
    badge: "Ventara Exclusivo · Telas",
    startingPrice: "R$ 149,90",
    originalPrice: "R$ 199,90",
    showDiscountBadge: true,
    installment: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    description:
      "Desenvolvida especialmente para quem usa computador e celular. Bloqueia a radiação azul-violeta nociva, aliviando o cansaço dos olhos e dores de cabeça.",
    features: [
      "Bloqueio da luz azul nociva de monitores e celulares",
      "Antirreflexo especial sem reflexo roxo exagerado",
      "Conforto para longas jornadas de trabalho e estudo",
      "Montagem expressa em até 1h na facetadora própria",
    ],
    isActive: true,
  },
  {
    id: "correct-monofocal",
    name: "Correct Vision Antirreflexo",
    category: "visao-simples",
    brandName: "Lentes Correct",
    brandLogo: "/logos/correct.svg",
    boxImage: "/images/lenses/correct-box.jpg",
    treatment: "Antirreflexo Multicamadas + Proteção UV400",
    badge: "Melhor Custo-Benefício",
    startingPrice: "R$ 99,90",
    installment: "10x de R$ 9,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    description:
      "Visão nítida para miopia, hipermetropia ou astigmatismo. Resina orgânica resistente e leve com tratamento antirreflexo essencial para o dia a dia.",
    features: [
      "Antirreflexo multicamadas antirrisco",
      "Proteção total contra radiação UVA/UVB",
      "Resina ultraleve e resistente a quedas",
      "Montagem ágil no laboratório próprio",
    ],
    isActive: true,
  },
  {
    id: "orgalens-simples",
    name: "Orgalens Mais",
    category: "visao-simples",
    brandName: "Orgalens Mais",
    brandLogo: "/logos/orgaline.svg",
    boxImage: "/images/lenses/orgaline-box.jpg",
    treatment: "Antirreflexo Multicamadas + Super Hidrorrepelente",
    badge: "Alta Nitidez",
    startingPrice: "R$ 159,90",
    installment: "10x de R$ 15,99 sem juros",
    leadTime: "Montagem ágil em laboratório",
    description:
      "Polímero óptico de alta densidade e pureza. Camada hidrofóbica e oleofóbica que repele poeira, água e marcas de dedos com facilidade superior de limpeza.",
    features: [
      "Matéria-prima de alta pureza óptica",
      "Facilidade superior de limpeza e antiaderente",
      "Durabilidade estendida contra riscos do dia a dia",
      "Excelente transparência luminosa",
    ],
    isActive: true,
  },
  {
    id: "maxxee-hoya-simples",
    name: "Maxxee by HOYA",
    category: "visao-simples",
    brandName: "HOYA / Maxxee",
    brandLogo: "/logos/hoya.svg",
    boxImage: "/images/lenses/hoya-box.jpg",
    treatment: "Antirreflexo Hoya Hard Multi Coat (HMC)",
    badge: "Qualidade Global Hoya",
    startingPrice: "R$ 189,00",
    installment: "10x de R$ 18,90 sem juros",
    leadTime: "Montagem de alta precisão",
    description:
      "A consagrada tecnologia da Hoya em uma linha acessível e confiável, com controle de reflexos de alta performance e certificado de autenticidade.",
    features: [
      "Camadas antirreflexo de patente Hoya",
      "Excelente resistência a riscos e desgaste",
      "Camada de contraste para visão noturna",
      "Certificado oficial de garantia Hoya",
    ],
    isActive: true,
  },
  {
    id: "kodak-simples",
    name: "Kodak Visão Simples",
    category: "visao-simples",
    brandName: "Kodak Lens",
    brandLogo: "/logos/kodak.svg",
    boxImage: "/images/lenses/kodak-box.jpg",
    treatment: "Antirreflexo Kodak Clean&CleAR + UV400",
    badge: "Tradição em Cores Vivas",
    startingPrice: "R$ 219,00",
    installment: "10x de R$ 21,90 sem juros",
    leadTime: "Montagem de alta precisão",
    description:
      "Mais de um século de liderança em imagem. Lentes que proporcionam cores vibrantes, contrastes nítidos e fidelidade visual impecável.",
    features: [
      "Tratamento Clean&CleAR fácil de limpar",
      "Nitidez aprimorada para leitura e telas",
      "Proteção ultravioleta integrada",
      "Garantia oficial Kodak Lens",
    ],
    isActive: true,
  },

  // ---------------- MULTIFOCAIS ----------------
  {
    id: "orgalens-multi",
    name: "Orgalens Mais Progressive",
    category: "multifocal",
    brandName: "Orgalens Mais",
    brandLogo: "/logos/orgaline.svg",
    boxImage: "/images/lenses/orgaline-box.jpg",
    treatment: "Tecnologia Digital Free-Form + Hidrorrepelente",
    badge: "Campo Amplo & Suave",
    startingPrice: "R$ 389,00",
    installment: "10x de R$ 38,90 sem juros",
    leadTime: "Calibração personalizada",
    description:
      "Usinagem digital ponto a ponto com design suave nas laterais, reduzindo a sensação de flutuação e acelerando o tempo de adaptação.",
    features: [
      "Surfaçagem digital de alta resolução",
      "Redução de aberrações laterais",
      "Tratamento antirreflexo hidrorrepelente",
      "Conforto para troca de foco entre tela e leitura",
    ],
    isActive: true,
  },
  {
    id: "hoya-multifocal",
    name: "HOYA Daynamic / Amplitude",
    category: "multifocal",
    brandName: "HOYA",
    brandLogo: "/logos/hoya.svg",
    boxImage: "/images/lenses/hoya-box.jpg",
    treatment: "Design TrueForm Dupla Face + Hi-Vision",
    badge: "Precisão Óptica Hoya",
    startingPrice: "R$ 499,00",
    installment: "10x de R$ 49,90 sem juros",
    leadTime: "Calibração e montagem rigorosa",
    description:
      "A tecnologia FreeForm da Hoya calculada para a anatomia do seu olhar, proporcionando clareza cristalina e conforto prolongado.",
    features: [
      "Cálculo individual da graduação ponto a ponto",
      "Amplo campo para leitura e uso de computador",
      "Tratamento antirreflexo de altíssima durabilidade",
      "Resistência superior a variações de temperatura",
    ],
    isActive: true,
  },
  {
    id: "varilux-comfort",
    name: "Varilux Comfort Max",
    category: "multifocal",
    brandName: "Varilux (Essilor)",
    brandLogo: "/logos/varilux.svg",
    boxImage: "/images/lenses/optisync-box.jpg",
    treatment: "Tecnologia Flex Optim + Antirreflexo Crizal",
    badge: "Líder Mundial em Multifocais",
    startingPrice: "R$ 589,00",
    installment: "10x de R$ 58,90 sem juros",
    leadTime: "Confecção e calibração de alta precisão",
    description:
      "A referência mundial absoluta em lentes multifocais. Permite flexibilidade postural sem ter que mover a cabeça para encontrar o foco.",
    features: [
      "Tecnologia Flex Optim que amplia a zona de foco útil",
      "Máxima estabilidade visual mesmo em movimento",
      "Garantia global de adaptação Varilux Essilor",
      "Compatível com tratamentos Crizal e Transitions",
    ],
    isActive: true,
  },

  // ---------------- TRATAMENTOS ----------------
  {
    id: "tratamento-blue",
    name: "Filtro Luz Azul (BlueProtect)",
    category: "tratamentos",
    brandName: "OPTiSYNC HD & Parceiros",
    brandLogo: "/logos/optisync.svg",
    boxImage: "/images/lenses/optisync-box.jpg",
    treatment: "Bloqueio de 400nm a 455nm (HEV) + Antirreflexo",
    badge: "Conforto para Telas",
    startingPrice: "R$ 149,90",
    originalPrice: "R$ 199,90",
    showDiscountBadge: true,
    installment: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    description:
      "Proteção essencial contra o comprimento de onda azul-violeta emitido por smartphones, computadores e luz LED. Previne insônia e cansaço visual.",
    features: [
      "Alívio contra a廊Síndrome da Fadiga Visual",
      "Ideal para quem passa mais de 4 horas por dia em telas",
      "Disponível com grau ou sem grau (lentes neutras)",
      "Disponível em OPTiSYNC HD, Hoya, Kodak e Orgalens",
    ],
    isActive: true,
  },
  {
    id: "tratamento-foto",
    name: "Fotossensíveis (Escurece no Sol)",
    category: "tratamentos",
    brandName: "Transitions / Photochromic",
    brandLogo: "/logos/transitions.svg",
    boxImage: "/images/lenses/optisync-fotossensivel-box.jpg",
    treatment: "Ativação Inteligente por Raios UV",
    badge: "Óculos 2 em 1",
    startingPrice: "Adicional a partir de R$ 149,00",
    installment: "Incluso no parcelamento em 10x",
    leadTime: "Montagem ágil em laboratório",
    description:
      "100% transparentes em ambientes fechados e escurecimento rápido em contato com a luz solar ao ar livre. Praticidade total sem precisar trocar de óculos.",
    features: [
      "Economia de ter óculos de grau e óculos de sol em 1 só",
      "Proteção UV400 contínua contra radiação prejudicial",
      "Clareamento rápido ao entrar em ambientes internos",
      "Disponível nas cores Cinza, Marrom e Âmbar",
    ],
    isActive: true,
  },

  // ---------------- LENTES COLORIDAS & SOLARES (7 CORES CONFORME REFERÊNCIA) ----------------
  {
    id: "lente-cor-cinza",
    name: "Cinza Fumê Neutro Polarizado",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Polarizado Fumê Neutro + Fidelidade Cromática 100%",
    badge: "Fidelidade Cromática",
    startingPrice: "R$ 139,90",
    installment: "10x de R$ 13,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#475569",
    colorName: "Cinza Fumê",
    lensColorId: "cinza",
    discImage: "/images/lenses/solar/organic-cinza-fume.png",
    heroImage: "/images/lenses/solar/hero-lens-cinza-fume.png",
    categoryTag: "NEUTRALIDADE ABSOLUTA • SOL INTENSO",
    bestFor: "Uso diário ao ar livre, praia e sol intenso",
    gradientFrom: "#64748b",
    gradientVia: "#475569",
    gradientTo: "#1e293b",
    description:
      "A cor mais neutra e recomendada mundialmente por oftalmologistas. Reduz a intensidade luminosa mantendo as cores 100% fiéis à realidade.",
    features: [
      "Zero distorção de cores em ambientes claros",
      "Alívio prolongado sob sol intenso de meio-dia",
      "Película polarizada eliminadora de reflexos",
      "A escolha clássica para qualquer armação",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 0,
  },
  {
    id: "lente-cor-marrom",
    name: "Marrom Âmbar de Alto Contraste",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Polarizado Solar + Contraste de Profundidade + UV400",
    badge: "Conforto para Direção",
    startingPrice: "R$ 149,90",
    originalPrice: "R$ 199,90",
    showDiscountBadge: true,
    installment: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#78350f",
    colorName: "Marrom",
    lensColorId: "marrom",
    discImage: "/images/lenses/solar/organic-marrom.png",
    heroImage: "/images/lenses/solar/hero-lens-marrom.png",
    categoryTag: "PROFUNDIDADE • ALTO CONTRASTE DIURNO",
    bestFor: "Direção diurna, viagens e esportes ao ar livre",
    gradientFrom: "#92400e",
    gradientVia: "#78350f",
    gradientTo: "#451a03",
    description:
      "Aumenta a percepção de profundidade e o contraste entre as cores verde e vermelha. Recomendada para motoristas em dias ensolarados.",
    features: [
      "Percepção superior de distância na estrada",
      "Filtro de luz azul atmosférica de alta energia",
      "Descanso retiniano em dias de sol brilhante",
      "Montagem personalizada em qualquer armação",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 1,
  },
  {
    id: "lente-cor-verde",
    name: "Verde G-15 Clássico Militar",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Fórmula Militar G-15 + Antirreflexo Traseiro + UV400",
    badge: "Clássico da Óptica",
    startingPrice: "R$ 139,90",
    installment: "10x de R$ 13,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#15803d",
    colorName: "Verde",
    lensColorId: "verde",
    discImage: "/images/lenses/solar/organic-verde.png",
    heroImage: "/images/lenses/solar/hero-lens-verde.png",
    categoryTag: "FÓRMULA G-15 • CONFORTO LENDÁRIO",
    bestFor: "Pilotos, passeios, praia e elegância atemporal",
    gradientFrom: "#16a34a",
    gradientVia: "#15803d",
    gradientTo: "#14532d",
    description:
      "A consagrada tonalidade militar G-15 que transmite 15% da luz visível, bloqueando o brilho prejudicial e acalmando a retina instantaneamente.",
    features: [
      "Transmissão luminosa balanceada na faixa verde-amarela",
      "Sensação imediata de repouso ocular sob luz solar",
      "Elegância atemporal consagrada na aviação",
      "Montagem expressa no laboratório digital próprio",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 2,
  },
  {
    id: "lente-cor-amarelo",
    name: "Amarelo Night Driver & Contraste",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Filtro Anti-Ofuscamento Noturno + Contraste em Chuva",
    badge: "Visão Noturna & Chuva",
    startingPrice: "R$ 139,90",
    installment: "10x de R$ 13,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#eab308",
    colorName: "Amarelo",
    lensColorId: "amarelo",
    discImage: "/images/lenses/solar/organic-amarelo.png",
    heroImage: "/images/lenses/solar/hero-lens-amarelo.png",
    categoryTag: "SEGURANÇA NOTURNA • ANTI-OFUSCAMENTO LED",
    bestFor: "Motoristas de estrada, chuva, neblina e estilo",
    gradientFrom: "#fde047",
    gradientVia: "#eab308",
    gradientTo: "#a16207",
    description:
      "Lente amarela fototécnica que neutraliza o brilho cegante dos faróis de LED brancos e postes modernos, ampliando a nitidez na chuva e neblina.",
    features: [
      "Bloqueio de reflexos de faróis altos e postes LED",
      "Melhora da visibilidade em asfalto molhado",
      "Conforto para viagens noturnas longas",
      "Montagem com ou sem graduação médica",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 3,
  },
  {
    id: "lente-cor-azul",
    name: "Azul Espelhado Safira Mirror",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Polarizado Solar + Antirreflexo Traseiro + UV400",
    badge: "Mirror Premium",
    startingPrice: "R$ 159,90",
    installment: "10x de R$ 15,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#0284c7",
    colorName: "Azul Espelhado",
    lensColorId: "azul",
    discImage: "/images/lenses/solar/organic-azul-espelhado.png",
    heroImage: "/images/lenses/solar/hero-lens-azul-espelhado.png",
    categoryTag: "ESTILO ESPORTIVO • REFLEXOS AQUÁTICOS",
    bestFor: "Esportes náuticos, praia, piscina e dias claros",
    gradientFrom: "#38bdf8",
    gradientVia: "#0284c7",
    gradientTo: "#0369a1",
    description:
      "Tonalidade azul safira com corte de luz branca e reflexos em superfícies molhadas. Estilo vibrante e conforto para o dia a dia.",
    features: [
      "Filtro UV400 completo UVA/UVB",
      "Realce de contornos e contraste urbano",
      "Disponível com grau ou neutra solar",
      "Montagem expressa no laboratório próprio",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 4,
  },
  {
    id: "lente-cor-vermelho",
    name: "Vermelho Espelhado Ruby Fire",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Realce de Terreno e Velocidade + Proteção UV400",
    badge: "Destaque & Ação",
    startingPrice: "R$ 159,90",
    installment: "10x de R$ 15,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#ea580c",
    colorName: "Vermelho Espelhado",
    lensColorId: "vermelho",
    discImage: "/images/lenses/solar/organic-vermelho-espelhado.png",
    heroImage: "/images/lenses/solar/hero-lens-vermelho-espelhado.png",
    categoryTag: "CONTRASTE AGUDO • VELOCIDADE & TRILHA",
    bestFor: "Ciclismo, corrida, kart, trilha e dias ensolarados",
    gradientFrom: "#f97316",
    gradientVia: "#ea580c",
    gradientTo: "#c2410c",
    description:
      "Filtra o espectro luminoso para oferecer um contraste agudo de terrenos, copas de árvores e pistas de asfalto em velocidade.",
    features: [
      "Contraste agudo em esportes dinâmicos",
      "Adaptação rápida em alternâncias de sombra e luz",
      "Tratamento de alta resistência contra arranhões",
      "Compatível com armações solares esportivas",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 5,
  },
  {
    id: "lente-cor-degrade",
    name: "Degradê Fumê Âmbar Sofisticado",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Transição Gradiente UV400 + Proteção Solar de Alto Conforto",
    badge: "Elegância Urbana",
    startingPrice: "R$ 149,90",
    originalPrice: "R$ 199,90",
    showDiscountBadge: true,
    installment: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#64748b",
    colorName: "Degradê",
    lensColorId: "degrade",
    discImage: "/images/lenses/solar/organic-degrade.png",
    heroImage: "/images/lenses/solar/hero-lens-degrade.png",
    categoryTag: "TRANSIÇÃO GRADIENTE • CONFORTO TOTAL",
    bestFor: "Uso diário cosmético, leitura ao ar livre e eventos",
    gradientFrom: "#475569",
    gradientVia: "#64748b",
    gradientTo: "#d97706",
    description:
      "Transição suave de cinza escuro no topo para âmbar translúcido embaixo. Protege contra o sol superior e facilita a visão de perto e painéis.",
    features: [
      "Parte superior escura protege contra sol a pino",
      "Parte inferior translúcida facilita leitura e painel",
      "Estética refinada e elegante para o dia todo",
      "Disponível com ou sem grau para qualquer armação",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 6,
  },
  {
    id: "lente-cor-rosa",
    name: "Rosa Blush Sunset Suave",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Filtro Anti-Fadiga Relax + Tonalidade Cosmética Rose",
    badge: "Relaxamento Visual",
    startingPrice: "R$ 149,90",
    originalPrice: "R$ 199,90",
    showDiscountBadge: true,
    installment: "10x de R$ 14,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#be185d",
    colorName: "Rosa",
    lensColorId: "rosa",
    discImage: "/images/lenses/solar/organic-rosa.png",
    heroImage: "/images/lenses/solar/hero-lens-degrade.png",
    categoryTag: "CONFORTO VISUAL • ESTILO E LEVEZA",
    bestFor: "Finais de tarde, eventos ao ar livre e uso cosmético premium",
    gradientFrom: "#f472b6",
    gradientVia: "#db2777",
    gradientTo: "#831843",
    description:
      "Tonalidade rosada cosmética que acalma a musculatura ciliar e equilibra a iluminação artificial fluorescente e telas digitais.",
    features: [
      "Relaxamento para olhos sensíveis a enxaqueca",
      "Clareza perfeita para dias nublados e fim de tarde",
      "Estética sofisticada e autoral",
      "Montagem expressa no laboratório Ventara",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 7,
  },
  {
    id: "lente-cor-roxo",
    name: "Roxo Ametista Royal Degradê",
    category: "coloridas",
    brandName: "Ventara Sun Color",
    brandLogo: "/logos/optisync.svg",
    treatment: "Polarizado Solar Violet + Selo UV400",
    badge: "Design Autoral",
    startingPrice: "R$ 159,90",
    installment: "10x de R$ 15,99 sem juros",
    leadTime: "Pronto em até 1 hora",
    colorHex: "#581c87",
    colorName: "Roxo",
    lensColorId: "roxo",
    discImage: "/images/lenses/solar/organic-roxo.png",
    heroImage: "/images/lenses/solar/hero-lens-degrade.png",
    categoryTag: "ELEGÂNCIA NOBRE • CONTRASTE SELETIVO",
    bestFor: "Eventos sociais, passeios urbanos e dias ensolarados",
    gradientFrom: "#7e22ce",
    gradientVia: "#581c87",
    gradientTo: "#2e1065",
    description:
      "Equilíbrio óptico entre comprimentos de onda azuis e vermelhos. Destaca elementos naturais e confere presença única à armação.",
    features: [
      "Neutraliza reflexos em água e superfícies brilhantes",
      "Cores vivas e saturadas na paisagem",
      "Proteção total contra raios UV nocivos",
      "Compatível com lentes solares graduadas",
    ],
    isActive: true,
    showInGeneralCatalog: false,
    showInColorSection: true,
    colorSectionOrder: 8,
  },
];

/**
 * Converte um item de lente do admin em um preset de lente colorida
 */
export function adminLensToColoredPreset(lens: AdminLensItem): ColoredLensPreset {
  return {
    id: lens.id,
    name: lens.name,
    colorName: lens.colorName || lens.name.replace(/^(Lente|Lentes)\s*/i, "").split(" ")[0] || "Colorida",
    colorHex: lens.colorHex || "#475569",
    discImage: lens.discImage || lens.boxImage || "/images/lenses/solar/organic-cinza-fume.png",
    heroImage: lens.heroImage || "/images/lenses/solar/hero-lens-cinza-fume.png",
    badge: lens.badge || "Ventara Solar",
    categoryTag: lens.categoryTag || "SOLAR & ESTÉTICA • PROTEÇÃO UV400",
    description: lens.description,
    benefits:
      lens.features && lens.features.length > 0
        ? lens.features
        : [
            "Proteção UV400 completa UVA/UVB",
            "Filtro antirreflexo traseiro de alta nitidez",
            "Montagem expressa no laboratório digital próprio",
          ],
    bestFor: lens.bestFor || "Uso diário ao ar livre, praia e sol intenso",
    priceFormatted: lens.startingPrice,
    installmentFormatted: lens.installment,
    leadTime: lens.leadTime,
    gradientFrom: lens.gradientFrom || lens.colorHex || "#475569",
    gradientVia: lens.gradientVia || lens.colorHex || "#475569",
    gradientTo: lens.gradientTo || "#0f172a",
    showInGeneralCatalog: lens.showInGeneralCatalog,
    showInColorSection: lens.showInColorSection,
    colorSectionOrder: lens.colorSectionOrder,
  };
}

/**
 * Determina se a lente deve ser exibida no Catálogo Geral (listagem, filtros e contadores)
 * Regra: se o campo showInGeneralCatalog estiver definido, respeita o valor booleano.
 * Se não estiver definido, lentes da categoria 'coloridas' ficam FORA por padrão,
 * e lentes das demais categorias ficam DENTRO por padrão.
 */
export function isLensInGeneralCatalog(lens: AdminLensItem): boolean {
  if (typeof lens.showInGeneralCatalog === "boolean") {
    return lens.showInGeneralCatalog;
  }
  return lens.category !== "coloridas";
}

/**
 * Determina se a lente deve ser exibida na Seção de Cores
 * Regra: se o campo showInColorSection estiver definido, respeita o valor booleano.
 * Se não estiver definido, lentes da categoria 'coloridas' ficam DENTRO por padrão,
 * e lentes das demais categorias ficam FORA por padrão.
 */
export function isLensInColorSection(lens: AdminLensItem): boolean {
  if (typeof lens.showInColorSection === "boolean") {
    return lens.showInColorSection;
  }
  return lens.category === "coloridas";
}


// ---------------------------------------------------------------------------
// Filtro por recursos/tratamentos (página /lentes)
// ---------------------------------------------------------------------------
export type LensFeatureFilter = "antirreflexo" | "filtro-azul" | "fotossensivel" | "sem-tratamento";

export const LENS_FEATURE_FILTERS: { id: LensFeatureFilter; label: string }[] = [
  { id: "antirreflexo", label: "Antirreflexo" },
  { id: "filtro-azul", label: "Filtro Azul" },
  { id: "fotossensivel", label: "Fotossensível" },
  { id: "sem-tratamento", label: "Sem tratamento" },
];

function normalizeLensText(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/** Recursos de uma lente, deduzidos do nome, do tratamento e da lista de diferenciais. */
export function getLensFeatures(lens: AdminLensItem): Set<LensFeatureFilter> {
  if (Array.isArray(lens.featureFilters)) {
    const picked = lens.featureFilters.filter((f) => LENS_FEATURE_FILTERS.some((x) => x.id === f && f !== "sem-tratamento"));
    return new Set<LensFeatureFilter>(picked.length ? picked : ["sem-tratamento"]);
  }
  return detectLensFeatures(lens);
}

/** Dedução automática pelo nome, tratamento e diferenciais (usada enquanto o admin não marcar nada). */
export function detectLensFeatures(lens: AdminLensItem): Set<LensFeatureFilter> {
  const text = normalizeLensText([lens.name, lens.treatment, ...(lens.features || [])].join(" | "));
  const found = new Set<LensFeatureFilter>();
  if (/antirreflex|anti-reflex|\bar\b/.test(text)) found.add("antirreflexo");
  if (/filtro.{0,12}azul|luz azul|blue/.test(text)) found.add("filtro-azul");
  if (/fotossens|fotocrom|transition|photo/.test(text)) found.add("fotossensivel");
  if (found.size === 0 || /sem tratamento/.test(text)) found.add("sem-tratamento");
  return found;
}

/** "Sem tratamento" é exclusivo; os demais recursos se somam (a lente precisa ter todos os escolhidos). */
export function lensMatchesFeatures(lens: AdminLensItem, selected: LensFeatureFilter[]): boolean {
  if (selected.length === 0) return true;
  const features = getLensFeatures(lens);
  return selected.every((f) => features.has(f));
}

/** Ordem de exibição: lentes escolhidas no admin (na ordem escolhida), depois Super Oferta, depois o resto (ordem estável). */
export function sortLensesForDisplay<T extends { id: string; superOffer?: boolean }>(lenses: T[], pickedIds?: string[]): T[] {
  const picks = pickedIds ?? [];
  const rank = (id: string) => {
    const i = picks.indexOf(id);
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  return [...lenses].sort(
    (a, b) => rank(a.id) - rank(b.id) || Number(!!b.superOffer) - Number(!!a.superOffer)
  );
}
