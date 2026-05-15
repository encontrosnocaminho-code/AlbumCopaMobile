import { ImageSourcePropType } from 'react-native';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type StickerCardData = {
  id: string;
  albumNumber?: string;
  teamCode?: string;
  name: string;
  rarity: Rarity;
  rarityLabel: string;
  overall: number;
  position: string;
  team: string;
  image: ImageSourcePropType;
  drop?: {
    weight: number;
    probability: number;
    approxOneIn: number;
  };
  duplicateValue?: number;
  foil?: boolean;
  categoryCode?: string;
  title?: string;
  role?: string;
  cardType?: string;
  imageGeneration?: {
    seedStrategy: string;
    seed: number;
    defaultMode: string;
    positive: string;
    negative: string;
    aspectRatio: string;
    safeBrandingNote: string;
  };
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
    id: 'WC26-ARG-34',
    albumNumber: 'ARG-34',
    teamCode: 'ARG',
    name: 'Argentina 34',
    rarity: 'epic',
    rarityLabel: 'Epica',
    overall: 94,
    position: 'CAP',
    team: 'Argentina',
    image: require('@/figurinhas/RSA-11.png'),
    drop: { weight: 600, probability: 0.06, approxOneIn: 16.67 },
    duplicateValue: 12,
    foil: true,
    categoryCode: 'CAPTAIN',
    title: 'Argentina 34 - Capitao',
    role: 'Capitao',
    cardType: 'special_symbolic',
    imageGeneration: {
      seedStrategy: 'deterministic_by_card_id',
      seed: 3062910147,
      defaultMode: 'symbolic_non_official',
      positive:
        'International football collectible sticker, symbolic scene for Argentina national team, captain leadership collectible card, commanding presence, kit and environment inspired by national colors: celeste, branco, dourado, visual motifs: faixas celestes, brilho de campeao, atmosfera de tango, vertical sticker composition, 2:3 aspect ratio, centered subject, realistic but slightly stylized sports illustration, holographic foil accents, dramatic premium collectible finish, high detail, cinematic stadium lighting, clean background depth, no readable text',
      negative:
        'official FIFA logo, official federation badge, real club logos, sponsor logos, readable text, watermark, signature, unauthorized real player likeness, celebrity likeness, distorted anatomy, extra limbs, duplicate face, low resolution, blurry, overexposed, underexposed, violent scene',
      aspectRatio: '2:3',
      safeBrandingNote: 'Usar simbolos ficticios/inspirados, sem logos oficiais, marcas ou texto legivel.'
    },
    stats: { ata: 88, dri: 92, fin: 86, pas: 94, fis: 90 },
    duplicate: false
  },
  {
    id: 'card-004',
    name: 'Rafael Storm',
    rarity: 'legendary',
    rarityLabel: 'Lendaria',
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
