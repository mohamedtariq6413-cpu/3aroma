export const CHARACTERS = {
  phantom: {
    id: 'phantom',
    name: 'Phantom',
    title: 'Ghost Operative',
    description: 'Master of shadows. Excels in stealth and infiltration missions.',
    color: '#00f5ff',
    stats: { strength: 8, agility: 14, hacking: 12, stealth: 16 },
    special: 'Vanishing Act — become invisible for 10 seconds',
    emoji: '👻',
  },
  nova: {
    id: 'nova',
    name: 'Nova',
    title: 'Netrunner',
    description: 'Elite hacker. Can breach any system and manipulate data streams.',
    color: '#bf00ff',
    stats: { strength: 12, agility: 10, hacking: 18, stealth: 10 },
    special: 'Neural Storm — crash enemy systems instantly',
    emoji: '⚡',
  },
  vex: {
    id: 'vex',
    name: 'Vex',
    title: 'Street Enforcer',
    description: 'Combat specialist with cybernetic enhancements. Built for war.',
    color: '#ff2d78',
    stats: { strength: 16, agility: 12, hacking: 8, stealth: 14 },
    special: 'Adrenaline Surge — double damage for 15 seconds',
    emoji: '🔥',
  },
  raze: {
    id: 'raze',
    name: 'Raze',
    title: 'Heavy Breacher',
    description: 'Pure destruction. No wall stands. No enemy survives direct contact.',
    color: '#f5d020',
    stats: { strength: 18, agility: 16, hacking: 6, stealth: 10 },
    special: 'Demolisher — destroy any obstacle or fortification',
    emoji: '💥',
  },
}

export const RANKS = ['Rookie', 'Street Runner', 'Mercenary', 'Elite', 'Phantom', 'Legend']

export const DIFFICULTY_COLORS = {
  easy: '#39ff14',
  medium: '#f5d020',
  hard: '#ff2d78',
  legendary: '#bf00ff',
}

export const MISSION_TYPE_ICONS = {
  hack: '💻',
  stealth: '👁',
  combat: '⚔️',
  recon: '🔭',
  heist: '💰',
}

export const RARITY_COLORS = {
  common: '#9ca3af',
  rare: '#3b82f6',
  epic: '#a855f7',
  legendary: '#f59e0b',
}
