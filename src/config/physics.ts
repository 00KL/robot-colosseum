export type ArenaId = 'orbital' | 'urban' | 'holosseum';

export interface ObstacleBox {
  id: string;
  x: number;
  z: number;
  width: number;
  height: number;
  depth: number;
}

export interface ArenaPreset {
  id: ArenaId;
  name: string;
  description: string;
  obstacles: readonly ObstacleBox[];
  fogColor: number;
  clearColor: number;
  wallColor: number;
  wallEdgeColor: number;
  floorTint: number;
  keyLightColor: number;
  keyLightIntensity: number;
  fillLightColor: number;
  rimLightColor: number;
}

export const SIMULATION = {
  FIXED_HZ: 60,
  FIXED_DT: 1 / 60,
  MAX_FRAME_DT: 0.1,
  MAX_TICKS_PER_FRAME: 5,
  MATCH_DURATION_SECONDS: 99,
  EPSILON: 0.0001
} as const;

export const ARENA_PRESETS: Record<ArenaId, ArenaPreset> = {
  orbital: {
    id: 'orbital',
    name: 'Orbital Hangar Deck',
    description: 'Doca de lançamento de colônia espacial em simulação realista com 4 barricadas blindadas.',
    obstacles: [
      { id: 'orb-nw', x: -4.2, z: -4.0, width: 2.8, height: 1.55, depth: 2.2 },
      { id: 'orb-ne', x: 4.2, z: -4.0, width: 2.8, height: 1.55, depth: 2.2 },
      { id: 'orb-sw', x: -4.2, z: 4.0, width: 2.8, height: 1.55, depth: 2.2 },
      { id: 'orb-se', x: 4.2, z: 4.0, width: 2.8, height: 1.55, depth: 2.2 }
    ],
    fogColor: 0x060b16,
    clearColor: 0x050912,
    wallColor: 0x38bdf8,
    wallEdgeColor: 0x38bdf8,
    floorTint: 0xe2e8f0,
    keyLightColor: 0xfff4e6,
    keyLightIntensity: 1.24,
    fillLightColor: 0x38bdf8,
    rimLightColor: 0xf59e0b
  },
  urban: {
    id: 'urban',
    name: 'Sector-07 Urban Sim',
    description: 'Simulação hiper-realista de setor urbano com prédios táticos, bunker central e horizonte de arranha-céus.',
    obstacles: [
      { id: 'urb-c', x: 0.0, z: 0.0, width: 2.5, height: 1.65, depth: 2.5 },
      { id: 'urb-nw', x: -5.4, z: -4.8, width: 2.6, height: 1.85, depth: 2.4 },
      { id: 'urb-ne', x: 5.4, z: -4.8, width: 2.6, height: 1.85, depth: 2.4 },
      { id: 'urb-sw', x: -5.4, z: 4.8, width: 2.6, height: 1.85, depth: 2.4 },
      { id: 'urb-se', x: 5.4, z: 4.8, width: 2.6, height: 1.85, depth: 2.4 }
    ],
    fogColor: 0x09111f,
    clearColor: 0x080f1c,
    wallColor: 0x22d3ee,
    wallEdgeColor: 0x22d3ee,
    floorTint: 0xdbeafe,
    keyLightColor: 0xffe8cc,
    keyLightIntensity: 1.18,
    fillLightColor: 0x60a5fa,
    rimLightColor: 0x38bdf8
  },
  holosseum: {
    id: 'holosseum',
    name: 'Neo Holosseum Core',
    description: 'Câmara virtual cibernética com piso tático modular, corredores abertos e anéis holográficos orbitais.',
    obstacles: [
      { id: 'hol-n', x: 0.0, z: -5.0, width: 4.2, height: 1.5, depth: 1.5 },
      { id: 'hol-s', x: 0.0, z: 5.0, width: 4.2, height: 1.5, depth: 1.5 },
      { id: 'hol-w', x: -4.6, z: 0.0, width: 1.6, height: 1.5, depth: 3.4 },
      { id: 'hol-e', x: 4.6, z: 0.0, width: 1.6, height: 1.5, depth: 3.4 }
    ],
    fogColor: 0x060b16,
    clearColor: 0x060b16,
    wallColor: 0x6366f1,
    wallEdgeColor: 0x38bdf8,
    floorTint: 0xdbeafe,
    keyLightColor: 0xf8fafc,
    keyLightIntensity: 1.12,
    fillLightColor: 0x38bdf8,
    rimLightColor: 0x818cf8
  }
};

