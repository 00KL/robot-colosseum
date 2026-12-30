import { ARENA, CAMERA, COMBAT, PHYSICS, RENDER, SIMULATION, VFX } from '../config/physics';
import {
  BODIES,
  BOMBS,
  GUNS,
  LEGS,
  PODS,
  type Loadout
} from '../config/parts';
import {
  clamp,
  isOutsideArenaWalls,
  length3D,
  lengthXZ,
  normalize3D,
  resolveRoboWorldCollision,
  rotateToward3D,
  sphereIntersectsBox
} from './math';
import type {
  BlastZone,
  BombProjectile,
  DashGhost,
  GunProjectile,
  InputFrame,
  MatchWinner,
  PodEntity,
  RoboState,
  SimFrameEvents,
  Vec3
} from './types';

export class ArenaSimulation {
  public robos: [RoboState, RoboState];
  public guns: GunProjectile[] = [];
  public bombs: BombProjectile[] = [];
  public pods: PodEntity[] = [];
  public blasts: BlastZone[] = [];
  public dashGhosts: DashGhost[] = [];

  public tickCount = 0;
  public remainingTicks = SIMULATION.MATCH_DURATION_SECONDS * SIMULATION.FIXED_HZ;
  public winner: MatchWinner = null;
  public events: SimFrameEvents = { cameraShake: 0, muzzleFlashOwner: [], vfx: [] };

  private nextEntityId = 1;

  constructor(p1Loadout: Loadout, p2Loadout: Loadout) {
    this.robos = [
      this.createRobo(0, p1Loadout, -ARENA.SPAWN_OFFSET_X, ARENA.SPAWN_OFFSET_Z, Math.PI * 0.5),
      this.createRobo(1, p2Loadout, ARENA.SPAWN_OFFSET_X, ARENA.SPAWN_OFFSET_Z, -Math.PI * 0.5)
    ];
  }

  public reset(p1Loadout: Loadout, p2Loadout: Loadout): void {
    this.robos = [
      this.createRobo(0, p1Loadout, -ARENA.SPAWN_OFFSET_X, ARENA.SPAWN_OFFSET_Z, Math.PI * 0.5),
      this.createRobo(1, p2Loadout, ARENA.SPAWN_OFFSET_X, ARENA.SPAWN_OFFSET_Z, -Math.PI * 0.5)
    ];
    this.guns = [];
    this.bombs = [];
    this.pods = [];
    this.blasts = [];
    this.dashGhosts = [];
    this.tickCount = 0;
    this.remainingTicks = SIMULATION.MATCH_DURATION_SECONDS * SIMULATION.FIXED_HZ;
    this.winner = null;
    this.nextEntityId = 1;
    this.events = { cameraShake: 0, muzzleFlashOwner: [], vfx: [] };
  }

  private createRobo(
    id: 0 | 1,
    loadout: Loadout,
    x: number,
    z: number,
    facingYaw: number
  ): RoboState {
    const body = BODIES[loadout.body];
    return {
      id,
      name: body.name,
      loadout: { ...loadout },
      pos: { x, y: ARENA.FLOOR_Y, z },
      vel: { x: 0, y: 0, z: 0 },
      facingYaw,
      grounded: true,
      onObstacle: false,
      hp: body.maxHp,
      maxHp: body.maxHp,
      downGauge: 0,
      downThreshold: body.downThreshold,
      ticksSinceHit: 0,
      lifeState: 'active',
      stateTimer: 0,
      hitFlashFrames: 0,
      freezeFrames: 0,
      landingLagFrames: 0,
      airJumpsUsed: 0,
      airDashesUsed: 0,
      dashPhase: 'none',
      dashPhaseTimer: 0,
      dashCooldown: 0,
      dashDirX: Math.sin(facingYaw),
      dashDirZ: Math.cos(facingYaw),
      actionKind: 'none',
      actionStartup: 0,
      actionRecovery: 0,
      gunBurstRemaining: 0,
      gunBurstTimer: 0,
      gunCooldown: 0,
      bombCooldown: 0,
      podCooldown: 0,
      recoilAmount: 0,
      moveCycle: 0,
      knockdownSpin: 0,
      tiltX: 0,
      tiltZ: 0
    };
  }

  public step(p1Input: InputFrame, p2Input: InputFrame): void {
    this.events = { cameraShake: 0, muzzleFlashOwner: [], vfx: [] };

    if (this.winner !== null) {
      this.updateVisualTimersOnly();
      return;
    }

    this.tickCount++;
    if (this.remainingTicks > 0) {
      this.remainingTicks--;
    }

    this.stepRobo(this.robos[0], this.robos[1], p1Input);
    this.stepRobo(this.robos[1], this.robos[0], p2Input);
    this.resolveRoboVsRobo();

    this.stepGuns();
    this.stepBombs();
    this.stepPods();
    this.stepBlasts();
    this.stepDashGhosts();

    this.checkMatchEnd();
  }

  private updateVisualTimersOnly(): void {
    this.stepBlasts();
    this.stepDashGhosts();
    for (const r of this.robos) {
      if (r.hitFlashFrames > 0) r.hitFlashFrames--;
      r.recoilAmount *= RENDER.RECOIL_DECAY;
    }
  }

