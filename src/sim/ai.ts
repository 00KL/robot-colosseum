import { AI, ARENA, SIMULATION, type ObstacleBox } from '../config/physics';
import { CPU_PRESETS, PODS, type CpuPresetId, type Loadout } from '../config/parts';
import { lengthXZ, pointNearObstacleXZ, segmentBlockedByObstacleXZ } from './math';
import type {
  BlastZone,
  BombProjectile,
  GunProjectile,
  InputFrame,
  PodEntity,
  RoboState
} from './types';

export function inferAiPresetForLoadout(loadout: Loadout): CpuPresetId {
  if (loadout.body === 'rahu') return 'boss_rahu';
  if (loadout.body === 'lightning') return 'sky_breaker';
  if (loadout.body === 'beast') return 'burning_fang';
  if (loadout.body === 'bighead') return 'seal_brawler';
  if (loadout.body === 'grappler') return 'juggernaut';
  if (loadout.body === 'beauty') return 'valkyrie';
  if (loadout.body === 'flyer') return 'trickster';
  if (loadout.body === 'raider') return 'rusher';
  if (loadout.gun === 'sniper') return 'sniper';
  return 'balanced';
}

export class BasicAIController {
  private presetId: CpuPresetId;
  private strafeDir: 1 | -1 = 1;
  private strafeTimer = 0;
  private decisionTimer = 0;
  private seed = 1337;

  constructor(presetId: CpuPresetId, seedOffset = 0) {
    this.presetId = presetId;
    this.reset(presetId, seedOffset);
  }

  public reset(presetId: CpuPresetId, seedOffset = 0): void {
    this.presetId = presetId;
    this.strafeDir = seedOffset % 2 === 0 ? 1 : -1;
    this.strafeTimer = AI.STRAFE_SWITCH_MIN_FRAMES;
    this.decisionTimer = AI.DECISION_INTERVAL_FRAMES;
    this.seed = (202501 + presetId.length * 97 + seedOffset * AI.SPECTATOR_SEED_STRIDE) >>> 0;
  }

  private nextRand(): number {
    // Deterministic LCG for reproducible 60Hz AI behavior
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }

