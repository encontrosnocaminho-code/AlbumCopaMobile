import { ImageSourcePropType } from 'react-native';
import { Rarity } from './mockCards';

export type AlbumCollection = {
  id: string;
  rank: number;
  name: string;
  shortName: string;
  icon: string;
  total: number;
  collected: number;
  locked?: boolean;
  unlockCost?: number;
};

export type AlbumSlot = {
  id: string;
  number: number;
  status: 'owned' | 'missing';
  name?: string;
  rarity?: Rarity;
  image?: ImageSourcePropType;
};

export type BottomNavItem = {
  id: 'album' | 'packs' | 'trades' | 'challenges' | 'inventory' | 'profile';
  label: string;
  icon: string;
  badge?: number;
};

const stickerImages = [
  require('@/figurinhas/GER-28.png'),
  require('@/figurinhas/MEX-10.png'),
  require('@/figurinhas/RSA-11.png'),
  require('@/figurinhas/RSA-21.png'),
  require('@/figurinhas/RSA-23.png')
];

export const wallet = {
  coins: 1250
};

export const albumProgress = {
  percent: 72,
  collected: 464,
  total: 640,
  page: 1,
  pages: 32,
  duplicates: 126,
  rewardName: 'Troféu exclusivo',
  rewardSubtitle: 'Ultimate Sticker Arena'
};

export const albumCollections: AlbumCollection[] = [
  { id: 'brasil-stars', rank: 1, name: 'Brasil Stars', shortName: 'Brasil', icon: 'BR', total: 20, collected: 18 },
  { id: 'argentina-gold', rank: 2, name: 'Argentina Gold', shortName: 'Argentina', icon: 'AG', total: 20, collected: 16 },
  { id: 'france-legends', rank: 3, name: 'France Legends', shortName: 'França', icon: 'FL', total: 20, collected: 15 },
  { id: 'germany-elite', rank: 4, name: 'Germany Elite', shortName: 'Alemanha', icon: 'GE', total: 20, collected: 14 },
  { id: 'england-royals', rank: 5, name: 'England Royals', shortName: 'Inglaterra', icon: 'ER', total: 20, collected: 13 },
  { id: 'iberia-fire', rank: 6, name: 'Iberia Fire', shortName: 'Espanha', icon: 'IF', total: 20, collected: 0, locked: true, unlockCost: 200 }
];

export const albumSlots: AlbumSlot[] = [
  { id: 'slot-01', number: 1, status: 'owned', name: 'Rafa Storm', rarity: 'legendary', image: stickerImages[3] },
  { id: 'slot-02', number: 2, status: 'owned', name: 'Leo Vector', rarity: 'rare', image: stickerImages[0] },
  { id: 'slot-03', number: 3, status: 'owned', name: 'Marco Blaze', rarity: 'epic', image: stickerImages[1] },
  { id: 'slot-04', number: 4, status: 'owned', name: 'Nico Thunder', rarity: 'rare', image: stickerImages[2] },
  { id: 'slot-05', number: 5, status: 'owned', name: 'Kai Nova', rarity: 'rare', image: stickerImages[4] },
  { id: 'slot-06', number: 6, status: 'owned', name: 'Ari Flux', rarity: 'legendary', image: stickerImages[3] },
  { id: 'slot-07', number: 7, status: 'owned', name: 'Davi Pulse', rarity: 'epic', image: stickerImages[0] },
  { id: 'slot-08', number: 8, status: 'owned', name: 'Luca Prime', rarity: 'rare', image: stickerImages[1] },
  { id: 'slot-09', number: 9, status: 'missing' },
  { id: 'slot-10', number: 10, status: 'owned', name: 'Theo Rise', rarity: 'rare', image: stickerImages[2] },
  { id: 'slot-11', number: 11, status: 'owned', name: 'Noah Jet', rarity: 'common', image: stickerImages[4] },
  { id: 'slot-12', number: 12, status: 'missing' },
  { id: 'slot-13', number: 13, status: 'owned', name: 'Vini Spark', rarity: 'epic', image: stickerImages[0] },
  { id: 'slot-14', number: 14, status: 'owned', name: 'Ney Sun', rarity: 'epic', image: stickerImages[1] },
  { id: 'slot-15', number: 15, status: 'owned', name: 'Mika Gold', rarity: 'rare', image: stickerImages[2] },
  { id: 'slot-16', number: 16, status: 'missing' }
];

export const bottomNavItems: BottomNavItem[] = [
  { id: 'album', label: 'Álbum', icon: 'book' },
  { id: 'packs', label: 'Pacotes', icon: 'cube', badge: 3 },
  { id: 'trades', label: 'Trocas', icon: 'swap-horizontal' },
  { id: 'challenges', label: 'Desafios', icon: 'shield-checkmark' },
  { id: 'inventory', label: 'Inventário', icon: 'briefcase-outline' },
  { id: 'profile', label: 'Perfil', icon: 'person-outline' }
];