  private stepRobo(robo: RoboState, opponent: RoboState, input: InputFrame): void {
    const dt = SIMULATION.FIXED_DT;
    const body = BODIES[robo.loadout.body];
    const legs = LEGS[robo.loadout.legs];
    const gun = GUNS[robo.loadout.gun];
    const bomb = BOMBS[robo.loadout.bomb];
    const pod = PODS[robo.loadout.pod];

    // Decrement timers
    if (robo.hitFlashFrames > 0) robo.hitFlashFrames--;
    if (robo.freezeFrames > 0) robo.freezeFrames--;
    if (robo.landingLagFrames > 0) robo.landingLagFrames--;
    if (robo.dashCooldown > 0) robo.dashCooldown--;
    if (robo.gunCooldown > 0) robo.gunCooldown--;
    if (robo.bombCooldown > 0) robo.bombCooldown--;
    if (robo.podCooldown > 0) robo.podCooldown--;
    robo.recoilAmount *= RENDER.RECOIL_DECAY;

    // Down gauge passive decay when not recently hit
    robo.ticksSinceHit++;
    if (
      robo.lifeState === 'active' &&
      robo.ticksSinceHit >= COMBAT.DOWN_DECAY_DELAY_FRAMES &&
      robo.downGauge > 0
    ) {
      robo.downGauge = Math.max(0, robo.downGauge - COMBAT.DOWN_DECAY_PER_TICK);
    }

    // Handle Knockdown → Down → Rebirth state machine
    if (robo.lifeState === 'knockdown') {
      this.stepKnockdownRobo(robo);
      return;
    }

    if (robo.lifeState === 'down') {
      robo.vel.x *= PHYSICS.KNOCKBACK_DAMPING_GROUND;
      robo.vel.z *= PHYSICS.KNOCKBACK_DAMPING_GROUND;
      robo.vel.y -= PHYSICS.GRAVITY_FALL * dt;
      const prevY = robo.pos.y;
      robo.pos.x += robo.vel.x * dt;
      robo.pos.y += robo.vel.y * dt;
      robo.pos.z += robo.vel.z * dt;
      const col = resolveRoboWorldCollision(
        robo.pos,
        robo.vel,
        prevY,
        PHYSICS.ROBO_RADIUS * body.hitboxScale
      );
      robo.grounded = col.grounded;
      robo.onObstacle = col.onObstacle;

      robo.stateTimer--;
      if (robo.stateTimer <= 0) {
        this.enterRebirth(robo, opponent);
      }
      return;
    }

    if (robo.lifeState === 'rebirth') {
      robo.stateTimer--;
      if (robo.stateTimer <= 0) {
        robo.lifeState = 'active';
      }
    }

    // Face opponent smoothly unless locked in active dash
    const toOppX = opponent.pos.x - robo.pos.x;
    const toOppZ = opponent.pos.z - robo.pos.z;
    if (lengthXZ(toOppX, toOppZ) > SIMULATION.EPSILON) {
      robo.facingYaw = Math.atan2(toOppX, toOppZ);
    }

    // Input movement normalization
    let moveX = input.moveX;
    let moveZ = input.moveZ;
    const moveMag = lengthXZ(moveX, moveZ);
    if (moveMag > 1) {
      moveX /= moveMag;
      moveZ /= moveMag;
    }

    const slowScale = robo.freezeFrames > 0 ? COMBAT.FREEZE_SLOW_FACTOR : 1.0;
    const maxSpeed = body.moveSpeed * legs.speedMult * slowScale;

    // Weapon startup/recovery progression
    if (robo.actionStartup > 0) {
      robo.actionStartup--;
      if (robo.actionStartup === 0) {
        this.executeWeaponAction(robo, opponent);
      }
    } else if (robo.actionRecovery > 0) {
      robo.actionRecovery--;
      if (robo.actionRecovery === 0) {
        robo.actionKind = 'none';
      }
    }

    // Continue active gun burst
    if (robo.gunBurstRemaining > 0) {
      robo.gunBurstTimer--;
      if (robo.gunBurstTimer <= 0) {
        this.spawnGunShot(robo, opponent);
        robo.gunBurstRemaining--;
        robo.gunBurstTimer = gun.burstIntervalFrames;
      }
    }

    // Handle Jump & Air Dash triggers
    const canAct = robo.dashPhase === 'none' && robo.landingLagFrames <= 0;

    if (input.jumpPressed && canAct) {
      if (robo.grounded) {
        robo.vel.y = body.jumpVelocity * legs.jumpMult;
        robo.grounded = false;
        robo.onObstacle = false;
        this.events.vfx.push({
          kind: 'jump',
          pos: { ...robo.pos },
          dir: { x: 0, y: 1, z: 0 },
          color: body.accentColor,
          scale: 1.0
        });
      } else if (robo.airJumpsUsed < body.maxAirJumps) {
        robo.vel.y = body.airJumpVelocity * legs.jumpMult;
        robo.airJumpsUsed++;
        this.events.vfx.push({
          kind: 'jump',
          pos: { ...robo.pos },
          dir: { x: 0, y: 1, z: 0 },
          color: body.accentColor,
          scale: 0.85
        });
      } else if (robo.airDashesUsed < body.maxAirDashes && robo.dashCooldown <= 0) {
        this.startAirDash(robo, moveX, moveZ);
      }
    }

    if (
      input.dashPressed &&
      robo.dashPhase === 'none' &&
      robo.dashCooldown <= 0 &&
      robo.airDashesUsed < body.maxAirDashes
    ) {
      if (robo.grounded) {
        // Small hop into Air Dash like Custom Robo ground-dash cancel
        robo.pos.y += PHYSICS.GROUND_AIR_DASH_MIN_Y;
        robo.vel.y = PHYSICS.GROUND_DASH_POP_Y;
        robo.grounded = false;
        robo.onObstacle = false;
      }
      this.startAirDash(robo, moveX, moveZ);
    }

    // Trigger Weapons (if not currently in another weapon startup/recovery or dash startup)
    const canStartWeapon =
      robo.actionStartup === 0 &&
      robo.actionRecovery === 0 &&
      robo.dashPhase !== 'startup';

    if (canStartWeapon) {
      if (input.bombPressed && robo.bombCooldown <= 0) {
        robo.actionKind = 'bomb';
        robo.actionStartup = bomb.startupFrames;
        robo.actionRecovery = bomb.recoveryFrames;
        robo.bombCooldown = bomb.cooldownFrames;
      } else if (input.podPressed && robo.podCooldown <= 0 && this.countActivePods(robo.id) < pod.maxActive) {
        robo.actionKind = 'pod';
        robo.actionStartup = pod.startupFrames;
        robo.actionRecovery = pod.recoveryFrames;
        robo.podCooldown = pod.cooldownFrames;
      } else if ((input.gunPressed || input.gunHeld) && robo.gunCooldown <= 0 && robo.gunBurstRemaining === 0) {
        robo.actionKind = 'gun';
        robo.actionStartup = gun.startupFrames;
        robo.actionRecovery = gun.recoveryFrames;
        robo.gunCooldown = gun.cooldownFrames;
      }
    }

    // Air Dash frame state machine (startup -> active -> recovery)
    if (robo.dashPhase !== 'none') {
      robo.dashPhaseTimer--;
      if (robo.dashPhase === 'startup') {
        robo.vel.x *= 0.85;
        robo.vel.z *= 0.85;
        robo.vel.y *= 0.5;
        if (robo.dashPhaseTimer <= 0) {
          robo.dashPhase = 'active';
          robo.dashPhaseTimer = body.dashActiveFrames;
          const speed = body.dashSpeed * legs.dashSpeedMult * slowScale;
          robo.vel.x = robo.dashDirX * speed;
          robo.vel.z = robo.dashDirZ * speed;
          robo.vel.y = Math.max(0, robo.vel.y * 0.25);
          this.events.vfx.push({
            kind: 'dash',
            pos: { x: robo.pos.x, y: robo.pos.y + PHYSICS.ROBO_HEIGHT * 0.55, z: robo.pos.z },
            dir: { x: robo.dashDirX, y: 0, z: robo.dashDirZ },
            color: body.accentColor,
            scale: 1.1
          });
        }
      } else if (robo.dashPhase === 'active') {
        const speed = body.dashSpeed * legs.dashSpeedMult * slowScale;
        robo.vel.x = robo.dashDirX * speed;
        robo.vel.z = robo.dashDirZ * speed;
        if (this.tickCount % 2 === 0) {
          this.dashGhosts.push({
            id: this.nextEntityId++,
            ownerId: robo.id,
            pos: { ...robo.pos },
            yaw: robo.facingYaw,
            remainingFrames: RENDER.DASH_TRAIL_LIFE,
            totalFrames: RENDER.DASH_TRAIL_LIFE,
            color: body.accentColor
          });
        }
        if (robo.dashPhaseTimer <= 0) {
          robo.dashPhase = 'recovery';
          robo.dashPhaseTimer = body.dashRecoveryFrames;
        }
      } else if (robo.dashPhase === 'recovery') {
        robo.vel.x *= 0.86;
        robo.vel.z *= 0.86;
        if (robo.dashPhaseTimer <= 0) {
          robo.dashPhase = 'none';
          robo.dashCooldown = body.dashCooldownFrames;
        }
      }
    } else {
      // Standard ground / air horizontal acceleration and friction
      const accel = (robo.grounded ? body.groundAccel * legs.groundAccelMult : body.airAccel * legs.airAccelMult) * slowScale;
      const friction = robo.grounded ? body.groundFriction * legs.groundFrictionMult : body.airFriction;

      if (moveMag > SIMULATION.EPSILON) {
        const targetVx = moveX * maxSpeed;
        const targetVz = moveZ * maxSpeed;
        const dvx = targetVx - robo.vel.x;
        const dvz = targetVz - robo.vel.z;
        const dvLen = lengthXZ(dvx, dvz);
        const maxDelta = accel * dt;
        if (dvLen <= maxDelta) {
          robo.vel.x = targetVx;
          robo.vel.z = targetVz;
        } else {
          robo.vel.x += (dvx / dvLen) * maxDelta;
          robo.vel.z += (dvz / dvLen) * maxDelta;
        }
      } else {
        const speedXZ = lengthXZ(robo.vel.x, robo.vel.z);
        const drop = friction * dt;
        if (speedXZ <= drop) {
          robo.vel.x = 0;
          robo.vel.z = 0;
        } else {
          const ratio = (speedXZ - drop) / speedXZ;
          robo.vel.x *= ratio;
          robo.vel.z *= ratio;
        }
      }
    }

    // Custom gravity (asymmetric rise vs. fall, reduced during dash active frames)
    if (!robo.grounded) {
      let gravity = robo.vel.y > 0 ? PHYSICS.GRAVITY_RISE * legs.riseGravityMult : PHYSICS.GRAVITY_FALL;
      if (robo.dashPhase === 'active') {
        gravity *= PHYSICS.GRAVITY_DASH_SCALE;
      }
      robo.vel.y = Math.max(-PHYSICS.MAX_FALL_SPEED, robo.vel.y - gravity * dt);
    }

    // Integrate & resolve world collisions
    const prevGrounded = robo.grounded;
    const prevY = robo.pos.y;
    const prevVy = robo.vel.y;
    robo.pos.x += robo.vel.x * dt;
    robo.pos.y += robo.vel.y * dt;
    robo.pos.z += robo.vel.z * dt;

    const col = resolveRoboWorldCollision(
      robo.pos,
      robo.vel,
      prevY,
      PHYSICS.ROBO_RADIUS * body.hitboxScale
    );
    robo.grounded = col.grounded;
    robo.onObstacle = col.onObstacle;

    if (robo.grounded && !prevGrounded) {
      robo.airJumpsUsed = 0;
      robo.airDashesUsed = 0;
      if (robo.dashPhase === 'active' || robo.dashPhase === 'recovery') {
        robo.dashPhase = 'none';
        robo.dashCooldown = Math.max(robo.dashCooldown, body.dashCooldownFrames);
      }
      robo.landingLagFrames = PHYSICS.LANDING_LAG_FRAMES;
      if (prevVy <= -VFX.LAND_MIN_FALL_SPEED) {
        const intensity = clamp(Math.abs(prevVy) / 14, 0.75, 1.35);
        this.events.vfx.push({
          kind: 'land',
          pos: { ...robo.pos },
          dir: { x: 0, y: 1, z: 0 },
          color: body.accentColor,
          scale: intensity
        });
      }
    }

    // Update deterministic procedural animation state
    const horizSpeed = lengthXZ(robo.vel.x, robo.vel.z);
    if (robo.grounded && horizSpeed > 0.4) {
      robo.moveCycle += horizSpeed * RENDER.BOB_SPEED * dt * 10;
    }
    const targetTiltScale = robo.dashPhase === 'active' ? RENDER.TILT_DASH_RAD : RENDER.TILT_MOVE_RAD;
    const speedRatio = clamp(horizSpeed / Math.max(body.moveSpeed, 1), 0, 1.4);
    const localForwardX = Math.sin(robo.facingYaw);
    const localForwardZ = Math.cos(robo.facingYaw);
    const localRightX = Math.cos(robo.facingYaw);
    const localRightZ = -Math.sin(robo.facingYaw);

    const forwardVel = (robo.vel.x * localForwardX + robo.vel.z * localForwardZ) / Math.max(body.moveSpeed, 1);
    const rightVel = (robo.vel.x * localRightX + robo.vel.z * localRightZ) / Math.max(body.moveSpeed, 1);

    const desiredTiltX = clamp(forwardVel, -1, 1) * targetTiltScale * Math.min(1, speedRatio + 0.2);
    const desiredTiltZ = -clamp(rightVel, -1, 1) * targetTiltScale * Math.min(1, speedRatio + 0.2);
    robo.tiltX += (desiredTiltX - robo.tiltX) * 0.22;
    robo.tiltZ += (desiredTiltZ - robo.tiltZ) * 0.22;
  }

