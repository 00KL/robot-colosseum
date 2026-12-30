export type BodyId =
  | 'shining'
  | 'raider'
  | 'vanisher'
  | 'grappler'
  | 'beauty'
  | 'flyer'
  | 'rahu'
  | 'lightning'
  | 'beast'
  | 'bighead';
export type GunId = 'basic' | 'gatling' | 'sniper' | 'spread' | 'flame' | 'wave';
export type BombId = 'standard' | 'gemini' | 'freeze' | 'shockwave' | 'tomahawk' | 'geotrap';
export type PodId = 'seeker' | 'spider' | 'satellite' | 'dolphin' | 'wall' | 'twin';
export type LegsId = 'standard' | 'highjump' | 'formula' | 'feather' | 'stabilizer' | 'booster';
export type PaintSchemeId = 'factory' | 'cobalt' | 'crimson' | 'emerald' | 'solar';
export type CpuPresetId =
  | 'balanced'
  | 'rusher'
  | 'sniper'
  | 'juggernaut'
  | 'valkyrie'
  | 'trickster'
  | 'boss_rahu'
  | 'sky_breaker'
  | 'burning_fang'
  | 'seal_brawler';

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

export const BODY_MODEL_FILES: Record<BodyId, string> = {
  shining: '/models/body-shining.glb',
  raider: '/models/body-raider.glb',
  vanisher: '/models/body-vanisher.glb',
  grappler: '/models/body-grappler.glb',
  beauty: '/models/body-beauty.glb',
  flyer: '/models/body-flyer.glb',
  rahu: '/models/body-rahu.glb',
  lightning: '/models/body-lightning.glb',
  beast: '/models/body-beast.glb',
  bighead: '/models/body-bighead.glb'
};

export const GUN_MODEL_FILES: Record<GunId, string> = {
  basic: '/models/gun-basic.glb',
  gatling: '/models/gun-gatling.glb',
  sniper: '/models/gun-sniper.glb',
  spread: '/models/gun-spread.glb',
  flame: '/models/gun-flame.glb',
  wave: '/models/gun-wave.glb'
};

export const LEGS_MODEL_FILES: Record<LegsId, string> = {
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
  knockbackResist: number;
  moveSpeed: number;
  groundAccel: number;
  groundFriction: number;
  airAccel: number;
  airFriction: number;
  jumpVelocity: number;
  airJumpVelocity: number;
  fallGravityMult: number;
  maxAirJumps: number;
  maxAirDashes: number;
  dashSpeed: number;
  dashStartupFrames: number;
  dashActiveFrames: number;
  dashRecoveryFrames: number;
  dashCooldownFrames: number;
  dashTurnRateRadPerTick: number;
  dashStealthAlpha: number;
  hitboxScale: number;
}

export interface GunPart {
  id: GunId;
  name: string;
  description: string;
  color: number;
  projectileKind: 'bolt' | 'flame' | 'wave';
  burstCount: number;
  pelletsPerShot: number;
  pelletFanRad: number;
  burstIntervalFrames: number;
  startupFrames: number;
  recoveryFrames: number;
  cooldownFrames: number;
  projectileSpeed: number;
  projectileRadius: number;
  arcGravity: number;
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
  blastShape: 'sphere' | 'shockwave';
  shockwaveHeight: number;
  blastRadius: number;
  blastDurationFrames: number;
  maxFlightFrames: number;
  isGeoTrap: boolean;
  trapArmFrames: number;
  trapLifeFrames: number;
  trapTriggerRadius: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  instantKnockdown: boolean;
  appliesFreeze: boolean;
}

export type PodBehavior = 'seeker' | 'spider' | 'satellite' | 'dolphin' | 'wall' | 'twin';

