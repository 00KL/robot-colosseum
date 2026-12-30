export type BodyId = 'shining' | 'raider' | 'vanisher';
export type GunId = 'basic' | 'gatling' | 'sniper';
export type BombId = 'standard' | 'gemini' | 'freeze';
export type PodId = 'seeker' | 'spider' | 'satellite';
export type LegsId = 'standard' | 'highjump' | 'formula';
export type PaintSchemeId = 'factory' | 'cobalt' | 'crimson' | 'emerald' | 'solar';
export type CpuPresetId = 'balanced' | 'rusher' | 'sniper';

export interface PaintScheme {
  id: PaintSchemeId;
  name: string;
  description: string;
  swatchPrimary: string;
  swatchAccent: string;
  override: {
    armor_primary: number;
    armor_secondary: number;
    frame_dark: number;
    visor_glow: number;
    visor_emissive: number;
    accent_trim: number;
  } | null;
}

export const BODY_MODEL_FILES: Record<string, string> = {
  shining: '/models/body-shining.glb',
  raider: '/models/body-raider.glb',
  vanisher: '/models/body-vanisher.glb',
  grappler: '/models/body-grappler.glb',
  beauty: '/models/body-beauty.glb',
  flyer: '/models/body-flyer.glb'
};

export const GUN_MODEL_FILES: Record<string, string> = {
  basic: '/models/gun-basic.glb',
  gatling: '/models/gun-gatling.glb',
  sniper: '/models/gun-sniper.glb',
  spread: '/models/gun-spread.glb',
  flame: '/models/gun-flame.glb',
  wave: '/models/gun-wave.glb'
};

export const LEGS_MODEL_FILES: Record<string, string> = {
  standard: '/models/legs-standard.glb',
  highjump: '/models/legs-highjump.glb',
  formula: '/models/legs-formula.glb',
  feather: '/models/legs-feather.glb',
  stabilizer: '/models/legs-stabilizer.glb',
  booster: '/models/legs-booster.glb'
};

export const PAINT_SCHEMES: Record<PaintSchemeId, PaintScheme> = {
  factory: {
    id: 'factory',
    name: 'Factory Original',
    description: 'Esquema de pintura original de fábrica de cada chassi.',
    swatchPrimary: '#60a5fa',
    swatchAccent: '#f8fafc',
    override: null
  },
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt & White',
    description: 'Blindagem Azul Cobalto com placas brancas e visor ciano.',
    swatchPrimary: '#2563eb',
    swatchAccent: '#f1f5f9',
    override: {
      armor_primary: 0x2563eb,
      armor_secondary: 0xf1f5f9,
      frame_dark: 0x1e293b,
      visor_glow: 0x38bdf8,
      visor_emissive: 0x0ea5e9,
      accent_trim: 0x60a5fa
    }
  },
  crimson: {
    id: 'crimson',
    name: 'Crimson & Obsidian',
    description: 'Armadura Carmesim agressiva combinada com chassi Obsidiana.',
    swatchPrimary: '#dc2626',
    swatchAccent: '#18181b',
    override: {
      armor_primary: 0xdc2626,
      armor_secondary: 0x22202b,
      frame_dark: 0x11131a,
      visor_glow: 0xfb7185,
      visor_emissive: 0xf43f5e,
      accent_trim: 0xf97316
    }
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald & Titanium',
    description: 'Acabamento Esmeralda metálico com placas em Titânio escovado.',
    swatchPrimary: '#10b981',
    swatchAccent: '#cbd5e1',
    override: {
      armor_primary: 0x10b981,
      armor_secondary: 0xcbd5e1,
      frame_dark: 0x1f2937,
      visor_glow: 0x4ade80,
      visor_emissive: 0x22c55e,
      accent_trim: 0xfacc15
    }
  },
  solar: {
    id: 'solar',
    name: 'Solar Gold & Graphite',
    description: 'Chassi Dourado Solar de campeonato sobre estrutura Grafite.',
    swatchPrimary: '#eab308',
    swatchAccent: '#334155',
    override: {
      armor_primary: 0xeab308,
      armor_secondary: 0x334155,
      frame_dark: 0x0f172a,
      visor_glow: 0x38bdf8,
      visor_emissive: 0x0284c7,
      accent_trim: 0xfef08a
    }
  }
};