  private stepKnockdownRobo(robo: RoboState): void {
    const dt = SIMULATION.FIXED_DT;
    const body = BODIES[robo.loadout.body];

    robo.vel.y = Math.max(-PHYSICS.MAX_FALL_SPEED, robo.vel.y - PHYSICS.GRAVITY_FALL * dt);
    robo.vel.x *= robo.grounded ? PHYSICS.KNOCKBACK_DAMPING_GROUND : PHYSICS.KNOCKBACK_DAMPING_AIR;
    robo.vel.z *= robo.grounded ? PHYSICS.KNOCKBACK_DAMPING_GROUND : PHYSICS.KNOCKBACK_DAMPING_AIR;

    const prevY = robo.pos.y;
    const prevVy = robo.vel.y;
    robo.pos.x += robo.vel.x * dt;
    robo.pos.y += robo.vel.y * dt;
    robo.pos.z += robo.vel.z * dt;

    const col = resolveRoboWorldCollision(
      robo.pos,
      robo.vel,
      prevY,
      PHYSICS.ROBO_RADIUS * body.hitboxScale
    );
    robo.grounded = col.grounded;
    robo.onObstacle = col.onObstacle;

    // Small bounce on first hard landing during knockdown
    if (col.grounded && prevVy < -PHYSICS.KNOCKBACK_MIN_BOUNCE_VY && robo.stateTimer < COMBAT.KNOCKDOWN_MIN_FRAMES) {
      robo.vel.y = -prevVy * PHYSICS.KNOCKBACK_BOUNCE_Y;
      robo.grounded = false;
    }

    robo.stateTimer++;
    robo.knockdownSpin += 0.24;

    if (
      (robo.grounded && robo.stateTimer >= COMBAT.KNOCKDOWN_MIN_FRAMES) ||
      robo.stateTimer >= COMBAT.KNOCKDOWN_MAX_FRAMES
    ) {
      robo.lifeState = 'down';
      robo.stateTimer = COMBAT.DOWN_FRAMES;
      robo.vel.y = 0;
    }
  }

