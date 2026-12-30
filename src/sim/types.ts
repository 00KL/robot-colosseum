import type { Loadout, PodBehavior } from '../config/parts';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface InputFrame {
  moveX: number;
  moveZ: number;
  jumpPressed: boolean;
  dashPressed: boolean;
  gunPressed: boolean;
  gunHeld: boolean;
  bombPressed: boolean;
  podPressed: boolean;
}

export type LifeState = 'active' | 'knockdown' | 'down' | 'rebirth';
export type DashPhase = 'none' | 'startup' | 'active' | 'recovery';
export type WeaponActionKind = 'none' | 'gun' | 'bomb' | 'pod';

export interface RoboState {
  id: 0 | 1;
  name: string;
  loadout: Loadout;
  pos: Vec3;
  vel: Vec3;
  facingYaw: number;
  grounded: boolean;
  onObstacle: boolean;

  hp: number;
  maxHp: number;
  downGauge: number;
  downThreshold: number;
  ticksSinceHit: number;

  lifeState: LifeState;
  stateTimer: number;
  hitFlashFrames: number;
  freezeFrames: number;
  landingLagFrames: number;

  airJumpsUsed: number;
  airDashesUsed: number;
  dashPhase: DashPhase;
  dashPhaseTimer: number;
  dashCooldown: number;
  dashDirX: number;
  dashDirZ: number;

  actionKind: WeaponActionKind;
  actionStartup: number;
  actionRecovery: number;

  gunBurstRemaining: number;
  gunBurstTimer: number;
  gunCooldown: number;
  bombCooldown: number;
  podCooldown: number;

  // Procedural animation state driven deterministically at 60 Hz
  recoilAmount: number;
  moveCycle: number;
  knockdownSpin: number;
  tiltX: number;
  tiltZ: number;
}

export interface GunProjectile {
  id: number;
  ownerId: 0 | 1;
  kind: 'bolt' | 'flame' | 'wave';
  pos: Vec3;
  vel: Vec3;
  speed: number;
  radius: number;
  arcGravity: number;
  ttl: number;
  maxTurnRateRadPerTick: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  instantKnockdown: boolean;
  color: number;
}

export interface BombProjectile {
  id: number;
  ownerId: 0 | 1;
  pos: Vec3;
  vel: Vec3;
  gravity: number;
  radius: number;
  flightFrames: number;
  maxFlightFrames: number;
  blastShape: 'sphere' | 'shockwave';
  shockwaveHeight: number;
  blastRadius: number;
  blastDurationFrames: number;
  isGeoTrap: boolean;
  trapState: 'flying' | 'arming' | 'armed';
  trapTimer: number;
  trapLifeFrames: number;
  trapTriggerRadius: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  instantKnockdown: boolean;
  appliesFreeze: boolean;
  color: number;
}

export interface PodEntity {
  id: number;
  ownerId: 0 | 1;
  behavior: PodBehavior;
  phase: 'launching' | 'active';
  pos: Vec3;
  vel: Vec3;
  yaw: number;
  phaseTimer: number;
  lifeTimer: number;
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
  pulsesRemaining: number;
  pulseTimer: number;
  pulseSpeed: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  color: number;
}

export type BlastShape = 'sphere' | 'shockwave' | 'wall';

export interface BlastZone {
  id: number;
  ownerId: 0 | 1;
  shape: BlastShape;
  pos: Vec3;
  yaw: number;
  radius: number;
  halfWidth: number;
  height: number;
  remainingFrames: number;
  totalFrames: number;
  damage: number;
  downPower: number;
  knockbackSpeed: number;
  knockbackUp: number;
  instantKnockdown: boolean;
  appliesFreeze: boolean;
  color: number;
  hitIds: Set<number>;
}

export interface DashGhost {
  id: number;
  ownerId: 0 | 1;
  pos: Vec3;
  yaw: number;
  remainingFrames: number;
  totalFrames: number;
  color: number;
}

export type VfxEventKind = 'hit' | 'blast' | 'jump' | 'dash' | 'rebirth' | 'land';

export interface VfxEvent {
  kind: VfxEventKind;
  pos: Vec3;
  dir?: Vec3;
  color: number;
  scale: number;
  isFreeze?: boolean;
}

export interface SimFrameEvents {
  cameraShake: number;
  muzzleFlashOwner: Array<0 | 1>;
  vfx: VfxEvent[];
}

export type MatchWinner = null | 0 | 1 | 'draw';