export interface BodyPart {
  id: BodyId;
  name: string;
  description: string;
  modelFile: string;
  primaryColor: number;
  accentColor: number;
  maxHp: number;
  downThreshold: number;
  moveSpeed: number;
  groundAccel: number;
  groundFriction: number;
  airAccel: number;
  airFriction: number;
  jumpVelocity: number;
  airJumpVelocity: number;
  maxAirJumps: number;
  maxAirDashes: number;
  dashSpeed: number;
  dashStartupFrames: number;
  dashActiveFrames: number;
  dashRecoveryFrames: number;
  dashCooldownFrames: number;
  dashStealthAlpha: number;
  hitboxScale: number;
}

export interface GunPart {
  id: GunId;
  name: string;
  description: string;
  color: number;
  burstCount: number;
  burstIntervalFrames: number;
  startupFrames: number;
  recoveryFrames: number;
  cooldownFrames: number;
  projectileSpeed: number;
  projectileRadius: number;
  ttlFrames: number;
  maxTurnRateRadPerTick: number;
  spreadRad: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  instantKnockdown: boolean;
  recoilImpulse: number;
}

export interface BombPart {
  id: BombId;
  name: string;
  description: string;
  color: number;
  count: number;
  fanAngleRad: number;
  startupFrames: number;
  recoveryFrames: number;
  cooldownFrames: number;
  launchSpeed: number;
  launchArcY: number;
  gravity: number;
  projectileRadius: number;
  blastRadius: number;
  blastDurationFrames: number;
  maxFlightFrames: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  instantKnockdown: boolean;
  appliesFreeze: boolean;
}

export interface PodPart {
  id: PodId;
  name: string;
  description: string;
  color: number;
  behavior: 'seeker' | 'spider' | 'satellite';
  maxActive: number;
  startupFrames: number;
  recoveryFrames: number;
  cooldownFrames: number;
  launchSpeed: number;
  launchUp: number;
  armFrames: number;
  lifeFrames: number;
  moveSpeed: number;
  turnRateRadPerTick: number;
  triggerRadius: number;
  podRadius: number;
  blastRadius: number;
  blastDurationFrames: number;
  pulseIntervalFrames: number;
  pulseCount: number;
  pulseSpeed: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
}

export interface LegsPart {
  id: LegsId;
  name: string;
  description: string;
  speedMult: number;
  groundAccelMult: number;
  groundFrictionMult: number;
  airAccelMult: number;
  jumpMult: number;
  riseGravityMult: number;
  dashSpeedMult: number;
}

export interface Loadout {
  body: BodyId;
  gun: GunId;
  bomb: BombId;
  pod: PodId;
  legs: LegsId;
  paint?: PaintSchemeId;
}

export interface CpuPreset {
  id: CpuPresetId;
  name: string;
  description: string;
  loadout: Loadout;
  preferredRangeMin: number;
  preferredRangeMax: number;
  aggression: number;
  evadeSkill: number;
}