export interface PodPart {
  id: PodId;
  name: string;
  description: string;
  color: number;
  behavior: PodBehavior;
  spawnCount: number;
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
  bounceVelocityY: number;
  triggerRadius: number;
  podRadius: number;
  blastRadius: number;
  blastDurationFrames: number;
  wallWidth: number;
  wallHeight: number;
  wallDurationFrames: number;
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
  fallGravityMult: number;
  dashSpeedMult: number;
  dashDurationMult: number;
  dashCooldownMult: number;
  recoilMult: number;
  landingLagMult: number;
  knockbackResistMult: number;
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
    name: 'RX-01 Shining Frame',
    description: 'Mobile Suit equilibrado: V-fin dourada, beam sabers dorsais, 1 salto + 1 air dash preciso.',
    modelFile: BODY_MODEL_FILES.shining,
    primaryColor: 0x2a76eb,
    accentColor: 0x38bdf8,
    maxHp: 1000,
    downThreshold: 120,
    knockbackResist: 1.0,
    moveSpeed: 9.2,
    groundAccel: 58,
    groundFriction: 46,
    airAccel: 28,
    airFriction: 8,
    jumpVelocity: 12.2,
    airJumpVelocity: 10.6,
    fallGravityMult: 1.0,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 19.5,
    dashStartupFrames: 3,
    dashActiveFrames: 11,
    dashRecoveryFrames: 8,
    dashCooldownFrames: 16,
    dashTurnRateRadPerTick: 0.0,
    dashStealthAlpha: 1.0,
    hitboxScale: 1.0
  },
  raider: {
    id: 'raider',
    name: 'MR-04 Raider Scout',
    description: 'Unidade tática de reconhecimento: salto duplo aéreo, radar de ombro e air dash ágil.',
    modelFile: BODY_MODEL_FILES.raider,
    primaryColor: 0x1fc77a,
    accentColor: 0xfacc15,
    maxHp: 880,
    downThreshold: 98,
    knockbackResist: 1.08,
    moveSpeed: 10.4,
    groundAccel: 68,
    groundFriction: 52,
    airAccel: 35,
    airFriction: 9,
    jumpVelocity: 12.6,
    airJumpVelocity: 11.4,
    fallGravityMult: 0.96,
    maxAirJumps: 1,
    maxAirDashes: 1,
    dashSpeed: 20.5,
    dashStartupFrames: 2,
    dashActiveFrames: 10,
    dashRecoveryFrames: 6,
    dashCooldownFrames: 12,
    dashTurnRateRadPerTick: 0.02,
    dashStealthAlpha: 1.0,
    hitboxScale: 0.9
  },
  vanisher: {
    id: 'vanisher',
    name: 'SV-09 Phantom Frame',
    description: 'Chassi furtivo de lâminas dorsais: air dash longo com camuflagem óptica e hitbox compacto.',
    modelFile: BODY_MODEL_FILES.vanisher,
    primaryColor: 0xe02e56,
    accentColor: 0xf43f5e,
    maxHp: 940,
    downThreshold: 110,
    knockbackResist: 1.02,
    moveSpeed: 9.7,
    groundAccel: 62,
    groundFriction: 44,
    airAccel: 30,
    airFriction: 7,
    jumpVelocity: 11.9,
    airJumpVelocity: 10.4,
    fallGravityMult: 1.0,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 23.0,
    dashStartupFrames: 4,
    dashActiveFrames: 14,
    dashRecoveryFrames: 9,
    dashCooldownFrames: 18,
    dashTurnRateRadPerTick: 0.0,
    dashStealthAlpha: 0.25,
    hitboxScale: 0.92
  },
  grappler: {
    id: 'grappler',
    name: 'MG-88 Heavy Titan',
    description: 'Unidade de cerco blindada: 1220 HP, 4 propulsores pesados, resistência a knockback e dash explosivo.',
    modelFile: BODY_MODEL_FILES.grappler,
    primaryColor: 0x6b7a94,
    accentColor: 0xf59e0b,
    maxHp: 1220,
    downThreshold: 165,
    knockbackResist: 0.62,
    moveSpeed: 8.1,
    groundAccel: 52,
    groundFriction: 50,
    airAccel: 22,
    airFriction: 9,
    jumpVelocity: 11.1,
    airJumpVelocity: 9.8,
    fallGravityMult: 1.08,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 21.8,
    dashStartupFrames: 2,
    dashActiveFrames: 8,
    dashRecoveryFrames: 10,
    dashCooldownFrames: 20,
    dashTurnRateRadPerTick: 0.0,
    dashStealthAlpha: 1.0,
    hitboxScale: 1.14
  },
  beauty: {
    id: 'beauty',
    name: 'AB-07 Seraph Wing',
    description: 'Mobile Frame aéreo de asas múltiplas: 2 Air Dashes consecutivos e queda suavizada.',
    modelFile: BODY_MODEL_FILES.beauty,
    primaryColor: 0xa855f7,
    accentColor: 0xf472b6,
    maxHp: 910,
    downThreshold: 104,
    knockbackResist: 1.05,
    moveSpeed: 9.5,
    groundAccel: 60,
    groundFriction: 44,
    airAccel: 38,
    airFriction: 6.5,
    jumpVelocity: 12.8,
    airJumpVelocity: 11.2,
    fallGravityMult: 0.68,
    maxAirJumps: 0,
    maxAirDashes: 2,
    dashSpeed: 18.8,
    dashStartupFrames: 2,
    dashActiveFrames: 11,
    dashRecoveryFrames: 6,
    dashCooldownFrames: 10,
    dashTurnRateRadPerTick: 0.03,
    dashStealthAlpha: 1.0,
    hitboxScale: 0.92
  },
  flyer: {
    id: 'flyer',
    name: 'TF-12 Delta Vector',
    description: 'Frame delta transformável: curva vetorial em pleno Air Dash + aceleração aérea extrema.',
    modelFile: BODY_MODEL_FILES.flyer,
    primaryColor: 0x0ea5e9,
    accentColor: 0x84cc16,
    maxHp: 950,
    downThreshold: 112,
    knockbackResist: 0.98,
    moveSpeed: 9.8,
    groundAccel: 63,
    groundFriction: 45,
    airAccel: 40,
    airFriction: 7,
    jumpVelocity: 12.4,
    airJumpVelocity: 10.8,
    fallGravityMult: 0.86,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 21.2,
    dashStartupFrames: 3,
    dashActiveFrames: 13,
    dashRecoveryFrames: 7,
    dashCooldownFrames: 15,
    dashTurnRateRadPerTick: 0.11,
    dashStealthAlpha: 1.0,
    hitboxScale: 0.96
  },
  rahu: {
    id: 'rahu',
    name: 'RH-III Bio-Rahu',
    description: 'Classe Boss Ilegal (inspirado em Rahu I/III): carapaça biomecânica com chifres duplos, 1080 HP, salto duplo e air dash devastador.',
    modelFile: BODY_MODEL_FILES.rahu,
    primaryColor: 0xe2e8f0,
    accentColor: 0xef4444,
    maxHp: 1080,
    downThreshold: 138,
    knockbackResist: 0.85,
    moveSpeed: 9.9,
    groundAccel: 64,
    groundFriction: 46,
    airAccel: 36,
    airFriction: 7.5,
    jumpVelocity: 12.6,
    airJumpVelocity: 11.2,
    fallGravityMult: 0.92,
    maxAirJumps: 1,
    maxAirDashes: 1,
    dashSpeed: 22.6,
    dashStartupFrames: 3,
    dashActiveFrames: 13,
    dashRecoveryFrames: 7,
    dashCooldownFrames: 14,
    dashTurnRateRadPerTick: 0.05,
    dashStealthAlpha: 1.0,
    hitboxScale: 1.04
  },
  lightning: {
    id: 'lightning',
    name: 'LS-05 Sky Breaker',
    description: 'Classe Lightning Sky (inspirado em Breaker): interceptor supersônico com salto duplo + 2 Air Dashes de alta velocidade.',
    modelFile: BODY_MODEL_FILES.lightning,
    primaryColor: 0x2563eb,
    accentColor: 0xfacc15,
    maxHp: 930,
    downThreshold: 106,
    knockbackResist: 1.04,
    moveSpeed: 9.6,
    groundAccel: 60,
    groundFriction: 45,
    airAccel: 44,
    airFriction: 6.2,
    jumpVelocity: 12.9,
    airJumpVelocity: 11.5,
    fallGravityMult: 0.76,
    maxAirJumps: 1,
    maxAirDashes: 2,
    dashSpeed: 23.4,
    dashStartupFrames: 2,
    dashActiveFrames: 12,
    dashRecoveryFrames: 6,
    dashCooldownFrames: 11,
    dashTurnRateRadPerTick: 0.06,
    dashStealthAlpha: 1.0,
    hitboxScale: 0.94
  },
  beast: {
    id: 'beast',
    name: 'BB-08 Solar Fang',
    description: 'Classe Burning Beast (inspirado em Chickenheart/Leo): predador terrestre ultrarrápido com aceleração explosiva e dash curto.',
    modelFile: BODY_MODEL_FILES.beast,
    primaryColor: 0xea580c,
    accentColor: 0xfacc15,
    maxHp: 980,
    downThreshold: 118,
    knockbackResist: 0.92,
    moveSpeed: 11.2,
    groundAccel: 78,
    groundFriction: 58,
    airAccel: 32,
    airFriction: 8.5,
    jumpVelocity: 12.0,
    airJumpVelocity: 10.6,
    fallGravityMult: 1.02,
    maxAirJumps: 0,
    maxAirDashes: 1,
    dashSpeed: 21.8,
    dashStartupFrames: 2,
    dashActiveFrames: 9,
    dashRecoveryFrames: 5,
    dashCooldownFrames: 10,
    dashTurnRateRadPerTick: 0.03,
    dashStealthAlpha: 1.0,
    hitboxScale: 1.0
  },
  bighead: {
    id: 'bighead',
    name: 'FB-02 Seal Titan',
    description: 'Classe Funky Big Head (inspirado em Seal Head/Seal Kid): capacete arredondado clássico, 1140 HP, resistência alta e salto duplo elástico.',
    modelFile: BODY_MODEL_FILES.bighead,
    primaryColor: 0x38bdf8,
    accentColor: 0xfbbf24,
    maxHp: 1140,
    downThreshold: 150,
    knockbackResist: 0.74,
    moveSpeed: 8.7,
    groundAccel: 58,
    groundFriction: 48,
    airAccel: 30,
    airFriction: 8,
    jumpVelocity: 13.0,
    airJumpVelocity: 11.6,
    fallGravityMult: 0.96,
    maxAirJumps: 1,
    maxAirDashes: 1,
    dashSpeed: 18.6,
    dashStartupFrames: 3,
    dashActiveFrames: 10,
    dashRecoveryFrames: 7,
    dashCooldownFrames: 15,
    dashTurnRateRadPerTick: 0.02,
    dashStealthAlpha: 1.0,
    hitboxScale: 1.08
  }
};