  public computeInput(
    self: RoboState,
    target: RoboState,
    guns: readonly GunProjectile[],
    bombs: readonly BombProjectile[],
    pods: readonly PodEntity[],
    blasts: readonly BlastZone[] = [],
    obstacles: readonly ObstacleBox[] = ARENA.OBSTACLES
  ): InputFrame {
    const input: InputFrame = {
      moveX: 0,
      moveZ: 0,
      jumpPressed: false,
      dashPressed: false,
      gunPressed: false,
      gunHeld: false,
      bombPressed: false,
      podPressed: false
    };

    if (self.lifeState === 'knockdown' || self.lifeState === 'down') {
      return input;
    }

    const preset = CPU_PRESETS[this.presetId];
    this.strafeTimer--;
    if (this.strafeTimer <= 0) {
      this.strafeDir = this.strafeDir === 1 ? -1 : 1;
      const span = AI.STRAFE_SWITCH_MAX_FRAMES - AI.STRAFE_SWITCH_MIN_FRAMES;
      this.strafeTimer = AI.STRAFE_SWITCH_MIN_FRAMES + Math.floor(this.nextRand() * span);
    }

    const dx = target.pos.x - self.pos.x;
    const dz = target.pos.z - self.pos.z;
    const dist = Math.max(lengthXZ(dx, dz), SIMULATION.EPSILON);
    const toTargetX = dx / dist;
    const toTargetZ = dz / dist;
    const perpX = -toTargetZ * this.strafeDir;
    const perpZ = toTargetX * this.strafeDir;

    // 1. Movement desire based on preferred combat range and opponent Rebirth state
    let forwardFactor = 0;
    if (target.lifeState === 'rebirth' && dist < AI.REBIRTH_RETREAT_DISTANCE) {
      forwardFactor = -1.0;
    } else if (dist > preset.preferredRangeMax) {
      forwardFactor = 0.85;
    } else if (dist < preset.preferredRangeMin) {
      forwardFactor = -0.8;
    } else {
      forwardFactor = 0.1;
    }

    let moveX = toTargetX * forwardFactor + perpX * 0.85;
    let moveZ = toTargetZ * forwardFactor + perpZ * 0.85;

    // 2. Threat detection (incoming shots, bombs, geotrap mines, pods, shockwaves, walls)
    let threatX = 0;
    let threatZ = 0;
    let hasThreat = false;
    let mustJumpShockwave = false;

    for (const g of guns) {
      if (g.ownerId === self.id) continue;
      const gx = g.pos.x - self.pos.x;
      const gz = g.pos.z - self.pos.z;
      const gd = lengthXZ(gx, gz);
      if (gd < AI.THREAT_DETECT_RADIUS) {
        // Check if moving roughly toward self
        const approach = -(gx * g.vel.x + gz * g.vel.z);
        if (approach > 0) {
          threatX += gx / Math.max(gd, SIMULATION.EPSILON);
          threatZ += gz / Math.max(gd, SIMULATION.EPSILON);
          hasThreat = true;
        }
      }
    }

    for (const b of bombs) {
      if (b.ownerId === self.id) continue;
      const bx = b.pos.x - self.pos.x;
      const bz = b.pos.z - self.pos.z;
      const bd = lengthXZ(bx, bz);
      const detectR =
        b.isGeoTrap && b.trapState !== 'flying'
          ? b.trapTriggerRadius + AI.GEOTRAP_AVOID_MARGIN
          : AI.THREAT_DETECT_RADIUS + b.blastRadius * 0.5;
      if (bd < detectR) {
        threatX += bx / Math.max(bd, SIMULATION.EPSILON);
        threatZ += bz / Math.max(bd, SIMULATION.EPSILON);
        hasThreat = true;
        if (b.isGeoTrap && b.trapState === 'armed' && bd < b.trapTriggerRadius + 0.65 && self.grounded) {
          mustJumpShockwave = true;
        }
      }
    }

    for (const p of pods) {
      if (p.ownerId === self.id) continue;
      const px = p.pos.x - self.pos.x;
      const pz = p.pos.z - self.pos.z;
      const pd = lengthXZ(px, pz);
      if (pd < AI.THREAT_DETECT_RADIUS) {
        threatX += px / Math.max(pd, SIMULATION.EPSILON);
        threatZ += pz / Math.max(pd, SIMULATION.EPSILON);
        hasThreat = true;
      }
    }

    for (const bl of blasts) {
      if (bl.ownerId === self.id) continue;
      const bx = bl.pos.x - self.pos.x;
      const bz = bl.pos.z - self.pos.z;
      const bd = lengthXZ(bx, bz);
      if (bl.shape === 'shockwave' && bd < bl.radius + AI.SHOCKWAVE_JUMP_MARGIN) {
        mustJumpShockwave = true;
        threatX += bx / Math.max(bd, SIMULATION.EPSILON);
        threatZ += bz / Math.max(bd, SIMULATION.EPSILON);
        hasThreat = true;
      } else if (bl.shape === 'wall' && bd < bl.halfWidth + AI.WALL_AVOID_MARGIN) {
        threatX += bx / Math.max(bd, SIMULATION.EPSILON);
        threatZ += bz / Math.max(bd, SIMULATION.EPSILON);
        hasThreat = true;
      }
    }

    if (mustJumpShockwave && self.grounded) {
      input.jumpPressed = true;
    }

    if (hasThreat) {
      // Sidestep perpendicular + away from threat
      const tLen = Math.max(lengthXZ(threatX, threatZ), SIMULATION.EPSILON);
      const tx = threatX / tLen;
      const tz = threatZ / tLen;
      moveX = -tx * 0.65 + -tz * this.strafeDir * 0.85;
      moveZ = -tz * 0.65 + tx * this.strafeDir * 0.85;
    }

    // 3. Obstacle avoidance (steer around or hop over low obstacles)
    const moveLen = lengthXZ(moveX, moveZ);
    if (moveLen > SIMULATION.EPSILON) {
      moveX /= moveLen;
      moveZ /= moveLen;
    }

    const lookAheadX = self.pos.x + moveX * AI.OBSTACLE_AVOID_DISTANCE;
    const lookAheadZ = self.pos.z + moveZ * AI.OBSTACLE_AVOID_DISTANCE;
    const blockingBox = pointNearObstacleXZ(lookAheadX, lookAheadZ, 0.45, obstacles);
    if (blockingBox && self.pos.y < blockingBox.height) {
      const awayX = self.pos.x - blockingBox.x;
      const awayZ = self.pos.z - blockingBox.z;
      const awayLen = Math.max(lengthXZ(awayX, awayZ), SIMULATION.EPSILON);
      moveX = moveX * 0.4 + (awayX / awayLen) * 0.9;
      moveZ = moveZ * 0.4 + (awayZ / awayLen) * 0.9;
      const reLen = Math.max(lengthXZ(moveX, moveZ), SIMULATION.EPSILON);
      moveX /= reLen;
      moveZ /= reLen;

      if (self.grounded && this.decisionTimer <= 1 && this.nextRand() < AI.OBSTACLE_JUMP_CHANCE) {
        input.jumpPressed = true;
      }
    }

    input.moveX = moveX;
    input.moveZ = moveZ;

    // 4. Periodic tactical decisions (evade, gun, bomb, pod)
    this.decisionTimer--;
    if (this.decisionTimer > 0) {
      return input;
    }
    this.decisionTimer = AI.DECISION_INTERVAL_FRAMES;

    // Evade threats with Jump + Air Dash
    if (hasThreat && this.nextRand() < preset.evadeSkill) {
      if (self.grounded) {
        input.jumpPressed = true;
      } else if (self.dashCooldown <= 0 && this.nextRand() < AI.DASH_EVADE_CHANCE) {
        input.dashPressed = true;
      }
    }

    // Do not waste cooldowns while opponent is down or invincible
    if (target.lifeState === 'down' || target.lifeState === 'rebirth') {
      return input;
    }

    const lineBlocked = segmentBlockedByObstacleXZ(
      self.pos.x,
      self.pos.z,
      target.pos.x,
      target.pos.z,
      obstacles
    );

    // Count active pods owned by AI
    const podSpec = PODS[self.loadout.pod];
    let ownPods = 0;
    for (const p of pods) {
      if (p.ownerId === self.id) ownPods++;
    }

    // Pod deployment for arena pressure
    if (
      self.podCooldown <= 0 &&
      ownPods < podSpec.maxActive &&
      dist >= AI.POD_MIN_RANGE &&
      this.nextRand() < preset.aggression * 0.52
    ) {
      input.podPressed = true;
      return input;
    }

    // Bomb arc (especially effective when target is behind cover or at mid-range)
    if (
      self.bombCooldown <= 0 &&
      dist >= AI.BOMB_MIN_RANGE &&
      dist <= AI.BOMB_MAX_RANGE &&
      this.nextRand() < (lineBlocked ? preset.aggression * 0.9 : preset.aggression * 0.45)
    ) {
      input.bombPressed = true;
      return input;
    }

    // Gun fire when clear line of sight or elevated above cover
    const elevated = self.pos.y >= 1.2 || target.pos.y >= 1.2;
    const facingX = Math.sin(self.facingYaw);
    const facingZ = Math.cos(self.facingYaw);
    const aimCos = facingX * toTargetX + facingZ * toTargetZ;

    if (
      self.gunCooldown <= 0 &&
      (!lineBlocked || elevated) &&
      aimCos >= AI.GUN_CONE_COS &&
      this.nextRand() < preset.aggression
    ) {
      input.gunPressed = true;
      input.gunHeld = true;
      return input;
    }

    // Occasional tactical jump to get high ground over cover
    if (self.grounded && lineBlocked && this.nextRand() < 0.28) {
      input.jumpPressed = true;
    } else if (!self.grounded && self.dashCooldown <= 0 && this.nextRand() < 0.22) {
      input.dashPressed = true;
    }

    return input;
  }
}