  private enterRebirth(robo: RoboState, opponent: RoboState): void {
    robo.lifeState = 'rebirth';
    robo.stateTimer = COMBAT.REBIRTH_INVULN_FRAMES;
    robo.downGauge = 0;
    robo.freezeFrames = 0;
    robo.knockdownSpin = 0;
    robo.dashPhase = 'none';
    robo.actionKind = 'none';
    robo.actionStartup = 0;
    robo.actionRecovery = 0;
    robo.gunBurstRemaining = 0;

    this.events.vfx.push({
      kind: 'rebirth',
      pos: { ...robo.pos },
      color: VFX.REBIRTH_WAVE_COLOR,
      scale: 1.5
    });

    // Gentle Rebirth pushback prevents corner spawn-trapping
    const dx = opponent.pos.x - robo.pos.x;
    const dz = opponent.pos.z - robo.pos.z;
    const dist = lengthXZ(dx, dz);
    if (dist < COMBAT.REBIRTH_PUSH_RADIUS && opponent.lifeState === 'active') {
      const nx = dist > SIMULATION.EPSILON ? dx / dist : Math.sin(robo.facingYaw);
      const nz = dist > SIMULATION.EPSILON ? dz / dist : Math.cos(robo.facingYaw);
      opponent.vel.x = nx * COMBAT.REBIRTH_PUSH_SPEED;
      opponent.vel.z = nz * COMBAT.REBIRTH_PUSH_SPEED;
      opponent.vel.y = Math.max(opponent.vel.y, COMBAT.REBIRTH_PUSH_UP);
      opponent.grounded = false;
    }
  }

  private startAirDash(robo: RoboState, moveX: number, moveZ: number): void {
    const body = BODIES[robo.loadout.body];
    const mag = lengthXZ(moveX, moveZ);
    if (mag > SIMULATION.EPSILON) {
      robo.dashDirX = moveX / mag;
      robo.dashDirZ = moveZ / mag;
    } else {
      robo.dashDirX = Math.sin(robo.facingYaw);
      robo.dashDirZ = Math.cos(robo.facingYaw);
    }
    robo.airDashesUsed++;
    robo.dashPhase = 'startup';
    robo.dashPhaseTimer = body.dashStartupFrames;
    robo.actionStartup = 0;
    robo.actionRecovery = 0;
    robo.actionKind = 'none';
  }

  private executeWeaponAction(robo: RoboState, opponent: RoboState): void {
    if (robo.actionKind === 'gun') {
      const gun = GUNS[robo.loadout.gun];
      this.spawnGunShot(robo, opponent);
      robo.gunBurstRemaining = Math.max(0, gun.burstCount - 1);
      robo.gunBurstTimer = gun.burstIntervalFrames;
    } else if (robo.actionKind === 'bomb') {
      this.spawnBombs(robo, opponent);
    } else if (robo.actionKind === 'pod') {
      this.spawnPod(robo, opponent);
    }
  }