export const DEFAULT_ARENA: ArenaId = 'orbital';

export const ARENA = {
  HALF_WIDTH: 12,
  HALF_DEPTH: 12,
  WALL_HEIGHT: 6.5,
  FLOOR_Y: 0,
  SPAWN_OFFSET_X: 7.5,
  SPAWN_OFFSET_Z: 0,
  GRID_DIVISIONS: 12,
  OBSTACLES: ARENA_PRESETS.orbital.obstacles
} as const;

export const PHYSICS = {
  GRAVITY_RISE: 30.0,
  GRAVITY_FALL: 42.0,
  GRAVITY_DASH_SCALE: 0.12,
  MAX_FALL_SPEED: 26.0,
  GROUND_SNAP_EPSILON: 0.04,
  ROBO_RADIUS: 0.62,
  ROBO_HEIGHT: 1.55,
  ROBO_PUSH_STRENGTH: 0.5,
  GROUND_AIR_DASH_MIN_Y: 0.08,
  GROUND_DASH_POP_Y: 4.2,
  KNOCKBACK_DAMPING_AIR: 0.96,
  KNOCKBACK_DAMPING_GROUND: 0.82,
  KNOCKBACK_BOUNCE_Y: 0.32,
  KNOCKBACK_MIN_BOUNCE_VY: 3.5,
  LANDING_LAG_FRAMES: 4,
  STEP_UP_TOLERANCE: 0.18
} as const;

export const COMBAT = {
  DOWN_DECAY_PER_TICK: 0.14,
  DOWN_DECAY_DELAY_FRAMES: 75,
  KNOCKDOWN_MIN_FRAMES: 22,
  KNOCKDOWN_MAX_FRAMES: 68,
  DOWN_FRAMES: 54,
  REBIRTH_INVULN_FRAMES: 95,
  REBIRTH_PUSH_RADIUS: 3.8,
  REBIRTH_PUSH_SPEED: 13.5,
  REBIRTH_PUSH_UP: 5.5,
  HIT_FLASH_FRAMES: 8,
  MUZZLE_OFFSET_Y: 0.88,
  MUZZLE_OFFSET_FORWARD: 0.72,
  MUZZLE_OFFSET_RIGHT: 0.45,
  BOMB_SPAWN_Y: 1.28,
  POD_SPAWN_Y: 1.15,
  FREEZE_SLOW_FACTOR: 0.52,
  FREEZE_DURATION_FRAMES: 110,
  MAX_ACTIVE_PROJECTILES: 140,
  BLAST_VISUAL_FADE_POWER: 0.75,
  WALL_BARRIER_THICKNESS: 0.55,
  WALL_BARRIER_PUSH_SPEED: 8.5,
  SHOCKWAVE_MIN_RADIUS_RATIO: 0.22,
  DOLPHIN_GRAVITY: 26.0,
  TWIN_POD_LATERAL_SPREAD: 0.75
} as const;

export const INPUT = {
  DEFAULT_DEADZONE: 0.14,
  MIN_DEADZONE: 0.12,
  MAX_DEADZONE: 0.15,
  TRIGGER_THRESHOLD: 0.35,
  DPAD_AXIS_THRESHOLD: 0.5,
  STANDARD_BUTTONS: {
    JUMP: 0,
    BOMB: 1,
    GUN: 2,
    POD: 3,
    DASH_PRIMARY: 4,
    BOMB_ALT: 5,
    DASH_ALT: 6,
    GUN_ALT: 7,
    PAUSE: 9,
    DPAD_UP: 12,
    DPAD_DOWN: 13,
    DPAD_LEFT: 14,
    DPAD_RIGHT: 15
  },
  FALLBACK_BUTTONS: {
    JUMP: 0,
    BOMB: 1,
    GUN: 3,
    POD: 4,
    DASH_PRIMARY: 6,
    BOMB_ALT: 7,
    PAUSE: 11
  }
} as const;