export const GUNS: Record<GunId, GunPart> = {
  basic: {
    id: 'basic',
    name: 'RX Beam Rifle',
    description: 'Rifle de feixe padrão: rajada de 3 disparos de plasma balanceados com homing angular suave.',
    color: 0x38bdf8,
    projectileKind: 'bolt',
    burstCount: 3,
    pelletsPerShot: 1,
    pelletFanRad: 0,
    burstIntervalFrames: 5,
    startupFrames: 4,
    recoveryFrames: 10,
    cooldownFrames: 20,
    projectileSpeed: 20.5,
    projectileRadius: 0.22,
    arcGravity: 0,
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
    name: 'G-06 Rotary Gatling',
    description: 'Metralhadora rotativa de 6 canos: rajada de 5 feixes rápidos para pressão constante.',
    color: 0xfbbf24,
    projectileKind: 'bolt',
    burstCount: 5,
    pelletsPerShot: 1,
    pelletFanRad: 0,
    burstIntervalFrames: 3,
    startupFrames: 5,
    recoveryFrames: 12,
    cooldownFrames: 24,
    projectileSpeed: 22.0,
    projectileRadius: 0.18,
    arcGravity: 0,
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
    name: 'Rail Sniper Cannon',
    description: 'Canhão eletromagnético longo: feixe hipersônico único com knockdown imediato.',
    color: 0xf43f5e,
    projectileKind: 'bolt',
    burstCount: 1,
    pelletsPerShot: 1,
    pelletFanRad: 0,
    burstIntervalFrames: 1,
    startupFrames: 9,
    recoveryFrames: 18,
    cooldownFrames: 38,
    projectileSpeed: 34.0,
    projectileRadius: 0.26,
    arcGravity: 0,
    ttlFrames: 44,
    maxTurnRateRadPerTick: 0.008,
    spreadRad: 0.0,
    damage: 135,
    downPower: 140,
    knockbackSpeed: 12.5,
    knockbackUp: 6.4,
    instantKnockdown: true,
    recoilImpulse: 4.8
  },
  spread: {
    id: 'spread',
    name: 'Tri-Scatter Bazooka',
    description: 'Lançador triplo em leque: dispara 3 feixes simultâneos letal a curta e média distância.',
    color: 0x34d399,
    projectileKind: 'bolt',
    burstCount: 2,
    pelletsPerShot: 3,
    pelletFanRad: 0.19,
    burstIntervalFrames: 7,
    startupFrames: 5,
    recoveryFrames: 13,
    cooldownFrames: 26,
    projectileSpeed: 19.5,
    projectileRadius: 0.21,
    arcGravity: 0,
    ttlFrames: 46,
    maxTurnRateRadPerTick: 0.018,
    spreadRad: 0.02,
    damage: 34,
    downPower: 28,
    knockbackSpeed: 5.8,
    knockbackUp: 3.0,
    instantKnockdown: false,
    recoilImpulse: 2.8
  },
  flame: {
    id: 'flame',
    name: 'Thermite Plasma Gun',
    description: 'Incinerador térmico de curto alcance: rajada incandescente em arco de altíssimo impacto.',
    color: 0xf97316,
    projectileKind: 'flame',
    burstCount: 4,
    pelletsPerShot: 1,
    pelletFanRad: 0,
    burstIntervalFrames: 3,
    startupFrames: 4,
    recoveryFrames: 12,
    cooldownFrames: 26,
    projectileSpeed: 16.2,
    projectileRadius: 0.34,
    arcGravity: 10.5,
    ttlFrames: 26,
    maxTurnRateRadPerTick: 0.028,
    spreadRad: 0.07,
    damage: 56,
    downPower: 42,
    knockbackSpeed: 7.4,
    knockbackUp: 4.2,
    instantKnockdown: false,
    recoilImpulse: 2.2
  },
  wave: {
    id: 'wave',
    name: 'Harmonic Beam Cannon',
    description: 'Canhão de ondas de plasma largas com anéis de energia e forte controle de zona.',
    color: 0xc084fc,
    projectileKind: 'wave',
    burstCount: 2,
    pelletsPerShot: 1,
    pelletFanRad: 0,
    burstIntervalFrames: 8,
    startupFrames: 6,
    recoveryFrames: 12,
    cooldownFrames: 24,
    projectileSpeed: 17.8,
    projectileRadius: 0.44,
    arcGravity: 0,
    ttlFrames: 66,
    maxTurnRateRadPerTick: 0.036,
    spreadRad: 0.0,
    damage: 64,
    downPower: 48,
    knockbackSpeed: 7.2,
    knockbackUp: 3.8,
    instantKnockdown: false,
    recoilImpulse: 2.4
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
    blastShape: 'sphere',
    shockwaveHeight: 0,
    blastRadius: 2.85,
    blastDurationFrames: 18,
    maxFlightFrames: 95,
    isGeoTrap: false,
    trapArmFrames: 0,
    trapLifeFrames: 0,
    trapTriggerRadius: 0,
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
    blastShape: 'sphere',
    shockwaveHeight: 0,
    blastRadius: 2.25,
    blastDurationFrames: 16,
    maxFlightFrames: 90,
    isGeoTrap: false,
    trapArmFrames: 0,
    trapLifeFrames: 0,
    trapTriggerRadius: 0,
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
    blastShape: 'sphere',
    shockwaveHeight: 0,
    blastRadius: 3.1,
    blastDurationFrames: 20,
    maxFlightFrames: 88,
    isGeoTrap: false,
    trapArmFrames: 0,
    trapLifeFrames: 0,
    trapTriggerRadius: 0,
    damage: 72,
    downPower: 55,
    knockbackSpeed: 6.2,
    knockbackUp: 5.2,
    instantKnockdown: false,
    appliesFreeze: true
  },
  shockwave: {
    id: 'shockwave',
    name: 'Shockwave Bomb',
    description: 'Ao tocar o piso gera uma onda expansiva rasteira larga que obriga o oponente a pular.',
    color: 0xfacc15,
    count: 1,
    fanAngleRad: 0,
    startupFrames: 6,
    recoveryFrames: 11,
    cooldownFrames: 84,
    launchSpeed: 13.8,
    launchArcY: 10.4,
    gravity: 26.0,
    projectileRadius: 0.3,
    blastShape: 'shockwave',
    shockwaveHeight: 1.05,
    blastRadius: 4.9,
    blastDurationFrames: 28,
    maxFlightFrames: 90,
    isGeoTrap: false,
    trapArmFrames: 0,
    trapLifeFrames: 0,
    trapTriggerRadius: 0,
    damage: 92,
    downPower: 84,
    knockbackSpeed: 8.8,
    knockbackUp: 9.2,
    instantKnockdown: false,
    appliesFreeze: false
  },
  tomahawk: {
    id: 'tomahawk',
    name: 'Tomahawk Bomb',
    description: 'Arco mais raso e muito mais veloz para punir erros de posicionamento rapidamente.',
    color: 0xef4444,
    count: 1,
    fanAngleRad: 0,
    startupFrames: 4,
    recoveryFrames: 9,
    cooldownFrames: 66,
    launchSpeed: 21.5,
    launchArcY: 6.4,
    gravity: 22.0,
    projectileRadius: 0.28,
    blastShape: 'sphere',
    shockwaveHeight: 0,
    blastRadius: 2.55,
    blastDurationFrames: 15,
    maxFlightFrames: 68,
    isGeoTrap: false,
    trapArmFrames: 0,
    trapLifeFrames: 0,
    trapTriggerRadius: 0,
    damage: 98,
    downPower: 90,
    knockbackSpeed: 10.4,
    knockbackUp: 7.2,
    instantKnockdown: false,
    appliesFreeze: false
  },
  geotrap: {
    id: 'geotrap',
    name: 'Geo Trap Bomb',
    description: 'Pousa no piso como mina armada por 5s; detona por proximidade do inimigo ou ao expirar.',
    color: 0x10b981,
    count: 1,
    fanAngleRad: 0,
    startupFrames: 5,
    recoveryFrames: 10,
    cooldownFrames: 82,
    launchSpeed: 12.2,
    launchArcY: 9.2,
    gravity: 26.0,
    projectileRadius: 0.32,
    blastShape: 'sphere',
    shockwaveHeight: 0,
    blastRadius: 3.0,
    blastDurationFrames: 18,
    maxFlightFrames: 85,
    isGeoTrap: true,
    trapArmFrames: 14,
    trapLifeFrames: 300,
    trapTriggerRadius: 2.35,
    damage: 112,
    downPower: 105,
    knockbackSpeed: 9.6,
    knockbackUp: 8.8,
    instantKnockdown: false,
    appliesFreeze: false
  }
};

