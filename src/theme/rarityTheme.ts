import { Rarity } from '@/data/mockCards';

export type RarityStyle = {
  label: string;
  primary: string;
  secondary: string;
  glow: string;
  text: string;
  particles: number;
};

export const rarityTheme: Record<Rarity, RarityStyle> = {
  common: {
    label: 'Comum',
    primary: '#cfd5dc',
    secondary: '#68717c',
    glow: 'rgba(207, 213, 220, 0.28)',
    text: '#f4f7fb',
    particles: 12
  },
  rare: {
    label: 'Rara',
    primary: '#3aa7ff',
    secondary: '#1456c8',
    glow: 'rgba(58, 167, 255, 0.42)',
    text: '#eff8ff',
    particles: 22
  },
  epic: {
    label: 'Épica',
    primary: '#b66cff',
    secondary: '#5b19b5',
    glow: 'rgba(182, 108, 255, 0.55)',
    text: '#fbf4ff',
    particles: 34
  },
  legendary: {
    label: 'Lendária',
    primary: '#ffd36a',
    secondary: '#b66d13',
    glow: 'rgba(255, 211, 106, 0.72)',
    text: '#fff7dc',
    particles: 56
  }
};

export const gameColors = {
  backgroundTop: '#080811',
  backgroundMid: '#14101d',
  backgroundBottom: '#050509',
  gold: '#ffd36a',
  goldDark: '#a96512',
  panel: 'rgba(255, 255, 255, 0.07)',
  panelStroke: 'rgba(255, 211, 106, 0.18)',
  text: '#fffaf0',
  muted: '#aaa0b8'
};