export const BODIES: Record<BodyId, BodyPart> = {
  shining: {
    id: 'shining',
    name: 'Shining Fighter',
    description: 'Equilibrado (estilo Ray-01): 1 salto + 1 air dash rápido e consistente.',
    modelFile: '/models/body-shining.glb',
    primaryColor: 0x2a76eb,
    accentColor: 0x38bdf8,
    maxHp: 1000,
    downThreshold: 120,
    moveSpeed: 9.2,
    groundAccel: 58,
    groundFriction: 46,
    airAccel: 28,
    airFriction: 8,
    jumpVelocity: 12.2,
    airJumpVelocity: 10.6,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 19.5,
    dashStartupFrames: 3,
    dashActiveFrames: 11,
    dashRecoveryFrames: 8,
    dashCooldownFrames: 16,
    dashStealthAlpha: 1.0,
    hitboxScale: 1.0
  },
  raider: {
    id: 'raider',
    name: 'Little Raider',
    description: 'Alta mobilidade: salto duplo aéreo + air dash ágil, porém menor HP e resistência a knockdown.',
    modelFile: '/models/body-raider.glb',
    primaryColor: 0x1fc77a,
    accentColor: 0xfacc15,
    maxHp: 880,
    downThreshold: 98,
    moveSpeed: 10.4,
    groundAccel: 68,
    groundFriction: 52,
    airAccel: 35,
    airFriction: 9,
    jumpVelocity: 12.6,
    airJumpVelocity: 11.4,
    maxAirJumps: 1,
    maxAirDashes: 1,
    dashSpeed: 20.5,
    dashStartupFrames: 2,
    dashActiveFrames: 10,
    dashRecoveryFrames: 6,
    dashCooldownFrames: 12,
    dashStealthAlpha: 1.0,
    hitboxScale: 0.9
  },
  vanisher: {
    id: 'vanisher',
    name: 'Strike Vanisher',
    description: 'Furtivo de alta aceleração: air dash longo com camuflagem parcial e hitbox compacto.',
    modelFile: '/models/body-vanisher.glb',
    primaryColor: 0xe02e56,
    accentColor: 0xf43f5e,
    maxHp: 940,
    downThreshold: 110,
    moveSpeed: 9.7,
    groundAccel: 62,
    groundFriction: 44,
    airAccel: 30,
    airFriction: 7,
    jumpVelocity: 11.9,
    airJumpVelocity: 10.4,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 23.0,
    dashStartupFrames: 4,
    dashActiveFrames: 14,
    dashRecoveryFrames: 9,
    dashCooldownFrames: 18,
    dashStealthAlpha: 0.25,
    hitboxScale: 0.92
  }
};

export const GUNS: Record<GunId, GunPart> = {
  basic: {
    id: 'basic',
    name: 'Basic Gun',
    description: 'Rajada de 3 disparos balanceados com homing angular suave.',
    color: 0x38bdf8,
    burstCount: 3,
    burstIntervalFrames: 5,
    startupFrames: 4,
    recoveryFrames: 10,
    cooldownFrames: 20,
    projectileSpeed: 20.5,
    projectileRadius: 0.22,
    ttlFrames: 62,
    maxTurnRateRadPerTick: 0.038,
    spreadRad: 0.04,
    damage: 44,
    downPower: 34,
    knockbackSpeed: 6.2,
    knockbackUp: 3.4,
    instantKnockdown: false,
    recoilImpulse: 1.8
  },
  gatling: {
    id: 'gatling',
    name: 'Gatling Gun',
    description: 'Rajada de 5 projéteis rápidos com dispersão e homing moderado para pressão constante.',
    color: 0xfbbf24,
    burstCount: 5,
    burstIntervalFrames: 3,
    startupFrames: 5,
    recoveryFrames: 12,
    cooldownFrames: 24,
    projectileSpeed: 22.0,
    projectileRadius: 0.18,
    ttlFrames: 50,
    maxTurnRateRadPerTick: 0.022,
    spreadRad: 0.11,
    damage: 28,
    downPower: 22,
    knockbackSpeed: 4.5,
    knockbackUp: 2.2,
    instantKnockdown: false,
    recoilImpulse: 2.3
  },
  sniper: {
    id: 'sniper',
    name: 'Sniper Gun',
    description: 'Disparo único de altíssima velocidade com knockdown imediato e homing mínimo.',
    color: 0xf43f5e,
    burstCount: 1,
    burstIntervalFrames: 1,
    startupFrames: 9,
    recoveryFrames: 18,
    cooldownFrames: 38,
    projectileSpeed: 34.0,
    projectileRadius: 0.26,
    ttlFrames: 44,
    maxTurnRateRadPerTick: 0.008,
    spreadRad: 0.0,
    damage: 135,
    downPower: 140,
    knockbackSpeed: 12.5,
    knockbackUp: 6.4,
    instantKnockdown: true,
    recoilImpulse: 4.8
  }
};