export const CAMERA = {
  FOV: 44,
  NEAR: 0.2,
  FAR: 160,
  MIN_DISTANCE: 13.5,
  MAX_DISTANCE: 27.0,
  DISTANCE_PADDING: 7.2,
  DISTANCE_FACTOR: 1.12,
  ELEVATION_BASE: 9.2,
  ELEVATION_FACTOR: 0.34,
  Z_OFFSET_RATIO: 0.86,
  LOOK_Y_OFFSET: 0.9,
  PAN_CLAMP_X: 6.5,
  PAN_CLAMP_Z: 5.5,
  SMOOTH_POS: 0.11,
  SMOOTH_LOOK: 0.14,
  SHAKE_DECAY: 0.84,
  SHAKE_HIT: 0.16,
  SHAKE_BLAST: 0.38,
  SHAKE_KNOCKDOWN: 0.32
} as const;

export const AI = {
  DECISION_INTERVAL_FRAMES: 8,
  STRAFE_SWITCH_MIN_FRAMES: 48,
  STRAFE_SWITCH_MAX_FRAMES: 110,
  THREAT_DETECT_RADIUS: 4.4,
  OBSTACLE_AVOID_DISTANCE: 2.0,
  OBSTACLE_JUMP_CHANCE: 0.45,
  REBIRTH_RETREAT_DISTANCE: 7.5,
  GUN_CONE_COS: 0.55,
  DASH_EVADE_CHANCE: 0.72,
  BOMB_MIN_RANGE: 4.2,
  BOMB_MAX_RANGE: 14.5,
  POD_MIN_RANGE: 5.0,
  SHOCKWAVE_JUMP_MARGIN: 1.15,
  GEOTRAP_AVOID_MARGIN: 1.35,
  WALL_AVOID_MARGIN: 1.2,
  SPECTATOR_AUTO_REMATCH_SEC: 3.2,
  SPECTATOR_SEED_STRIDE: 7919
} as const;

