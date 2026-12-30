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
  skirtFL: JointRest | null;
  skirtFR: JointRest | null;
  torso: JointRest | null;
  head: JointRest | null;
  armL: JointRest | null;
  forearmL: JointRest | null;
  armR: JointRest | null;
  forearmR: JointRest | null;
  gunMount: JointRest | null;
  backpack: JointRest | null;
  wingL: JointRest | null;
  wingR: JointRest | null;
  thrusterGlow: JointRest | null;
  legL: JointRest | null;
  kneeL: JointRest | null;
  legR: JointRest | null;
  kneeR: JointRest | null;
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
    skirtFL: captureJoint(modelHolder, 'skirt_fl'),
    skirtFR: captureJoint(modelHolder, 'skirt_fr'),
    torso: captureJoint(modelHolder, 'torso'),
    head: captureJoint(modelHolder, 'head'),
    armL: captureJoint(modelHolder, 'arm_l'),
    forearmL: captureJoint(modelHolder, 'forearm_l'),
    armR: captureJoint(modelHolder, 'arm_r'),
    forearmR: captureJoint(modelHolder, 'forearm_r'),
    gunMount: captureJoint(modelHolder, 'gun_mount'),
    backpack: captureJoint(modelHolder, 'backpack'),
    wingL: captureJoint(modelHolder, 'wing_l'),
    wingR: captureJoint(modelHolder, 'wing_r'),
    thrusterGlow: captureJoint(modelHolder, 'thruster_glow'),
    legL: captureJoint(modelHolder, 'leg_l'),
    kneeL: captureJoint(modelHolder, 'knee_l'),
    legR: captureJoint(modelHolder, 'leg_r'),
    kneeR: captureJoint(modelHolder, 'knee_r')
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
 * Articulated procedural Mobile Frame animator with hip, knee, waist-skirt,
 * shoulder, and elbow sub-joints for fluid natural walking, jumping, and dynamic firing.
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

    let holderY = 0;
    let holderRotX = 0;
    let holderRotY = 0;
    let holderRotZ = 0;

    let pelvisYOff = 0;
    let pelvisRotX = 0;
    let pelvisRotY = 0;
    let pelvisRotZ = 0;

    let torsoRotX = 0;
    let torsoRotY = 0;
    let torsoRotZ = 0;

    let headRotY = 0;
    let headRotX = 0;

    let armLRotX: number = ANIMATION.IDLE_ARM_L_PITCH;
    let armLRotZ = 0;
    let forearmLRotX = -0.18;

    let armRRotX: number = ANIMATION.IDLE_ARM_R_PITCH;
    let armRRotZ = 0;
    let armRZOff = 0;
    let forearmRRotX = -0.12;

    let legLRotX = 0;
    let legLRotZ = 0;
    let kneeLRotX = 0.08;

    let legRRotX = 0;
    let legRRotZ = 0;
    let kneeRRotX = 0.08;

    let skirtFLRotX = 0;
    let skirtFRRotX = 0;

    let wingOpen = 0;
    let thrusterScale: number = ANIMATION.DASH_THRUSTER_IDLE_SCALE;

    const sinY = Math.sin(robo.facingYaw);
    const cosY = Math.cos(robo.facingYaw);
    const rightX = cosY;
    const rightZ = -sinY;

    const maxRefSpeed = Math.max(body.moveSpeed, 1);
    const localForward = clamp((robo.vel.x * sinY + robo.vel.z * cosY) / maxRefSpeed, -1.5, 1.5);
    const localRight = clamp((robo.vel.x * rightX + robo.vel.z * rightZ) / maxRefSpeed, -1.5, 1.5);
    const horizSpeed = lengthXZ(robo.vel.x, robo.vel.z);
    const moveFactor = clamp(horizSpeed / maxRefSpeed, 0, 1.25);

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

    if (robo.lifeState === 'knockdown') {
      holderY = ANIMATION.KNOCKDOWN_HOLD_Y;
      holderRotX = -robo.knockdownSpin;
      holderRotZ = robo.knockdownSpin * 0.42;

      armLRotX = -ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      armLRotZ = ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      forearmLRotX = -0.35;
      armRRotX = -ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      armRRotZ = -ANIMATION.KNOCKDOWN_LIMB_SPREAD_RAD;
      forearmRRotX = -0.35;
      legLRotX = -0.4;
      legLRotZ = 0.28;
      kneeLRotX = 0.72;
      legRRotX = 0.45;
      legRRotZ = -0.28;
      kneeRRotX = 0.45;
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
      kneeLRotX = 0.15;
      kneeRRotX = 0.15;
      headRotY = 0;
    } else {
      let getupT = 1;
      if (robo.lifeState === 'rebirth') {
        const elapsed = COMBAT.REBIRTH_INVULN_FRAMES - robo.stateTimer;
        if (elapsed < ANIMATION.REBIRTH_GETUP_FRAMES) {
          const raw = clamp(elapsed / ANIMATION.REBIRTH_GETUP_FRAMES, 0, 1);
          getupT = raw * raw * (3 - 2 * raw);
        }
      }

      if (robo.dashPhase === 'active' || robo.dashPhase === 'startup') {
        const dashFwd = robo.dashDirX * sinY + robo.dashDirZ * cosY;
        const dashRight = robo.dashDirX * rightX + robo.dashDirZ * rightZ;
        const activeScale = robo.dashPhase === 'active' ? 1.0 : 0.45;

        pelvisRotX = dashFwd * ANIMATION.DASH_LEAN_X_RAD * activeScale;
        pelvisRotZ = -dashRight * ANIMATION.DASH_LEAN_Z_RAD * activeScale;
        torsoRotX = 0.18 * activeScale;
        legLRotX = ANIMATION.DASH_LEG_TRAIL_RAD * activeScale;
        legRRotX = ANIMATION.DASH_LEG_TRAIL_RAD * 0.74 * activeScale;
        kneeLRotX = ANIMATION.DASH_KNEE_TRAIL_RAD * activeScale;
        kneeRRotX = ANIMATION.DASH_KNEE_TRAIL_RAD * 1.25 * activeScale;
        armLRotX = ANIMATION.DASH_ARM_L_SWEEP_RAD * activeScale;
        forearmLRotX = -0.45 * activeScale;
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
        if (robo.vel.y > 0.5) {
          legLRotX = ANIMATION.JUMP_LEG_L_TUCK_RAD;
          legRRotX = ANIMATION.JUMP_LEG_R_TUCK_RAD;
          kneeLRotX = ANIMATION.JUMP_KNEE_L_BEND_RAD;
          kneeRRotX = ANIMATION.JUMP_KNEE_R_BEND_RAD;
          armLRotX = ANIMATION.JUMP_ARM_L_BACK_RAD;
          forearmLRotX = -0.5;
          torsoRotX = ANIMATION.JUMP_TORSO_PITCH_RAD;
          wingOpen = 0.22;
          thrusterScale = 1.3;
        } else {
          legLRotX = ANIMATION.FALL_LEG_EXTEND_RAD;
          legRRotX = -ANIMATION.FALL_LEG_EXTEND_RAD * 0.55;
          kneeLRotX = ANIMATION.FALL_KNEE_BEND_RAD;
          kneeRRotX = ANIMATION.FALL_KNEE_BEND_RAD * 1.5;
          armLRotX = ANIMATION.FALL_ARM_L_RAISE_RAD;
          forearmLRotX = -0.3;
          torsoRotX = 0.1;
          wingOpen = 0.12;
          thrusterScale = 0.95;
        }
        pelvisRotZ = -clamp(localRight, -1, 1) * ANIMATION.STRAFE_PELVIS_ROLL_RAD;
      } else {
        // Grounded: lively idle combat breathing + fluid articulated walking/running
        const breath = Math.sin(timeSec * ANIMATION.IDLE_BREATH_SPEED);
        pelvisYOff += breath * ANIMATION.IDLE_BREATH_AMP;
        torsoRotX += breath * 0.025;
        armLRotX += breath * 0.04;
        forearmLRotX += breath * 0.03;

        if (moveFactor > 0.06) {
          const stride = Math.sin(robo.moveCycle);
          const cosStride = Math.cos(robo.moveCycle);
          const absStride = Math.abs(stride);
          const fwdSign = localForward >= -0.15 ? 1 : -1;
          const strideAmp = clamp(moveFactor, 0, 1.18);

          // Organic vertical bounce & pelvis sway
          pelvisYOff += absStride * ANIMATION.RUN_BOB_AMP * strideAmp;
          pelvisRotY = -stride * 0.1 * strideAmp * fwdSign;

          // Hip swing + realistic knee bend during leg swing phase
          legLRotX = stride * ANIMATION.RUN_LEG_SWING_RAD * strideAmp * fwdSign;
          legRRotX = -stride * ANIMATION.RUN_LEG_SWING_RAD * strideAmp * fwdSign;

          const kneeBendL = Math.max(0, -cosStride * fwdSign) * ANIMATION.RUN_KNEE_BEND_RAD * strideAmp;
          const kneeBendR = Math.max(0, cosStride * fwdSign) * ANIMATION.RUN_KNEE_BEND_RAD * strideAmp;
          kneeLRotX = 0.12 + kneeBendL;
          kneeRRotX = 0.12 + kneeBendR;

          // Counter-swinging left arm with athletic elbow bend
          armLRotX =
            ANIMATION.IDLE_ARM_L_PITCH -
            stride * ANIMATION.RUN_ARM_L_SWING_RAD * strideAmp * fwdSign;
          forearmLRotX =
            ANIMATION.RUN_ELBOW_L_BEND_RAD * (0.55 + 0.45 * Math.max(0, -stride * fwdSign)) * strideAmp;

          // Natural torso twist, forward lean, and subtle shoulder roll
          torsoRotY += stride * ANIMATION.RUN_TORSO_TWIST_RAD * strideAmp;
          torsoRotX += clamp(localForward, -1, 1) * 0.18;
          torsoRotZ += stride * ANIMATION.RUN_TORSO_ROLL_RAD * strideAmp;

          // Strafe lean & wide tactical footwork
          const strafeClamp = clamp(localRight, -1, 1);
          pelvisRotZ = -strafeClamp * ANIMATION.STRAFE_PELVIS_ROLL_RAD;
          torsoRotZ -= strafeClamp * ANIMATION.STRAFE_TORSO_ROLL_RAD;
          const spread = Math.abs(strafeClamp) * ANIMATION.STRAFE_LEG_SPREAD_RAD;
          legLRotZ = spread;
          legRRotZ = -spread;
        }

        // Elastic knee-bend landing compression
        if (robo.landingLagFrames > 0) {
          const landFactor = clamp(robo.landingLagFrames / 4, 0, 1);
          pelvisYOff -= ANIMATION.LAND_SQUASH_Y * landFactor;
          torsoRotX += ANIMATION.LAND_TORSO_PITCH_RAD * landFactor;
          legLRotX += ANIMATION.LAND_LEG_BEND_RAD * landFactor;
          legRRotX += ANIMATION.LAND_LEG_BEND_RAD * landFactor;
          kneeLRotX += ANIMATION.LAND_KNEE_BEND_RAD * landFactor;
          kneeRRotX += ANIMATION.LAND_KNEE_BEND_RAD * landFactor;
        }
      }

      // Dynamic expressive firing stance + articulated shoulder/elbow kickback!
      const isFiringGun =
        robo.actionKind === 'gun' || robo.gunBurstRemaining > 0 || robo.recoilAmount > 0.04;
      if (isFiringGun) {
        const aimWeight = robo.actionKind === 'gun' || robo.gunBurstRemaining > 0 ? 1.0 : robo.recoilAmount;
        armRRotX += ANIMATION.GUN_AIM_ARM_R_PITCH_RAD * aimWeight;
        forearmRRotX += ANIMATION.GUN_AIM_ELBOW_R_PITCH_RAD * aimWeight;
        torsoRotY += ANIMATION.GUN_AIM_TORSO_TWIST_RAD * aimWeight;
        torsoRotX -= 0.06 * aimWeight;
        // Left buckler arm lifts into protective firing stance
        armLRotX = armLRotX * (1 - aimWeight * 0.5) + ANIMATION.GUN_AIM_GUARD_ARM_L_RAD * aimWeight * 0.5;
        forearmLRotX -= 0.25 * aimWeight;
        headRotY *= 0.4;
        headRotX = -0.05 * aimWeight;
      }

      if (robo.recoilAmount > 0.01) {
        armRRotX += ANIMATION.GUN_RECOIL_ARM_PITCH_RAD * robo.recoilAmount;
        forearmRRotX += ANIMATION.GUN_RECOIL_ELBOW_R_PITCH_RAD * robo.recoilAmount;
        armRZOff -= ANIMATION.GUN_RECOIL_ARM_Z * robo.recoilAmount;
        torsoRotY += ANIMATION.GUN_RECOIL_TORSO_TWIST_RAD * robo.recoilAmount;
        torsoRotX -= 0.08 * robo.recoilAmount;
        pelvisYOff -= 0.025 * robo.recoilAmount;
      }

      // Full-body throw animation for Bombs and Pods
      if (
        (robo.actionKind === 'bomb' || robo.actionKind === 'pod') &&
        (robo.actionStartup > 0 || robo.actionRecovery > 3)
      ) {
        armLRotX = ANIMATION.THROW_ARM_L_PITCH_RAD;
        armLRotZ = 0.28;
        forearmLRotX = ANIMATION.THROW_ELBOW_L_PITCH_RAD;
        torsoRotX += ANIMATION.THROW_TORSO_PITCH_RAD;
        torsoRotY += ANIMATION.THROW_TORSO_TWIST_RAD;
      }

      // Front waist skirts lift automatically whenever thigh raises forward (prevents clipping!)
      skirtFLRotX = Math.min(0, legLRotX) * 0.65;
      skirtFRRotX = Math.min(0, legRRotX) * 0.65;

      // Garage part-swap showcase pose
      if (showcasePulse > 0.001) {
        armRRotX += ANIMATION.SHOWCASE_POSE_ARM_RAD * showcasePulse;
        forearmRRotX -= 0.28 * showcasePulse;
        wingOpen += ANIMATION.SHOWCASE_POSE_WING_RAD * showcasePulse;
        thrusterScale += 1.0 * showcasePulse;
        pelvisYOff += 0.04 * showcasePulse;
      }

      if (getupT < 1) {
        const inv = 1 - getupT;
        holderY = ANIMATION.DOWN_HOLD_Y * inv;
        holderRotX = -Math.PI * 0.5 * inv;
        torsoRotX = torsoRotX * getupT + 0.35 * inv;
        legLRotX = legLRotX * getupT - 0.35 * inv;
        legRRotX = legRRotX * getupT + 0.15 * inv;
        kneeLRotX = kneeLRotX * getupT + 0.65 * inv;
      }
    }

    const rate = robo.lifeState === 'knockdown' ? ANIMATION.DAMP_FAST_RATE : ANIMATION.DAMP_RATE;

    modelHolder.position.y = damp(modelHolder.position.y, holderY, rate, safeDt);
    modelHolder.rotation.x = damp(modelHolder.rotation.x, holderRotX, rate, safeDt);
    modelHolder.rotation.y = damp(modelHolder.rotation.y, holderRotY, rate, safeDt);
    modelHolder.rotation.z = damp(modelHolder.rotation.z, holderRotZ, rate, safeDt);

    if (rig.pelvis) {
      const n = rig.pelvis.node;
      n.position.y = damp(n.position.y, rig.pelvis.basePos.y + pelvisYOff, rate, safeDt);
      n.rotation.x = damp(n.rotation.x, rig.pelvis.baseRot.x + pelvisRotX, rate, safeDt);
      n.rotation.y = damp(n.rotation.y, rig.pelvis.baseRot.y + pelvisRotY, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.pelvis.baseRot.z + pelvisRotZ, rate, safeDt);
    }

    if (rig.skirtFL) {
      rig.skirtFL.node.rotation.x = damp(
        rig.skirtFL.node.rotation.x,
        rig.skirtFL.baseRot.x + skirtFLRotX,
        rate,
        safeDt
      );
    }
    if (rig.skirtFR) {
      rig.skirtFR.node.rotation.x = damp(
        rig.skirtFR.node.rotation.x,
        rig.skirtFR.baseRot.x + skirtFRRotX,
        rate,
        safeDt
      );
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
    if (rig.forearmL) {
      const n = rig.forearmL.node;
      n.rotation.x = damp(n.rotation.x, rig.forearmL.baseRot.x + forearmLRotX, rate, safeDt);
    }

    if (rig.armR) {
      const n = rig.armR.node;
      n.rotation.x = damp(n.rotation.x, rig.armR.baseRot.x + armRRotX, ANIMATION.DAMP_FAST_RATE, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.armR.baseRot.z + armRRotZ, rate, safeDt);
      n.position.z = damp(n.position.z, rig.armR.basePos.z + armRZOff, ANIMATION.DAMP_FAST_RATE, safeDt);
    }
    if (rig.forearmR) {
      const n = rig.forearmR.node;
      n.rotation.x = damp(
        n.rotation.x,
        rig.forearmR.baseRot.x + forearmRRotX,
        ANIMATION.DAMP_FAST_RATE,
        safeDt
      );
    }

    if (rig.legL) {
      const n = rig.legL.node;
      n.rotation.x = damp(n.rotation.x, rig.legL.baseRot.x + legLRotX, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.legL.baseRot.z + legLRotZ, rate, safeDt);
    }
    if (rig.kneeL) {
      const n = rig.kneeL.node;
      n.rotation.x = damp(n.rotation.x, rig.kneeL.baseRot.x + kneeLRotX, rate, safeDt);
    }

    if (rig.legR) {
      const n = rig.legR.node;
      n.rotation.x = damp(n.rotation.x, rig.legR.baseRot.x + legRRotX, rate, safeDt);
      n.rotation.z = damp(n.rotation.z, rig.legR.baseRot.z + legRRotZ, rate, safeDt);
    }
    if (rig.kneeR) {
      const n = rig.kneeR.node;
      n.rotation.x = damp(n.rotation.x, rig.kneeR.baseRot.x + kneeRRotX, rate, safeDt);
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
      const sz = damp(n.scale.z, rig.thrusterGlow.baseScale.z * (thrusterScale * 1.3), ANIMATION.DAMP_FAST_RATE, safeDt);
      n.scale.set(sx, sy, sz);
    }
  }
}
