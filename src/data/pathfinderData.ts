export type ChallengeType = 'compass' | 'knots' | 'campfire' | 'knowledge';

export type DifficultyLevel = 'iniciante' | 'lider';

export type ClassTier = 'regular' | 'avancada' | 'agrupada' | 'lideranca';

export interface PathfinderClass {
  id: string;
  name: string;
  tier: ClassTier;
  regularClassId?: string;
  age: string;
  colorHex: string;
  minPoints: number;
  description: string;
  possibleItems: string[];
}

export function getClassTierLabel(tier: ClassTier): string {
  switch (tier) {
    case 'regular':
      return 'Classe Regular';
    case 'avancada':
      return 'Classe Avançada';
    case 'agrupada':
      return 'Classe Agrupada';
    case 'lideranca':
      return 'Líder Master';
  }
}

export interface MeritBadge {
  id: string;
  name: string;
  area: string;
  colorHex: string;
  requirement: string;
}

export interface UnitMascot {
  id: string;
  name: string;
  motto: string;
  bonusText: string;
  startingBonus: {
    energy: number;
    supplies: number;
    morale: number;
  };
}

export type DirectionKey = 'N' | 'NE' | 'L' | 'SE' | 'S' | 'SO' | 'O' | 'NO';

export interface CompassStep {
  direction: DirectionKey;
  azimuth: number;
  steps: number;
  clue: string;
}

export interface CompassMission {
  id: string;
  title: string;
  briefing: string;
  gridSize: number;
  start: { x: number; y: number };
  goal: { x: number; y: number };
  obstacles: Array<{ x: number; y: number; label: string; kind: 'river' | 'cliff' | 'swamp' }>;
  routeHint: CompassStep[];
  maxMoves: number;
}

export type KnotId =
  | 'no-direito'
  | 'lais-de-guia'
  | 'volta-do-fiel'
  | 'no-de-escota'
  | 'volta-da-ribeira'
  | 'no-oito';

export interface KnotChallengeItem {
  id: KnotId;
  name: string;
  category: string;
  scenario: string;
  keyTip: string;
  wrongNames: string[];
  stepsInOrder: string[];
}

export interface CampfireQuestion {
  id: string;
  mode: 'fire' | 'backpack';
  title: string;
  scenario: string;
  // For 'fire' mode
  targetFireName?: string;
  fireOptions?: Array<{
    id: string;
    name: string;
    structure: string;
    bestUse: string;
  }>;
  safetyChoices?: Array<{
    id: string;
    label: string;
    isCorrect: boolean;
  }>;
  explanation: string;
  // For 'backpack' mode
  maxWeightKg?: number;
  requiredCategoryCount?: number;
  items?: Array<{
    id: string;
    name: string;
    weightKg: number;
    essential: boolean;
    reason: string;
  }>;
}

