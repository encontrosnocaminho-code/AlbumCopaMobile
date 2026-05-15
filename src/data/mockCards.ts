import { ImageSourcePropType } from 'react-native';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type StickerCardData = {
  id: string;
  name: string;
  rarity: Rarity;
  rarityLabel: string;
  overall: number;
  position: string;
  team: string;
  image: ImageSourcePropType;
  stats: {
    ata: number;
    dri: number;
    fin: number;
    pas: number;
    fis: number;
  };
  duplicate: boolean;
};

export const mockCards: StickerCardData[] = [
  {
    id: 'card-001',
    name: 'Leo Vector',
    rarity: 'common',
    rarityLabel: 'Comum',
    overall: 76,
    position: 'MEI',
    team: 'Aurora FC',
    image: require('@/figurinhas/GER-28.png'),
    stats: { ata: 74, dri: 78, fin: 70, pas: 76, fis: 68 },
    duplicate: false
  },
  {
    id: 'card-002',
    name: 'Marco Blaze',
    rarity: 'rare',
    rarityLabel: 'Rara',
    overall: 84,
    position: 'ATA',
    team: 'Brasil Stars',
    image: require('@/figurinhas/MEX-10.png'),
    stats: { ata: 86, dri: 83, fin: 85, pas: 77, fis: 80 },
    duplicate: false
  },
  {
    id: 'card-003',
    name: 'Nico Thunder',
    rarity: 'epic',
    rarityLabel: 'Épica',
    overall: 91,
    position: 'PD',
    team: 'Orion Eleven',
    image: require('@/figurinhas/RSA-11.png'),
    stats: { ata: 92, dri: 94, fin: 88, pas: 86, fis: 82 },
    duplicate: false
  },
  {
    id: 'card-004',
    name: 'Rafael Storm',
    rarity: 'legendary',
    rarityLabel: 'Lendária',
    overall: 98,
    position: 'ATA',
    team: 'Brasil Stars',
    image: require('@/figurinhas/RSA-21.png'),
    stats: { ata: 98, dri: 97, fin: 94, pas: 92, fis: 90 },
    duplicate: false
  },
  {
    id: 'card-005',
    name: 'Kai Nova',
    rarity: 'rare',
    rarityLabel: 'Rara',
    overall: 82,
    position: 'VOL',
    team: 'Nova Coast',
    image: require('@/figurinhas/RSA-23.png'),
    stats: { ata: 70, dri: 80, fin: 72, pas: 84, fis: 86 },
    duplicate: true
  }
];