  private spawnGunShot(robo: RoboState, opponent: RoboState): void {
    if (this.guns.length >= COMBAT.MAX_ACTIVE_PROJECTILES) return;

    const gun = GUNS[robo.loadout.gun];
    const sinY = Math.sin(robo.facingYaw);
    const cosY = Math.cos(robo.facingYaw);
    const rightX = cosY;
    const rightZ = -sinY;

    const spawnPos: Vec3 = {
      x: robo.pos.x + sinY * COMBAT.MUZZLE_OFFSET_FORWARD + rightX * COMBAT.MUZZLE_OFFSET_RIGHT,
      y: robo.pos.y + COMBAT.MUZZLE_OFFSET_Y,
      z: robo.pos.z + cosY * COMBAT.MUZZLE_OFFSET_FORWARD + rightZ * COMBAT.MUZZLE_OFFSET_RIGHT
    };

    const targetCenter: Vec3 = {
      x: opponent.pos.x,
      y: opponent.pos.y + PHYSICS.ROBO_HEIGHT * 0.55,
      z: opponent.pos.z
    };

    const rawDir = normalize3D({
      x: targetCenter.x - spawnPos.x,
      y: targetCenter.y - spawnPos.y,
      z: targetCenter.z - spawnPos.z
    });

    // Deterministic micro-spread across burst shots
    const shotIndex = gun.burstCount - robo.gunBurstRemaining;
    const spreadOffset =
      gun.spreadRad > 0
        ? (((shotIndex % 3) - 1) * gun.spreadRad)
        : 0;
    const cosS = Math.cos(spreadOffset);
    const sinS = Math.sin(spreadOffset);
    const dir: Vec3 = normalize3D({
      x: rawDir.x * cosS - rawDir.z * sinS,
      y: rawDir.y,
      z: rawDir.x * sinS + rawDir.z * cosS
    });

    this.guns.push({
      id: this.nextEntityId++,
      ownerId: robo.id,
      pos: spawnPos,
      vel: {
        x: dir.x * gun.projectileSpeed,
        y: dir.y * gun.projectileSpeed,
        z: dir.z * gun.projectileSpeed
      },
      speed: gun.projectileSpeed,
      radius: gun.projectileRadius,
      ttl: gun.ttlFrames,
      maxTurnRateRadPerTick: gun.maxTurnRateRadPerTick,
      damage: gun.damage,
      downPower: gun.downPower,
      knockbackSpeed: gun.knockbackSpeed,
      knockbackUp: gun.knockbackUp,
      instantKnockdown: gun.instantKnockdown,
      color: gun.color
    });

    // Recoil push & procedural arm kickback
    robo.vel.x -= dir.x * gun.recoilImpulse;
    robo.vel.z -= dir.z * gun.recoilImpulse;
    robo.recoilAmount = 1.0;
    this.events.muzzleFlashOwner.push(robo.id);
  }

  private spawnBombs(robo: RoboState, opponent: RoboState): void {
    const bomb = BOMBS[robo.loadout.bomb];
    const spawnPos: Vec3 = {
      x: robo.pos.x,
      y: robo.pos.y + COMBAT.BOMB_SPAWN_Y,
      z: robo.pos.z
    };

    const dx = opponent.pos.x - spawnPos.x;
    const dz = opponent.pos.z - spawnPos.z;
    const dist = Math.max(lengthXZ(dx, dz), SIMULATION.EPSILON);
    const baseYaw = Math.atan2(dx, dz);

    // Ballistic speed tuned to reach opponent nicely over low obstacles
    const flightTimeEst = (2 * bomb.launchArcY) / Math.max(bomb.gravity, 1);
    const desiredHorizSpeed = clamp(dist / Math.max(flightTimeEst, 0.35), bomb.launchSpeed * 0.55, bomb.launchSpeed * 1.15);

    for (let i = 0; i < bomb.count; i++) {
      const offsetRatio = bomb.count === 1 ? 0 : i / (bomb.count - 1) - 0.5;
      const yaw = baseYaw + offsetRatio * bomb.fanAngleRad * 2;
      this.bombs.push({
        id: this.nextEntityId++,
        ownerId: robo.id,
        pos: { ...spawnPos },
        vel: {
          x: Math.sin(yaw) * desiredHorizSpeed,
          y: bomb.launchArcY,
          z: Math.cos(yaw) * desiredHorizSpeed
        },
        gravity: bomb.gravity,
        radius: bomb.projectileRadius,
        flightFrames: 0,
        maxFlightFrames: bomb.maxFlightFrames,
        blastRadius: bomb.blastRadius,
        blastDurationFrames: bomb.blastDurationFrames,
        damage: bomb.damage,
        downPower: bomb.downPower,
        knockbackSpeed: bomb.knockbackSpeed,
        knockbackUp: bomb.knockbackUp,
        instantKnockdown: bomb.instantKnockdown,
        appliesFreeze: bomb.appliesFreeze,
        color: bomb.color
      });
    }
  }

  private spawnPod(robo: RoboState, opponent: RoboState): void {
    const pod = PODS[robo.loadout.pod];
    const sinY = Math.sin(robo.facingYaw);
    const cosY = Math.cos(robo.facingYaw);
    const rightX = cosY;
    const rightZ = -sinY;

    // Slight lateral launch offset so pods fan around cover nicely
    const lateralSign = this.countActivePods(robo.id) % 2 === 0 ? 1 : -1;
    const spawnPos: Vec3 = {
      x: robo.pos.x + rightX * 0.5 * lateralSign,
      y: robo.pos.y + COMBAT.POD_SPAWN_Y,
      z: robo.pos.z + rightZ * 0.5 * lateralSign
    };

    const toOppX = opponent.pos.x - spawnPos.x;
    const toOppZ = opponent.pos.z - spawnPos.z;
    const yaw = Math.atan2(toOppX, toOppZ);

    this.pods.push({
      id: this.nextEntityId++,
      ownerId: robo.id,
      behavior: pod.behavior,
      phase: 'launching',
      pos: spawnPos,
      vel: {
        x: (sinY * 0.8 + rightX * 0.45 * lateralSign) * pod.launchSpeed,
        y: pod.launchUp,
        z: (cosY * 0.8 + rightZ * 0.45 * lateralSign) * pod.launchSpeed
      },
      yaw,
      phaseTimer: pod.armFrames,
      lifeTimer: pod.lifeFrames,
      moveSpeed: pod.moveSpeed,
      turnRateRadPerTick: pod.turnRateRadPerTick,
      triggerRadius: pod.triggerRadius,
      podRadius: pod.podRadius,
      blastRadius: pod.blastRadius,
      blastDurationFrames: pod.blastDurationFrames,
      pulseIntervalFrames: pod.pulseIntervalFrames,
      pulsesRemaining: pod.pulseCount,
      pulseTimer: Math.max(10, Math.floor(pod.pulseIntervalFrames * 0.5)),
      pulseSpeed: pod.pulseSpeed,
      damage: pod.damage,
      downPower: pod.downPower,
      knockbackSpeed: pod.knockbackSpeed,
      knockbackUp: pod.knockbackUp,
      color: pod.color
    });
  }