export const PODS: Record<PodId, PodPart> = {
  seeker: {
    id: 'seeker',
    name: 'Seeker Pod',
    description: 'Drone autônomo que arma no ar e persegue o alvo em 3D até detonar por proximidade.',
    color: 0x4ade80,
    behavior: 'seeker',
    spawnCount: 1,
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
    bounceVelocityY: 0,
    triggerRadius: 1.55,
    podRadius: 0.34,
    blastRadius: 2.3,
    blastDurationFrames: 14,
    wallWidth: 0,
    wallHeight: 0,
    wallDurationFrames: 0,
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
    spawnCount: 1,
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
    bounceVelocityY: 0,
    triggerRadius: 1.65,
    podRadius: 0.36,
    blastRadius: 2.4,
    blastDurationFrames: 14,
    wallWidth: 0,
    wallHeight: 0,
    wallDurationFrames: 0,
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
    spawnCount: 1,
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
    bounceVelocityY: 0,
    triggerRadius: 1.3,
    podRadius: 0.36,
    blastRadius: 1.9,
    blastDurationFrames: 12,
    wallWidth: 0,
    wallHeight: 0,
    wallDurationFrames: 0,
    pulseIntervalFrames: 55,
    pulseCount: 2,
    pulseSpeed: 17.5,
    damage: 56,
    downPower: 46,
    knockbackSpeed: 6.5,
    knockbackUp: 4.2
  },
  dolphin: {
    id: 'dolphin',
    name: 'Dolphin Pod',
    description: 'Avança quicando em arcos rítmicos pelo piso rumo ao alvo, saltando sobre tiros baixos.',
    color: 0x38bdf8,
    behavior: 'dolphin',
    spawnCount: 1,
    maxActive: 2,
    startupFrames: 4,
    recoveryFrames: 8,
    cooldownFrames: 64,
    launchSpeed: 9.2,
    launchUp: 6.5,
    armFrames: 16,
    lifeFrames: 250,
    moveSpeed: 9.6,
    turnRateRadPerTick: 0.072,
    bounceVelocityY: 8.6,
    triggerRadius: 1.65,
    podRadius: 0.34,
    blastRadius: 2.35,
    blastDurationFrames: 14,
    wallWidth: 0,
    wallHeight: 0,
    wallDurationFrames: 0,
    pulseIntervalFrames: 0,
    pulseCount: 0,
    pulseSpeed: 0,
    damage: 84,
    downPower: 70,
    knockbackSpeed: 8.6,
    knockbackUp: 7.0
  },
  wall: {
    id: 'wall',
    name: 'Wall Barrier Pod',
    description: 'Abre uma cortina vertical de energia que bloqueia passagem/tiros e causa dano de contato.',
    color: 0x2dd4bf,
    behavior: 'wall',
    spawnCount: 1,
    maxActive: 2,
    startupFrames: 5,
    recoveryFrames: 9,
    cooldownFrames: 86,
    launchSpeed: 8.8,
    launchUp: 5.2,
    armFrames: 24,
    lifeFrames: 95,
    moveSpeed: 6.0,
    turnRateRadPerTick: 0.04,
    bounceVelocityY: 0,
    triggerRadius: 3.4,
    podRadius: 0.36,
    blastRadius: 2.2,
    blastDurationFrames: 16,
    wallWidth: 4.4,
    wallHeight: 3.2,
    wallDurationFrames: 115,
    pulseIntervalFrames: 0,
    pulseCount: 0,
    pulseSpeed: 0,
    damage: 66,
    downPower: 58,
    knockbackSpeed: 9.2,
    knockbackUp: 5.2
  },
  twin: {
    id: 'twin',
    name: 'Twin Flank Pod',
    description: 'Lança 2 mini-pods simultâneos flanqueando pela esquerda e direita para encurralar o alvo.',
    color: 0xfbbf24,
    behavior: 'twin',
    spawnCount: 2,
    maxActive: 4,
    startupFrames: 5,
    recoveryFrames: 9,
    cooldownFrames: 78,
    launchSpeed: 8.4,
    launchUp: 5.8,
    armFrames: 18,
    lifeFrames: 220,
    moveSpeed: 8.8,
    turnRateRadPerTick: 0.075,
    bounceVelocityY: 0,
    triggerRadius: 1.4,
    podRadius: 0.28,
    blastRadius: 1.85,
    blastDurationFrames: 12,
    wallWidth: 0,
    wallHeight: 0,
    wallDurationFrames: 0,
    pulseIntervalFrames: 0,
    pulseCount: 0,
    pulseSpeed: 0,
    damage: 54,
    downPower: 46,
    knockbackSpeed: 6.8,
    knockbackUp: 5.2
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
    fallGravityMult: 1.0,
    dashSpeedMult: 1.0,
    dashDurationMult: 1.0,
    dashCooldownMult: 1.0,
    recoilMult: 1.0,
    landingLagMult: 1.0,
    knockbackResistMult: 1.0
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
    fallGravityMult: 0.95,
    dashSpeedMult: 1.03,
    dashDurationMult: 1.0,
    dashCooldownMult: 1.0,
    recoilMult: 1.0,
    landingLagMult: 1.0,
    knockbackResistMult: 1.0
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
    fallGravityMult: 1.04,
    dashSpeedMult: 1.08,
    dashDurationMult: 1.0,
    dashCooldownMult: 0.95,
    recoilMult: 1.0,
    landingLagMult: 1.0,
    knockbackResistMult: 1.04
  },
  feather: {
    id: 'feather',
    name: 'Feather Legs',
    description: 'Reduz gravidade de queda (-32%) e eleva aceleração aérea (+32%) para flutuação precisa.',
    speedMult: 0.97,
    groundAccelMult: 0.98,
    groundFrictionMult: 0.96,
    airAccelMult: 1.32,
    jumpMult: 1.08,
    riseGravityMult: 0.94,
    fallGravityMult: 0.68,
    dashSpeedMult: 1.02,
    dashDurationMult: 1.05,
    dashCooldownMult: 0.95,
    recoilMult: 1.05,
    landingLagMult: 0.85,
    knockbackResistMult: 1.06
  },
  stabilizer: {
    id: 'stabilizer',
    name: 'Stabilizer Legs',
    description: 'Reduz recuo das Guns (-55%), corta lag de aterrissagem (-50%) e reforça resistência a knockback.',
    speedMult: 0.92,
    groundAccelMult: 1.08,
    groundFrictionMult: 1.32,
    airAccelMult: 0.92,
    jumpMult: 0.94,
    riseGravityMult: 1.02,
    fallGravityMult: 1.06,
    dashSpeedMult: 0.96,
    dashDurationMult: 1.0,
    dashCooldownMult: 1.05,
    recoilMult: 0.45,
    landingLagMult: 0.5,
    knockbackResistMult: 0.72
  },
  booster: {
    id: 'booster',
    name: 'Booster Legs',
    description: 'Turbinas nas panturrilhas: +18% velocidade de Air Dash, +25% duração e -28% cooldown.',
    speedMult: 1.04,
    groundAccelMult: 1.05,
    groundFrictionMult: 1.0,
    airAccelMult: 1.08,
    jumpMult: 0.98,
    riseGravityMult: 1.0,
    fallGravityMult: 1.0,
    dashSpeedMult: 1.18,
    dashDurationMult: 1.25,
    dashCooldownMult: 0.72,
    recoilMult: 1.0,
    landingLagMult: 0.9,
    knockbackResistMult: 1.0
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
      legs: 'standard',
      paint: 'factory'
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
      legs: 'formula',
      paint: 'emerald'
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
      legs: 'highjump',
      paint: 'cobalt'
    },
    preferredRangeMin: 9.0,
    preferredRangeMax: 14.5,
    aggression: 0.58,
    evadeSkill: 0.75
  },
  juggernaut: {
    id: 'juggernaut',
    name: 'Iron Juggernaut (Tanque)',
    description: 'Metal Grappler + Dragon Flame + Shockwave Bomb + Wall Pod + Stabilizer Legs.',
    loadout: {
      body: 'grappler',
      gun: 'flame',
      bomb: 'shockwave',
      pod: 'wall',
      legs: 'stabilizer',
      paint: 'solar'
    },
    preferredRangeMin: 3.2,
    preferredRangeMax: 7.4,
    aggression: 0.78,
    evadeSkill: 0.55
  },
  valkyrie: {
    id: 'valkyrie',
    name: 'Sky Valkyrie (Aéreo)',
    description: 'Aerial Beauty + Wave Pulse + Tomahawk Bomb + Dolphin Pod + Feather Legs.',
    loadout: {
      body: 'beauty',
      gun: 'wave',
      bomb: 'tomahawk',
      pod: 'dolphin',
      legs: 'feather',
      paint: 'factory'
    },
    preferredRangeMin: 6.5,
    preferredRangeMax: 12.2,
    aggression: 0.72,
    evadeSkill: 0.82
  },
  trickster: {
    id: 'trickster',
    name: 'Phantom Trickster (Tático)',
    description: 'Trick Flyer + 3-Way Spread + Geo Trap + Twin Pod + Booster Legs.',
    loadout: {
      body: 'flyer',
      gun: 'spread',
      bomb: 'geotrap',
      pod: 'twin',
      legs: 'booster',
      paint: 'crimson'
    },
    preferredRangeMin: 5.0,
    preferredRangeMax: 10.5,
    aggression: 0.76,
    evadeSkill: 0.8
  },
  boss_rahu: {
    id: 'boss_rahu',
    name: 'Bio-Rahu Omega (Boss Ilegal)',
    description: 'RH-III Bio-Rahu + Harmonic Beam + Shockwave Bomb + Twin Pod + Booster Legs.',
    loadout: {
      body: 'rahu',
      gun: 'wave',
      bomb: 'shockwave',
      pod: 'twin',
      legs: 'booster',
      paint: 'factory'
    },
    preferredRangeMin: 4.5,
    preferredRangeMax: 10.8,
    aggression: 0.88,
    evadeSkill: 0.82
  },
  sky_breaker: {
    id: 'sky_breaker',
    name: 'Sky Breaker Ace (Interceptor)',
    description: 'LS-05 Sky Breaker + Rail Sniper + Tomahawk Bomb + Satellite Pod + Feather Legs.',
    loadout: {
      body: 'lightning',
      gun: 'sniper',
      bomb: 'tomahawk',
      pod: 'satellite',
      legs: 'feather',
      paint: 'factory'
    },
    preferredRangeMin: 7.5,
    preferredRangeMax: 13.8,
    aggression: 0.72,
    evadeSkill: 0.86
  },
  burning_fang: {
    id: 'burning_fang',
    name: 'Solar Fang Alpha (Besta Veloz)',
    description: 'BB-08 Solar Fang + Thermite Plasma + Gemini Bomb + Dolphin Pod + Formula Legs.',
    loadout: {
      body: 'beast',
      gun: 'flame',
      bomb: 'gemini',
      pod: 'dolphin',
      legs: 'formula',
      paint: 'factory'
    },
    preferredRangeMin: 2.8,
    preferredRangeMax: 6.8,
    aggression: 0.9,
    evadeSkill: 0.74
  },
  seal_brawler: {
    id: 'seal_brawler',
    name: 'Seal Titan Classic (Big Head)',
    description: 'FB-02 Seal Titan + Tri-Scatter + Geo Trap + Wall Pod + High Jump Legs.',
    loadout: {
      body: 'bighead',
      gun: 'spread',
      bomb: 'geotrap',
      pod: 'wall',
      legs: 'highjump',
      paint: 'factory'
    },
    preferredRangeMin: 4.2,
    preferredRangeMax: 9.2,
    aggression: 0.74,
    evadeSkill: 0.68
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
