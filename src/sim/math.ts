import { ARENA, PHYSICS, SIMULATION, type ObstacleBox } from '../config/physics';
import type { Vec3 } from './types';

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function lengthXZ(x: number, z: number): number {
  return Math.hypot(x, z);
}

export function length3D(v: Vec3): number {
  return Math.hypot(v.x, v.y, v.z);
}

export function normalize3D(v: Vec3): Vec3 {
  const len = length3D(v);
  if (len <= SIMULATION.EPSILON) {
    return { x: 0, y: 0, z: 1 };
  }
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

/**
 * Rotates unit vector `current` toward unit vector `target` by at most `maxAngleRad`.
 * Used for GXCE01-style angular-rate-limited homing on Guns and Pods.
 */
export function rotateToward3D(current: Vec3, target: Vec3, maxAngleRad: number): Vec3 {
  const cur = normalize3D(current);
  const tgt = normalize3D(target);
  const dot = clamp(cur.x * tgt.x + cur.y * tgt.y + cur.z * tgt.z, -1, 1);
  const angle = Math.acos(dot);

  if (angle <= SIMULATION.EPSILON || maxAngleRad <= 0) {
    return cur;
  }
  if (angle <= maxAngleRad) {
    return tgt;
  }

  const t = maxAngleRad / angle;
  const sinAngle = Math.sin(angle);
  if (sinAngle <= SIMULATION.EPSILON) {
    return cur;
  }
  const w0 = Math.sin((1 - t) * angle) / sinAngle;
  const w1 = Math.sin(t * angle) / sinAngle;

  return normalize3D({
    x: cur.x * w0 + tgt.x * w1,
    y: cur.y * w0 + tgt.y * w1,
    z: cur.z * w0 + tgt.z * w1
  });
}

export function sphereIntersectsBox(center: Vec3, radius: number, box: ObstacleBox): boolean {
  const halfW = box.width * 0.5;
  const halfD = box.depth * 0.5;
  const cx = clamp(center.x, box.x - halfW, box.x + halfW);
  const cy = clamp(center.y, ARENA.FLOOR_Y, box.height);
  const cz = clamp(center.z, box.z - halfD, box.z + halfD);

  const dx = center.x - cx;
  const dy = center.y - cy;
  const dz = center.z - cz;
  return dx * dx + dy * dy + dz * dz <= radius * radius;
}

export function isOutsideArenaWalls(pos: Vec3, radius: number): boolean {
  return (
    pos.x - radius < -ARENA.HALF_WIDTH ||
    pos.x + radius > ARENA.HALF_WIDTH ||
    pos.z - radius < -ARENA.HALF_DEPTH ||
    pos.z + radius > ARENA.HALF_DEPTH ||
    pos.y + radius > ARENA.WALL_HEIGHT
  );
}

/**
 * Resolves a robo cylinder against arena walls and low obstacles.
 * Supports landing cleanly on top of obstacles as well as sliding along their sides.
 */
export function resolveRoboWorldCollision(
  pos: Vec3,
  vel: Vec3,
  prevY: number,
  radius: number,
  obstacles: readonly ObstacleBox[] = ARENA.OBSTACLES
): { grounded: boolean; onObstacle: boolean; hitWall: boolean } {
  let grounded = false;
  let onObstacle = false;
  let hitWall = false;

  // Solid walls
  const minX = -ARENA.HALF_WIDTH + radius;
  const maxX = ARENA.HALF_WIDTH - radius;
  const minZ = -ARENA.HALF_DEPTH + radius;
  const maxZ = ARENA.HALF_DEPTH - radius;

  if (pos.x < minX) {
    pos.x = minX;
    if (vel.x < 0) vel.x = 0;
    hitWall = true;
  } else if (pos.x > maxX) {
    pos.x = maxX;
    if (vel.x > 0) vel.x = 0;
    hitWall = true;
  }

  if (pos.z < minZ) {
    pos.z = minZ;
    if (vel.z < 0) vel.z = 0;
    hitWall = true;
  } else if (pos.z > maxZ) {
    pos.z = maxZ;
    if (vel.z > 0) vel.z = 0;
    hitWall = true;
  }

  // Ceiling clamp
  const maxY = ARENA.WALL_HEIGHT - PHYSICS.ROBO_HEIGHT;
  if (pos.y > maxY) {
    pos.y = maxY;
    if (vel.y > 0) vel.y = 0;
  }

  // Obstacles (solid boxes that can be jumped onto or over)
  for (const box of obstacles) {
    const halfW = box.width * 0.5;
    const halfD = box.depth * 0.5;
    const closestX = clamp(pos.x, box.x - halfW, box.x + halfW);
    const closestZ = clamp(pos.z, box.z - halfD, box.z + halfD);
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    const distSq = dx * dx + dz * dz;

    if (distSq >= radius * radius) {
      continue;
    }

    // Can land on top of obstacle if descending from above its top surface
    if (
      prevY >= box.height - PHYSICS.STEP_UP_TOLERANCE &&
      pos.y <= box.height + PHYSICS.GROUND_SNAP_EPSILON &&
      vel.y <= 0
    ) {
      pos.y = box.height;
      vel.y = 0;
      grounded = true;
      onObstacle = true;
      continue;
    }

    // Only collide horizontally if robo body overlaps the obstacle vertically
    if (pos.y < box.height - PHYSICS.GROUND_SNAP_EPSILON) {
      const dist = Math.sqrt(distSq);
      if (dist > SIMULATION.EPSILON) {
        const push = radius - dist;
        const nx = dx / dist;
        const nz = dz / dist;
        pos.x += nx * push;
        pos.z += nz * push;
        const vn = vel.x * nx + vel.z * nz;
        if (vn < 0) {
          vel.x -= vn * nx;
          vel.z -= vn * nz;
        }
      } else {
        // Center inside box XZ: push out via shortest axis
        const penLeft = Math.abs(pos.x - (box.x - halfW));
        const penRight = Math.abs(box.x + halfW - pos.x);
        const penTop = Math.abs(pos.z - (box.z - halfD));
        const penBottom = Math.abs(box.z + halfD - pos.z);
        const minPen = Math.min(penLeft, penRight, penTop, penBottom);
        if (minPen === penLeft) {
          pos.x = box.x - halfW - radius;
          if (vel.x > 0) vel.x = 0;
        } else if (minPen === penRight) {
          pos.x = box.x + halfW + radius;
          if (vel.x < 0) vel.x = 0;
        } else if (minPen === penTop) {
          pos.z = box.z - halfD - radius;
          if (vel.z > 0) vel.z = 0;
        } else {
          pos.z = box.z + halfD + radius;
          if (vel.z < 0) vel.z = 0;
        }
      }
      hitWall = true;
    }
  }

  // Floor collision
  if (pos.y <= ARENA.FLOOR_Y + PHYSICS.GROUND_SNAP_EPSILON && vel.y <= 0) {
    pos.y = ARENA.FLOOR_Y;
    vel.y = 0;
    grounded = true;
  }

  return { grounded, onObstacle, hitWall };
}

export function pointNearObstacleXZ(
  x: number,
  z: number,
  margin: number,
  obstacles: readonly ObstacleBox[] = ARENA.OBSTACLES
): ObstacleBox | null {
  for (const box of obstacles) {
    const halfW = box.width * 0.5 + margin;
    const halfD = box.depth * 0.5 + margin;
    if (Math.abs(x - box.x) <= halfW && Math.abs(z - box.z) <= halfD) {
      return box;
    }
  }
  return null;
}

export function segmentBlockedByObstacleXZ(
  ax: number,
  az: number,
  bx: number,
  bz: number,
  obstacles: readonly ObstacleBox[] = ARENA.OBSTACLES
): boolean {
  const steps = 8;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const px = ax + (bx - ax) * t;
    const pz = az + (bz - az) * t;
    if (pointNearObstacleXZ(px, pz, 0.1, obstacles) !== null) {
      return true;
    }
  }
  return false;
}