  private countActivePods(ownerId: 0 | 1): number {
    let count = 0;
    for (const p of this.pods) {
      if (p.ownerId === ownerId) count++;
    }
    return count;
  }

  private resolveRoboVsRobo(): void {
    const a = this.robos[0];
    const b = this.robos[1];
    if (a.lifeState === 'down' || b.lifeState === 'down') return;

    const minDist =
      PHYSICS.ROBO_RADIUS * (BODIES[a.loadout.body].hitboxScale + BODIES[b.loadout.body].hitboxScale);
    const dx = b.pos.x - a.pos.x;
    const dz = b.pos.z - a.pos.z;
    const dy = Math.abs(b.pos.y - a.pos.y);

    if (dy > PHYSICS.ROBO_HEIGHT) return;

    const dist = lengthXZ(dx, dz);
    if (dist < minDist && dist > SIMULATION.EPSILON) {
      const overlap = (minDist - dist) * PHYSICS.ROBO_PUSH_STRENGTH;
      const nx = dx / dist;
      const nz = dz / dist;
      a.pos.x -= nx * overlap;
      a.pos.z -= nz * overlap;
      b.pos.x += nx * overlap;
      b.pos.z += nz * overlap;
    }
  }

  private stepGuns(): void {
    const dt = SIMULATION.FIXED_DT;
    const kept: GunProjectile[] = [];

    for (const g of this.guns) {
      g.ttl--;
      if (g.ttl <= 0) continue;

      const target = this.robos[g.ownerId === 0 ? 1 : 0];
      // Angular-rate-limited homing toward active target
      if (g.maxTurnRateRadPerTick > 0 && target.lifeState !== 'down') {
        const desiredDir = normalize3D({
          x: target.pos.x - g.pos.x,
          y: target.pos.y + PHYSICS.ROBO_HEIGHT * 0.55 - g.pos.y,
          z: target.pos.z - g.pos.z
        });
        const newDir = rotateToward3D(g.vel, desiredDir, g.maxTurnRateRadPerTick);
        g.vel.x = newDir.x * g.speed;
        g.vel.y = newDir.y * g.speed;
        g.vel.z = newDir.z * g.speed;
      }

      g.pos.x += g.vel.x * dt;
      g.pos.y += g.vel.y * dt;
      g.pos.z += g.vel.z * dt;

      // Floor / wall / obstacle collision
      if (g.pos.y <= ARENA.FLOOR_Y + g.radius || isOutsideArenaWalls(g.pos, g.radius)) {
        continue;
      }
      let hitObs = false;
      for (const box of ARENA.OBSTACLES) {
        if (sphereIntersectsBox(g.pos, g.radius, box)) {
          hitObs = true;
          break;
        }
      }
      if (hitObs) continue;

      // Target hit check
      if (this.checkProjectileHitRobo(g.pos, g.radius, target)) {
        const dirXZ = normalize3D({ x: g.vel.x, y: 0, z: g.vel.z });
        this.applyHit(
          target,
          g.damage,
          g.downPower,
          dirXZ.x * g.knockbackSpeed,
          g.knockbackUp,
          dirXZ.z * g.knockbackSpeed,
          g.instantKnockdown,
          false
        );
        continue;
      }

      kept.push(g);
    }

    this.guns = kept;
  }

  private stepBombs(): void {
    const dt = SIMULATION.FIXED_DT;
    const kept: BombProjectile[] = [];

    for (const b of this.bombs) {
      b.flightFrames++;
      b.vel.y -= b.gravity * dt;
      b.pos.x += b.vel.x * dt;
      b.pos.y += b.vel.y * dt;
      b.pos.z += b.vel.z * dt;

      const target = this.robos[b.ownerId === 0 ? 1 : 0];
      let detonate =
        b.flightFrames >= b.maxFlightFrames ||
        b.pos.y <= ARENA.FLOOR_Y + b.radius ||
        isOutsideArenaWalls(b.pos, b.radius) ||
        this.checkProjectileHitRobo(b.pos, b.radius, target);

      if (!detonate) {
        for (const box of ARENA.OBSTACLES) {
          if (sphereIntersectsBox(b.pos, b.radius, box)) {
            detonate = true;
            break;
          }
        }
      }

      if (detonate) {
        const clampedPos: Vec3 = {
          x: clamp(b.pos.x, -ARENA.HALF_WIDTH + 0.3, ARENA.HALF_WIDTH - 0.3),
          y: Math.max(ARENA.FLOOR_Y + 0.2, b.pos.y),
          z: clamp(b.pos.z, -ARENA.HALF_DEPTH + 0.3, ARENA.HALF_DEPTH - 0.3)
        };
        this.spawnBlast({
          ownerId: b.ownerId,
          pos: clampedPos,
          radius: b.blastRadius,
          totalFrames: b.blastDurationFrames,
          damage: b.damage,
          downPower: b.downPower,
          knockbackSpeed: b.knockbackSpeed,
          knockbackUp: b.knockbackUp,
          instantKnockdown: b.instantKnockdown,
          appliesFreeze: b.appliesFreeze,
          color: b.color
        });
        continue;
      }

      kept.push(b);
    }

    this.bombs = kept;
  }