export const BOMBS: Record<BombId, BombPart> = {
  standard: {
    id: 'standard',
    name: 'Standard Bomb',
    description: 'Arco balístico clássico que passa por cima de obstáculos baixos e gera explosão ampla.',
    color: 0xf97316,
    count: 1,
    fanAngleRad: 0,
    startupFrames: 5,
    recoveryFrames: 10,
    cooldownFrames: 72,
    launchSpeed: 13.5,
    launchArcY: 11.2,
    gravity: 25.0,
    projectileRadius: 0.3,
    blastRadius: 2.85,
    blastDurationFrames: 18,
    maxFlightFrames: 95,
    damage: 105,
    downPower: 95,
    knockbackSpeed: 9.8,
    knockbackUp: 8.6,
    instantKnockdown: false,
    appliesFreeze: false
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini Bomb',
    description: 'Dispara 2 bombas em leque para controlar espaço e punir esquivas laterais.',
    color: 0xa855f7,
    count: 2,
    fanAngleRad: 0.24,
    startupFrames: 6,
    recoveryFrames: 12,
    cooldownFrames: 86,
    launchSpeed: 13.0,
    launchArcY: 10.6,
    gravity: 25.0,
    projectileRadius: 0.26,
    blastRadius: 2.25,
    blastDurationFrames: 16,
    maxFlightFrames: 90,
    damage: 78,
    downPower: 70,
    knockbackSpeed: 8.2,
    knockbackUp: 7.4,
    instantKnockdown: false,
    appliesFreeze: false
  },
  freeze: {
    id: 'freeze',
    name: 'Freeze Bomb',
    description: 'Bomba criogênica de arco ágil: menor dano, mas desacelera o oponente atingido.',
    color: 0x22d3ee,
    count: 1,
    fanAngleRad: 0,
    startupFrames: 5,
    recoveryFrames: 9,
    cooldownFrames: 80,
    launchSpeed: 14.8,
    launchArcY: 9.8,
    gravity: 24.0,
    projectileRadius: 0.28,
    blastRadius: 3.1,
    blastDurationFrames: 20,
    maxFlightFrames: 88,
    damage: 72,
    downPower: 55,
    knockbackSpeed: 6.2,
    knockbackUp: 5.2,
    instantKnockdown: false,
    appliesFreeze: true
  }
};

export const PODS: Record<PodId, PodPart> = {
  seeker: {
    id: 'seeker',
    name: 'Seeker Pod',
    description: 'Drone autônomo que arma no ar e persegue o alvo até detonar por proximidade.',
    color: 0x4ade80,
    behavior: 'seeker',
    maxActive: 2,
    startupFrames: 4,
    recoveryFrames: 8,
    cooldownFrames: 68,
    launchSpeed: 7.5,
    launchUp: 6.2,
    armFrames: 20,
    lifeFrames: 240,
    moveSpeed: 7.8,
    turnRateRadPerTick: 0.065,
    triggerRadius: 1.55,
    podRadius: 0.34,
    blastRadius: 2.3,
    blastDurationFrames: 14,
    pulseIntervalFrames: 0,
    pulseCount: 0,
    pulseSpeed: 0,
    damage: 82,
    downPower: 68,
    knockbackSpeed: 8.4,
    knockbackUp: 6.2
  },
  spider: {
    id: 'spider',
    name: 'Spider Pod',
    description: 'Desce ao piso da arena e patrulha em direção ao oponente cortando rotas terrestres.',
    color: 0xf472b6,
    behavior: 'spider',
    maxActive: 2,
    startupFrames: 4,
    recoveryFrames: 8,
    cooldownFrames: 64,
    launchSpeed: 9.0,
    launchUp: 4.5,
    armFrames: 18,
    lifeFrames: 270,
    moveSpeed: 8.6,
    turnRateRadPerTick: 0.085,
    triggerRadius: 1.65,
    podRadius: 0.36,
    blastRadius: 2.4,
    blastDurationFrames: 14,
    pulseIntervalFrames: 0,
    pulseCount: 0,
    pulseSpeed: 0,
    damage: 88,
    downPower: 74,
    knockbackSpeed: 8.0,
    knockbackUp: 6.8
  },
  satellite: {
    id: 'satellite',
    name: 'Satellite Pod',
    description: 'Flutua no ponto lançado e dispara 2 pulsos guiados em direção ao oponente.',
    color: 0x60a5fa,
    behavior: 'satellite',
    maxActive: 2,
    startupFrames: 4,
    recoveryFrames: 9,
    cooldownFrames: 76,
    launchSpeed: 6.2,
    launchUp: 7.2,
    armFrames: 22,
    lifeFrames: 230,
    moveSpeed: 1.2,
    turnRateRadPerTick: 0.03,
    triggerRadius: 1.3,
    podRadius: 0.36,
    blastRadius: 1.9,
    blastDurationFrames: 12,
    pulseIntervalFrames: 55,
    pulseCount: 2,
    pulseSpeed: 17.5,
    damage: 56,
    downPower: 46,
    knockbackSpeed: 6.5,
    knockbackUp: 4.2
  }
};

