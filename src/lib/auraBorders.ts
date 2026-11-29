import type { AuraBorderId } from '../types';

export interface AuraBorderConfig {
  id: AuraBorderId;
  name: string;
  shortName: string;
  imageUrl: string | null;
  overlayScale: number;
  accentHex: string;
  glowShadow: string;
}

export const AURA_BORDER_LIST: AuraBorderConfig[] = [
  {
    id: 'none',
    name: 'None',
    shortName: 'None',
    imageUrl: null,
    overlayScale: 1,
    accentHex: '#A1A1AA',
    glowShadow: '0 0 18px -4px rgba(255, 255, 255, 0.22)',
  },
  {
    id: 'lightning-shield',
    name: 'Lightning Shield',
    shortName: 'Lightning',
    imageUrl: '/assets/borders/lightning-shield.png',
    overlayScale: 1.48,
    accentHex: '#60A5FA',
    glowShadow: '0 0 24px -4px rgba(96, 165, 250, 0.68)',
  },
  {
    id: 'royal-wings',
    name: 'Royal Wings',
    shortName: 'Royal Wings',
    imageUrl: '/assets/borders/royal-wings.png',
    overlayScale: 2.24,
    accentHex: '#F97316',
    glowShadow: '0 0 24px -4px rgba(249, 115, 22, 0.72)',
  },
  {
    id: 'flame-electricity',
    name: 'Flame/Electricity',
    shortName: 'Flame Bolt',
    imageUrl: '/assets/borders/flame-electricity.png',
    overlayScale: 1.88,
    accentHex: '#FB923C',
    glowShadow: '0 0 24px -4px rgba(251, 146, 60, 0.72)',
  },
  {
    id: 'pink-neon',
    name: 'Pink/Neon Aura',
    shortName: 'Pink Neon',
    imageUrl: '/assets/borders/pink-neon.png',
    overlayScale: 1.56,
    accentHex: '#FF2E93',
    glowShadow: '0 0 24px -4px rgba(255, 46, 147, 0.75)',
  },
  {
    id: 'neon-cyber',
    name: 'Neon Cyber',
    shortName: 'Neon Cyber',
    imageUrl: '/assets/borders/neon-cyber.png',
    overlayScale: 1.64,
    accentHex: '#FACC15',
    glowShadow: '0 0 24px -4px rgba(250, 204, 21, 0.68)',
  },
  {
    id: 'cosmic-arcane',
    name: 'Cosmic/Arcane',
    shortName: 'Cosmic',
    imageUrl: '/assets/borders/cosmic-arcane.png',
    overlayScale: 1.94,
    accentHex: '#22D3EE',
    glowShadow: '0 0 24px -4px rgba(34, 211, 238, 0.72)',
  },
];

const BORDER_MAP = new Map<AuraBorderId, AuraBorderConfig>(
  AURA_BORDER_LIST.map((b) => [b.id, b]),
);

const VALID_IDS = new Set<string>(AURA_BORDER_LIST.map((b) => b.id));

export function normalizeAuraBorderId(value?: string | null): AuraBorderId {
  if (typeof value === 'string' && VALID_IDS.has(value)) {
    return value as AuraBorderId;
  }
  return 'none';
}

export function getAuraBorderConfig(value?: string | null): AuraBorderConfig {
  const id = normalizeAuraBorderId(value);
  return BORDER_MAP.get(id) || AURA_BORDER_LIST[0];
}
