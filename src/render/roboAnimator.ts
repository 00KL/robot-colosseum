import * as THREE from 'three';
import { ANIMATION, COMBAT } from '../config/physics';
import { BODIES } from '../config/parts';
import { clamp, lengthXZ } from '../sim/math';
import type { RoboState, Vec3 } from '../sim/types';

interface JointRest {
  node: THREE.Object3D;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  baseScale: THREE.Vector3;
}

export interface ArticulatedRig {
  pelvis: JointRest | null;
  torso: JointRest | null;
  head: JointRest | null;
  armL: JointRest | null;
  armR: JointRest | null;
  gunMount: JointRest | null;
  backpack: JointRest | null;
  wingL: JointRest | null;
  wingR: JointRest | null;
  thrusterGlow: JointRest | null;
  legL: JointRest | null;
  legR: JointRest | null;
}

function captureJoint(root: THREE.Object3D, name: string): JointRest | null {
  const node = root.getObjectByName(name);
  if (!node) return null;
  return {
    node,
    basePos: node.position.clone(),
    baseRot: node.rotation.clone(),
    baseScale: node.scale.clone()
  };
}

export function extractArticulatedRig(modelHolder: THREE.Object3D): ArticulatedRig {
  return {
    pelvis: captureJoint(modelHolder, 'pelvis'),
    torso: captureJoint(modelHolder, 'torso'),
    head: captureJoint(modelHolder, 'head'),
    armL: captureJoint(modelHolder, 'arm_l'),
    armR: captureJoint(modelHolder, 'arm_r'),
    gunMount: captureJoint(modelHolder, 'gun_mount'),
    backpack: captureJoint(modelHolder, 'backpack'),
    wingL: captureJoint(modelHolder, 'wing_l'),
    wingR: captureJoint(modelHolder, 'wing_r'),
    thrusterGlow: captureJoint(modelHolder, 'thruster_glow'),
    legL: captureJoint(modelHolder, 'leg_l'),
    legR: captureJoint(modelHolder, 'leg_r')
  };
}

function damp(current: number, target: number, rate: number, dt: number): number {
  const alpha = 1 - Math.exp(-rate * dt);
  return current + (target - current) * alpha;
}