export interface KnowledgeQuestion {
  id: string;
  topic:
    | 'Voto e Lei'
    | 'Símbolos e História'
    | 'Ordem Unida'
    | 'Primeiros Socorros'
    | 'Natureza e Bíblia'
    | 'Leitura Bíblica';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BibleReadingTopic {
  id: string;
  title: string;
  reference: string;
  theme: string;
  classId: string;
  className: string;
  tier: 'regular' | 'avancada' | 'lideranca';
  keyVerse: string;
  summary: string;
  reflection: string;
}

export interface TrailNode {
  index: number;
  title: string;
  zone: string;
  moduleClassName?: string;
  challengeType: ChallengeType;
  badgeRewardId?: string;
  pointsReward: number;
  missionIndex?: number;
  knotId?: KnotId;
  campfireId?: string;
  questionIds?: string[];
}

export interface ClassExpedition {
  classId: string;
  title: string;
  summary: string;
  recommendedLevel: DifficultyLevel;
  stages: TrailNode[];
}

export interface QuickTip {
  id: string;
  resource: 'energy' | 'morale' | 'supplies' | 'general';
  title: string;
  guidance: string;
  actionNote: string;
}

export interface TrailEvent {
  id: string;
  title: string;
  description: string;
  choices: Array<{
    label: string;
    outcomeText: string;
    effects: { energy?: number; supplies?: number; morale?: number; points?: number };
  }>;
}

export const GENERATED_IMAGES = {
  heroCamp: '/src/assets/images/pathfinder_camp_hero_1795715542506.jpg',
  compassMap: '/src/assets/images/pathfinder_compass_map_1795715543048.jpg',
  knotsRope: '/src/assets/images/pathfinder_knots_rope_1795715543309.jpg',
  badgesPatch: '/src/assets/images/pathfinder_badges_patch_1795715542819.jpg',
};

const CORE_PATHFINDER_CLASSES: PathfinderClass[] = [
  {
    id: 'amigo',
    name: 'Amigo',
    tier: 'regular',
    age: '10 anos',
    colorHex: '#2563EB',
    minPoints: 0,
    description: 'Primeiro degrau da caminhada: amizade com Deus, natureza e comunidade.',
    possibleItems: [
      'Memorizar e explicar o Voto e a Lei do Desbravador',
      'Ler o Ano Bíblico Juvenil e os Evangelhos iniciais',
      'Fazer 10 nós básicos (incluindo Nó Direito e Volta do Fiel)',
      'Acender uma fogueira simples respeitando as normas de segurança',
      'Executar comandos básicos de Ordem Unida (Sentido, Descansar e Cobrir)',
    ],
  },
  {
    id: 'amigo-natureza',
    name: 'Amigo da Natureza',
    tier: 'avancada',
    regularClassId: 'amigo',
    age: '10 anos · Avançada',
    colorHex: '#1D4ED8',
    minPoints: 150,
    description: 'Classe avançada de Amigo focada em observação da criação e vida ao ar livre.',
    possibleItems: [
      'Identificar 10 espécies de aves, insetos ou árvores da região',
      'Participar de caminhada silenciosa de observação da natureza',
      'Construir abrigo natural simples sem danificar árvores vivas',
      'Praticar os princípios de Mínimo Impacto em trilha ou parque',
    ],
  },
  {
    id: 'companheiro',
    name: 'Companheiro',
    tier: 'regular',
    age: '11 anos',
    colorHex: '#DC2626',
    minPoints: 250,
    description: 'Companheirismo ativo na unidade, nós básicos e serviço ao próximo.',
    possibleItems: [
      'Manter devoção matinal regular e estudar os milagres de Jesus',
      'Participar de acampamento de fim de semana montando barraca corretamente',
      'Aplicar Nó de Escota e Lais de Guia em situações práticas',
      'Demonstrar primeiros socorros para cortes leves e queimaduras',
      'Realizar conversões simples e marcha em Ordem Unida',
    ],
  },
  {
    id: 'companheiro-excursionismo',
    name: 'Companheiro de Excursionismo',
    tier: 'avancada',
    regularClassId: 'companheiro',
    age: '11 anos · Avançada',
    colorHex: '#B91C1C',
    minPoints: 380,
    description: 'Classe avançada de Companheiro voltada para caminhadas e técnicas mateiras.',
    possibleItems: [
      'Cumprir caminhada de 8 km registrando observações em diário de campo',
      'Acender fogo em condições úmidas utilizando isca seca protegida',
      'Demonstrar 3 sinais de trilha feitos com pedras, gravetos ou capim',
      'Assar pão no espeto (pão de caçador) em brasa controlada',
    ],
  },
  {
    id: 'pesquisador',
    name: 'Pesquisador',
    tier: 'regular',
    age: '12 anos',
    colorHex: '#15803D',
    minPoints: 500,
    description: 'Exploração de trilhas, bússola, leitura bíblica e observação da criação.',
    possibleItems: [
      'Estudar o livro de Atos dos Apóstolos e projetos missionários',
      'Orientar-se por bússola com 8 pontos cardeais e colaterais',
      'Identificar rastros ou pegadas de animais e plantas úteis',
      'Preparar refeição completa em fogueira ao ar livre (Fogo Caçador)',
      'Prestar socorro inicial em casos de insolação e desidratação',
    ],
  },
  {
    id: 'pesquisador-campo-bosque',
    name: 'Pesquisador de Campo e Bosque',
    tier: 'avancada',
    regularClassId: 'pesquisador',
    age: '12 anos · Avançada',
    colorHex: '#166534',
    minPoints: 640,
    description: 'Classe avançada de Pesquisador dedicada à cartografia e sobrevivência em campo.',
    possibleItems: [
      'Desenhar croqui topográfico simples da área de acampamento',
      'Estimar distâncias e seguir rotas usando leitura de azimute em graus',
      'Identificar constelações principais para orientação noturna',
      'Montar filtro natural de decantação para água em emergência',
    ],
  },
  {
    id: 'pioneiro',
    name: 'Pioneiro',
    tier: 'regular',
    age: '13 anos',
    colorHex: '#475569',
    minPoints: 780,
    description: 'Pioneiria, amarras estruturais, fogueiras e liderança prática de acampamento.',
    possibleItems: [
      'Dirigir cultos de pôr do sol ou meditações na unidade',
      'Construir móvel de acampamento usando amarras quadrada e diagonal',
      'Aplicar Volta da Ribeira para arraste seguro de madeiras',
      'Montar Fogo Refletor e Fogo Estrela para aquecimento e cozinha',
      'Organizar mochila de pernoite equilibrando peso e itens essenciais',
    ],
  },
  {
    id: 'pioneiro-novas-fronteiras',
    name: 'Pioneiro de Novas Fronteiras',
    tier: 'avancada',
    regularClassId: 'pioneiro',
    age: '13 anos · Avançada',
    colorHex: '#334155',
    minPoints: 920,
    description: 'Classe avançada de Pioneiro voltada para grandes estruturas e bivaque.',
    possibleItems: [
      'Erguer portal ou torre de vigia estável com amarras múltiplas',
      'Gerenciar escala de cozinha, água e higiene da unidade em campo',
      'Armar bivaque impermeável com lona, paracord e isolante térmico',
      'Conduzir programação de Fogo do Conselho para o clube',
    ],
  },
  {
    id: 'excursionista',
    name: 'Excursionista',
    tier: 'regular',
    age: '14 anos',
    colorHex: '#7C3AED',
    minPoints: 1050,
    description: 'Expedições longas, primeiros socorros e resistência em campo aberto.',
    possibleItems: [
      'Completar expedição a pé de 20 km com pernoite em barraca ou bivaque',
      'Ler cartas topográficas e contornar obstáculos por azimute',
      'Empregar Nó Oito e ancoragens duplas em atividades de segurança',
      'Executar imobilizações básicas e transporte seguro de feridos',
      'Organizar ação solidária ou serviço comunitário com a unidade',
    ],
  },
  {
    id: 'excursionista-mata',
    name: 'Excursionista na Mata',
    tier: 'avancada',
    regularClassId: 'excursionista',
    age: '14 anos · Avançada',
    colorHex: '#6D28D9',
    minPoints: 1200,
    description: 'Classe avançada de Excursionista para autonomia em trilhas exigentes.',
    possibleItems: [
      'Realizar travessia autossuficiente de dois dias em mata fechada',
      'Conduzir simulação de resgate com Cadeira de Bombeiro e Lais de Guia',
      'Executar purificação de água e controle de suprimentos em trilha longa',
      'Avaliar riscos climáticos e escolher local seguro contra enxurradas',
    ],
  },
  {
    id: 'guia',
    name: 'Guia',
    tier: 'regular',
    age: '15 anos',
    colorHex: '#D97706',
    minPoints: 1350,
    description: 'Domínio completo da trilha, exemplo de Voto e Lei e preparo para liderança.',
    possibleItems: [
      'Auxiliar conselheiros na instrução de desbravadores das classes iniciais',
      'Planejar logística completa de caminhada noturna e acampamento',
      'Demonstrar domínio integral de nós, amarras e tipos de fogueira',
      'Comandar pelotão em evoluções completas de Ordem Unida',
      'Desenvolver projeto de serviço missionário e liderança juvenil',
    ],
  },
  {
    id: 'guia-exploracao',
    name: 'Guia de Exploração',
    tier: 'avancada',
    regularClassId: 'guia',
    age: '15 anos · Avançada',
    colorHex: '#B45309',
    minPoints: 1550,
    description: 'Classe avançada de Guia: ápice da formação prática antes da liderança.',
    possibleItems: [
      'Coordenar expedição de Campori integrando múltiplas unidades',
      'Traçar rotas alternativas em mapas topográficos sob imprevistos',
      'Supervisionar oficinas de pioneiria, fogueiras e primeiros socorros',
      'Concluir todas as especialidades de campo rumo ao cartão de Líder',
    ],
  },
];

const REGULAR_GROUPED_ITEMS = CORE_PATHFINDER_CLASSES.filter((c) => c.tier === 'regular').flatMap(
  (cls) => cls.possibleItems.map((item) => `[${cls.name}] ${item}`)
);

const ADVANCED_GROUPED_ITEMS = CORE_PATHFINDER_CLASSES.filter((c) => c.tier === 'avancada').flatMap(
  (cls) => cls.possibleItems.map((item) => `[${cls.name}] ${item}`)
);

const LEADERSHIP_BASE_CLASSES: PathfinderClass[] = [
  {
    id: 'lider',
    name: 'Líder',
    tier: 'lideranca',
    age: '16+ anos · Investidura',
    colorHex: '#1E40AF',
    minPoints: 2500,
    description: 'Formação inicial de liderança: conselheiro de unidade, gestão do clube, classes e devoção.',
    possibleItems: [
      'Concluir as Classes Agrupadas ou estar investido até Guia',
      'Ler o Ano Bíblico e os livros "Caminho a Cristo" e "Mensagens aos Jovens"',
      'Completar o Seminário de Treinamento de Conselheiros e Diretoria (10 horas)',
      'Organizar cantinho da unidade, sistema de méritos e meditações devocionais',
      'Planejar e dirigir acampamento de unidade com segurança integral',
      'Demonstrar domínio de Ordem Unida, nós, amarras, fogueiras e socorros',
    ],
  },
  {
    id: 'lider-master',
    name: 'Líder Máster',
    tier: 'lideranca',
    age: '18+ anos · Master',
    colorHex: '#7C2D12',
    minPoints: 3000,
    description: 'Liderança avançada em coordenação regional, capacitação de diretorias e grandes eventos.',
    possibleItems: [
      'Possuir investidura de Líder e atuar ativamente na diretoria ou coordenação regional',
      'Ministrar seminários de administração, estatuto, finanças e seguro anual do clube',
      'Concluir um Mestrado de Especialidades na área recreativa, missionária ou de campo',
      'Coordenar logística de Campori, Olimpíadas ou Feira de Especialidades',
      'Dirigir Classe Bíblica e programa de discipulado juvenil no clube',
      'Supervisionar segurança em trilhas noturnas, resgate básico e pioneiria estrutural',
    ],
  },
  {
    id: 'lider-master-avancado',
    name: 'Líder Máster Avançado',
    tier: 'lideranca',
    age: '20+ anos · Master Avançado',
    colorHex: '#991B1B',
    minPoints: 3600,
    description: 'Ápice do Ministério dos Desbravadores: história JA, mentoria de líderes e expedições complexas.',
    possibleItems: [
      'Possuir investidura de Líder Máster e mentorar novos candidatos a Líder e Máster',
      'Apresentar pesquisa histórica sobre o Movimento Jovem Adventista e os Desbravadores',
      'Liderar projeto missionário ou impacto comunitário sustentável em nível regional',
      'Concluir dois Mestrados adicionais e conduzir oficinas práticas de campo',
      'Executar expedição autossuficiente com carta topográfica, declinação e orientação astral',
      'Coordenar plano de contingência climática, evacuação e triagem de socorros em campo',
    ],
  },
];

const LEADERSHIP_TRILHA_ITEMS = LEADERSHIP_BASE_CLASSES.flatMap((cls) =>
  cls.possibleItems.map((item) => `[${cls.name}] ${item}`)
);

export const PATHFINDER_CLASSES: PathfinderClass[] = [
  ...CORE_PATHFINDER_CLASSES,
  {
    id: 'agrupadas-regulares',
    name: 'Classes Agrupadas',
    tier: 'agrupada',
    age: '15+ anos · 6 Regulares',
    colorHex: '#0F766E',
    minPoints: 1700,
    description:
      'Junção completa das 6 classes regulares (Amigo a Guia), reunindo todos os requisitos e o percurso estendido de 43 estações sem repetir perguntas.',
    possibleItems: REGULAR_GROUPED_ITEMS,
  },
  {
    id: 'agrupadas-avancadas',
    name: 'Agrupadas Avançadas',
    tier: 'agrupada',
    regularClassId: 'agrupadas-regulares',
    age: '15+ anos · 6 Avançadas',
    colorHex: '#0E7490',
    minPoints: 2150,
    description:
      'Junção integral das 6 classes avançadas (Amigo da Natureza a Guia de Exploração), com 41 estações técnicas exclusivas e zero repetição de perguntas.',
    possibleItems: ADVANCED_GROUPED_ITEMS,
  },
  ...LEADERSHIP_BASE_CLASSES,
  {
    id: 'trilha-lider-master',
    name: 'Trilha de Líder Master',
    tier: 'lideranca',
    age: 'Trilha Completa · 3 Níveis',
    colorHex: '#B45309',
    minPoints: 4200,
    description:
      'Expedição unificada da liderança: reúne todas as estações e requisitos de Líder, Líder Máster e Líder Máster Avançado sem repetir perguntas.',
    possibleItems: LEADERSHIP_TRILHA_ITEMS,
  },
];

export const MERIT_BADGES: MeritBadge[] = [
  {
    id: 'orientacao',
    name: 'Orientação e Bússola',
    area: 'Atividades Recreativas',
    colorHex: '#15803D',
    requirement: 'Completar desafios de azimute e navegação em mapa.',
  },
  {
    id: 'nos-amarras',
    name: 'Nós e Amarras',
    area: 'Atividades Recreativas',
    colorHex: '#B45309',
    requirement: 'Identificar e montar sequências corretas de nós clássicos.',
  },
  {
    id: 'arte-acampar',
    name: 'Arte de Acampar',
    area: 'Atividades Recreativas',
    colorHex: '#047857',
    requirement: 'Planejar fogueiras seguras e equipar a mochila de expedição.',
  },
  {
    id: 'ordem-unida',
    name: 'Ordem Unida',
    area: 'Habilidades Domésticas e Civismo',
    colorHex: '#1D4ED8',
    requirement: 'Acertar comandos de formação, marcha e postura de unidade.',
  },
  {
    id: 'voto-lei',
    name: 'Civismo e Ideais',
    area: 'Atividades Missionárias',
    colorHex: '#DC2626',
    requirement: 'Demonstrar domínio do Voto, Lei, Alvo e símbolos oficiais.',
  },
  {
    id: 'primeiros-socorros',
    name: 'Primeiros Socorros',
    area: 'Ciência e Saúde',
    colorHex: '#B91C1C',
    requirement: 'Resolver situações de socorro e segurança no acampamento.',
  },
  {
    id: 'fogueiras',
    name: 'Fogueiras e Cozinha Mateira',
    area: 'Atividades Recreativas',
    colorHex: '#D97706',
    requirement: 'Construir fogueiras adequadas para cada tipo de terreno e uso.',
  },
  {
    id: 'pioneiria',
    name: 'Pioneiria de Campori',
    area: 'Atividades Recreativas',
    colorHex: '#4338CA',
    requirement: 'Concluir a Expedição Campori alcançando o acampamento final.',
  },
];

export const UNIT_MASCOTS: UnitMascot[] = [
  {
    id: 'aguias-do-rei',
    name: 'Águias do Rei',
    motto: 'Visão firme no alvo',
    bonusText: '+10 Moral inicial da unidade',
    startingBonus: { energy: 100, supplies: 100, morale: 110 },
  },
  {
    id: 'arautos-do-rei',
    name: 'Arautos do Rei',
    motto: 'Voz fiel na missão',
    bonusText: '+10 Energia inicial para trilhas',
    startingBonus: { energy: 110, supplies: 100, morale: 100 },
  },
  {
    id: 'filhos-do-rei',
    name: 'Filhos do Rei',
    motto: 'Coragem em cada passo',
    bonusText: '+10 Suprimentos extras na mochila',
    startingBonus: { energy: 100, supplies: 110, morale: 100 },
  },
  {
    id: 'guardias-do-rei',
    name: 'Guardiãs do Rei',
    motto: 'Zelo, ordem e proteção',
    bonusText: '+5 Energia e +5 Moral inicial',
    startingBonus: { energy: 105, supplies: 100, morale: 105 },
  },
  {
    id: 'mensageiras-do-rei',
    name: 'Mensageiras do Rei',
    motto: 'Prontas para anunciar',
    bonusText: '+5 Suprimentos e +5 Moral inicial',
    startingBonus: { energy: 100, supplies: 105, morale: 105 },
  },
  {
    id: 'servos-do-rei',
    name: 'Servos do Rei',
    motto: 'Amor que se transforma em serviço',
    bonusText: '+5 Energia e +5 Suprimentos iniciais',
    startingBonus: { energy: 105, supplies: 105, morale: 100 },
  },
];

export const DIRECTION_VECTORS: Record<DirectionKey, { dx: number; dy: number; azimuth: number; label: string }> = {
  N: { dx: 0, dy: -1, azimuth: 0, label: 'Norte' },
  NE: { dx: 1, dy: -1, azimuth: 45, label: 'Nordeste' },
  L: { dx: 1, dy: 0, azimuth: 90, label: 'Leste' },
  SE: { dx: 1, dy: 1, azimuth: 135, label: 'Sudeste' },
  S: { dx: 0, dy: 1, azimuth: 180, label: 'Sul' },
  SO: { dx: -1, dy: 1, azimuth: 225, label: 'Sudoeste' },
  O: { dx: -1, dy: 0, azimuth: 270, label: 'Oeste' },
  NO: { dx: -1, dy: -1, azimuth: 315, label: 'Noroeste' },
};

export const COMPASS_MISSIONS: CompassMission[] = [
  {
    id: 'trilha-córrego',
    title: 'Travessia do Córrego Claro',
    briefing: 'Parta do marco inicial até o Acampamento Base desviando dos trechos de rio e penhasco usando a bússola.',
    gridSize: 5,
    start: { x: 0, y: 4 },
    goal: { x: 4, y: 0 },
    obstacles: [
      { x: 1, y: 3, label: 'Rio Fundo', kind: 'river' },
      { x: 2, y: 3, label: 'Rio Fundo', kind: 'river' },
      { x: 2, y: 1, label: 'Penhasco', kind: 'cliff' },
      { x: 3, y: 2, label: 'Brejo', kind: 'swamp' },
    ],
    routeHint: [
      { direction: 'N', azimuth: 0, steps: 2, clue: 'Siga 2 quadrantes ao Norte (0°).' },
      { direction: 'NE', azimuth: 45, steps: 1, clue: 'Avance 1 quadrante a Nordeste (45°).' },
      { direction: 'L', azimuth: 90, steps: 2, clue: 'Siga 2 quadrantes a Leste (90°).' },
      { direction: 'N', azimuth: 0, steps: 1, clue: 'Suba 1 quadrante ao Norte (0°) até a bandeira.' },
    ],
    maxMoves: 9,
  },
  {
    id: 'pico-ventania',
    title: 'Rota do Pico da Ventania',
    briefing: 'Atravesse o vale rochoso mantendo a leitura exata de azimute até o posto de observação.',
    gridSize: 5,
    start: { x: 0, y: 2 },
    goal: { x: 4, y: 3 },
    obstacles: [
      { x: 1, y: 2, label: 'Paredão', kind: 'cliff' },
      { x: 2, y: 2, label: 'Paredão', kind: 'cliff' },
      { x: 2, y: 4, label: 'Brejo', kind: 'swamp' },
      { x: 3, y: 1, label: 'Rio', kind: 'river' },
    ],
    routeHint: [
      { direction: 'NE', azimuth: 45, steps: 1, clue: 'Mova 1 passo para Nordeste (45°).' },
      { direction: 'L', azimuth: 90, steps: 1, clue: 'Siga 1 passo para Leste (90°).' },
      { direction: 'SE', azimuth: 135, steps: 2, clue: 'Desça 2 passos para Sudeste (135°).' },
      { direction: 'L', azimuth: 90, steps: 1, clue: 'Finalize 1 passo a Leste (90°).' },
    ],
    maxMoves: 8,
  },
  {
    id: 'clareira-noturna',
    title: 'Caminho da Clareira',
    briefing: 'Retorne da torre de vigia para a área de barracas evitando os atoleiros marcados na carta.',
    gridSize: 5,
    start: { x: 4, y: 1 },
    goal: { x: 0, y: 4 },
    obstacles: [
      { x: 3, y: 1, label: 'Brejo', kind: 'swamp' },
      { x: 2, y: 2, label: 'Rio', kind: 'river' },
      { x: 1, y: 2, label: 'Rio', kind: 'river' },
      { x: 2, y: 3, label: 'Penhasco', kind: 'cliff' },
    ],
    routeHint: [
      { direction: 'S', azimuth: 180, steps: 2, clue: 'Desça 2 passos ao Sul (180°).' },
      { direction: 'SO', azimuth: 225, steps: 1, clue: 'Corte 1 passo a Sudoeste (225°).' },
      { direction: 'O', azimuth: 270, steps: 3, clue: 'Caminhe 3 passos a Oeste (270°) até a bandeira.' },
    ],
    maxMoves: 9,
  },
];

export const KNOT_CHALLENGES: KnotChallengeItem[] = [
  {
    id: 'no-direito',
    name: 'Nó Direito',
    category: 'União de Cordas',
    scenario: 'Precisamos unir duas pontas de atadura ou duas cordas secas de mesma espessura que não sofrerão tração extrema.',
    keyTip: 'Regra clássica: "Direita sobre esquerda, depois esquerda sobre direita" formando dois seios entrelaçados.',
    wrongNames: ['Volta do Fiel', 'Lais de Guia', 'Nó de Escota'],
    stepsInOrder: [
      'Cruzar a ponta direita por cima da ponta esquerda.',
      'Dar a primeira meia-volta passando por baixo.',
      'Cruzar agora a ponta esquerda por cima da direita.',
      'Apertar igualmente as quatro pontas formando um nó simétrico.',
    ],
  },
  {
    id: 'lais-de-guia',
    name: 'Lais de Guia',
    category: 'Alça de Salvamento',
    scenario: 'Um colega precisa ser içado com uma alça firme que não aperte nem escorregue sob tensão.',
    keyTip: 'Conhecido como o "rei dos nós": forma uma alça fixa fácil de desatar mesmo após receber grande carga.',
    wrongNames: ['Nó Direito', 'Volta da Ribeira', 'Nó Oito'],
    stepsInOrder: [
      'Fazer um pequeno laço (olhal) no corpo principal da corda.',
      'Passar a ponta livre de baixo para cima através do olhal ("o coelho sai da toca").',
      'Contornar o cabo firme por trás ("dá a volta na árvore").',
      'Retornar a ponta de cima para baixo pelo mesmo olhal e ajustar.',
    ],
  },
  {
    id: 'volta-do-fiel',
    name: 'Volta do Fiel',
    category: 'Ancoragem e Pioneiria',
    scenario: 'Vamos começar a construir um portal de madeira e precisamos prender o cabo firmemente ao tronco inicial.',
    keyTip: 'É o nó padrão para iniciar e finalizar a maioria das amarras (quadrada, diagonal e paralela).',
    wrongNames: ['Nó de Escota', 'Nó Direito', 'Nó Oito'],
    stepsInOrder: [
      'Dar uma volta completa com a corda ao redor do tronco.',
      'Cruzar a ponta por cima da corda firme formando um "X".',
      'Dar uma segunda volta ao redor do tronco no mesmo sentido.',
      'Passar a ponta por baixo da própria cruzada do "X" e tensionar.',
    ],
  },
  {
    id: 'no-de-escota',
    name: 'Nó de Escota',
    category: 'União de Cordas Diferentes',
    scenario: 'Na cerimônia de hasteamento, precisamos unir uma corda grossa a outra bem mais fina sem que o nó deslize.',
    keyTip: 'Ideal para unir cabos de diâmetros diferentes ou molhados; forma um seio na corda mais grossa.',
    wrongNames: ['Volta do Fiel', 'Lais de Guia', 'Nó Direito'],
    stepsInOrder: [
      'Fazer uma dobra (seio) na extremidade da corda mais grossa.',
      'Passar a corda fina de baixo para cima por dentro do seio.',
      'Contornar por trás as duas pernas da corda grossa.',
      'Passar a ponta fina por baixo dela mesma (entre ela e o seio) e apertar.',
    ],
  },
  {
    id: 'volta-da-ribeira',
    name: 'Volta da Ribeira',
    category: 'Tração de Madeiras',
    scenario: 'A unidade cortou um tronco caído para o banco da fogueira e precisa arrastá-lo pelo caminho sem o nó soltar durante o puxão.',
    keyTip: 'Quanto maior a tração no cabo, mais firme o nó abraça a madeira — e desfaz rápido quando aliviado.',
    wrongNames: ['Nó Oito', 'Nó Direito', 'Lais de Guia'],
    stepsInOrder: [
      'Passar a corda ao redor do tronco formando um laço amplo.',
      'Passar a ponta livre por cima e depois por baixo do cabo firme.',
      'Enrolar a ponta livre de 3 a 4 voltas sobre o próprio laço ao redor do tronco.',
      'Puxar o cabo firme para travar as voltas contra a casca da madeira.',
    ],
  },
  {
    id: 'no-oito',
    name: 'Nó Oito',
    category: 'Trava e Segurança',
    scenario: 'Precisamos fazer um nó de trava na extremidade da corda de rapel ou de uma roldana para impedir que escape do mosquetão.',
    keyTip: 'Mais volumoso e seguro que o nó simples, e muito mais fácil de desatar após suportar peso.',
    wrongNames: ['Volta da Ribeira', 'Nó de Escota', 'Volta do Fiel'],
    stepsInOrder: [
      'Formar um seio simples próximo à extremidade da corda.',
      'Passar a ponta livre por cima do cabo firme formando um laço.',
      'Contornar por trás do cabo firme e trazer a ponta de volta à frente.',
      'Enfiar a ponta pelo primeiro laço desenhando o formato do número 8.',
    ],
  },
];

export const CAMPFIRE_CHALLENGES: CampfireQuestion[] = [
  {
    id: 'fogo-conselho',
    mode: 'fire',
    title: 'Cerimônia de Fogo do Conselho',
    scenario: 'À noite, todo o clube vai se reunir ao redor da fogueira para cantos, histórias e meditação. Precisamos de chama alta, luminosa e estável.',
    targetFireName: 'Fogo Pirâmide (ou Fogo do Conselho)',
    fireOptions: [
      {
        id: 'piramide',
        name: 'Fogo Pirâmide / Conselho',
        structure: 'Toras cruzadas em torre ou cone piramidal com gravetos secos no centro',
        bestUse: 'Iluminação noturna, aquecimento amplo e reuniões de clube',
      },
      {
        id: 'cacador',
        name: 'Fogo Caçador',
        structure: 'Duas toras grossas paralelas em formato de V fechado apoiando panelas',
        bestUse: 'Cozinhar em panelas e controlar brasas com vento lateral',
      },
      {
        id: 'estrela',
        name: 'Fogo Estrela',
        structure: 'Cinco ou seis toras dispostas como raios convergindo ao centro',
        bestUse: 'Fogueira de longa duração empurrando as pontas aos poucos',
      },
    ],
    safetyChoices: [
      { id: 's1', label: 'Limpar 2 metros de folha seca ao redor, cercar com pedras secas e manter balde de água/areia próximo.', isCorrect: true },
      { id: 's2', label: 'Acender diretamente embaixo de uma árvore baixa para proteger da sereno noturno.', isCorrect: false },
      { id: 's3', label: 'Usar pedras retiradas de dentro do rio porque são mais resistentes e nunca racham.', isCorrect: false },
    ],
    explanation: 'O Fogo Pirâmide/Conselho produz chama vertical e acolhedora. Nunca use pedras úmidas de rio (podem estourar com o vapor interno) e mantenha a área limpa longe de copas de árvores.',
  },
  {
    id: 'fogo-cacador',
    mode: 'fire',
    title: 'Cozinha Mateira da Unidade',
    scenario: 'Hora do almoço no acampamento! A unidade precisa cozinhar arroz e feijão em duas panelas usando o mínimo de vento e máximo de apoio.',
    targetFireName: 'Fogo Caçador',
    fireOptions: [
      {
        id: 'cacador',
        name: 'Fogo Caçador',
        structure: 'Duas toras grossas verdes em V ligeiramente aberto contra o vento',
        bestUse: 'Apoiar panelas e concentrar calor diretamente sob os utensílios',
      },
      {
        id: 'refletor',
        name: 'Fogo Refletor',
        structure: 'Parede de troncos empilhados atrás das chamas voltada para o abrigo',
        bestUse: 'Refletir calor para uma barraca aberta ou assar pão no espeto',
      },
      {
        id: 'estrela',
        name: 'Fogo Estrela',
        structure: 'Pontas de troncos encostadas no centro sem apoio paralelo',
        bestUse: 'Manter brasa contínua durante a madrugada',
      },
    ],
    safetyChoices: [
      { id: 's1', label: 'Posicionar a abertura maior do V voltada para a direção do vento e apagar com água/terra ao concluir.', isCorrect: true },
      { id: 's2', label: 'Deixar as brasas cobertas apenas com folhas secas para reacender no jantar.', isCorrect: false },
      { id: 's3', label: 'Montar o fogo dentro do vestíbulo da barraca caso comece a garoar.', isCorrect: false },
    ],
    explanation: 'No Fogo Caçador, a boca larga do V capta o oxigênio do vento enquanto a extremidade estreita apoia panelas menores com firmeza.',
  },
  {
    id: 'mochila-trilha',
    mode: 'backpack',
    title: 'Mochila de Caminhada na Serra',
    scenario: 'A unidade fará uma trilha de 12 km com previsão de chuva leve no fim da tarde. Monte a mochila respeitando o limite máximo de 7,0 kg!',
    maxWeightKg: 7.0,
    requiredCategoryCount: 5,
    items: [
      { id: 'cantil', name: 'Cantil com 1,5L de água', weightKg: 1.6, essential: true, reason: 'Hidratação indispensável em qualquer trilha.' },
      { id: 'capa', name: 'Capa de chuva / poncho leve', weightKg: 0.5, essential: true, reason: 'Previsão de chuva na serra exige proteção térmica.' },
      { id: 'socorros', name: 'Kit compacto de primeiros socorros', weightKg: 0.7, essential: true, reason: 'Segurança obrigatória da unidade.' },
      { id: 'bussola', name: 'Bússola e mapa em saco estanque', weightKg: 0.3, essential: true, reason: 'Orientação e proteção contra umidade.' },
      { id: 'lanterna', name: 'Lanterna de cabeça com pilhas extras', weightKg: 0.4, essential: true, reason: 'Previne imprevistos no cair da tarde.' },
      { id: 'lanche', name: 'Lanche energético e frutas secas', weightKg: 0.8, essential: true, reason: 'Reposição de energia na caminhada.' },
      { id: 'caixa-som', name: 'Caixa de som pesada com bateria', weightKg: 2.8, essential: false, reason: 'Peso inútil e perturba a fauna silvestre.' },
      { id: 'panela-ferro', name: 'Frigideira grande de ferro fundido', weightKg: 3.1, essential: false, reason: 'Excessivamente pesada para trilha rápida.' },
      { id: 'console', name: 'Tablet e carregador portátil duplo', weightKg: 1.4, essential: false, reason: 'Desnecessário para o propósito da caminhada.' },
    ],
    explanation: 'Uma boa mochila de trilha prioriza água, proteção contra chuva, primeiros socorros, orientação, luz e energia, mantendo o centro de gravidade leve.',
  },
  {
    id: 'mochila-pernoite',
    mode: 'backpack',
    title: 'Bivaque e Pernoite em Campo',
    scenario: 'Desafio de Pioneiro: pernoite ao ar livre sob céu estrelado. Escolha os equipamentos essenciais respeitando o limite de 8,5 kg!',
    maxWeightKg: 8.5,
    requiredCategoryCount: 5,
    items: [
      { id: 'isolante', name: 'Isolante térmico de espuma', weightKg: 0.6, essential: true, reason: 'Evita perda de calor para o solo frio.' },
      { id: 'saco-dormir', name: 'Saco de dormir compacto', weightKg: 1.8, essential: true, reason: 'Proteção térmica essencial durante a noite.' },
      { id: 'cordinha', name: 'Corda de sisal / paracord (10m)', weightKg: 0.5, essential: true, reason: 'Para armar abrigo e fazer amarras.' },
      { id: 'lona', name: 'Lona impermeável 3x2m', weightKg: 1.2, essential: true, reason: 'Cobertura contra orvalho ou chuva noturna.' },
      { id: 'isca-fogo', name: 'Fósforos em pote vedado e canivete', weightKg: 0.4, essential: true, reason: 'Preparo seguro de fogo e ferramentas.' },
      { id: 'biblia', name: 'Bíblia de bolso e caderno de classe', weightKg: 0.5, essential: true, reason: 'Devoção matinal e registro da trilha.' },
      { id: 'travesseiro', name: 'Travesseiro ortopédico grande', weightKg: 1.9, essential: false, reason: 'Ocupa volume demais; use roupas dobradas.' },
      { id: 'enlatado-vidro', name: 'Potes de vidro com conserva', weightKg: 2.6, essential: false, reason: 'Pesados e frágeis para transportar em mochila.' },
    ],
    explanation: 'No pernoite mateiro, isolamento do solo, abrigo impermeável, fogo protegido e devoção matinal garantem conforto e segurança sem peso morto.',
  },
];

export const KNOWLEDGE_QUESTIONS: KnowledgeQuestion[] = [
  {
    id: 'q1-voto',
    topic: 'Voto e Lei',
    question: 'Qual é a frase exata que abre o Voto do Desbravador?',
    options: [
      'Pela graça de Deus, serei puro, bondoso e leal...',
      'Com a força da minha unidade, prometo sempre acampar...',
      'Pela fé e disciplina, marcharei com meu clube...',
      'Prometo honrar o lenço amarelo todos os sábados...',
    ],
    correctIndex: 0,
    explanation: 'O Voto oficial diz: "Pela graça de Deus, serei puro, bondoso e leal; guardarei a Lei do Desbravador, serei servo de Deus e amigo de todos."',
  },
  {
    id: 'q2-lei',
    topic: 'Voto e Lei',
    question: 'A Lei do Desbravador possui 8 preceitos. Qual é o PRIMEIRO item da Lei?',
    options: [
      'Andar com a Bíblia limpa',
      'Observar a devoção matinal',
      'Fazer a minha parte',
      'Ter consciência limpa',
    ],
    correctIndex: 1,
    explanation: 'Os 8 itens começam com "Observar a devoção matinal", seguidos por cumprir fielmente a parte, cuidar do corpo, manter a consciência limpa, ser cortês e obediente, andar com reverência na casa de Deus, ter sempre um cântico no coração e ir aonde Deus mandar.',
  },
  {
    id: 'q3-alvo-lema',
    topic: 'Voto e Lei',
    question: 'Qual é o Lema oficial do Clube de Desbravadores?',
    options: [
      'Salvar do pecado e guiar no serviço',
      'A mensagem do advento a todo o mundo em minha geração',
      'O amor de Cristo me motiva',
      'Unidos pela natureza e pela cruz',
    ],
    correctIndex: 2,
    explanation: 'O Lema é "O amor de Cristo me motiva" (2 Coríntios 5:14). Já "A mensagem do advento a todo o mundo em minha geração" é o Alvo!',
  },
  {
    id: 'q4-triangulo',
    topic: 'Símbolos e História',
    question: 'No emblema oficial (D1), os três lados do triângulo vermelho representam o desenvolvimento:',
    options: [
      'Físico, Mental e Espiritual',
      'Histórico, Bíblico e Recreativo',
      'Individual, Familiar e Comunitário',
      'Matinal, Vespertino e Noturno',
    ],
    correctIndex: 0,
    explanation: 'O triângulo simboliza a Trindade e o desenvolvimento equilibrado de todo desbravador: Físico, Mental e Espiritual (Lucas 2:52).',
  },
  {
    id: 'q5-cores',
    topic: 'Símbolos e História',
    question: 'O que representa a cor AMARELA no lenço e nos símbolos dos Desbravadores?',
    options: [
      'A pureza de coração e de caráter',
      'A excelência dos ideais e o padrão elevado de caráter',
      'A lealdade ao clube e à bandeira nacional',
      'O sacrifício de Cristo na cruz',
    ],
    correctIndex: 1,
    explanation: 'Amarelo significa excelência; Vermelho representa o sacrifício de Cristo; Branco simboliza pureza; Azul representa lealdade.',
  },
  {
    id: 'q6-escudo-espada',
    topic: 'Símbolos e História',
    question: 'Dentro do triângulo D1, o Escudo e a Espada representam respectivamente:',
    options: [
      'Coragem na trilha e técnica de corte de lenha',
      'Proteção (Escudo da Fé) e a Bíblia (Espada do Espírito)',
      'Autoridade da diretoria e ordem unida',
      'Campori mundial e desfiles cívicos',
    ],
    correctIndex: 1,
    explanation: 'Com base em Efésios 6:16-17, o escudo representa a fé que protege contra o mal, e a espada simboliza a Palavra de Deus.',
  },
  {
    id: 'q7-ordem-sentido',
    topic: 'Ordem Unida',
    question: 'Em Ordem Unida, ao comando de "Sentido!", qual é a postura correta do desbravador?',
    options: [
      'Pés afastados na largura dos ombros e mãos atrás das costas',
      'Calcanhares unidos, pontas dos pés afastadas (~45°), braços estendidos ao longo do corpo e olhar fixo à frente',
      'Mão direita no peito em continência imediata',
      'Joelho esquerdo flexionado pronto para marchar',
    ],
    correctIndex: 1,
    explanation: 'Na posição de Sentido, o desbravador permanece imóvel, ereto, calcanhares unidos, mãos espalmadas junto às coxas e olhar ao horizonte.',
  },
  {
    id: 'q8-ordem-maranata',
    topic: 'Ordem Unida',
    question: 'Qual é o significado da saudação oficial dos Desbravadores, "Maranata!"?',
    options: [
      'Sempre alerta na mata',
      'O Senhor logo vem',
      'Unidade forte e fiel',
      'Paz no acampamento',
    ],
    correctIndex: 1,
    explanation: '"Maranata" vem do aramaico e significa "O Senhor vem!" ou "Vem, Senhor Jesus!", usada com a saudação dos quatro dedos unidos (exceto o polegar dobrado sobre a palma).',
  },
  {
    id: 'q9-saudacao-dedos',
    topic: 'Símbolos e História',
    question: 'Na saudação Maranata, os quatro dedos estendidos da mão direita significam:',
    options: [
      'Amar, Servir, Acampar e Obedecer',
      'As quatro pontas da bússola',
      'Amar, Anunciar, Aguardar e Apressar a volta de Jesus',
      'As quatro classes avançadas do clube',
    ],
    correctIndex: 2,
    explanation: 'Os quatro dedos representam os 4 "As": Amar, Anunciar, Apressar e Aguardar a vinda de Cristo; o polegar dobrado lembra o desbravador reverente diante de Deus.',
  },
  {
    id: 'q10-dia-mundial',
    topic: 'Símbolos e História',
    question: 'Em qual mês se celebra tradicionalmente o Dia Mundial dos Desbravadores?',
    options: [
      'Março',
      'Julho',
      'Setembro',
      'Novembro',
    ],
    correctIndex: 2,
    explanation: 'O Dia Mundial dos Desbravadores é celebrado anualmente no mês de setembro (terceiro sábado), mês que marcou a oficialização mundial do programa em 1950.',
  },
  {
    id: 'q11-socorros-queimadura',
    topic: 'Primeiros Socorros',
    question: 'Durante o preparo do jantar mateiro, um colega sofreu uma queimadura leve de 1º grau no antebraço. Qual a primeira conduta correta?',
    options: [
      'Passar pasta de dente ou manteiga para aliviar o ardor',
      'Resfriar imediatamente em água corrente limpa (temperatura ambiente/fria) por cerca de 10 a 15 minutos',
      'Estourar imediatamente qualquer bolha visível com agulha',
      'Enrolar firme com algodão seco sem lavar',
    ],
    correctIndex: 1,
    explanation: 'Água corrente limpa e fresca reduz a temperatura do tecido e alivia a dor. Nunca se deve aplicar manteiga, pasta de dente ou pó de café.',
  },
  {
    id: 'q12-socorros-desidratacao',
    topic: 'Primeiros Socorros',
    question: 'Numa caminhada sob sol forte, um desbravador sente tontura, pele quente e sede intensa. O que fazer primeiro?',
    options: [
      'Acelerar o passo para chegar logo ao acampamento',
      'Levar à sombra, afrouxar roupas/lenço, hidratar em pequenos goles e resfriar com compressas úmidas',
      'Dar café bem quente para subir a pressão',
      'Fazer o desbravador correr em círculos',
    ],
    correctIndex: 1,
    explanation: 'Sinais de insolação/exaustão térmica exigem sombra imediata, ventilação, repouso, afrouxamento de vestes e hidratação gradual.',
  },
  {
    id: 'q13-natureza-pegadas',
    topic: 'Natureza e Bíblia',
    question: 'Ao encontrar uma trilha ecológica, qual princípio resume a ética do Desbravador na natureza ("Mínimo Impacto")?',
    options: [
      'Abrir novas picadas cortando arbustos com facão em toda curva',
      'Não tirar nada além de fotos, não deixar nada além de pegadas, não matar nada além do tempo',
      'Enterrar embalagens plásticas perto das raízes das árvores',
      'Levar mudas silvestres sem autorização como lembrança',
    ],
    correctIndex: 1,
    explanation: 'A preservação da criação de Deus exige recolher todo lixo produzido, permanecer nas trilhas demarcadas e respeitar fauna e flora.',
  },
  {
    id: 'q14-ordem-cobrir',
    topic: 'Ordem Unida',
    question: 'Quando o instrutor comanda "Cobrir!" na fila em coluna, o que o desbravador deve fazer?',
    options: [
      'Colocar o boné na cabeça rapidamente',
      'Estender o braço esquerdo à frente com a mão fechada até encostar levemente no ombro do colega da frente para alinhar a distância',
      'Cruzar os braços atrás do corpo em posição de descansar',
      'Girar 180 graus pelo lado esquerdo',
    ],
    correctIndex: 1,
    explanation: 'O comando "Cobrir!" serve para alinhar os desbravadores em coluna mantendo a distância padrão de um braço estendido.',
  },
  // Perguntas complementares das Classes Regulares (sem repetições nas Classes Agrupadas)
  {
    id: 'q15-voto-servo',
    topic: 'Voto e Lei',
    question: 'No Voto do Desbravador, a expressão "serei servo de Deus e amigo de todos" destaca qual atitude prática?',
    options: [
      'Obedecer a Deus apenas durante as reuniões de domingo do clube',
      'Colocar Deus em primeiro lugar e tratar todas as pessoas com respeito, cooperação e serviço',
      'Competir contra outras unidades para provar superioridade',
      'Fazer amizades apenas com colegas da mesma faixa etária',
    ],
    correctIndex: 1,
    explanation: 'Servir a Deus e ser amigo de todos significa viver os princípios cristãos na família, escola, igreja e comunidade.',
  },
  {
    id: 'q16-lei-corpo',
    topic: 'Voto e Lei',
    question: 'Qual item da Lei do Desbravador incentiva alimentação saudável, ar puro, água pura, exercício e descanso?',
    options: [
      'Andar com reverência na casa de Deus',
      'Cuidar do meu corpo',
      'Ser cortês e obediente',
      'Ter sempre um cântico no coração',
    ],
    correctIndex: 1,
    explanation: 'Cuidar do meu corpo envolve temperança, higiene, sono adequado e prática dos oito remédios naturais.',
  },
  {
    id: 'q17-lei-cantico',
    topic: 'Voto e Lei',
    question: 'Em 1949, Henry Bergh compôs o Hino oficial dos Desbravadores, cuja letra reforça a alegria e o espírito do item:',
    options: [
      'Ter sempre um cântico no coração',
      'Fazer a minha parte no acampamento apenas à noite',
      'Apenas marchar em silêncio nos desfiles',
      'Decorar datas históricas sem cantar',
    ],
    correctIndex: 0,
    explanation: 'O Hino dos Desbravadores ("Nós somos os Desbravadores...") transmite esperança, alegria e coragem alinhadas à Lei.',
  },
  {
    id: 'q18-bandeira-desbravadores',
    topic: 'Símbolos e História',
    question: 'A Bandeira oficial dos Desbravadores possui quatro retângulos principais alternados nas cores:',
    options: [
      'Verde e amarelo',
      'Azul e branco',
      'Vermelho e preto',
      'Cinza e dourado',
    ],
    correctIndex: 1,
    explanation: 'A bandeira traz dois retângulos azuis (lealdade) e dois brancos (pureza), com o triângulo oficial no centro.',
  },
  {
    id: 'q19-lenco-anel',
    topic: 'Símbolos e História',
    question: 'Qual emblema oficial dos Desbravadores normalmente é exibido no prendedor (anel) do lenço amarelo?',
    options: [
      'O emblema D1 (triângulo com escudo e espada) ou D2',
      'Apenas o mapa do estado onde o clube fica',
      'Uma bússola sem ponteiros',
      'O símbolo exclusivo de esportes olímpicos',
    ],
    correctIndex: 0,
    explanation: 'O lenço amarelo é ajustado com prendedor oficial trazendo o triângulo do Clube, símbolo da entrega e compromisso.',
  },
  {
    id: 'q20-historia-clube',
    topic: 'Símbolos e História',
    question: 'Em que ano a Associação Geral da Igreja Adventista oficializou mundialmente o programa dos Desbravadores?',
    options: [
      '1922',
      '1950',
      '1968',
      '1984',
    ],
    correctIndex: 1,
    explanation: 'Em agosto de 1950, a Associação Geral aprovou o Clube de Desbravadores para o mundo todo, com Laurence Skinner como diretor mundial.',
  },
  {
    id: 'q21-ordem-descansar',
    topic: 'Ordem Unida',
    question: 'Partindo da posição de "Sentido!", o que o desbravador executa ao comando de "Descansar!"?',
    options: [
      'Senta-se imediatamente no chão mantendo a fila',
      'Desloca o pé esquerdo cerca de 30 cm para o lado e une as mãos atrás das costas mantendo postura firme',
      'Abaixa a cabeça e cruza os braços na frente do peito',
      'Sai de forma para beber água sem autorização',
    ],
    correctIndex: 1,
    explanation: 'Em "Descansar!", abre-se a base com o pé esquerdo e repousam-se as mãos atrás das costas, com a mão direita segurando o punho esquerdo.',
  },
  {
    id: 'q22-ordem-meia-volta',
    topic: 'Ordem Unida',
    question: 'Na Ordem Unida brasileira padrão dos Desbravadores, para qual lado e quantos graus se gira no comando "Meia-volta, volver!"?',
    options: [
      '90 graus pelo lado direito',
      '180 graus pelo lado esquerdo',
      '360 graus pelo lado direito',
      '45 graus pelo lado esquerdo',
    ],
    correctIndex: 1,
    explanation: 'Em "Meia-volta, volver!", executa-se giro de 180° pelo lado esquerdo sobre o calcanhar esquerdo, unindo depois o pé direito.',
  },
  {
    id: 'q23-ordem-marche',
    topic: 'Ordem Unida',
    question: 'Ao comando de "Ordinário, marche!", com qual pé toda a unidade deve romper a marcha simultaneamente?',
    options: [
      'Com o pé direito',
      'Com o pé esquerdo',
      'Qualquer pé à escolha do capitão',
      'Dando um salto com os dois pés juntos',
    ],
    correctIndex: 1,
    explanation: 'Toda marcha militar ou de Ordem Unida começa rompendo com o pé esquerdo, mantendo cadência uniforme.',
  },
  {
    id: 'q24-socorros-hemorragia',
    topic: 'Primeiros Socorros',
    question: 'Ao atender um corte com sangramento moderado em um colega durante o acampamento, qual é o passo correto?',
    options: [
      'Aplicar terra seca da trilha para estancar o sangue',
      'Proteger as mãos, lavar ao redor com água limpa e comprimir diretamente com gaze ou pano limpo',
      'Fazer um torniquete apertado no braço para qualquer arranhão',
      'Deixar a ferida aberta ao vento sem proteção',
    ],
    correctIndex: 1,
    explanation: 'A compressão direta com gaze limpa aliada à higienização controla a maioria dos sangramentos superficiais com segurança.',
  },
  {
    id: 'q25-socorros-desmaio',
    topic: 'Primeiros Socorros',
    question: 'Se um desbravador sentir tontura súbita e sofrer um desmaio leve durante a formatura ao sol, o que fazer primeiro?',
    options: [
      'Sacudir pelos ombros e dar água imediatamente enquanto está desacordado',
      'Deitar a pessoa em local fresco e ventilado, afrouxar lenço/colarinho e elevar suavemente as pernas se não houver trauma',
      'Mantê-la em pé apoiada em dois colegas sob o sol',
      'Colocar álcool forte diretamente em suas narinas',
    ],
    correctIndex: 1,
    explanation: 'Deitar em sombra, afrouxar roupas e elevar as pernas melhora o retorno sanguíneo ao cérebro; nunca dê líquidos a alguém inconsciente.',
  },
  {
    id: 'q26-socorros-picada',
    topic: 'Primeiros Socorros',
    question: 'Em uma picada simples de abelha (sem alergia grave), como remover o ferrão que ficou preso na pele?',
    options: [
      'Apertar a pontinha do ferrão com os dedos ou pinça esmagando a bolsa de veneno',
      'Raspar lateralmente com a borda limpa de um cartão ou espátula e aplicar compressa fria no local',
      'Aquecer o local com brasa de fogueira',
      'Cobrir imediatamente com lama fria',
    ],
    correctIndex: 1,
    explanation: 'Raspar lateralmente evita espremer o saco de veneno preso ao ferrão; depois lave e aplique compressa fria.',
  },
  {
    id: 'q27-natureza-arvores',
    topic: 'Natureza e Bíblia',
    question: 'Além de oferecer sombra no acampamento, por que as árvores vivas são essenciais para a atmosfera e o ciclo da água?',
    options: [
      'Consomem todo o oxigênio do planeta e impedem chuvas',
      'Realizam fotossíntese liberando oxigênio, retêm água no solo e protegem a biodiversidade',
      'Servem apenas para marcar caminhos cortando a casca com canivete',
      'Aumentam a erosão das encostas',
    ],
    correctIndex: 1,
    explanation: 'As florestas purificam o ar, alimentam lençóis freáticos e abrigam inúmeras espécies criadas por Deus.',
  },
  {
    id: 'q28-natureza-nuvens',
    topic: 'Natureza e Bíblia',
    question: 'Ao observar grandes nuvens verticais escuras em forma de bigorna (Cumulonimbus) se formando no horizonte, a unidade deve:',
    options: [
      'Subir ao ponto mais alto e descampado da montanha para ver melhor',
      'Antecipar possível tempestade com raios e vento forte, buscando abrigo baixo e seguro longe de árvores isoladas',
      'Entrar em rios ou lagos abertos para se refrescar',
      'Armar mastros metálicos altos no meio do campo aberto',
    ],
    correctIndex: 1,
    explanation: 'Nuvens Cumulonimbus anunciam tempestades intensas e descargas elétricas; evite topos, árvores isoladas e água aberta.',
  },
  {
    id: 'q29-natureza-agua',
    topic: 'Natureza e Bíblia',
    question: 'Em um acampamento rústico sem banheiros prontos, qual distância mínima uma fossa sanitária deve ficar de rios ou nascentes?',
    options: [
      'Apenas 2 metros da margem',
      'Pelo menos 50 a 60 metros de distância, em terreno abaixo do ponto de captação de água',
      'Exatamente dentro de córregos secos',
      'Ao lado da barraca de cozinha',
    ],
    correctIndex: 1,
    explanation: 'Manter distância mínima segura (50–60m) e abaixo das fontes de água evita contaminação do lençol freático e da unidade.',
  },
  {
    id: 'q30-ideais-objetivo',
    topic: 'Voto e Lei',
    question: 'Qual frase define oficialmente o Objetivo do Clube de Desbravadores?',
    options: [
      'Acampar todos os meses do ano',
      'Salvar do pecado e guiar no serviço',
      'Conquistar o maior número de troféus em desfiles',
      'Formar atletas de aventura na natureza',
    ],
    correctIndex: 1,
    explanation: 'O Objetivo "Salvar do pecado e guiar no serviço" resume a missão espiritual e prática de todo o Ministério dos Desbravadores.',
  },
  // Perguntas exclusivas das Classes Avançadas
  {
    id: 'adv1-observacao-aves',
    topic: 'Natureza e Bíblia',
    question: 'Em uma caminhada silenciosa de Amigo da Natureza para observar aves e insetos, qual atitude está correta?',
    options: [
      'Usar lanterna forte e assobiar próximo aos ninhos para atrair as aves',
      'Manter distância segura, evitar movimentos bruscos e não tocar em ovos ou filhotes',
      'Recolher ninhos vazios da copa das árvores como amostra para o clube',
      'Espalhar migalhas de biscoito industrializado ao redor das tocas',
    ],
    correctIndex: 1,
    explanation: 'A observação responsável da criação de Deus exige silêncio, distância e respeito integral aos habitats naturais.',
  },
  {
    id: 'adv2-abrigo-natural',
    topic: 'Natureza e Bíblia',
    question: 'Ao montar um abrigo natural simples na classe Amigo da Natureza, qual material deve ser utilizado?',
    options: [
      'Ramos verdes cortados diretamente de árvores jovens da trilha',
      'Galhos caídos no solo, folhas secas e troncos já derrubados naturalmente',
      'Cascas arrancadas do tronco de árvores vivas para vedação',
      'Cipós vivos cortados com facão ao redor do acampamento',
    ],
    correctIndex: 1,
    explanation: 'Nunca se deve cortar árvores ou plantas vivas para abrigo; utilizam-se apenas galhos secos e folhagem caída no chão.',
  },
  {
    id: 'adv3-residuos-trilha',
    topic: 'Natureza e Bíblia',
    question: 'Durante uma trilha ecológica, o que a unidade deve fazer com cascas de frutas e sobras orgânicas?',
    options: [
      'Jogar no mato à beira da trilha porque se decompõem em poucas horas',
      'Guardar em saco próprio na mochila e retornar com tudo até o descarte adequado',
      'Esconder embaixo de pedras grandes longe da vista',
      'Lançar em córregos para alimentar os peixes',
    ],
    correctIndex: 1,
    explanation: 'Mesmo resíduos orgânicos levam meses para se decompor, atraem animais para perto das trilhas e alteram a dieta silvestre.',
  },
  {
    id: 'adv4-sinais-trilha',
    topic: 'Símbolos e História',
    question: 'Na classe Companheiro de Excursionismo, uma pedra pequena colocada exatamente sobre uma pedra maior indica qual sinal de trilha?',
    options: [
      'Perigo à frente ou barranco instável',
      'Caminho certo — siga em frente nesta direção',
      'Acampamento montado a 500 metros',
      'Retornar imediatamente ao ponto de partida',
    ],
    correctIndex: 1,
    explanation: 'Nos sinais tradicionais de pista com pedras, uma pedra pequena sobre outra maior confirma "este é o caminho certo".',
  },
  {
    id: 'adv5-fogo-umido',
    topic: 'Natureza e Bíblia',
    question: 'Para acender uma fogueira em terreno úmido (Companheiro de Excursionismo), qual procedimento funciona melhor?',
    options: [
      'Empilhar galhos grossos molhados direto sobre a grama úmida',
      'Preparar uma base isolada com gravetos secos e lascas internas finas de madeira ("isca seca")',
      'Usar apenas folhas verdes frescas porque geram fumaça densa',
      'Jogar gasolina de lampião sobre troncos encharcados',
    ],
    correctIndex: 1,
    explanation: 'O segredo em clima úmido é isolar o fogo do chão molhado e raspar o interior seco de galhos mortos para formar iscas finas.',
  },
  {
    id: 'adv6-pao-cacador',
    topic: 'Natureza e Bíblia',
    question: 'Ao assar pão de caçador (pão no espeto) na cozinha mateira, qual é a técnica correta?',
    options: [
      'Colocar a massa diretamente no meio da labareda alta para assar rápido',
      'Enrolar a massa em espiral fina num bastão limpo e girar sobre brasas constantes sem chama alta',
      'Fazer uma bola bem grossa de massa e enterrar nas cinzas frias',
      'Usar um galho de árvore tóxica recém-cortado sem descascar',
    ],
    correctIndex: 1,
    explanation: 'O calor suave e contínuo das brasas cozinha a massa por igual por dentro, sem queimar por fora como ocorre nas chamas altas.',
  },
  {
    id: 'adv7-cruzeiro-sul',
    topic: 'Símbolos e História',
    question: 'Em orientação noturna no Hemisfério Sul (Pesquisador de Campo e Bosque), como localizar o Sul usando a constelação do Cruzeiro do Sul?',
    options: [
      'Apontando para a estrela mais brilhante do braço esquerdo',
      'Prolongando o eixo maior (da cabeça aos pés da cruz) cerca de 4,5 vezes e descendo verticalmente ao horizonte',
      'Seguindo a direção oposta ao nascer da Lua cheia',
      'Observando apenas o braço menor da cruz multiplicado por dois',
    ],
    correctIndex: 1,
    explanation: 'Prolongando 4,5 vezes o comprimento do braço maior do Cruzeiro do Sul a partir do pé da cruz chega-se ao Polo Sul Celeste; dali desce-se ao ponto cardeal Sul.',
  },
  {
    id: 'adv8-filtro-agua',
    topic: 'Primeiros Socorros',
    question: 'Após passar água turva por um filtro natural de camadas (brita, areia e carvão), ela já está própria para beber?',
    options: [
      'Sim, porque o carvão e a areia eliminam todos os vírus e bactérias',
      'Não; a filtragem remove sujeira física, mas ainda é obrigatório ferver ou purificar quimicamente antes de beber',
      'Sim, desde que fique descansando 5 minutos ao sol em copo aberto',
      'Apenas se a água tiver passado por uma camada de folhas verdes',
    ],
    correctIndex: 1,
    explanation: 'Filtros naturais improvisados retêm sedimentos sólidos e melhoram o aspecto, mas não eliminam micro-organismos patogênicos — ferva sempre.',
  },
  {
    id: 'adv9-curvas-nivel',
    topic: 'Símbolos e História',
    question: 'Num mapa topográfico (Pesquisador de Campo e Bosque), o que indicam linhas de curvas de nível desenhadas muito próximas umas das outras?',
    options: [
      'Uma planície larga ideal para armar barracas',
      'Um terreno muito íngreme, encosta acentuada ou paredão',
      'Um trecho de lago raso e sem correnteza',
      'Uma estrada pavimentada de fácil acesso',
    ],
    correctIndex: 1,
    explanation: 'Quanto mais próximas estiverem as curvas de nível na carta topográfica, mais rápida é a variação de altitude — ou seja, maior a inclinação do terreno.',
  },
  {
    id: 'adv10-amarras',
    topic: 'Ordem Unida',
    question: 'Na classe Pioneiro de Novas Fronteiras, qual amarra é usada especificamente para unir duas varas que se cruzam em ângulo diferente de 90° (em "X") para travamento estrutural?',
    options: [
      'Amarra Paralela',
      'Amarra Diagonal',
      'Nó Direito simples',
      'Amarra Contínua de mesa',
    ],
    correctIndex: 1,
    explanation: 'A Amarra Diagonal começa com Volta da Ribeira (ou Fiel) e serve para prender peças que se cruzam em "X", dando rigidez a torres e portais.',
  },
  {
    id: 'adv11-local-bivaque',
    topic: 'Natureza e Bíblia',
    question: 'Ao escolher o local do bivaque para pernoite (Pioneiro de Novas Fronteiras), qual critério evita riscos noturnos?',
    options: [
      'Montar exatamente no leito seco de um riacho por ser plano e arenoso',
      'Escolher terreno firme, levemente elevado, drenado e verificar acima se não há galhos mortos soltos',
      'Armar a lona na crista mais exposta do morro durante tempestade elétrica',
      'Encostar a barraca diretamente no pé de um barranco argiloso encharcado',
    ],
    correctIndex: 1,
    explanation: 'Leitos secos podem encher subitamente com chuva na cabeceira, e galhos secos suspensos ("viúvas") oferecem risco de queda com o vento.',
  },
  {
    id: 'adv12-fogo-conselho',
    topic: 'Voto e Lei',
    question: 'Qual é a sequência tradicional de condução espiritual em uma cerimônia de Fogo do Conselho?',
    options: [
      'Começar com silêncio absoluto e encerrar com gincana ruidosa',
      'Iniciar com cânticos alegres, transitar para histórias/hinos reflexivos e encerrar com mensagem bíblica e oração em silêncio',
      'Fazer apenas inspeção de uniforme ao redor das chamas',
      'Deixar cada unidade falar ao mesmo tempo sem roteiro definido',
    ],
    correctIndex: 1,
    explanation: 'O Fogo do Conselho conduz o grupo gradualmente da alegria comunitária para a reverência espiritual diante do Criador.',
  },
  {
    id: 'adv13-transporte-ferido',
    topic: 'Primeiros Socorros',
    question: 'Em simulação de resgate (Excursionista na Mata), quando NÃO se deve utilizar o transporte tipo Cadeira de Bombeiro?',
    options: [
      'Quando a vítima está consciente e teve apenas leve torção no tornozelo sem trauma de coluna',
      'Quando há suspeita de fratura de coluna, pescoço ou pelve',
      'Quando dois desbravadores treinados atuam juntos em terreno plano',
      'Quando a vítima precisa apenas atravessar um trecho curto sem apoiar o pé',
    ],
    correctIndex: 1,
    explanation: 'Qualquer suspeita de trauma na coluna exige imobilização rígida e zero movimentação brusca, nunca transporte sentado em cadeira manual.',
  },
  {
    id: 'adv14-ebulicao-agua',
    topic: 'Primeiros Socorros',
    question: 'Em uma expedição longa de mata fechada, qual o tempo mínimo seguro de fervura vigorosa para purificar água coletada na natureza?',
    options: [
      'Basta aquecer até surgirem as primeiras bolhinhas no fundo da caneca',
      'Manter em ebulição vigorosa por pelo menos 1 a 3 minutos (ou 3 minutos em altitudes elevadas)',
      'Ferver por exatamente 5 segundos e misturar com água fria do rio',
      'Aquecer apenas o suficiente para dissolver sal',
    ],
    correctIndex: 1,
    explanation: 'A ebulição contínua de 1 a 3 minutos inativa bactérias, protozoários e vírus presentes em águas naturais.',
  },
  {
    id: 'adv15-hipotermia',
    topic: 'Primeiros Socorros',
    question: 'Se um desbravador na mata ficar encharcado pela chuva fria e apresentar tremores intensos e fala arrastada (sinais de hipotermia), o que fazer primeiro?',
    options: [
      'Dar banho muito quente imediato ou esfregar braços e pernas com força',
      'Abrigar do vento, substituir roupas molhadas por secas, isolar do solo e aquecer gradualmente o tronco',
      'Forçá-lo a correr morro acima sem casaco',
      'Deixá-lo dormir diretamente sobre a terra fria com a roupa úmida',
    ],
    correctIndex: 1,
    explanation: 'Na hipotermia, remove-se a umidade, isola-se o corpo do solo e do vento e aquece-se o centro do corpo (tronco) de forma progressiva.',
  },
  {
    id: 'adv16-passo-duplo',
    topic: 'Ordem Unida',
    question: 'Na classe Guia de Exploração, para que serve a "aferição de passo duplo" antes de uma expedição com carta topográfica?',
    options: [
      'Para medir o tamanho exato das passadas da marcha em desfile cívico',
      'Para estimar com precisão as distâncias percorridas no terreno contando quantos passos duplos equivalem a 100 metros',
      'Para calcular o peso máximo suportado por uma ponte de corda',
      'Para definir a altura do mastro da bandeira',
    ],
    correctIndex: 1,
    explanation: 'Saber quantos passos duplos você dá em 100 metros (em terreno plano e inclinado) permite navegar por mapa e bússola sem depender de GPS.',
  },
  {
    id: 'adv17-declinacao',
    topic: 'Símbolos e História',
    question: 'Ao trabalhar com carta topográfica e bússola (Guia de Exploração), o que é a "declinação magnética"?',
    options: [
      'A perda de força da agulha quando a bússola cai na água',
      'O ângulo de diferença entre o Norte Geográfico (verdadeiro) do mapa e o Norte Magnético apontado pela bússola',
      'A altura máxima da montanha medida acima do nível do mar',
      'O desvio causado apenas pela inclinação da chuva na trilha',
    ],
    correctIndex: 1,
    explanation: 'Como os polos geográfico e magnético não coincidem exatamente, mapas topográficos informam a declinação magnética local para ajustes de azimute.',
  },
  {
    id: 'adv18-lideranca-campori',
    topic: 'Voto e Lei',
    question: 'Qual postura define melhor o papel de liderança de um Guia de Exploração ao coordenar unidades no Campori?',
    options: [
      'Concentrar todas as tarefas técnicas em si mesmo para terminar mais depressa',
      'Delegar responsabilidades com clareza, zelar pela segurança do grupo e servir pelo exemplo do Voto e da Lei',
      'Aplicar punições físicas sempre que um novato errar um nó',
      'Ignorar o cansaço da unidade para bater recorde de tempo a qualquer custo',
    ],
    correctIndex: 1,
    explanation: 'A liderança cristã nos Desbravadores une preparo técnico, cuidado com as pessoas, delegação responsável e serviço pelo exemplo.',
  },
  {
    id: 'adv19-nascentes-mata',
    topic: 'Natureza e Bíblia',
    question: 'Qual é o papel principal da mata ciliar preservada às margens de rios e córregos no acampamento?',
    options: [
      'Aumentar a velocidade da enxurrada e assorear o leito do rio',
      'Proteger o solo contra erosão, filtrar sedimentos e manter a qualidade da água',
      'Impedir totalmente a entrada de luz solar em todo o vale',
      'Servir apenas de estoque imediato de lenha verde para fogueiras',
    ],
    correctIndex: 1,
    explanation: 'As raízes da mata ciliar seguram as margens contra erosão e preservam as nascentes e a fauna aquática.',
  },
  {
    id: 'adv20-pegadas-molde',
    topic: 'Natureza e Bíblia',
    question: 'Na especialidade de estudo da natureza (Amigo da Natureza), onde é mais provável observar pegadas nítidas de animais silvestres sem persegui-los?',
    options: [
      'Sobre lajes de pedra seca e exposta ao vento forte',
      'Na lama macia próxima às margens de riachos ou trilhas úmidas de terra',
      'No topo de árvores altas e copas densas',
      'Em áreas asfaltadas de estacionamento',
    ],
    correctIndex: 1,
    explanation: 'Solo úmido próximo a fontes de água registra com nitidez os rastros da fauna que passa para beber.',
  },
  {
    id: 'adv21-desmontar-fogueira',
    topic: 'Natureza e Bíblia',
    question: 'Ao encerrar uma atividade com fogueira em área natural, qual etapa conclui o cuidado ambiental da unidade?',
    options: [
      'Cobrir as brasas ainda quentes com folhas secas para esconder o local',
      'Encharcar totalmente as cinzas com água, mexer até esfriar ao toque e restaurar o solo ou remover restos de carvão',
      'Deixar as toras queimando devagar durante a saída da equipe',
      'Jogar plásticos na brasa para não precisar carregar lixo na mochila',
    ],
    correctIndex: 1,
    explanation: 'Uma fogueira só está segura quando totalmente apagada, fria ao toque das mãos sobre as cinzas e com a área limpa.',
  },
  // Tópicos de Leitura Bíblica — Classes Regulares
  {
    id: 'qb1-lucas2',
    topic: 'Leitura Bíblica',
    question: 'Em Lucas 2:52 (base do triângulo dos Desbravadores), como Jesus crescia durante sua juventude em Nazaré?',
    options: [
      'Em riquezas, fama, força militar e títulos',
      'Em sabedoria, estatura e graça diante de Deus e dos homens',
      'Apenas em conhecimento acadêmico nos palácios de Jerusalém',
      'Isolado no deserto sem conviver com família ou amigos',
    ],
    correctIndex: 1,
    explanation: 'Lucas 2:52 mostra o crescimento integral do desbravador: mental (sabedoria), físico (estatura), espiritual (graça diante de Deus) e social (diante dos homens).',
  },
  {
    id: 'qb2-samaritano',
    topic: 'Leitura Bíblica',
    question: 'Na parábola do Bom Samaritano (Lucas 10:25-37), qual ensinamento central Jesus deu sobre quem é o nosso próximo?',
    options: [
      'Apenas os moradores da mesma cidade ou família',
      'Qualquer pessoa que encontremos necessitando de misericórdia e auxílio prático',
      'Somente líderes religiosos que passam pelo templo',
      'Pessoas que já nos fizeram algum favor antes',
    ],
    correctIndex: 1,
    explanation: 'Jesus mostrou que amar ao próximo significa agir com compaixão e serviço prático diante de qualquer pessoa em necessidade, sem preconceitos.',
  },
  {
    id: 'qb3-salmo19',
    topic: 'Leitura Bíblica',
    question: 'No Salmo 19:1, o que o salmista Davi declara sobre a criação ao contemplar o céu e a natureza?',
    options: [
      'Os céus proclamam a glória de Deus, e o firmamento anuncia as obras das suas mãos',
      'A natureza surgiu por acaso e não revela nada sobre o Criador',
      'Somente os mares profundos louvam a Deus durante o inverno',
      'As estrelas determinam o destino dos homens',
    ],
    correctIndex: 0,
    explanation: 'O Salmo 19 compara a natureza (versos 1-6) e a Palavra de Deus (versos 7-11) como dois grandes livros que revelam o caráter e o amor do Criador.',
  },
  {
    id: 'qb4-davi-golias',
    topic: 'Leitura Bíblica',
    question: 'Em 1 Samuel 17, antes de enfrentar Golias, por que Davi recusou a armadura pesada do rei Saul?',
    options: [
      'Porque queria fugir do acampamento antes da batalha',
      'Porque não estava acostumado com ela e confiou nas habilidades simples (cajado, funda e pedras) guiadas por Deus',
      'Porque a armadura estava quebrada e sem escudo',
      'Porque já possuía uma espada de ferro maior que a do gigante',
    ],
    correctIndex: 1,
    explanation: 'Davi disse "eu vou contra ti em nome do Senhor dos Exércitos" (1 Sm 17:45), usando o preparo simples que havia treinado no pastoreio.',
  },
  {
    id: 'qb5-atos16',
    topic: 'Leitura Bíblica',
    question: 'Em Atos 16:25, o que Paulo e Silas fizeram por volta da meia-noite quando estavam presos em Filipos com os pés no tronco?',
    options: [
      'Reclamaram em silêncio e acusaram os colegas de viagem',
      'Oravam e cantavam louvores a Deus enquanto os outros presos escutavam',
      'Tentaram cavar um túnel usando pedaços de madeira',
      'Pediram ao carcereiro que os libertasse em segredo',
    ],
    correctIndex: 1,
    explanation: 'Mesmo em situação difícil, Paulo e Silas mantiveram cânticos no coração e confiança em Deus — exatamente como ensina o sétimo item da Lei do Desbravador.',
  },
  {
    id: 'qb6-mateus5',
    topic: 'Leitura Bíblica',
    question: 'No Sermão do Monte (Mateus 5:13-16), Jesus compara os seus seguidores a quais dois elementos do cotidiano?',
    options: [
      'Ouro do templo e incenso do altar',
      'Sal da terra e luz do mundo',
      'Espada afiada e escudo de bronze',
      'Cedro do Líbano e rio caudaloso',
    ],
    correctIndex: 1,
    explanation: 'Como sal, preservamos o bem e damos bom exemplo; como luz, refletimos o amor de Deus para que outros glorifiquem o Pai celestial.',
  },
  // Tópicos de Leitura Bíblica — Exclusivas das Classes Avançadas
  {
    id: 'qb-adv1-genesis',
    topic: 'Leitura Bíblica',
    question: 'Em Gênesis 2:15, qual responsabilidade dupla Deus confiou ao ser humano ao colocá-lo no Jardim do Éden?',
    options: [
      'Explorar os recursos sem limites e construir muralhas',
      'Cultivar (lavrar) e guardar (cuidar e proteger) o jardim',
      'Apenas contemplar as árvores sem tocar no solo',
      'Mudar de lugar a cada semana sem cuidar das nascentes',
    ],
    correctIndex: 1,
    explanation: 'Gênesis 2:15 fundamenta o cuidado ambiental dos Desbravadores: somos mordomos chamados para cultivar com sabedoria e guardar a criação.',
  },
  {
    id: 'qb-adv2-eclesiastes4',
    topic: 'Leitura Bíblica',
    question: 'Em Eclesiastes 4:9-12, qual imagem bíblica ilustra o valor da unidade e do apoio mútuo em uma expedição difícil?',
    options: [
      'Uma flecha solitária lançada contra o vento',
      'Um cordão de três dobras, que não se rompe com facilidade',
      'Um barco sem remos descendo a correnteza',
      'Uma lanterna escondida debaixo do alqueire',
    ],
    correctIndex: 1,
    explanation: '"Melhor é serem dois do que um... se um cair, o outro levanta o seu companheiro; o cordão de três dobras não se quebra tão depressa."',
  },
  {
    id: 'qb-adv3-jo38',
    topic: 'Leitura Bíblica',
    question: 'No livro de Jó (Jó 38:31), Deus dialoga com Jó mencionando quais constelações famosas usadas também na observação do céu?',
    options: [
      'Apenas o Cruzeiro do Sul e a Estrela Polar',
      'As Plêiades e o Órion',
      'O Dragão e a Lira de Davi',
      'As Sete Igrejas do Apocalipse',
    ],
    correctIndex: 1,
    explanation: 'Jó 38:31 cita "atar as cadeias das Plêiades ou soltar os atilhos do Órion", destacando a grandiosa ordem estabelecida por Deus no cosmos.',
  },
  {
    id: 'qb-adv4-neemias',
    topic: 'Leitura Bíblica',
    question: 'Durante a reconstrução dos muros de Jerusalém (Neemias 4:16-18), como as equipes mantiveram a segurança e o andamento da obra?',
    options: [
      'Abandonaram a construção ao primeiro sinal de oposição',
      'Trabalhavam organizados em turnos por famílias, com uma mão na obra e vigilância constante',
      'Contrataram exércitos estrangeiros para fazer tudo sozinhos',
      'Trabalharam apenas uma hora por mês sem planejamento',
    ],
    correctIndex: 1,
    explanation: 'Neemias liderou com planejamento estratégico, oração e cooperação por grupos familiares — modelo clássico de organização de pioneiria e unidade.',
  },
  {
    id: 'qb-adv5-efesios6',
    topic: 'Leitura Bíblica',
    question: 'Em Efésios 6:14-17, além do Escudo da Fé e da Espada do Espírito (que estão no emblema D1), quais outros itens compõem a Armadura de Deus?',
    options: [
      'Cinto da verdade, couraça da justiça, sandálias da preparação do evangelho da paz e capacete da salvação',
      'Arco de bronze, lança real e tenda de campanha',
      'Cajado de pastor, funda e cinco pedras lisas',
      'Bússola de prata, corda de sisal e lanterna de óleo',
    ],
    correctIndex: 0,
    explanation: 'Paulo descreve toda a armadura espiritual (Ef 6:10-18) para que o cristão permaneça firme com verdade, justiça, paz, fé, salvação e a Palavra.',
  },
  {
    id: 'qb-adv6-apocalipse',
    topic: 'Leitura Bíblica',
    question: 'Em Apocalipse 22:20, qual expressão de esperança encerra as Escrituras e inspira a saudação "Maranata" dos Desbravadores?',
    options: [
      '"Sede fortes na terra para sempre"',
      '"Certamente, venho sem demora. Amém! Vem, Senhor Jesus!"',
      '"Construí cidades altas sobre os montes"',
      '"Guardai apenas as tradições antigas em silêncio"',
    ],
    correctIndex: 1,
    explanation: 'A promessa de Cristo ("Certamente, venho sem demora") e a resposta da igreja ("Vem, Senhor Jesus!") dão origem ao grito e saudação Maranata.',
  },
  // Perguntas exclusivas da Trilha de Líder, Líder Máster e Líder Máster Avançado
  {
    id: 'ql1-papel-conselheiro',
    topic: 'Voto e Lei',
    question: 'Na estrutura do Clube de Desbravadores (Cartão de Líder), quem é o líder mais próximo dos juvenis responsável por acompanhar a unidade no cantinho e nas classes?',
    options: [
      'O tesoureiro regional distante das reuniões',
      'O Conselheiro da unidade',
      'O motorista contratado apenas para o Campori',
      'O instrutor convidado de uma única tarde',
    ],
    correctIndex: 1,
    explanation: 'O Conselheiro caminha lado a lado com sua unidade, orientando a vida espiritual, o cartão de classes e a disciplina positiva.',
  },
  {
    id: 'ql2-lenco-lider',
    topic: 'Símbolos e História',
    question: 'O que simbolizam as seis listras coloridas na borda do lenço oficial de Líder dos Desbravadores?',
    options: [
      'Os seis continentes geográficos do planeta',
      'As seis classes regulares (Amigo, Companheiro, Pesquisador, Pioneiro, Excursionista e Guia)',
      'As seis especialidades de acampamento básico',
      'Os seis meses do primeiro semestre escolar',
    ],
    correctIndex: 1,
    explanation: 'As faixas azul, vermelha, verde, cinza/prata, roxa e amarela representam todas as classes regulares que fundamentam o Líder.',
  },
  {
    id: 'ql3-leitura-lider',
    topic: 'Voto e Lei',
    question: 'Quais leituras espirituais clássicas integram a formação básica de caráter de um candidato a Líder dos Desbravadores?',
    options: [
      'Apenas manuais de esportes radicais',
      'O Ano Bíblico e obras como "Caminho a Cristo" ou "Mensagens aos Jovens"',
      'Somente estatutos financeiros municipais',
      'Apenas revistas recreativas sem devocional',
    ],
    correctIndex: 1,
    explanation: 'A formação do Líder equilibra preparo técnico com sólida vida devocional na Palavra de Deus e no Espírito de Profecia.',
  },
  {
    id: 'ql4-requisitos-idade',
    topic: 'Símbolos e História',
    question: 'Qual é a idade mínima recomendada no regulamento oficial para iniciar os requisitos do cartão de Líder e ser investido?',
    options: [
      '10 anos completos',
      '16 anos completos (após concluir o curso de treinamento e requisitos)',
      '12 anos completos',
      '25 anos completos',
    ],
    correctIndex: 1,
    explanation: 'A partir dos 16 anos, após completar a formação juvenil ou Classes Agrupadas e o curso de liderança, o jovem pode ser investido em Líder.',
  },
  {
    id: 'ql5-seguranca-acampamento',
    topic: 'Primeiros Socorros',
    question: 'Ao planejar um acampamento de clube como Líder, qual documento e providência são obrigatórios antes do embarque?',
    options: [
      'Apenas avisar verbalmente na saída do ônibus',
      'Autorização assinada pelos pais/responsáveis, ficha médica atualizada e seguro anual ativo',
      'Somente lista de músicas do fogo do conselho',
      'Levar os juvenis sem comunicar a comissão da igreja',
    ],
    correctIndex: 1,
    explanation: 'Segurança jurídica, médica e física exige autorização formal dos pais, fichas de saúde/alergias e cobertura de seguro.',
  },
  {
    id: 'ql6-biblia-1timoteo',
    topic: 'Leitura Bíblica',
    question: 'Em 1 Timóteo 4:12, que conselho o apóstolo Paulo deixou para jovens líderes na igreja?',
    options: [
      '"Espera envelhecer antes de servir qualquer pessoa"',
      '"Ninguém despreze a tua mocidade; pelo contrário, torna-te padrão dos fiéis na palavra, no procedimento, no amor, na fé e na pureza"',
      '"Evita ensinar outros juvenis e permanece isolado"',
      '"Busca apenas títulos humanos acima da fidelidade"',
    ],
    correctIndex: 1,
    explanation: 'Paulo lembra Timóteo que a autoridade do jovem líder nasce do exemplo íntegro em palavra, conduta, amor, fé e pureza.',
  },
  {
    id: 'qlm1-gestao-clube',
    topic: 'Ordem Unida',
    question: 'Na administração de um clube acompanhada pelo Líder Máster, qual é a função principal do "Cantinho da Unidade"?',
    options: [
      'Punir os desbravadores que chegaram atrasados',
      'Realizar chamada, inspeção, coleta de informações, ensino das classes e fortalecimento dos vínculos da unidade',
      'Substituir totalmente todas as atividades ao ar livre',
      'Servir apenas para guardar barracas molhadas',
    ],
    correctIndex: 1,
    explanation: 'O Cantinho da Unidade é o coração da reunião semanal, onde o conselheiro pastoreia e instrui sua patrulha.',
  },
  {
    id: 'qlm2-mestrado',
    topic: 'Símbolos e História',
    question: 'No sistema de insígnias e no cartão de Líder Máster, o que caracteriza um "Mestrado"?',
    options: [
      'Uma única especialidade simples concluída em 15 minutos',
      'Um conjunto estruturado de especialidades afins (geralmente 7) conquistadas em uma área específica',
      'Um troféu dado apenas ao clube que vence corrida de revezamento',
      'A dispensa definitiva do uso do uniforme de gala',
    ],
    correctIndex: 1,
    explanation: 'Os Mestrados reconhecem aprofundamento técnico em conjuntos de especialidades da mesma área (ex.: Natureza, Campismo, Testificação).',
  },
  {
    id: 'qlm3-campori-regional',
    topic: 'Natureza e Bíblia',
    question: 'Ao coordenar um Campori ou evento distrital como Líder Máster, qual fator deve anteceder a definição de provas competitivas?',
    options: [
      'Comprar troféus caros antes de visitar o terreno',
      'Inspeção de água potável, saneamento, pontos de evacuação, atendimento médico e propósito espiritual do evento',
      'Permitir fogueiras livres dentro das áreas de barracas',
      'Eliminar horários de sono para realizar gincanas de madrugada',
    ],
    correctIndex: 1,
    explanation: 'Infraestrutura sanitária, segurança física e o foco espiritual ("Salvar e Guiar") vêm sempre antes de qualquer competição.',
  },
  {
    id: 'qlm4-classe-biblica',
    topic: 'Voto e Lei',
    question: 'Por que o cartão de Líder Máster valoriza a condução de uma Classe Bíblica ou Pequeno Grupo com os desbravadores?',
    options: [
      'Porque transforma o clube em simples escola acadêmica',
      'Porque o objetivo central do clube é conduzir cada desbravador a uma amizade pessoal com Jesus e ao serviço',
      'Para substituir todas as especialidades manuais',
      'Apenas para preencher relatórios burocráticos anuais',
    ],
    correctIndex: 1,
    explanation: 'Nenhuma atividade campestre cumpre seu alvo completo sem levar os juvenis e adolescentes a conhecerem Cristo na Bíblia.',
  },
  {
    id: 'qlm5-seminarios',
    topic: 'Símbolos e História',
    question: 'Entre os seminários de gestão trabalhados no nível de Líder Máster, por que a psicologia do desenvolvimento juvenil é fundamental?',
    options: [
      'Para aplicar exatamente o mesmo nível de exigência física a uma criança de 10 anos e a um jovem de 15',
      'Para compreender as necessidades emocionais, sociais e cognitivas de cada faixa etária (10 a 15 anos) ao ensinar',
      'Para evitar conversar com os pais dos desbravadores',
      'Para eliminar momentos lúdicos do clube',
    ],
    correctIndex: 1,
    explanation: 'Conhecer o desenvolvimento de 10 a 15 anos permite adaptar linguagem, desafios de trilha e acompanhamento pastoral.',
  },
  {
    id: 'qlm6-biblia-josue',
    topic: 'Leitura Bíblica',
    question: 'Em Josué 1:8-9, qual promessa e condição Deus apresentou a Josué ao assumir a liderança rumo à Terra Prometida?',
    options: [
      'Confiar apenas no número de soldados sem meditar na Palavra',
      'Meditar dia e noite no livro da Lei para ter sabedoria e ser forte e corajoso porque Deus estaria com ele por onde andasse',
      'Mudar as ordens de Moisés conforme o medo do povo',
      'Permaneçer acampado à margem do Jordão indefinidamente',
    ],
    correctIndex: 1,
    explanation: 'Josué 1:8-9 une coragem na missão com fidelidade diária à Palavra de Deus e confiança na companhia divina.',
  },
  {
    id: 'qlma1-historia-ja',
    topic: 'Símbolos e História',
    question: 'Na história aprofundada do movimento jovem (Líder Máster Avançado), quem foram os dois adolescentes que fundaram a primeira sociedade jovem adventista em 1879 em Hazelton?',
    options: [
      'John Hancock e Laurence Skinner',
      'Luther Warren e Harry Fenner',
      'Arthur Spalding e Lester Bond',
      'Henry Bergh e Guilherme Stein Jr.',
    ],
    correctIndex: 1,
    explanation: 'Em 1879, Luther Warren (14 anos) e Harry Fenner (17 anos) iniciaram reuniões de oração e missão juvenil em Michigan, EUA.',
  },
  {
    id: 'qlma2-historia-campori',
    topic: 'Símbolos e História',
    question: 'Qual líder projetou em 1946 o famoso emblema triangular oficial (D1) dos Desbravadores e compôs hinos marcantes da história do clube?',
    options: [
      'John H. Hancock',
      'Luther Warren',
      'Tiago White',
      'Urias Smith',
    ],
    correctIndex: 0,
    explanation: 'John Hancock desenhou o triângulo oficial dos Desbravadores em 1946, sendo posteriormente diretor mundial do ministério.',
  },
  {
    id: 'qlma3-mentoria',
    topic: 'Voto e Lei',
    question: 'Qual é o papel multiplicador esperado de um Líder Máster Avançado dentro de sua região ou associação?',
    options: [
      'Centralizar todas as decisões de todos os clubes para não perder controle',
      'Mentorar novos aspirantes a Líder e Máster, apoiar abertura de novos clubes e elevar o padrão técnico e espiritual',
      'Afastar-se das atividades práticas de campo após a investidura',
      'Avaliar clubes apenas por rigor punitivo em desfiles',
    ],
    correctIndex: 1,
    explanation: 'O Máster Avançado multiplica liderança treinando conselheiros, orientando novos diretores e fortalecendo o campo.',
  },
  {
    id: 'qlma4-contingencia',
    topic: 'Primeiros Socorros',
    question: 'Num plano de contingência de campo dirigido por Líder Máster Avançado, se um temporal severo ameaçar alagar a área de barracas à noite, qual é a prioridade absoluta?',
    options: [
      'Desmontar primeiro todas as lonas de cozinha e deixar os desbravadores dentro das barracas baixas',
      'Executar evacuação ordenada da tropa para o ponto alto/abrigo seguro pré-definido e realizar conferência nominal imediata',
      'Esperar o nível da água subir até o colchão para decidir',
      'Dividir a unidade em duplas sem lanterna pela mata',
    ],
    correctIndex: 1,
    explanation: 'Pessoas vêm antes de equipamentos: evacuação pré-planejada para abrigo seguro e chamada nominal imediata salvam vidas.',
  },
  {
    id: 'qlma5-projeto-comunitario',
    topic: 'Natureza e Bíblia',
    question: 'Como um projeto comunitário planejado em nível de Líder Máster Avançado gera impacto duradouro segundo os princípios do clube?',
    options: [
      'Fazendo apenas distribuição pontual sem ouvir as necessidades reais da comunidade',
      'Diagnosticando demandas locais reais, envolvendo os desbravadores em serviço contínuo e conectando cuidado social ao testemunho cristão',
      'Limitando a ação à limpeza interna da sala do próprio clube',
      'Trocando o serviço voluntário por arrecadação sem propósito social',
    ],
    correctIndex: 1,
    explanation: 'Projetos sustentáveis formam cidadãos solidários e refletem o ministério prático de Jesus ("indo onde Deus mandar").',
  },
  {
    id: 'qlma6-biblia-filipenses',
    topic: 'Leitura Bíblica',
    question: 'Em Filipenses 2:3-8, qual princípio de liderança Jesus demonstrou e o apóstolo Paulo recomenda aos líderes cristãos?',
    options: [
      'Buscar sempre os primeiros lugares e exigir privilégios da equipe',
      'Agir com humildade, considerando os outros superiores a si mesmo e assumindo postura de servo como Cristo',
      'Evitar delegar tarefas para concentrar honras pessoais',
      'Competir por reconhecimento dentro da comunidade',
    ],
    correctIndex: 1,
    explanation: 'A liderança servidora inspirada em Filipenses 2 coloca o bem dos liderados e a glória de Deus acima do orgulho pessoal.',
  },
];

export const BIBLE_READING_TOPICS: BibleReadingTopic[] = [
  {
    id: 'bib-amigo-evangelhos',
    title: 'A Juventude de Jesus e os Evangelhos',
    reference: 'Lucas 2:40–52',
    theme: 'Desenvolvimento Integral (D1)',
    classId: 'amigo',
    className: 'Amigo',
    tier: 'regular',
    keyVerse: '“E crescia Jesus em sabedoria, e em estatura, e em graça para com Deus e os homens.” (Lucas 2:52)',
    summary: 'Apresenta a infância e adolescência de Jesus em Nazaré, equilibrando estudo, trabalho manual, vida espiritual e respeito familiar.',
    reflection: 'Reflita com sua unidade: em qual das quatro áreas (mental, física, espiritual ou social) vocês podem crescer nesta semana?',
  },
  {
    id: 'bib-companheiro-parabolas',
    title: 'O Bom Samaritano e o Serviço ao Próximo',
    reference: 'Lucas 10:25–37',
    theme: 'Companheirismo e Compaixão',
    classId: 'companheiro',
    className: 'Companheiro',
    tier: 'regular',
    keyVerse: '“Vai e faze da mesma maneira.” (Lucas 10:37)',
    summary: 'Jesus responde quem é o nosso próximo contando a história de quem parou a própria viagem para cuidar de um ferido à beira da estrada.',
    reflection: 'Na trilha e na escola, ajudar uma pessoa que ficou para trás vale mais do que qualquer pressa para chegar primeiro.',
  },
  {
    id: 'bib-pesquisador-salmos',
    title: 'A Criação e a Fidelidade de Deus',
    reference: 'Salmo 19:1–14 · Salmo 23',
    theme: 'Natureza e Palavra de Deus',
    classId: 'pesquisador',
    className: 'Pesquisador',
    tier: 'regular',
    keyVerse: '“Os céus declaram a glória de Deus e o firmamento anuncia a obra das suas mãos.” (Salmo 19:1)',
    summary: 'Davi contempla o nascer do sol, as trilhas da criação e a perfeição da lei do Senhor, comparando Deus ao Pastor que guia em segurança.',
    reflection: 'Observe o céu, as plantas e os rios do acampamento como páginas vivas que apontam para o cuidado do Criador.',
  },
  {
    id: 'bib-pioneiro-davi',
    title: 'Coragem e Confiança na Prova',
    reference: '1 Samuel 17:32–50',
    theme: 'Fé Prática e Preparo',
    classId: 'pioneiro',
    className: 'Pioneiro',
    tier: 'regular',
    keyVerse: '“Tu vens a mim com espada, e com lança, e com escudo; porém eu vou a ti em nome do Senhor dos Exércitos.” (1 Samuel 17:45)',
    summary: 'Jovem pastor de ovelhas, Davi usa as habilidades simples que treinou no campo e confia no poder de Deus diante do maior desafio de Israel.',
    reflection: 'Fidelidade nas pequenas tarefas da unidade prepara você para liderar com coragem diante de grandes obstáculos.',
  },
  {
    id: 'bib-excursionista-atos',
    title: 'A Jornada Missionária de Paulo',
    reference: 'Atos 16:6–34',
    theme: 'Missão e Cântico na Adversidade',
    classId: 'excursionista',
    className: 'Excursionista',
    tier: 'regular',
    keyVerse: '“Perto da meia-noite, Paulo e Silas oravam e cantavam hinos a Deus, e os outros presos os escutavam.” (Atos 16:25)',
    summary: 'Guiados pelo Espírito em uma travessia até a Macedônia, Paulo e Silas transformam uma prisão noturna em testemunho vivo para toda uma família.',
    reflection: 'Mesmo sob chuva, cansaço ou imprevistos na expedição, manter um cântico no coração fortalece toda a patrulha.',
  },
  {
    id: 'bib-guia-sermao',
    title: 'As Bem-Aventuranças e o Sal da Terra',
    reference: 'Mateus 5:1–16',
    theme: 'Caráter Cristão e Liderança',
    classId: 'guia',
    className: 'Guia',
    tier: 'regular',
    keyVerse: '“Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras.” (Mateus 5:16)',
    summary: 'No Sermão do Monte, Jesus ensina que a verdadeira liderança nasce da mansidão, justiça, pureza de coração e disposição para promover a paz.',
    reflection: 'Um líder desbravador ilumina o caminho não pela força da voz, mas pela coerência diária do exemplo.',
  },
  {
    id: 'bib-amigo-nat-gen',
    title: 'Mordomia da Criação no Éden',
    reference: 'Gênesis 1:26–31; 2:15',
    theme: 'Cuidado Ambiental Bíblico',
    classId: 'amigo-natureza',
    className: 'Amigo da Natureza',
    tier: 'avancada',
    keyVerse: '“Tomou, pois, o Senhor Deus o homem e o pôs no jardim do Éden para o lavrar e o guardar.” (Gênesis 2:15)',
    summary: 'Desde o princípio, Deus confiou à humanidade o privilégio de administrar e proteger a terra, a fauna e os recursos naturais.',
    reflection: 'Recolher resíduos e não ferir árvores vivas na trilha é um ato prático de obediência ao Criador.',
  },
  {
    id: 'bib-comp-exc-rute',
    title: 'Lealdade e Caminhada em Unidade',
    reference: 'Rute 1:16–18 · Eclesiastes 4:9–12',
    theme: 'Aliança e Apoio Mútuo',
    classId: 'companheiro-excursionismo',
    className: 'Companheiro de Excursionismo',
    tier: 'avancada',
    keyVerse: '“Porque, se um cair, o outro levanta o seu companheiro... e o cordão de três dobras não se quebra tão depressa.” (Eclesiastes 4:10, 12)',
    summary: 'A fidelidade de Rute ao lado de Noemi e a sabedoria de Salomão mostram que ninguém deve atravessar trilhas difíceis sozinho.',
    reflection: 'Em caminhadas longas, o ritmo da unidade deve respeitar quem precisa de apoio para que todos cheguem juntos.',
  },
  {
    id: 'bib-pesq-bosque-jo',
    title: 'Maravilhas do Cosmos e Sabedoria',
    reference: 'Jó 38:1–33 · Provérbios 6:6–8',
    theme: 'Astronomia e Observação Natural',
    classId: 'pesquisador-campo-bosque',
    className: 'Pesquisador de Campo e Bosque',
    tier: 'avancada',
    keyVerse: '“Ou poderás tu atar as cadeias das Plêiades, ou soltar os atilhos do Órion?” (Jó 38:31)',
    summary: 'Deus convida Jó a observar a ordem das estrelas, nuvens, chuvas e animais, enquanto Provérbios destaca a organização diligente da formiga.',
    reflection: 'Aprender orientação noturna pelas constelações e observar o solo nos lembra da precisão do Arquiteto do universo.',
  },
  {
    id: 'bib-pion-front-neemias',
    title: 'Reconstrução e Trabalho Organizado',
    reference: 'Neemias 2:17–20; 4:14–18',
    theme: 'Planejamento e Pioneiria',
    classId: 'pioneiro-novas-fronteiras',
    className: 'Pioneiro de Novas Fronteiras',
    tier: 'avancada',
    keyVerse: '“Cada um dos edificadores trazia a sua espada cingida aos lombos, e assim edificavam.” (Neemias 4:18)',
    summary: 'Neemias inspeciona os muros à noite, traça um plano realista e divide tarefas entre famílias unidas, equilibrando oração e ação.',
    reflection: 'Antes de erguer qualquer portal ou bivaque, planeje o terreno, divida funções e zele pela segurança de todos.',
  },
  {
    id: 'bib-exc-mata-efesios',
    title: 'A Armadura Espiritual do Desbravador',
    reference: 'Efésios 6:10–18',
    theme: 'Escudo da Fé e Espada do Espírito',
    classId: 'excursionista-mata',
    className: 'Excursionista na Mata',
    tier: 'avancada',
    keyVerse: '“Tomando sobretudo o escudo da fé... e a espada do Espírito, que é a palavra de Deus.” (Efésios 6:16–17)',
    summary: 'Inspiração direta para o emblema D1, a carta aos Efésios detalha cada peça de proteção espiritual necessária para resistir em dias difíceis.',
    reflection: 'Assim como verificamos mochila e bússola antes da mata fechada, a devoção matinal prepara nossa mente e fé diariamente.',
  },
  {
    id: 'bib-guia-exp-apoc',
    title: 'Fidelidade e Esperança Maranata',
    reference: 'Mateus 24:14 · Apocalipse 22:12–20',
    theme: 'Alvo e Saudação Maranata',
    classId: 'guia-exploracao',
    className: 'Guia de Exploração',
    tier: 'avancada',
    keyVerse: '“Aquele que testifica estas coisas diz: Certamente cedo venho. Amém! Ora vem, Senhor Jesus.” (Apocalipse 22:20)',
    summary: 'As promessas finais da Bíblia renovam o propósito missionário do clube: levar a mensagem do advento a todo o mundo com esperança viva.',
    reflection: 'Concluir uma classe avançada não é o fim da trilha, mas o compromisso de servir como guia para novas gerações.',
  },
  {
    id: 'bib-lider-timoteo',
    title: 'O Exemplo do Jovem Líder',
    reference: '1 Timóteo 4:12–16',
    theme: 'Formação de Líder · Exemplo e Integridade',
    classId: 'lider',
    className: 'Líder',
    tier: 'lideranca',
    keyVerse: '“Ninguém despreze a tua mocidade; mas sê o exemplo dos fiéis, na palavra, no trato, na caridade, no espírito, na fé, na pureza.” (1 Timóteo 4:12)',
    summary: 'Paulo orienta o jovem Timóteo sobre como conquistar respeito genuíno: dedicação às Escrituras, cuidado com o exemplo diário e perseverança.',
    reflection: 'Antes de cobrar ordem unida ou pontualidade da sua unidade, inspire seus desbravadores vivendo primeiro cada ideal.',
  },
  {
    id: 'bib-lider-master-josue',
    title: 'Coragem e Fidelidade na Direção',
    reference: 'Josué 1:1–9',
    theme: 'Líder Máster · Visão e Coragem',
    classId: 'lider-master',
    className: 'Líder Máster',
    tier: 'lideranca',
    keyVerse: '“Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo por onde quer que andares.” (Josué 1:9)',
    summary: 'Ao suceder Moisés diante de um grande povo, Josué aprende que a força de um coordenador vem da meditação contínua na Palavra e da presença de Deus.',
    reflection: 'Planeje cada Campori e diretoria com preparo técnico excelente, sabendo que quem sustenta a obra é o Senhor.',
  },
  {
    id: 'bib-lider-master-av-filipenses',
    title: 'Liderança Servidora e Grande Comissão',
    reference: 'Filipenses 2:3–11 · Mateus 28:18–20',
    theme: 'Líder Máster Avançado · Serviço e Mentoria',
    classId: 'lider-master-avancado',
    className: 'Líder Máster Avançado',
    tier: 'lideranca',
    keyVerse: '“Nada façais por contenda ou por vanglória, mas por humildade; cada um considere os outros superiores a si mesmo.” (Filipenses 2:3)',
    summary: 'O ápice da liderança cristã segue os passos de Cristo: servir com humildade, formar discípulos e multiplicar novos líderes no ministério.',
    reflection: 'Mentore conselheiros e aspirantes com paciência, lembrando que a maior marca de um Master Avançado é formar outros servos fiéis.',
  },
];

export const TRAIL_STAGES: TrailNode[] = [
  { index: 0, title: 'Abertura na Base', zone: 'Portão do Campori', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 120 },
  { index: 1, title: 'Leitura da Carta', zone: 'Trilha da Serra', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 150 },
  { index: 2, title: 'Oficina de Cabos', zone: 'Ponte de Corda', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 140 },
  { index: 3, title: 'Mochila de Campo', zone: 'Patrulha de Saída', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 150 },
  { index: 4, title: 'Inspeção de Ordem Unida', zone: 'Pátio da Bandeira', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 130 },
  { index: 5, title: 'Travessia do Vale', zone: 'Pico da Ventania', challengeType: 'compass', pointsReward: 160 },
  { index: 6, title: 'Amarras do Portal', zone: 'Área de Pioneiria', challengeType: 'knots', pointsReward: 150 },
  { index: 7, title: 'Cozinha e Fogo Seguro', zone: 'Clareira do Almoço', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 160 },
  { index: 8, title: 'Posto de Socorro', zone: 'Enfermaria de Campo', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 140 },
  { index: 9, title: 'Navegação Final', zone: 'Mirante da Investidura', challengeType: 'compass', badgeRewardId: 'pioneiria', pointsReward: 180 },
];

export const TRAIL_EVENTS: TrailEvent[] = [
  {
    id: 'chuva-serra',
    title: 'Garôa Repentina na Trilha',
    description: 'Nuvens escuras trouxeram uma garoa fria no meio da subida. Como sua unidade reage?',
    choices: [
      {
        label: 'Parar 5 min para vestir capas e proteger as mochilas',
        outcomeText: 'Suprimentos ficaram secos! A parada rápida consumiu um pouco de energia, mas elevou a moral.',
        effects: { energy: -6, supplies: +4, morale: +8, points: 35 },
      },
      {
        label: 'Acelerar o ritmo cantando o hino dos Desbravadores',
        outcomeText: 'A equipe ganhou ritmo e chegou rápido ao abrigo, gastando mais fôlego.',
        effects: { energy: -12, morale: +12, points: 45 },
      },
    ],
  },
  {
    id: 'unidade-vizinha',
    title: 'Unidade Vizinha Precisando de Ajuda',
    description: 'Vocês encontram outra unidade com dificuldade para ajustar a barraca antes do vento aumentar.',
    choices: [
      {
        label: 'Ajudar com espeques extras e um nó Volta do Fiel bem feito',
        outcomeText: 'Servir ao próximo fortaleceu o espírito do Voto! Moral lá em cima.',
        effects: { supplies: -8, morale: +15, points: 60 },
      },
      {
        label: 'Compartilhar água e indicar o melhor ponto abrigado do terreno',
        outcomeText: 'Orientação certeira economizou recursos e rendeu gratidão.',
        effects: { energy: -5, morale: +10, points: 45 },
      },
    ],
  },
  {
    id: 'fonte-agua',
    title: 'Nascente Cristalina e Sombra',
    description: 'A patrulha encontra um ponto seguro de descanso autorizado pela organização do Campori.',
    choices: [
      {
        label: 'Reabastecer os cantis e fazer breve pausa de hidratação',
        outcomeText: 'Unidade revigorada para o próximo trecho da trilha.',
        effects: { energy: +14, supplies: +8, points: 30 },
      },
      {
        label: 'Aproveitar para revisar o Voto e treinar nós durante o descanso',
        outcomeText: 'Além de recuperar fôlego, a unidade ganhou confiança técnica.',
        effects: { energy: +8, morale: +10, points: 50 },
      },
    ],
  },
  {
    id: 'posto-reabastecimento',
    title: 'Posto de Apoio de Base Avançada',
    description: 'A coordenação do acampamento montou uma tenda intermediária com frutas secas, água filtrada e sombra para patrulhas em percursos longos.',
    choices: [
      {
        label: 'Reabastecer as mochilas com provisões e água limpa',
        outcomeText: 'Provisões reforçadas garantem segurança para as próximas estações!',
        effects: { energy: +8, supplies: +14, points: 35 },
      },
      {
        label: 'Fazer breve alongamento em grupo e orar pela unidade',
        outcomeText: 'Energia renovada e espírito elevado para seguir na trilha.',
        effects: { energy: +12, morale: +10, points: 45 },
      },
    ],
  },
  {
    id: 'fogo-conselho-tarde',
    title: 'Momento de Cântico e Encorajamento',
    description: 'Ao cruzar uma clareira panorâmica, a unidade faz uma pausa estratégica de avaliação do percurso.',
    choices: [
      {
        label: 'Entoar o Hino dos Desbravadores e dividir o peso entre os integrantes',
        outcomeText: 'A divisão justa aliviou o cansaço e fortaleceu a união da patrulha.',
        effects: { energy: +10, supplies: +6, morale: +12, points: 50 },
      },
      {
        label: 'Conferir a carta topográfica e ajustar o ritmo da caminhada',
        outcomeText: 'Navegação precisa evitou desvios desnecessários na trilha.',
        effects: { energy: +6, supplies: +8, morale: +6, points: 40 },
      },
    ],
  },
];

export const EXPEDITION_QUICK_TIPS: QuickTip[] = [
  {
    id: 'tip-energy-1',
    resource: 'energy',
    title: 'Evite desgaste dobrado nas estações',
    guidance:
      'Estações concluídas com êxito consomem apenas 8 pontos de Energia, enquanto falhas drenam 16. Leia as dicas de nós e o roteiro da bússola antes de confirmar.',
    actionNote: 'Priorize precisão antes de avançar para a próxima estação.',
  },
  {
    id: 'tip-energy-2',
    resource: 'energy',
    title: 'Hidratação e pausa estratégica na trilha',
    guidance:
      'Como ensina a Lei do Desbravador ("Cuidar do meu corpo"), nos imprevistos de nascente ou abrigo escolha parar para hidratar e recuperar até +14 de Energia.',
    actionNote: 'Nos eventos da trilha, prefira opções de descanso e água.',
  },
  {
    id: 'tip-energy-3',
    resource: 'energy',
    title: 'Rota limpa na carta topográfica',
    guidance:
      'Nas estações de Bússola, cada colisão com rio, brejo ou penhasco desperdiça passos e aumenta o risco de falha. Confira o azimute antes de mover.',
    actionNote: 'Use os graus da Rosa dos Ventos para evitar retornos.',
  },
  {
    id: 'tip-morale-1',
    resource: 'morale',
    title: 'Recupere o ânimo com vitórias nas estações',
    guidance:
      'Cada desafio vencido restaura +6 de Moral da unidade, enquanto erros reduzem -12. Se estiver em dúvida em Nós ou Ideais, observe o diagrama e as pistas com calma.',
    actionNote: 'Acertar a próxima estação eleva imediatamente a Moral.',
  },
  {
    id: 'tip-morale-2',
    resource: 'morale',
    title: 'Serviço ao próximo fortalece a unidade',
    guidance:
      'Nos imprevistos da trilha, ajudar uma unidade vizinha ou cantar o hino dos Desbravadores pode recuperar entre +8 e +15 pontos de Moral.',
    actionNote: 'Escolha atitudes de apoio e união quando surgir um imprevisto.',
  },
  {
    id: 'tip-morale-3',
    resource: 'morale',
    title: 'Treine antes de arriscar na expedição',
    guidance:
      'A Moral está ligada à confiança do grupo. Você pode usar o Treino Livre no menu superior para praticar bússola, nós e fogueiras sem gastar recursos da expedição.',
    actionNote: 'Pratique no Treino Livre e retorne à trilha com segurança.',
  },
  {
    id: 'tip-supplies-1',
    resource: 'supplies',
    title: 'Racionamento e preparo de mochila',
    guidance:
      'Suprimentos caem -6 por estação vencida e -14 em caso de falha. Mantenha atenção redobrada ao montar a mochila dentro do limite de peso.',
    actionNote: 'Evite itens supérfluos e falhas para preservar provisões.',
  },
  {
    id: 'tip-general-1',
    resource: 'general',
    title: 'Equilíbrio de Campori',
    guidance:
      'Mantenha Energia, Suprimentos e Moral acima de 60 pontos para atravessar as 10 estações até o Mirante da Investidura sem risco de retorno antecipado.',
    actionNote: 'Acompanhe os medidores no painel antes de iniciar cada prova.',
  },
  {
    id: 'tip-general-2',
    resource: 'general',
    title: 'Valor dos imprevistos de percurso',
    guidance:
      'A cada três estações superadas surge um imprevisto na trilha. Avalie qual recurso está mais baixo antes de escolher a reação da sua unidade.',
    actionNote: 'Use os eventos para equilibrar o recurso mais vulnerável.',
  },
];

export function getContextualQuickTips(resources: {
  energy: number;
  supplies: number;
  morale: number;
}): {
  tips: QuickTip[];
  lowEnergy: boolean;
  lowMorale: boolean;
  lowSupplies: boolean;
  isCritical: boolean;
} {
  const lowEnergy = resources.energy <= 65;
  const lowMorale = resources.morale <= 65;
  const lowSupplies = resources.supplies <= 65;
  const isCritical = resources.energy <= 35 || resources.morale <= 35 || resources.supplies <= 35;

  const prioritized: QuickTip[] = [];

  // Put the lowest resource's tips first
  const rawOrder: Array<{ key: 'energy' | 'morale' | 'supplies'; val: number; isLow: boolean }> = [
    { key: 'energy', val: resources.energy, isLow: lowEnergy },
    { key: 'morale', val: resources.morale, isLow: lowMorale },
    { key: 'supplies', val: resources.supplies, isLow: lowSupplies },
  ];
  const order = rawOrder.sort((a, b) => a.val - b.val);

  for (const item of order) {
    if (item.isLow) {
      prioritized.push(...EXPEDITION_QUICK_TIPS.filter((t) => t.resource === item.key));
    }
  }

  if (prioritized.length === 0) {
    prioritized.push(...EXPEDITION_QUICK_TIPS.filter((t) => t.resource === 'general'));
    prioritized.push(EXPEDITION_QUICK_TIPS[0], EXPEDITION_QUICK_TIPS[3]);
  }

  return {
    tips: prioritized,
    lowEnergy,
    lowMorale,
    lowSupplies,
    isCritical,
  };
}

export function getClassForPoints(points: number): PathfinderClass {
  let current = PATHFINDER_CLASSES[0];
  for (const cls of PATHFINDER_CLASSES) {
    if (cls.tier === 'regular' && points >= cls.minPoints) {
      current = cls;
    }
  }
  return current;
}

export function getClassProgressForPoints(points: number): {
  regular: PathfinderClass;
  highest: PathfinderClass;
  advancedUnlocked: PathfinderClass | null;
} {
  const regular = getClassForPoints(points);
  let highest = PATHFINDER_CLASSES[0];
  let advancedUnlocked: PathfinderClass | null = null;

  for (const cls of PATHFINDER_CLASSES) {
    if (points >= cls.minPoints) {
      highest = cls;
      if (cls.tier === 'avancada') {
        advancedUnlocked = cls;
      }
    }
  }

  return { regular, highest, advancedUnlocked };
}

const BASE_CLASS_EXPEDITIONS: ClassExpedition[] = [
  {
    classId: 'amigo',
    title: 'Expedição Amigo: Trilha da Amizade',
    summary: 'Primeiros passos no Campori com foco em Voto e Lei, leitura bíblica, nós iniciais, fogueira segura e bússola básica.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'Voto, Lei e Juventude de Jesus', zone: 'Portão do Clube', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 110, questionIds: ['q1-voto', 'q2-lei', 'qb1-lucas2'] },
      { index: 1, title: 'Nó Direito de Campo', zone: 'Oficina Inicial', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 120, knotId: 'no-direito' },
      { index: 2, title: 'Fogueira de Conselho', zone: 'Clareira Central', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 120, campfireId: 'fogo-conselho' },
      { index: 3, title: 'Travessia do Córrego', zone: 'Trilha Sul', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 130, missionIndex: 0 },
      { index: 4, title: 'Volta do Fiel no Pórtico', zone: 'Pátio de Entrada', challengeType: 'knots', pointsReward: 120, knotId: 'volta-do-fiel' },
      { index: 5, title: 'Ordem Unida e Lema', zone: 'Mastro da Bandeira', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 130, questionIds: ['q7-ordem-sentido', 'q14-ordem-cobrir', 'q3-alvo-lema'] },
    ],
  },
  {
    classId: 'amigo-natureza',
    title: 'Expedição Amigo da Natureza',
    summary: 'Percurso ecológico avançado focado em mordomia bíblica da criação, mínimo impacto, observação ambiental e abrigo natural.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'Mordomia e Observação da Criação', zone: 'Bosque de Entrada', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 120, questionIds: ['qb-adv1-genesis', 'adv1-observacao-aves', 'adv2-abrigo-natural'] },
      { index: 1, title: 'Mochila Ecológica', zone: 'Trilha da Serra', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 130, campfireId: 'mochila-trilha' },
      { index: 2, title: 'Orientação pelo Vale', zone: 'Córrego Claro', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 140, missionIndex: 0 },
      { index: 3, title: 'Ancoragem com Volta do Fiel', zone: 'Ponte de Madeira', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 130, knotId: 'volta-do-fiel' },
      { index: 4, title: 'Fogueira Segura na Mata', zone: 'Clareira Protegida', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 140, campfireId: 'fogo-conselho' },
      { index: 5, title: 'Preservação de Rios e Trilhas', zone: 'Mirante Verde', challengeType: 'knowledge', pointsReward: 140, questionIds: ['adv3-residuos-trilha', 'adv19-nascentes-mata', 'adv21-desmontar-fogueira'] },
    ],
  },
  {
    classId: 'companheiro',
    title: 'Expedição Companheiro: Acampamento Unido',
    summary: 'Jornada de unidade com foco em serviço cristão, primeiros socorros, Lais de Guia, Nó de Escota e marcha de acampamento.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'Saudação, Ordem Unida e Serviço', zone: 'Pátio do Clube', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 120, questionIds: ['q8-ordem-maranata', 'q9-saudacao-dedos', 'qb2-samaritano'] },
      { index: 1, title: 'Hasteamento com Nó de Escota', zone: 'Mastro Principal', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 135, knotId: 'no-de-escota' },
      { index: 2, title: 'Posto de Primeiros Socorros', zone: 'Tenda Médica', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 135, questionIds: ['q11-socorros-queimadura', 'q12-socorros-desidratacao', 'q10-dia-mundial'] },
      { index: 3, title: 'Cozinha em Fogo Caçador', zone: 'Área de Cozinha', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 140, campfireId: 'fogo-cacador' },
      { index: 4, title: 'Alça Segura de Lais de Guia', zone: 'Barranco do Rio', challengeType: 'knots', pointsReward: 140, knotId: 'lais-de-guia' },
      { index: 5, title: 'Rota do Pico da Ventania', zone: 'Trilha Leste', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 150, missionIndex: 1 },
    ],
  },
  {
    classId: 'companheiro-excursionismo',
    title: 'Expedição Companheiro de Excursionismo',
    summary: 'Caminhada estendida com sinais de pista, fogo em clima úmido, pão de caçador e navegação.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Preparo da Mochila de 8 km', zone: 'Base de Saída', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 140, campfireId: 'mochila-trilha' },
      { index: 1, title: 'Azimutes da Ventania', zone: 'Vale Rochoso', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 150, missionIndex: 1 },
      { index: 2, title: 'Resgate com Lais de Guia', zone: 'Encosta Norte', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 145, knotId: 'lais-de-guia' },
      { index: 3, title: 'Fogo Caçador contra o Vento', zone: 'Abrigo de Pedra', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 145, campfireId: 'fogo-cacador' },
      { index: 4, title: 'Sinais de Pista e Cozinha Mateira', zone: 'Campo Aberto', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 145, questionIds: ['adv4-sinais-trilha', 'adv5-fogo-umido', 'adv6-pao-cacador'] },
      { index: 5, title: 'Nó de Escota em Cabo Molhado', zone: 'Travessia Final', challengeType: 'knots', pointsReward: 150, knotId: 'no-de-escota' },
    ],
  },
  {
    classId: 'pesquisador',
    title: 'Expedição Pesquisador: Rota da Bússola',
    summary: 'Exploração técnica com leituras de azimute, cozinha ao ar livre, história dos emblemas e socorro em trilha.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'História, Emblemas e Salmo 19', zone: 'Museu do Campori', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 130, questionIds: ['q4-triangulo', 'q6-escudo-espada', 'qb3-salmo19'] },
      { index: 1, title: 'Leitura da Carta Topográfica', zone: 'Córrego Claro', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 150, missionIndex: 0 },
      { index: 2, title: 'Cozinha em Fogo Caçador', zone: 'Clareira do Almoço', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 145, campfireId: 'fogo-cacador' },
      { index: 3, title: 'Volta do Fiel e Amarras', zone: 'Ponte de Corda', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 145, knotId: 'volta-do-fiel' },
      { index: 4, title: 'Travessia do Pico', zone: 'Pico da Ventania', challengeType: 'compass', pointsReward: 155, missionIndex: 1 },
      { index: 5, title: 'Mochila de Exploração', zone: 'Posto de Patrulha', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 150, campfireId: 'mochila-trilha' },
      { index: 6, title: 'Primeiros Socorros e Natureza', zone: 'Estação Florestal', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 145, questionIds: ['q24-socorros-hemorragia', 'q25-socorros-desmaio', 'q13-natureza-pegadas'] },
    ],
  },
  {
    classId: 'pesquisador-campo-bosque',
    title: 'Expedição Pesquisador de Campo e Bosque',
    summary: 'Desafio avançado de cartografia, constelações bíblicas (Jó 38), curvas de nível e filtro natural de água.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Caminho da Clareira Noturna', zone: 'Torre de Vigia', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 160, missionIndex: 2 },
      { index: 1, title: 'Equipamento de Campo', zone: 'Base da Serra', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 150, campfireId: 'mochila-trilha' },
      { index: 2, title: 'Nó de Escota de Precisão', zone: 'Passarela', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 150, knotId: 'no-de-escota' },
      { index: 3, title: 'Fogo Caçador sob Brisa', zone: 'Bosque Fechado', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 155, campfireId: 'fogo-cacador' },
      { index: 4, title: 'Azimutes de Retorno', zone: 'Pico da Ventania', challengeType: 'compass', pointsReward: 160, missionIndex: 1 },
      { index: 5, title: 'Cartografia, Estrelas e Jó 38', zone: 'Clareira Central', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 155, questionIds: ['adv7-cruzeiro-sul', 'qb-adv3-jo38', 'adv9-curvas-nivel'] },
    ],
  },
  {
    classId: 'pioneiro',
    title: 'Expedição Pioneiro: Forte de Pioneiria',
    summary: 'Construção de campismo, tração de madeira com Volta da Ribeira, pernoite e comando de unidade.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'Inspeção de Ordem Unida', zone: 'Pátio da Bandeira', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 135, questionIds: ['q21-ordem-descansar', 'q22-ordem-meia-volta', 'q23-ordem-marche'] },
      { index: 1, title: 'Tração com Volta da Ribeira', zone: 'Bosque de Toras', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 150, knotId: 'volta-da-ribeira' },
      { index: 2, title: 'Bivaque e Mochila de Pernoite', zone: 'Acampamento Sul', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 155, campfireId: 'mochila-pernoite' },
      { index: 3, title: 'Volta do Fiel para Portais', zone: 'Área de Pioneiria', challengeType: 'knots', pointsReward: 150, knotId: 'volta-do-fiel' },
      { index: 4, title: 'Rota do Pico da Ventania', zone: 'Serrania', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 160, missionIndex: 1 },
      { index: 5, title: 'Fogo do Conselho Noturno', zone: 'Anfiteatro de Toras', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 155, campfireId: 'fogo-conselho' },
      { index: 6, title: 'Coragem, Socorros e Cores', zone: 'Tenda de Apoio', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 145, questionIds: ['qb4-davi-golias', 'q26-socorros-picada', 'q5-cores'] },
    ],
  },
  {
    classId: 'pioneiro-novas-fronteiras',
    title: 'Expedição Pioneiro de Novas Fronteiras',
    summary: 'Estruturas avançadas com amarra diagonal, modelo bíblico de Neemias, bivaque seguro e Fogo do Conselho.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Pernoite com Lona e Isolante', zone: 'Fronteira Norte', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 160, campfireId: 'mochila-pernoite' },
      { index: 1, title: 'Volta da Ribeira em Carga Alta', zone: 'Área de Portais', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 160, knotId: 'volta-da-ribeira' },
      { index: 2, title: 'Navegação na Clareira', zone: 'Torre de Pioneiria', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 165, missionIndex: 2 },
      { index: 3, title: 'Cerimônia do Fogo do Conselho', zone: 'Círculo de Pedras', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 160, campfireId: 'fogo-conselho' },
      { index: 4, title: 'Lais de Guia para Torres', zone: 'Estruturas Altas', challengeType: 'knots', pointsReward: 155, knotId: 'lais-de-guia' },
      { index: 5, title: 'Amarras, Neemias e Fogo do Conselho', zone: 'Quartel da Unidade', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 155, questionIds: ['adv10-amarras', 'qb-adv4-neemias', 'adv12-fogo-conselho'] },
    ],
  },
  {
    classId: 'excursionista',
    title: 'Expedição Excursionista: Travessia da Serra',
    summary: 'Expedição longa com ancoragem em Nó Oito, leitura de Atos 16, navegação por cartas e resgate.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'Mochila de Longa Distância', zone: 'Base da Travessia', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 155, campfireId: 'mochila-pernoite' },
      { index: 1, title: 'Trava de Segurança com Nó Oito', zone: 'Paredão de Rapel', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 160, knotId: 'no-oito' },
      { index: 2, title: 'Caminho da Clareira', zone: 'Torre Alta', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 165, missionIndex: 2 },
      { index: 3, title: 'Voto, Saúde e Criação', zone: 'Posto Avançado', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 150, questionIds: ['q15-voto-servo', 'q16-lei-corpo', 'q27-natureza-arvores'] },
      { index: 4, title: 'Cozinha de Campanha', zone: 'Riacho do Meio', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 155, campfireId: 'fogo-cacador' },
      { index: 5, title: 'Resgate com Lais de Guia', zone: 'Garganta da Serra', challengeType: 'knots', pointsReward: 160, knotId: 'lais-de-guia' },
      { index: 6, title: 'Travessia da Ventania', zone: 'Crista da Serra', challengeType: 'compass', pointsReward: 165, missionIndex: 1 },
      { index: 7, title: 'Missão em Atos e Símbolos', zone: 'Mirante Oeste', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 150, questionIds: ['qb5-atos16', 'q18-bandeira-desbravadores', 'q19-lenco-anel'] },
    ],
  },
  {
    classId: 'excursionista-mata',
    title: 'Expedição Excursionista na Mata',
    summary: 'Autonomia extrema de dois dias em mata fechada com prevenção de hipotermia, Armadura de Deus e resgate.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Bivaque Autossuficiente', zone: 'Entrada da Mata', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 165, campfireId: 'mochila-pernoite' },
      { index: 1, title: 'Navegação na Mata Fechada', zone: 'Setor Norte', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 175, missionIndex: 2 },
      { index: 2, title: 'Nó Oito de Ancoragem', zone: 'Cachoeira Alta', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 165, knotId: 'no-oito' },
      { index: 3, title: 'Resgate, Hipotermia e Efésios 6', zone: 'Acampamento Oculto', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 165, questionIds: ['adv13-transporte-ferido', 'adv15-hipotermia', 'qb-adv5-efesios6'] },
      { index: 4, title: 'Volta da Ribeira em Encosta', zone: 'Trilha dos Troncos', challengeType: 'knots', pointsReward: 165, knotId: 'volta-da-ribeira' },
      { index: 5, title: 'Fogueira e Abrigo', zone: 'Clareira Fechada', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 160, campfireId: 'fogo-cacador' },
      { index: 6, title: 'Retorno pelo Córrego', zone: 'Saída da Mata', challengeType: 'compass', badgeRewardId: 'pioneiria', pointsReward: 175, missionIndex: 0 },
    ],
  },
  {
    classId: 'guia',
    title: 'Expedição Guia: Rumo à Investidura',
    summary: 'Percurso completo de 9 estações testando liderança, Sermão do Monte e todos os pilares do Clube de Desbravadores.',
    recommendedLevel: 'iniciante',
    stages: [
      { index: 0, title: 'Sermão do Monte e História', zone: 'Portão do Campori', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 140, questionIds: ['qb6-mateus5', 'q17-lei-cantico', 'q20-historia-clube'] },
      { index: 1, title: 'Leitura da Carta', zone: 'Trilha da Serra', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 160, missionIndex: 0 },
      { index: 2, title: 'Oficina de Cabos', zone: 'Ponte de Corda', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 150, knotId: 'lais-de-guia' },
      { index: 3, title: 'Mochila de Trilha', zone: 'Patrulha de Saída', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 155, campfireId: 'mochila-trilha' },
      { index: 4, title: 'Clima, Higiene e Objetivo', zone: 'Pátio da Bandeira', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 145, questionIds: ['q28-natureza-nuvens', 'q29-natureza-agua', 'q30-ideais-objetivo'] },
      { index: 5, title: 'Travessia do Vale', zone: 'Pico da Ventania', challengeType: 'compass', pointsReward: 165, missionIndex: 1 },
      { index: 6, title: 'Amarras e Ancoragem', zone: 'Área de Pioneiria', challengeType: 'knots', pointsReward: 160, knotId: 'no-oito' },
      { index: 7, title: 'Cozinha e Fogo Seguro', zone: 'Clareira do Almoço', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 160, campfireId: 'fogo-conselho' },
      { index: 8, title: 'Navegação Final', zone: 'Mirante da Investidura', challengeType: 'compass', badgeRewardId: 'pioneiria', pointsReward: 185, missionIndex: 2 },
    ],
  },
  {
    classId: 'guia-exploracao',
    title: 'Expedição Guia de Exploração',
    summary: 'Desafio supremo em 10 estações avançadas: declinação magnética, passo duplo, esperança Maranata e coordenação de Campori.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Aferição, Declinação e Maranata', zone: 'Posto de Cartografia', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 160, questionIds: ['adv16-passo-duplo', 'adv17-declinacao', 'qb-adv6-apocalipse'] },
      { index: 1, title: 'Rota do Córrego', zone: 'Trilha da Serra', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 170, missionIndex: 0 },
      { index: 2, title: 'Ancoragem com Nó Oito', zone: 'Paredão Norte', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 165, knotId: 'no-oito' },
      { index: 3, title: 'Mochila de Bivaque Avançado', zone: 'Patrulha de Saída', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 165, campfireId: 'mochila-pernoite' },
      { index: 4, title: 'Bivaque, Unidade e Rastros', zone: 'Área de Pioneiria', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 160, questionIds: ['adv11-local-bivaque', 'qb-adv2-eclesiastes4', 'adv20-pegadas-molde'] },
      { index: 5, title: 'Travessia da Ventania', zone: 'Pico da Ventania', challengeType: 'compass', pointsReward: 175, missionIndex: 1 },
      { index: 6, title: 'Tração de Madeiras', zone: 'Bosque Alto', challengeType: 'knots', pointsReward: 165, knotId: 'volta-da-ribeira' },
      { index: 7, title: 'Cerimônia do Fogo do Conselho', zone: 'Clareira Central', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 170, campfireId: 'fogo-conselho' },
      { index: 8, title: 'Água Segura e Liderança no Campori', zone: 'Posto Médico', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 165, questionIds: ['adv8-filtro-agua', 'adv14-ebulicao-agua', 'adv18-lideranca-campori'] },
      { index: 9, title: 'Navegação Final da Investidura', zone: 'Mirante da Investidura', challengeType: 'compass', badgeRewardId: 'pioneiria', pointsReward: 190, missionIndex: 2 },
    ],
  },
  // Expedições de Liderança
  {
    classId: 'lider',
    title: 'Expedição Líder: Formação de Conselheiro',
    summary: 'Preparo prático e devocional de Líder: conselheiro, lenço das 6 classes, segurança de acampamento e 1 Timóteo 4:12.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Conselheiro, Lenço e Leitura', zone: 'Sala da Diretoria', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 160, questionIds: ['ql1-papel-conselheiro', 'ql2-lenco-lider', 'ql3-leitura-lider'] },
      { index: 1, title: 'Orientação de Unidade', zone: 'Córrego Claro', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 170, missionIndex: 0 },
      { index: 2, title: 'Lais de Guia em Instrução', zone: 'Oficina de Cabos', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 165, knotId: 'lais-de-guia' },
      { index: 3, title: 'Mochila de Acampamento Seguro', zone: 'Base de Saída', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 170, campfireId: 'mochila-trilha' },
      { index: 4, title: 'Volta do Fiel para Estruturas', zone: 'Área de Pioneiria', challengeType: 'knots', pointsReward: 165, knotId: 'volta-do-fiel' },
      { index: 5, title: 'Regulamento, Segurança e 1 Timóteo 4', zone: 'Pátio Central', challengeType: 'knowledge', badgeRewardId: 'primeiros-socorros', pointsReward: 175, questionIds: ['ql4-requisitos-idade', 'ql5-seguranca-acampamento', 'ql6-biblia-1timoteo'] },
    ],
  },
  {
    classId: 'lider-master',
    title: 'Expedição Líder Máster: Coordenação Regional',
    summary: 'Gestão de clube, mestrados de especialidades, logística de Campori, Classe Bíblica e coragem de Josué 1.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'Cantinho da Unidade, Mestrado e Campori', zone: 'Tenda Regional', challengeType: 'knowledge', badgeRewardId: 'ordem-unida', pointsReward: 175, questionIds: ['qlm1-gestao-clube', 'qlm2-mestrado', 'qlm3-campori-regional'] },
      { index: 1, title: 'Rota do Pico da Ventania', zone: 'Serrania Leste', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 180, missionIndex: 1 },
      { index: 2, title: 'Bivaque e Logística de Pernoite', zone: 'Acampamento Regional', challengeType: 'campfire', badgeRewardId: 'arte-acampar', pointsReward: 175, campfireId: 'mochila-pernoite' },
      { index: 3, title: 'Volta da Ribeira em Pórtico', zone: 'Portal do Campori', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 175, knotId: 'volta-da-ribeira' },
      { index: 4, title: 'Cozinha Mateira para Unidades', zone: 'Área de Cozinha', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 175, campfireId: 'fogo-cacador' },
      { index: 5, title: 'Classe Bíblica, Seminários e Josué 1', zone: 'Auditório Central', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 185, questionIds: ['qlm4-classe-biblica', 'qlm5-seminarios', 'qlm6-biblia-josue'] },
    ],
  },
  {
    classId: 'lider-master-avancado',
    title: 'Expedição Líder Máster Avançado',
    summary: 'História profunda do movimento JA, mentoria regional, plano de contingência, impacto social e Filipenses 2.',
    recommendedLevel: 'lider',
    stages: [
      { index: 0, title: 'História JA, Emblema D1 e Mentoria', zone: 'Memorial Adventista', challengeType: 'knowledge', badgeRewardId: 'voto-lei', pointsReward: 185, questionIds: ['qlma1-historia-ja', 'qlma2-historia-campori', 'qlma3-mentoria'] },
      { index: 1, title: 'Navegação Noturna na Clareira', zone: 'Torre de Vigia', challengeType: 'compass', badgeRewardId: 'orientacao', pointsReward: 190, missionIndex: 2 },
      { index: 2, title: 'Segurança Vertical com Nó Oito', zone: 'Paredão de Rapel', challengeType: 'knots', badgeRewardId: 'nos-amarras', pointsReward: 185, knotId: 'no-oito' },
      { index: 3, title: 'Fogo do Conselho para a Região', zone: 'Anfiteatro Central', challengeType: 'campfire', badgeRewardId: 'fogueiras', pointsReward: 185, campfireId: 'fogo-conselho' },
      { index: 4, title: 'Nó de Escota em Resgate', zone: 'Travessia Alta', challengeType: 'knots', pointsReward: 185, knotId: 'no-de-escota' },
      { index: 5, title: 'Contingência, Missão e Filipenses 2', zone: 'Mirante da Investidura', challengeType: 'knowledge', badgeRewardId: 'pioneiria', pointsReward: 195, questionIds: ['qlma4-contingencia', 'qlma5-projeto-comunitario', 'qlma6-biblia-filipenses'] },
    ],
  },
];