  private stepPods(): void {
    const dt = SIMULATION.FIXED_DT;
    const kept: PodEntity[] = [];

    for (const p of this.pods) {
      p.lifeTimer--;
      const target = this.robos[p.ownerId === 0 ? 1 : 0];
      let detonate = p.lifeTimer <= 0;

      if (p.phase === 'launching') {
        p.phaseTimer--;
        p.vel.y -= PHYSICS.GRAVITY_RISE * 0.45 * dt;
        p.pos.x += p.vel.x * dt;
        p.pos.y += p.vel.y * dt;
        p.pos.z += p.vel.z * dt;
        p.pos.x = clamp(p.pos.x, -ARENA.HALF_WIDTH + p.podRadius, ARENA.HALF_WIDTH - p.podRadius);
        p.pos.z = clamp(p.pos.z, -ARENA.HALF_DEPTH + p.podRadius, ARENA.HALF_DEPTH - p.podRadius);
        if (p.pos.y < ARENA.FLOOR_Y + p.podRadius) {
          p.pos.y = ARENA.FLOOR_Y + p.podRadius;
          p.vel.y = 0;
        }
        if (p.phaseTimer <= 0) {
          p.phase = 'active';
        }
      } else {
        const targetCenter: Vec3 = {
          x: target.pos.x,
          y: p.behavior === 'spider' ? ARENA.FLOOR_Y + p.podRadius : target.pos.y + PHYSICS.ROBO_HEIGHT * 0.5,
          z: target.pos.z
        };
        const toTarget: Vec3 = {
          x: targetCenter.x - p.pos.x,
          y: targetCenter.y - p.pos.y,
          z: targetCenter.z - p.pos.z
        };
        const dist = length3D(toTarget);

        if (p.behavior === 'seeker') {
          const curDir = length3D(p.vel) > SIMULATION.EPSILON ? p.vel : toTarget;
          const nextDir = rotateToward3D(curDir, toTarget, p.turnRateRadPerTick);
          p.vel.x = nextDir.x * p.moveSpeed;
          p.vel.y = nextDir.y * p.moveSpeed;
          p.vel.z = nextDir.z * p.moveSpeed;
          p.pos.x += p.vel.x * dt;
          p.pos.y = clamp(p.pos.y + p.vel.y * dt, ARENA.FLOOR_Y + p.podRadius, ARENA.WALL_HEIGHT - 0.5);
          p.pos.z += p.vel.z * dt;
          p.yaw = Math.atan2(p.vel.x, p.vel.z);

          for (const box of ARENA.OBSTACLES) {
            if (sphereIntersectsBox(p.pos, p.podRadius, box)) {
              // Lift slightly over low cover
              p.pos.y = Math.min(ARENA.WALL_HEIGHT - 0.5, p.pos.y + 0.14);
            }
          }
          if (dist <= p.triggerRadius && target.lifeState !== 'down') {
            detonate = true;
          }
        } else if (p.behavior === 'spider') {
          // Drop to floor and chase horizontally around obstacles
          if (p.pos.y > ARENA.FLOOR_Y + p.podRadius) {
            p.vel.y -= PHYSICS.GRAVITY_FALL * dt;
            p.pos.y = Math.max(ARENA.FLOOR_Y + p.podRadius, p.pos.y + p.vel.y * dt);
          } else {
            p.vel.y = 0;
          }
          const flatCur = normalize3D({ x: p.vel.x, y: 0, z: p.vel.z });
          const flatTgt = normalize3D({ x: toTarget.x, y: 0, z: toTarget.z });
          const nextDir = rotateToward3D(flatCur, flatTgt, p.turnRateRadPerTick);
          p.vel.x = nextDir.x * p.moveSpeed;
          p.vel.z = nextDir.z * p.moveSpeed;
          p.pos.x += p.vel.x * dt;
          p.pos.z += p.vel.z * dt;
          p.yaw = Math.atan2(p.vel.x, p.vel.z);

          for (const box of ARENA.OBSTACLES) {
            if (sphereIntersectsBox(p.pos, p.podRadius, box)) {
              // Slide around obstacle edge
              const pushX = p.pos.x - box.x;
              const pushZ = p.pos.z - box.z;
              const pLen = Math.max(lengthXZ(pushX, pushZ), SIMULATION.EPSILON);
              p.pos.x += (pushX / pLen) * 0.15;
              p.pos.z += (pushZ / pLen) * 0.15;
            }
          }
          if (lengthXZ(toTarget.x, toTarget.z) <= p.triggerRadius && target.pos.y < 1.8 && target.lifeState !== 'down') {
            detonate = true;
          }
        } else if (p.behavior === 'satellite') {
          // Hover slowly and emit homing pulses
          p.vel.x *= 0.92;
          p.vel.y *= 0.92;
          p.vel.z *= 0.92;
          p.pos.x += p.vel.x * dt;
          p.pos.y = clamp(p.pos.y + p.vel.y * dt, 1.4, ARENA.WALL_HEIGHT - 0.8);
          p.pos.z += p.vel.z * dt;
          p.yaw += 0.08;

          p.pulseTimer--;
          if (p.pulseTimer <= 0 && p.pulsesRemaining > 0 && target.lifeState !== 'down') {
            p.pulsesRemaining--;
            p.pulseTimer = p.pulseIntervalFrames;
            const pulseDir = normalize3D(toTarget);
            this.guns.push({
              id: this.nextEntityId++,
              ownerId: p.ownerId,
              pos: { ...p.pos },
              vel: {
                x: pulseDir.x * p.pulseSpeed,
                y: pulseDir.y * p.pulseSpeed,
                z: pulseDir.z * p.pulseSpeed
              },
              speed: p.pulseSpeed,
              radius: 0.22,
              ttl: 56,
              maxTurnRateRadPerTick: 0.045,
              damage: p.damage,
              downPower: p.downPower,
              knockbackSpeed: p.knockbackSpeed,
              knockbackUp: p.knockbackUp,
              instantKnockdown: false,
              color: p.color
            });
          }

          if (dist <= p.triggerRadius && target.lifeState !== 'down') {
            detonate = true;
          }
        }

        p.pos.x = clamp(p.pos.x, -ARENA.HALF_WIDTH + p.podRadius, ARENA.HALF_WIDTH - p.podRadius);
        p.pos.z = clamp(p.pos.z, -ARENA.HALF_DEPTH + p.podRadius, ARENA.HALF_DEPTH - p.podRadius);
      }

      if (detonate) {
        this.spawnBlast({
          ownerId: p.ownerId,
          pos: { ...p.pos },
          radius: p.blastRadius,
          totalFrames: p.blastDurationFrames,
          damage: p.damage,
          downPower: p.downPower,
          knockbackSpeed: p.knockbackSpeed,
          knockbackUp: p.knockbackUp,
          instantKnockdown: false,
          appliesFreeze: false,
          color: p.color
        });
        continue;
      }

      kept.push(p);
    }

    this.pods = kept;
  }