export const RENDER = {
  MAX_PIXEL_RATIO: 2,
  CLEAR_COLOR: 0x070c16,
  FOG_COLOR: 0x070c16,
  FOG_NEAR: 32,
  FOG_FAR: 86,
  AMBIENT_INTENSITY: 0.62,
  HEMI_SKY: 0x99d6ff,
  HEMI_GROUND: 0x162033,
  HEMI_INTENSITY: 0.52,
  DIR_LIGHT_COLOR: 0xfff8f0,
  DIR_LIGHT_INTENSITY: 1.08,
  DIR_LIGHT_POS: [12, 22, 14] as readonly [number, number, number],
  FILL_LIGHT_COLOR: 0x38bdf8,
  FILL_LIGHT_INTENSITY: 0.48,
  FILL_LIGHT_POS: [-14, 10, -10] as readonly [number, number, number],
  RIM_LIGHT_COLOR: 0x7dd3fc,
  RIM_LIGHT_INTENSITY: 0.56,
  RIM_LIGHT_POS: [0, 11, -18] as readonly [number, number, number],
  FLOOR_TEX_SIZE: 512,
  WALL_TEX_SIZE: 256,
  OBSTACLE_TEX_SIZE: 256,
  FLOOR_COLOR: 0xdbeafe,
  FLOOR_ROUGHNESS: 0.52,
  FLOOR_METALNESS: 0.34,
  FLOOR_GRID_PRIMARY: 0x2f5580,
  FLOOR_GRID_SECONDARY: 0x1e324d,
  BASE_COLOR: 0x111a2c,
  BASE_TRIM_COLOR: 0x22d3ee,
  BASE_UPPER_HEIGHT: 0.6,
  BASE_LOWER_HEIGHT: 1.4,
  BASE_UPPER_MARGIN: 1.2,
  BASE_LOWER_MARGIN: 2.6,
  PILLAR_OFFSET: 12.9,
  PILLAR_WIDTH: 0.72,
  PILLAR_HEIGHT: 7.4,
  PILLAR_BODY_COLOR: 0x18253d,
  PILLAR_GLOW_COLOR: 0x38bdf8,
  HOLO_RING_INNER_RADIUS: 18.2,
  HOLO_RING_INNER_TUBE: 0.14,
  HOLO_RING_INNER_Y: 3.4,
  HOLO_RING_INNER_SPEED: 0.14,
  HOLO_RING_INNER_COLOR: 0x38bdf8,
  HOLO_RING_OUTER_RADIUS: 22.4,
  HOLO_RING_OUTER_TUBE: 0.11,
  HOLO_RING_OUTER_Y: 5.1,
  HOLO_RING_OUTER_SPEED: -0.09,
  HOLO_RING_OUTER_COLOR: 0x818cf8,
  WALL_COLOR: 0x38bdf8,
  WALL_OPACITY: 0.22,
  WALL_EDGE_COLOR: 0x42b8ff,
  WALL_EDGE_OPACITY: 0.48,
  BLOB_SHADOW_OPACITY: 0.46,
  BLOB_SHADOW_MIN_SCALE: 0.42,
  BLOB_SHADOW_HEIGHT_FADE: 0.12,
  TILT_MOVE_RAD: 0.18,
  TILT_DASH_RAD: 0.42,
  BOB_SPEED: 0.28,
  BOB_AMP: 0.06,
  RECOIL_DIST: 0.2,
  RECOIL_DECAY: 0.78,
  REBIRTH_BLINK_PERIOD: 6,
  P1_RING_COLOR: 0x38bdf8,
  P2_RING_COLOR: 0xf43f5e,
  SHIELD_COLOR: 0x7dd3fc,
  SHIELD_OPACITY: 0.28,
  DASH_TRAIL_LIFE: 10,
  GUN_TRAIL_LENGTH: 2.15,
  GUN_TRAIL_OPACITY: 0.62,
  SNIPER_BEAM_SCALE_Z: 3.4,
  BEAM_FLARE_SCALE: 1.05,
  MUZZLE_FLARE_SCALE: 1.55,
  SKYDOME_RADIUS: 76,
  SKYDOME_ROTATE_SPEED: 0.012,
  HOLO_DOME_GRID_OPACITY: 0.08,
  ARMOR_BUMP_SCALE: 0.018,
  WEAPON_BUMP_SCALE: 0.022,
  ARMOR_NORMAL_SCALE: 0.88,
  WEAPON_NORMAL_SCALE: 1.05,
  FLOOR_NORMAL_SCALE: 0.72,
  ENV_MAP_INTENSITY: 1.25,
  ELECTRIC_ARC_SEGMENTS: 7,
  ELECTRIC_ARC_RADIUS: 0.34,
  LIGHTNING_SPRITE_SCALE: 1.35,
  PROJECTILE_SPARK_INTERVAL: 2,
  BOMB_TRAIL_BEADS: 5,
  BOMB_TRAIL_SPACING: 0.042,
  BOMB_TRAIL_OPACITY: 0.52,
  DANGER_RING_PULSE_SPEED: 9.0,
  DANGER_RING_BASE_OPACITY: 0.42,
  DANGER_RING_PULSE_OPACITY: 0.24
} as const;