function buildMergedStages(classIds: string[]): TrailNode[] {
  const merged: TrailNode[] = [];
  for (const cid of classIds) {
    const cls = PATHFINDER_CLASSES.find((c) => c.id === cid);
    const exp = BASE_CLASS_EXPEDITIONS.find((e) => e.classId === cid);
    if (!cls || !exp) continue;
    for (const stage of exp.stages) {
      merged.push({
        ...stage,
        index: merged.length,
        moduleClassName: cls.name,
      });
    }
  }
  return merged;
}

const AGRUPADAS_REGULARES_STAGES = buildMergedStages([
  'amigo',
  'companheiro',
  'pesquisador',
  'pioneiro',
  'excursionista',
  'guia',
]);

const AGRUPADAS_AVANCADAS_STAGES = buildMergedStages([
  'amigo-natureza',
  'companheiro-excursionismo',
  'pesquisador-campo-bosque',
  'pioneiro-novas-fronteiras',
  'excursionista-mata',
  'guia-exploracao',
]);

const TRILHA_LIDER_MASTER_STAGES = buildMergedStages([
  'lider',
  'lider-master',
  'lider-master-avancado',
]);

export const CLASS_EXPEDITIONS: ClassExpedition[] = [
  ...BASE_CLASS_EXPEDITIONS,
  {
    classId: 'agrupadas-regulares',
    title: 'Expedição Classes Agrupadas (6 Regulares)',
    summary: `Percurso unificado de ${AGRUPADAS_REGULARES_STAGES.length} estações reunindo toda a caminhada de Amigo a Guia sem repetir nenhuma pergunta.`,
    recommendedLevel: 'lider',
    stages: AGRUPADAS_REGULARES_STAGES,
  },
  {
    classId: 'agrupadas-avancadas',
    title: 'Expedição Agrupadas Avançadas (6 Avançadas)',
    summary: `Percurso completo de ${AGRUPADAS_AVANCADAS_STAGES.length} estações unindo todas as classes avançadas, sem repetir perguntas e sem questões regulares.`,
    recommendedLevel: 'lider',
    stages: AGRUPADAS_AVANCADAS_STAGES,
  },
  {
    classId: 'trilha-lider-master',
    title: 'Trilha Completa de Líder Master',
    summary: `Expedição integral de ${TRILHA_LIDER_MASTER_STAGES.length} estações cobrindo os requisitos de Líder, Líder Máster e Líder Máster Avançado sem repetições.`,
    recommendedLevel: 'lider',
    stages: TRILHA_LIDER_MASTER_STAGES,
  },
];

export function getExpeditionForClass(classId: string): ClassExpedition {
  return CLASS_EXPEDITIONS.find((exp) => exp.classId === classId) ?? CLASS_EXPEDITIONS[0];
}
