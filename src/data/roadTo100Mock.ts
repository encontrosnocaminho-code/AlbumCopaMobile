export type RoadCategory = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  collected: number;
  total: number;
  color: string;
};

export type RoadMilestone = {
  id: string;
  percent: number;
  title: string;
  reward: string;
  unlocked: boolean;
};

export const roadSummary = {
  percent: 72,
  collected: 464,
  total: 640,
  nextRewardAt: 75,
  collectorLevel: 18,
  streak: 3
};

export const roadCategories: RoadCategory[] = [
  {
    id: 'teams',
    title: 'Seleções',
    subtitle: '24 coleções nacionais',
    icon: 'flag',
    collected: 318,
    total: 420,
    color: '#19dc50'
  },
  {
    id: 'stadiums',
    title: 'Estádios',
    subtitle: 'Arenas premium',
    icon: 'business',
    collected: 42,
    total: 64,
    color: '#3aa7ff'
  },
  {
    id: 'mascots',
    title: 'Mascotes',
    subtitle: 'Personagens especiais',
    icon: 'sparkles',
    collected: 28,
    total: 44,
    color: '#b66cff'
  },
  {
    id: 'legends',
    title: 'Lendas',
    subtitle: 'Figurinhas lendárias',
    icon: 'trophy',
    collected: 18,
    total: 32,
    color: '#ffd36a'
  },
  {
    id: 'specials',
    title: 'Cartas especiais',
    subtitle: 'Eventos e holográficas',
    icon: 'diamond',
    collected: 58,
    total: 80,
    color: '#ff6f9f'
  }
];

export const continentProgress = [
  { id: 'america', label: 'Américas', collected: 172, total: 220, color: '#19dc50' },
  { id: 'europe', label: 'Europa', collected: 164, total: 235, color: '#3aa7ff' },
  { id: 'africa', label: 'África', collected: 62, total: 90, color: '#ffd36a' },
  { id: 'asia-oceania', label: 'Ásia/Oceania', collected: 66, total: 95, color: '#b66cff' }
];

export const roadMilestones: RoadMilestone[] = [
  { id: 'm25', percent: 25, title: 'Primeiro ciclo', reward: '1 pacote prata', unlocked: true },
  { id: 'm50', percent: 50, title: 'Colecionador raro', reward: '250 moedas', unlocked: true },
  { id: 'm75', percent: 75, title: 'Reta final', reward: 'Pacote ouro', unlocked: false },
  { id: 'm100', percent: 100, title: 'Álbum completo', reward: 'Troféu exclusivo', unlocked: false }
];