export const VFX = {
  PARTICLE_POOL_SIZE: 220,
  RING_POOL_SIZE: 28,
  FLARE_POOL_SIZE: 20,
  FLARE_DEFAULT_LIFE: 0.22,
  HIT_SPARK_COLOR: 0xfbbf24,
  HIT_FREEZE_COLOR: 0x22d3ee,
  REBIRTH_WAVE_COLOR: 0x7dd3fc,
  HIT_PARTICLE_COUNT: 12,
  HIT_PARTICLE_SPEED: 8.5,
  HIT_PARTICLE_LIFE: 0.28,
  HIT_PARTICLE_SIZE: 0.14,
  BLAST_PARTICLE_COUNT: 22,
  BLAST_PARTICLE_SPEED: 11.5,
  BLAST_PARTICLE_LIFE: 0.42,
  BLAST_PARTICLE_SIZE: 0.22,
  JUMP_PARTICLE_COUNT: 9,
  JUMP_PARTICLE_SPEED: 4.8,
  JUMP_PARTICLE_LIFE: 0.26,
  JUMP_PARTICLE_SIZE: 0.13,
  LAND_PARTICLE_COUNT: 10,
  LAND_PARTICLE_SPEED: 5.4,
  LAND_PARTICLE_LIFE: 0.24,
  LAND_PARTICLE_SIZE: 0.12,
  DASH_PARTICLE_COUNT: 12,
  DASH_PARTICLE_SPEED: 10.2,
  DASH_PARTICLE_LIFE: 0.25,
  DASH_PARTICLE_SIZE: 0.15,
  REBIRTH_PARTICLE_COUNT: 20,
  REBIRTH_PARTICLE_SPEED: 9.0,
  REBIRTH_PARTICLE_LIFE: 0.48,
  REBIRTH_PARTICLE_SIZE: 0.16,
  PARTICLE_GRAVITY: 14.0,
  PARTICLE_DRAG: 0.92,
  RING_DEFAULT_LIFE: 0.34,
  REBIRTH_RING_LIFE: 0.52,
  LAND_MIN_FALL_SPEED: 4.5
} as const;

export const ANIMATION = {
  DAMP_RATE: 14.0,
  DAMP_FAST_RATE: 22.0,
  IDLE_BREATH_SPEED: 2.8,
  IDLE_BREATH_AMP: 0.025,
  IDLE_ARM_L_PITCH: -0.18,
  IDLE_ARM_R_PITCH: -0.22,
  HEAD_TRACK_MAX_RAD: (35 * Math.PI) / 180,
  RUN_LEG_SWING_RAD: 0.74,
  RUN_KNEE_BEND_RAD: 0.88,
  RUN_ARM_L_SWING_RAD: 0.58,
  RUN_ELBOW_L_BEND_RAD: -0.55,
  RUN_TORSO_TWIST_RAD: 0.22,
  RUN_TORSO_ROLL_RAD: 0.06,
  RUN_SKIRT_LIFT_RAD: -0.45,
  RUN_BOB_AMP: 0.065,
  STRAFE_PELVIS_ROLL_RAD: 0.17,
  STRAFE_TORSO_ROLL_RAD: 0.13,
  STRAFE_LEG_SPREAD_RAD: 0.2,
  JUMP_LEG_L_TUCK_RAD: -0.66,
  JUMP_LEG_R_TUCK_RAD: 0.3,
  JUMP_KNEE_L_BEND_RAD: 1.05,
  JUMP_KNEE_R_BEND_RAD: 0.55,
  JUMP_ARM_L_BACK_RAD: 0.45,
  JUMP_TORSO_PITCH_RAD: -0.14,
  FALL_LEG_EXTEND_RAD: 0.24,
  FALL_KNEE_BEND_RAD: 0.28,
  FALL_ARM_L_RAISE_RAD: -0.36,
  LAND_SQUASH_Y: 0.16,
  LAND_TORSO_PITCH_RAD: 0.26,
  LAND_LEG_BEND_RAD: -0.42,
  LAND_KNEE_BEND_RAD: 0.82,
  DASH_LEAN_X_RAD: 0.54,
  DASH_LEAN_Z_RAD: 0.38,
  DASH_LEG_TRAIL_RAD: 0.58,
  DASH_KNEE_TRAIL_RAD: 0.52,
  DASH_ARM_L_SWEEP_RAD: 0.58,
  DASH_WING_OPEN_RAD: 0.52,
  DASH_THRUSTER_IDLE_SCALE: 0.75,
  DASH_THRUSTER_MIN_SCALE: 1.5,
  DASH_THRUSTER_MAX_SCALE: 2.45,
  DASH_THRUSTER_PULSE_SPEED: 38.0,
  GUN_AIM_ARM_R_PITCH_RAD: -0.48,
  GUN_AIM_ELBOW_R_PITCH_RAD: -0.24,
  GUN_AIM_TORSO_TWIST_RAD: -0.24,
  GUN_AIM_GUARD_ARM_L_RAD: -0.42,
  GUN_RECOIL_ARM_PITCH_RAD: -0.52,
  GUN_RECOIL_ELBOW_R_PITCH_RAD: -0.36,
  GUN_RECOIL_ARM_Z: 0.16,
  GUN_RECOIL_TORSO_TWIST_RAD: -0.22,
  THROW_ARM_L_PITCH_RAD: -1.05,
  THROW_ELBOW_L_PITCH_RAD: -0.6,
  THROW_TORSO_PITCH_RAD: 0.18,
  THROW_TORSO_TWIST_RAD: 0.28,
  KNOCKDOWN_LIMB_SPREAD_RAD: 0.78,
  KNOCKDOWN_HOLD_Y: 0.72,
  DOWN_HOLD_Y: 0.24,
  REBIRTH_GETUP_FRAMES: 18,
  SHOWCASE_POSE_ARM_RAD: -0.48,
  SHOWCASE_POSE_WING_RAD: 0.38
} as const;

