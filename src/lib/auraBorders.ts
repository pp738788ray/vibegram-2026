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

const BORDER_STORAGE_PREFIX = 'vibegram_selected_border_v1_';

export const AURA_BORDER_LIST: AuraBorderConfig[] = [
  {
    id: 'none',
    name: 'None',
    shortName: 'None',
    imageUrl: null,
    overlayScale: 1,
    accentHex: '#A1A1AA',
    glowShadow: '0 0 16px -4px rgba(255, 255, 255, 0.22)',
  },
  {
    id: 'lightning-shield',
    name: 'Lightning Shield',
    shortName: 'Lightning',
    imageUrl: '/assets/borders/lightning-shield.png?v=2',
    overlayScale: 1.12,
    accentHex: '#60A5FA',
    glowShadow: '0 0 22px -4px rgba(96, 165, 250, 0.65)',
  },
  {
    id: 'royal-wings',
    name: 'Royal Wings',
    shortName: 'Royal Wings',
    imageUrl: '/assets/borders/royal-wings.png?v=2',
    overlayScale: 1.18,
    accentHex: '#F97316',
    glowShadow: '0 0 22px -4px rgba(249, 115, 22, 0.68)',
  },
  {
    id: 'flame-electricity',
    name: 'Flame/Electricity',
    shortName: 'Flame Bolt',
    imageUrl: '/assets/borders/flame-electricity.png?v=2',
    overlayScale: 1.1,
    accentHex: '#FB923C',
    glowShadow: '0 0 22px -4px rgba(251, 146, 60, 0.68)',
  },
  {
    id: 'pink-neon',
    name: 'Pink/Neon Aura',
    shortName: 'Pink Neon',
    imageUrl: '/assets/borders/pink-neon.png?v=2',
    overlayScale: 1.1,
    accentHex: '#FF2E93',
    glowShadow: '0 0 22px -4px rgba(255, 46, 147, 0.72)',
  },
  {
    id: 'neon-cyber',
    name: 'Neon Cyber',
    shortName: 'Neon Cyber',
    imageUrl: '/assets/borders/neon-cyber.png?v=2',
    overlayScale: 1.1,
    accentHex: '#FACC15',
    glowShadow: '0 0 22px -4px rgba(250, 204, 21, 0.66)',
  },
  {
    id: 'cosmic-arcane',
    name: 'Cosmic/Arcane',
    shortName: 'Cosmic',
    imageUrl: '/assets/borders/cosmic-arcane.png?v=2',
    overlayScale: 1.1,
    accentHex: '#22D3EE',
    glowShadow: '0 0 22px -4px rgba(34, 211, 238, 0.68)',
  },
];

const BORDER_MAP = new Map<AuraBorderId, AuraBorderConfig>(
  AURA_BORDER_LIST.map((b) => [b.id, b]),
);

const VALID_IDS = new Set<string>(AURA_BORDER_LIST.map((b) => b.id));

export function isValidAuraBorderId(value?: unknown): value is AuraBorderId {
  return typeof value === 'string' && VALID_IDS.has(value);
}

export function normalizeAuraBorderId(value?: string | null): AuraBorderId {
  if (isValidAuraBorderId(value)) {
    return value;
  }
  return 'none';
}

export function getAuraBorderConfig(value?: string | null): AuraBorderConfig {
  const id = normalizeAuraBorderId(value);
  return BORDER_MAP.get(id) || AURA_BORDER_LIST[0];
}

export function getStoredUserBorder(uid?: string | null): AuraBorderId | null {
  if (!uid || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${BORDER_STORAGE_PREFIX}${uid}`);
    return isValidAuraBorderId(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function setStoredUserBorder(uid: string, borderId: AuraBorderId): void {
  if (!uid || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${BORDER_STORAGE_PREFIX}${uid}`, borderId);
  } catch {
    // Ignore private-mode storage quota errors
  }
}