function wrapAngleRad(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Procedural articulated mecha animator.
 * Driven purely by deterministic 60 Hz RoboState without touching simulation physics.
 */
export class RoboAnimator {
  public update(
    rig: ArticulatedRig,
    modelHolder: THREE.Group,
    robo: RoboState,
    opponentPos: Vec3,
    timeSec: number,
    dt: number,
    showcasePulse = 0
  ): void {
    const safeDt = clamp(dt, 0.001, 0.05);
    const body = BODIES[robo.loadout.body];

    // Default target offsets relative to rest poses
    let holderY = 0;
    let holderRotX = 0;
    let holderRotY = 0;
    let holderRotZ = 0;

    let pelvisYOff = 0;
    let pelvisRotX = 0;
    let pelvisRotZ = 0;

    let torsoRotX = 0;
    let torsoRotY = 0;
    let torsoRotZ = 0;

    let headRotY = 0;
    let headRotX = 0;

    let armLRotX: number = ANIMATION.IDLE_ARM_L_PITCH;
    let armLRotZ = 0;
    let armRRotX: number = ANIMATION.IDLE_ARM_R_PITCH;
    let armRRotZ = 0;
    let armRZOff = 0;

    let legLRotX = 0;
    let legLRotZ = 0;
    let legRRotX = 0;
    let legRRotZ = 0;

    let wingOpen = 0;
    let thrusterScale: number = ANIMATION.DASH_THRUSTER_IDLE_SCALE;

    // Decompose horizontal velocity into robo's local forward/right frame
    const sinY = Math.sin(robo.facingYaw);
    const cosY = Math.cos(robo.facingYaw);
    const rightX = cosY;
    const rightZ = -sinY;

    const maxRefSpeed = Math.max(body.moveSpeed, 1);
    const localForward = clamp((robo.vel.x * sinY + robo.vel.z * cosY) / maxRefSpeed, -1.5, 1.5);
    const localRight = clamp((robo.vel.x * rightX + robo.vel.z * rightZ) / maxRefSpeed, -1.5, 1.5);
    const horizSpeed = lengthXZ(robo.vel.x, robo.vel.z);
    const moveFactor = clamp(horizSpeed / maxRefSpeed, 0, 1.2);

    // Subtle head tracking toward opponent (clamped to +-35 deg)
    const toOppX = opponentPos.x - robo.pos.x;
    const toOppZ = opponentPos.z - robo.pos.z;
    if (lengthXZ(toOppX, toOppZ) > 0.01) {
      const desiredYaw = Math.atan2(toOppX, toOppZ);
      headRotY = clamp(
        wrapAngleRad(desiredYaw - robo.facingYaw),
        -ANIMATION.HEAD_TRACK_MAX_RAD,
        ANIMATION.HEAD_TRACK_MAX_RAD
      );
    }

    // 1. Life state poses: knockdown -> down -> rebirth get-up -> active
    if (robo.lifeState === 'knockdown') {
      holderY = ANIMATION.KNOCKDOWN_HOLD_Y;
      holderRotX = -robo.knockdownSpin;
      holderRotZ = robo.knockdownSpin * 0.42;

      armLRotX = -ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      armLRotZ = ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      armRRotX = -ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      armRRotZ = -ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      legLRotX = -0.35;
      legLRotZ = 0.28;
      legRRotX = 0.45;
      legRRotZ = -0.28;
      headRotY = 0;
    } else if (robo.lifeState === 'down') {
      holderY = ANIMATION.DOWN_HOLD_Y;
      holderRotX = -Math.PI * 0.5;
      holderRotZ = 0;

      armLRotX = 0.2;
      armLRotZ = 0.35;
      armRRotX = 0.2;
      armRRotZ = -0.35;
      legLRotX = 0.1;
      legRRotX = 0.1;
      headRotY = 0;
    } else {
      // Check Rebirth get-up progression during the first REBIRTH_GETUP_FRAMES
      let getupT = 1;
      if (robo.lifeState === 'rebirth') {
        const elapsed = COMBAT.REBIRTH_INVULN_FRAMES - robo.stateTimer;
        if (elapsed < ANIMATION.REBIRTH_GETUP_FRAMES) {
          const raw = clamp(elapsed / ANIMATION.REBIRTH_GETUP_FRAMES, 0, 1);
          // Smoothstep ease-out
          getupT = raw * raw * (3 - 2 * raw);
        }
      }

      if (robo.dashPhase === 'active' || robo.dashPhase === 'startup') {
        // Air Dash aerodynamic stance
        const dashFwd = robo.dashDirX * sinY + robo.dashDirZ * cosY;
        const dashRight = robo.dashDirX * rightX + robo.dashDirZ * rightZ;
        const activeScale = robo.dashPhase === 'active' ? 1.0 : 0.45;

        pelvisRotX = dashFwd * ANIMATION.DASH_LEAN_X_RAD * activeScale;
        pelvisRotZ = -dashRight * ANIMATION.DASH_LEAN_Z_RAD * activeScale;
        torsoRotX = 0.16 * activeScale;
        legLRotX = ANIMATION.DASH_LEG_TRAIL_RAD * activeScale;
        legRRotX = (ANIMATION.DASH_LEG_TRAIL_RAD * 0.78) * activeScale;
        armLRotX = ANIMATION.DASH_ARM_L_SWEEP_RAD * activeScale;
        wingOpen = ANIMATION.DASH_WING_OPEN_RAD * activeScale;

        if (robo.dashPhase === 'active') {
          const pulse = 0.5 + 0.5 * Math.sin(timeSec * ANIMATION.DASH_THRUSTER_PULSE_SPEED);
          thrusterScale =
            ANIMATION.DASH_THRUSTER_MIN_SCALE +
            pulse * (ANIMATION.DASH_THRUSTER_MAX_SCALE - ANIMATION.DASH_THRUSTER_MIN_SCALE);
        } else {
          thrusterScale = ANIMATION.DASH_THRUSTER_MIN_SCALE;
        }
      } else if (!robo.grounded) {
        // Airborne: ascending vs descending
        if (robo.vel.y > 0.5) {
          legLRotX = ANIMATION.JUMP_LEG_L_TUCK_RAD;
          legRRotX = ANIMATION.JUMP_LEG_R_TUCK_RAD;
          armLRotX = ANIMATION.JUMP_ARM_L_BACK_RAD;
          torsoRotX = ANIMATION.JUMP_TORSO_PITCH_RAD;
          wingOpen = 0.18;
          thrusterScale = 1.2;
        } else {
          legLRotX = ANIMATION.FALL_LEG_EXTEND_RAD;
          legRRotX = -ANIMATION.FALL_LEG_EXTEND_RAD * 0.45;
          armLRotX = ANIMATION.FALL_ARM_L_RAISE_RAD;
          torsoRotX = 0.08;
          wingOpen = 0.1;
          thrusterScale = 0.9;
        }
        pelvisRotZ = -clamp(localRight, -1, 1) * ANIMATION.STRAFE_PELVIS_ROLL_RAD;
      } else {
        // Grounded: idle breathing + directional run / strafe
        const breath = Math.sin(timeSec * ANIMATION.IDLE_BREATH_SPEED);
        pelvisYOff += breath * ANIMATION.IDLE_BREATH_AMP;
        torsoRotX += breath * 0.02;

        if (moveFactor > 0.08) {
          const stride = Math.sin(robo.moveCycle);
          const absStride = Math.abs(stride);
          const fwdSign = localForward >= -0.15 ? 1 : -1;
          const strideAmp = clamp(moveFactor, 0, 1.15);

          pelvisYOff += absStride * ANIMATION.RUN_BOB_AMP * strideAmp;
          legLRotX = stride * ANIMATION.RUN_LEG_SWING_RAD * strideAmp * fwdSign;
          legRRotX = -stride * ANIMATION.RUN_LEG_SWING_RAD * strideAmp * fwdSign;

          armLRotX = ANIMATION.IDLE_ARM_L_PITCH - stride * ANIMATION.RUN_ARM_L_SWING_RAD * strideAmp * fwdSign;
          torsoRotY += stride * ANIMATION.RUN_TORSO_TWIST_RAD * strideAmp;
          torsoRotX += clamp(localForward, -1, 1) * 0.14;

          // Strafe tilt and lateral stance opening
          const strafeClamp = clamp(localRight, -1, 1);
          pelvisRotZ = -strafeClamp * ANIMATION.STRAFE_PELVIS_ROLL_RAD;
          torsoRotZ = -strafeClamp * ANIMATION.STRAFE_TORSO_ROLL_RAD;
          const spread = Math.abs(strafeClamp) * ANIMATION.STRAFE_LEG_SPREAD_RAD;
          legLRotZ = spread;
          legRRotZ = -spread;
        }

        // Landing compression spring
        if (robo.landingLagFrames > 0) {
          const landFactor = clamp(robo.landingLagFrames / 4, 0, 1);
          pelvisYOff -= ANIMATION.LAND_SQUASH_Y * landFactor;
          torsoRotX += ANIMATION.LAND_TORSO_PITCH_RAD * landFactor;
          legLRotX += ANIMATION.LAND_LEG_BEND_RAD * landFactor;
          legRRotX += ANIMATION.LAND_LEG_BEND_RAD * landFactor;
        }
      }

      // Weapon animations: Gun recoil + Bomb/Pod launch pose
      if (robo.recoilAmount > 0.01) {
        armRRotX += ANIMATION.GUN_RECOIL_ARM_PITCH_RAD * robo.recoilAmount;
        armRZOff -= ANIMATION.GUN_RECOIL_ARM_Z * robo.recoilAmount;
        torsoRotY += ANIMATION.GUN_RECOIL_TORSO_TWIST_RAD * robo.recoilAmount;
      }

      if (
        (robo.actionKind === 'bomb' || robo.actionKind === 'pod') &&
        (robo.actionStartup > 0 || robo.actionRecovery > 4)
      ) {
        armLRotX = ANIMATION.THROW_ARM_L_PITCH_RAD;
        armLRotZ = 0.24;
        torsoRotX += ANIMATION.THROW_TORSO_PITCH_RAD;
      }

      // Optional garage swap showcase pose pulse
      if (showcasePulse > 0.001) {
        armRRotX += ANIMATION.SHOWCASE_POSE_ARM_RAD * showcasePulse;
        wingOpen += ANIMATION.SHOWCASE_POSE_WING_RAD * showcasePulse;
        thrusterScale += 0.9 * showcasePulse;
        pelvisYOff += 0.04 * showcasePulse;
      }

      // Blend from prone get-up pose into active combat stance during early Rebirth
      if (getupT < 1) {
        const inv = 1 - getupT;
        holderY = ANIMATION.DOWN_HOLD_Y * inv;
        holderRotX = -Math.PI * 0.5 * inv;
        torsoRotX = torsoRotX * getupT + 0.35 * inv;
        legLRotX = legLRotX * getupT - 0.3 * inv;
        legRRotX = legRRotX * getupT + 0.15 * inv;
      }
    }

    // Apply smoothed damping to modelHolder and every articulated joint
    const rate = robo.lifeState === 'knockdown' ? ANIMATION.DAMP_FAST_RATE : ANIMATION.DAMP_RATE;

    modelHolder.position.y = damp(modelHolder.position.y, holderY, rate, safeDt);
    modelHolder.rotation.x = damp(modelHolder.rotation.x, holderRotX, rate, safeDt);
    modelHolder.rotation.y = damp(modelHolder.rotation.y, holderRotY, rate, safeDt);
    modelHolder.rotation.z = damp(modelHolder.rotation.z, holderRotZ, rate, safeDt);

    if (rig.pelvis) {
      const n = rig.pelvis.node;
      n.position.y = damp(n.position.y, rig.pelvis.basePos.y + pelvisYOff, rate, safeDt);
      n.rotation.x = damp(n.rotation.x, rig.pelvis.baseRot.x + pelvisRotX, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.pelvis.baseRot.z + pelvisRotZ, rate, safeDt);
    }

    if (rig.torso) {
      const n = rig.torso.node;
      n.rotation.x = damp(n.rotation.x, rig.torso.baseRot.x + torsoRotX, rate, safeDt);
      n.rotation.y = damp(n.rotation.y, rig.torso.baseRot.y + torsoRotY, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.torso.baseRot.z + torsoRotZ, rate, safeDt);
    }

    if (rig.head) {
      const n = rig.head.node;
      n.rotation.x = damp(n.rotation.x, rig.head.baseRot.x + headRotX, rate, safeDt);
      n.rotation.y = damp(n.rotation.y, rig.head.baseRot.y + headRotY, rate, safeDt);
    }

    if (rig.armL) {
      const n = rig.armL.node;
      n.rotation.x = damp(n.rotation.x, rig.armL.baseRot.x + armLRotX, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.armL.baseRot.z + armLRotZ, rate, safeDt);
    }

    if (rig.armR) {
      const n = rig.armR.node;
      n.rotation.x = damp(n.rotation.x, rig.armR.baseRot.x + armRRotX, ANIMATION.DAMP_FAST_RATE, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.armR.baseRot.z + armRRotZ, rate, safeDt);
      n.position.z = damp(n.position.z, rig.armR.basePos.z + armRZOff, ANIMATION.DAMP_FAST_RATE, safeDt);
    }

    if (rig.legL) {
      const n = rig.legL.node;
      n.rotation.x = damp(n.rotation.x, rig.legL.baseRot.x + legLRotX, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.legL.baseRot.z + legLRotZ, rate, safeDt);
    }

    if (rig.legR) {
      const n = rig.legR.node;
      n.rotation.x = damp(n.rotation.x, rig.legR.baseRot.x + legRRotX, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.legR.baseRot.z + legRRotZ, rate, safeDt);
    }

    if (rig.wingL) {
      const n = rig.wingL.node;
      n.rotation.y = damp(n.rotation.y, rig.wingL.baseRot.y - wingOpen, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.wingL.baseRot.z + wingOpen * 0.6, rate, safeDt);
    }

    if (rig.wingR) {
      const n = rig.wingR.node;
      n.rotation.y = damp(n.rotation.y, rig.wingR.baseRot.y + wingOpen, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.wingR.baseRot.z - wingOpen * 0.6, rate, safeDt);
    }

    if (rig.thrusterGlow) {
      const n = rig.thrusterGlow.node;
      const sx = damp(n.scale.x, rig.thrusterGlow.baseScale.x * thrusterScale, ANIMATION.DAMP_FAST_RATE, safeDt);
      const sy = damp(n.scale.y, rig.thrusterGlow.baseScale.y * thrusterScale, ANIMATION.DAMP_FAST_RATE, safeDt);
      const sz = damp(n.scale.z, rig.thrusterGlow.baseScale.z * (thrusterScale * 1.25), ANIMATION.DAMP_FAST_RATE, safeDt);
      n.scale.set(sx, sy, sz);
    }
  }
}