export const LEGS: Record<LegsId, LegsPart> = {
  standard: {
    id: 'standard',
    name: 'Standard Legs',
    description: 'Perfil neutro: equilíbrio entre velocidade no chão, controle aéreo e salto.',
    speedMult: 1.0,
    groundAccelMult: 1.0,
    groundFrictionMult: 1.0,
    airAccelMult: 1.0,
    jumpMult: 1.0,
    riseGravityMult: 1.0,
    dashSpeedMult: 1.0
  },
  highjump: {
    id: 'highjump',
    name: 'High Jump Legs',
    description: '+18% impulso vertical e subida mais leve para dominar o espaço acima dos obstáculos.',
    speedMult: 0.93,
    groundAccelMult: 0.96,
    groundFrictionMult: 1.0,
    airAccelMult: 1.15,
    jumpMult: 1.18,
    riseGravityMult: 0.9,
    dashSpeedMult: 1.03
  },
  formula: {
    id: 'formula',
    name: 'Formula Legs',
    description: '+20% velocidade terrestre e aceleração agressiva, com leve redução na altura do salto.',
    speedMult: 1.2,
    groundAccelMult: 1.28,
    groundFrictionMult: 1.18,
    airAccelMult: 0.95,
    jumpMult: 0.9,
    riseGravityMult: 1.04,
    dashSpeedMult: 1.08
  }
};

export const CPU_PRESETS: Record<CpuPresetId, CpuPreset> = {
  balanced: {
    id: 'balanced',
    name: 'Strike Rival (Equilibrado)',
    description: 'Strike Vanisher + Basic Gun + Standard Bomb + Seeker Pod + Standard Legs.',
    loadout: {
      body: 'vanisher',
      gun: 'basic',
      bomb: 'standard',
      pod: 'seeker',
      legs: 'standard'
    },
    preferredRangeMin: 6.0,
    preferredRangeMax: 11.0,
    aggression: 0.65,
    evadeSkill: 0.65
  },
  rusher: {
    id: 'rusher',
    name: 'Raider Blitz (Pressão)',
    description: 'Little Raider + Gatling Gun + Gemini Bomb + Spider Pod + Formula Legs.',
    loadout: {
      body: 'raider',
      gun: 'gatling',
      bomb: 'gemini',
      pod: 'spider',
      legs: 'formula'
    },
    preferredRangeMin: 3.8,
    preferredRangeMax: 8.2,
    aggression: 0.85,
    evadeSkill: 0.72
  },
  sniper: {
    id: 'sniper',
    name: 'Holosseum Ace (Zoner)',
    description: 'Shining Fighter + Sniper Gun + Freeze Bomb + Satellite Pod + High Jump Legs.',
    loadout: {
      body: 'shining',
      gun: 'sniper',
      bomb: 'freeze',
      pod: 'satellite',
      legs: 'highjump'
    },
    preferredRangeMin: 9.0,
    preferredRangeMax: 14.5,
    aggression: 0.58,
    evadeSkill: 0.75
  }
};

export const DEFAULT_P1_LOADOUT: Loadout = {
  body: 'shining',
  gun: 'basic',
  bomb: 'standard',
  pod: 'seeker',
  legs: 'standard',
  paint: 'factory'
};

export const DEFAULT_CPU_PRESET: CpuPresetId = 'balanced';
