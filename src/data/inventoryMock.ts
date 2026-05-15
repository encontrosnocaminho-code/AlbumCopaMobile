import { ImageSourcePropType } from 'react-native';
import { Rarity } from './mockCards';

export type InventoryStatus = 'duplicate' | 'rare' | 'legendary' | 'special' | 'locked';

export type InventorySummary = {
  id: InventoryStatus;
  label: string;
  count: number;
  icon: string;
  color: string;
};

export type InventorySticker = {
  id: string;
  name: string;
  rating: number;
  position: string;
  collection: string;
  rarity: Rarity;
  status: InventoryStatus;
  quantity: number;
  protected?: boolean;
  image: ImageSourcePropType;
};

const stickerImages = [
  require('@/figurinhas/GER-28.png'),
  require('@/figurinhas/MEX-10.png'),
  require('@/figurinhas/RSA-11.png'),
  require('@/figurinhas/RSA-21.png'),
  require('@/figurinhas/RSA-23.png')
];

export const inventorySummary: InventorySummary[] = [
  { id: 'duplicate', label: 'Repetidas', count: 245, icon: 'copy', color: '#12b9ff' },
  { id: 'rare', label: 'Raras', count: 86, icon: 'sparkles', color: '#b84cff' },
  { id: 'legendary', label: 'Lendárias', count: 24, icon: 'trophy', color: '#ffd36a' },
  { id: 'special', label: 'Especiais', count: 18, icon: 'leaf', color: '#19dc50' },
  { id: 'locked', label: 'Não negociáveis', count: 37, icon: 'flame', color: '#ff5656' }
];

export const inventorySections = [
  {
    id: 'rare',
    title: 'Raras',
    count: 86,
    color: '#b84cff',
    icon: 'sparkles',
    stickers: [
      { id: 'rare-1', name: 'Atlas Ray', rating: 94, position: 'MC', collection: 'Germany Elite', rarity: 'rare', status: 'rare', quantity: 2, image: stickerImages[0] },
      { id: 'rare-2', name: 'Nord Frost', rating: 93, position: 'ATA', collection: 'Aurora FC', rarity: 'rare', status: 'rare', quantity: 1, image: stickerImages[1] },
      { id: 'rare-3', name: 'Dima Star', rating: 92, position: 'PD', collection: 'Argentina Gold', rarity: 'rare', status: 'rare', quantity: 3, image: stickerImages[2] },
      { id: 'rare-4', name: 'Virgil Stone', rating: 91, position: 'ZAG', collection: 'France Legends', rarity: 'rare', status: 'rare', quantity: 2, image: stickerImages[3] },
      { id: 'rare-5', name: 'Milo Vortex', rating: 91, position: 'MC', collection: 'Iberia Fire', rarity: 'rare', status: 'rare', quantity: 2, image: stickerImages[4] }
    ] satisfies InventorySticker[]
  },
  {
    id: 'legendary',
    title: 'Lendárias',
    count: 24,
    color: '#ffd36a',
    icon: 'trophy',
    stickers: [
      { id: 'legend-1', name: 'Rafael Storm', rating: 98, position: 'ATA', collection: 'Brasil Stars', rarity: 'legendary', status: 'legendary', quantity: 1, protected: true, image: stickerImages[3] },
      { id: 'legend-2', name: 'Diego Nova', rating: 98, position: 'MEI', collection: 'Argentina Gold', rarity: 'legendary', status: 'legendary', quantity: 1, protected: true, image: stickerImages[1] },
      { id: 'legend-3', name: 'Ronin Flash', rating: 99, position: 'ATA', collection: 'Brasil Stars', rarity: 'legendary', status: 'legendary', quantity: 1, image: stickerImages[2] },
      { id: 'legend-4', name: 'Zane Crown', rating: 97, position: 'ATA', collection: 'France Legends', rarity: 'legendary', status: 'legendary', quantity: 1, image: stickerImages[0] },
      { id: 'legend-5', name: 'Eusebio Gold', rating: 97, position: 'ATA', collection: 'Iberia Fire', rarity: 'legendary', status: 'legendary', quantity: 1, image: stickerImages[4] }
    ] satisfies InventorySticker[]
  },
  {
    id: 'duplicate',
    title: 'Repetidas',
    count: 245,
    color: '#12b9ff',
    icon: 'copy',
    stickers: [
      { id: 'dup-1', name: 'Bruno Grid', rating: 85, position: 'MC', collection: 'Brasil Stars', rarity: 'rare', status: 'duplicate', quantity: 5, image: stickerImages[0] },
      { id: 'dup-2', name: 'Kound Wave', rating: 84, position: 'ZAG', collection: 'France Legends', rarity: 'common', status: 'duplicate', quantity: 7, image: stickerImages[1] },
      { id: 'dup-3', name: 'Tripp Dash', rating: 83, position: 'LD', collection: 'England Royals', rarity: 'common', status: 'duplicate', quantity: 6, image: stickerImages[2] },
      { id: 'dup-4', name: 'Cour Blue', rating: 82, position: 'GOL', collection: 'Aurora FC', rarity: 'common', status: 'duplicate', quantity: 4, image: stickerImages[3] },
      { id: 'dup-5', name: 'Pedro Neon', rating: 81, position: 'MEI', collection: 'Iberia Fire', rarity: 'common', status: 'duplicate', quantity: 8, image: stickerImages[4] }
    ] satisfies InventorySticker[]
  }
];

export const vaultStats = {
  used: 178,
  total: 500,
  title: 'Cofre de figurinhas',
  subtitle: 'Guarde suas figurinhas especiais com segurança total!'
};