export const GARAGE = {
  BG_COLOR: 0x060b14,
  FOG_COLOR: 0x060b14,
  FOG_NEAR: 9,
  FOG_FAR: 28,
  CAMERA_FOV: 38,
  CAMERA_DEFAULT_DIST: 4.15,
  CAMERA_MIN_DIST: 2.7,
  CAMERA_MAX_DIST: 6.2,
  CAMERA_ELEVATION_Y: 1.58,
  CAMERA_LOOK_Y: 0.92,
  CAMERA_VIEW_OFFSET_X: 0.58,
  CAMERA_SMOOTH: 10.0,
  ORBIT_DRAG_SENSITIVITY: 0.0085,
  ZOOM_WHEEL_SENSITIVITY: 0.0022,
  AUTO_ROTATE_SPEED: 0.42,
  IDLE_AUTOROTATE_DELAY_SEC: 2.2,
  PEDESTAL_RADIUS: 1.55,
  PEDESTAL_HEIGHT: 0.24,
  PEDESTAL_RING_INNER: 1.62,
  PEDESTAL_RING_OUTER: 1.82,
  PEDESTAL_HOLO_SPEED: -0.75,
  SWAP_PULSE_DURATION_SEC: 0.55,
  KEY_LIGHT_COLOR: 0xfff8ee,
  KEY_LIGHT_INTENSITY: 1.45,
  KEY_LIGHT_POS: [3.6, 5.2, 4.4] as readonly [number, number, number],
  FILL_LIGHT_COLOR: 0x38bdf8,
  FILL_LIGHT_INTENSITY: 0.85,
  FILL_LIGHT_POS: [-4.2, 2.8, 1.5] as readonly [number, number, number],
  RIM_LIGHT_COLOR: 0x818cf8,
  RIM_LIGHT_INTENSITY: 1.15,
  RIM_LIGHT_POS: [0.4, 3.4, -4.6] as readonly [number, number, number],
  UNDER_LIGHT_COLOR: 0x22d3ee,
  UNDER_LIGHT_INTENSITY: 1.6,
  UNDER_LIGHT_DISTANCE: 6.0,
  STORAGE_KEY: 'custom-robo-arena:v2:garage',
  STAT_MAX: {
    HP: 1250,
    SPEED: 13.0,
    JUMP: 16.5,
    DASH: 28.0,
    DOWN_RES: 260,
    FIREPOWER: 320
  }
} as const;