  private spawnBlast(params: {
    ownerId: 0 | 1;
    pos: Vec3;
    radius: number;
    totalFrames: number;
    damage: number;
    downPower: number;
    knockbackSpeed: number;
    knockbackUp: number;
    instantKnockdown: boolean;
    appliesFreeze: boolean;
    color: number;
  }): void {
    this.blasts.push({
      id: this.nextEntityId++,
      ownerId: params.ownerId,
      pos: params.pos,
      radius: params.radius,
      remainingFrames: params.totalFrames,
      totalFrames: params.totalFrames,
      damage: params.damage,
      downPower: params.downPower,
      knockbackSpeed: params.knockbackSpeed,
      knockbackUp: params.knockbackUp,
      instantKnockdown: params.instantKnockdown,
      appliesFreeze: params.appliesFreeze,
      color: params.color,
      hitIds: new Set<number>()
    });
    this.events.cameraShake = Math.max(this.events.cameraShake, CAMERA.SHAKE_BLAST);
    this.events.vfx.push({
      kind: 'blast',
      pos: { ...params.pos },
      color: params.color,
      scale: params.radius
    });
  }

  private stepBlasts(): void {
    const kept: BlastZone[] = [];

    for (const blast of this.blasts) {
      blast.remainingFrames--;
      const target = this.robos[blast.ownerId === 0 ? 1 : 0];

      if (!blast.hitIds.has(target.id) && this.checkProjectileHitRobo(blast.pos, blast.radius, target)) {
        blast.hitIds.add(target.id);
        const dx = target.pos.x - blast.pos.x;
        const dz = target.pos.z - blast.pos.z;
        const len = Math.max(lengthXZ(dx, dz), SIMULATION.EPSILON);
        const nx = dx / len;
        const nz = dz / len;
        this.applyHit(
          target,
          blast.damage,
          blast.downPower,
          nx * blast.knockbackSpeed,
          blast.knockbackUp,
          nz * blast.knockbackSpeed,
          blast.instantKnockdown,
          blast.appliesFreeze
        );
      }

      if (blast.remainingFrames > 0) {
        kept.push(blast);
      }
    }

    this.blasts = kept;
  }

  private stepDashGhosts(): void {
    const kept: DashGhost[] = [];
    for (const ghost of this.dashGhosts) {
      ghost.remainingFrames--;
      if (ghost.remainingFrames > 0) {
        kept.push(ghost);
      }
    }
    this.dashGhosts = kept;
  }

  private checkProjectileHitRobo(pos: Vec3, projRadius: number, robo: RoboState): boolean {
    if (robo.lifeState === 'down' || robo.lifeState === 'rebirth') {
      return false;
    }
    const body = BODIES[robo.loadout.body];
    const roboR = PHYSICS.ROBO_RADIUS * body.hitboxScale;
    const clampedY = clamp(pos.y, robo.pos.y, robo.pos.y + PHYSICS.ROBO_HEIGHT);
    const dx = pos.x - robo.pos.x;
    const dy = pos.y - clampedY;
    const dz = pos.z - robo.pos.z;
    const totalR = projRadius + roboR;
    return dx * dx + dy * dy + dz * dz <= totalR * totalR;
  }

  private applyHit(
    target: RoboState,
    damage: number,
    downPower: number,
    kbX: number,
    kbY: number,
    kbZ: number,
    instantKnockdown: boolean,
    appliesFreeze: boolean
  ): void {
    if (target.lifeState !== 'active') return;

    target.hp = Math.max(0, target.hp - damage);
    target.downGauge += downPower;
    target.ticksSinceHit = 0;
    target.hitFlashFrames = COMBAT.HIT_FLASH_FRAMES;

    if (appliesFreeze) {
      target.freezeFrames = COMBAT.FREEZE_DURATION_FRAMES;
    }

    this.events.vfx.push({
      kind: 'hit',
      pos: {
        x: target.pos.x,
        y: target.pos.y + PHYSICS.ROBO_HEIGHT * 0.55,
        z: target.pos.z
      },
      color: appliesFreeze ? VFX.HIT_FREEZE_COLOR : VFX.HIT_SPARK_COLOR,
      scale: instantKnockdown ? 1.35 : 1.0,
      isFreeze: appliesFreeze
    });

    if (target.hp <= 0 || instantKnockdown || target.downGauge >= target.downThreshold) {
      target.lifeState = 'knockdown';
      target.stateTimer = 0;
      target.downGauge = target.downThreshold;
      target.dashPhase = 'none';
      target.actionKind = 'none';
      target.actionStartup = 0;
      target.actionRecovery = 0;
      target.gunBurstRemaining = 0;
      target.vel.x = kbX;
      target.vel.y = Math.max(kbY, 5.4);
      target.vel.z = kbZ;
      target.grounded = false;
      this.events.cameraShake = Math.max(this.events.cameraShake, CAMERA.SHAKE_KNOCKDOWN);
    } else {
      // Standard hitstun knockback without full knockdown
      target.vel.x = target.vel.x * 0.4 + kbX * 0.65;
      target.vel.z = target.vel.z * 0.4 + kbZ * 0.65;
      if (kbY > 2.5) {
        target.vel.y = Math.max(target.vel.y, kbY * 0.45);
        target.grounded = false;
      }
      this.events.cameraShake = Math.max(this.events.cameraShake, CAMERA.SHAKE_HIT);
    }
  }

  private checkMatchEnd(): void {
    const p1Dead = this.robos[0].hp <= 0;
    const p2Dead = this.robos[1].hp <= 0;

    if (p1Dead && p2Dead) {
      this.winner = 'draw';
      return;
    }
    if (p1Dead) {
      this.winner = 1;
      return;
    }
    if (p2Dead) {
      this.winner = 0;
      return;
    }
    if (this.remainingTicks <= 0) {
      if (this.robos[0].hp > this.robos[1].hp) {
        this.winner = 0;
      } else if (this.robos[1].hp > this.robos[0].hp) {
        this.winner = 1;
      } else {
        this.winner = 'draw';
      }
    }
  }
}
