import * as THREE from 'three';
import { VFX } from '../config/physics';
import type { VfxEvent } from '../sim/types';

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  baseScale: number;
  gravityScale: number;
  rotX: number;
  rotY: number;
  spin: number;
  color: THREE.Color;
}

interface PooledRing {
  active: boolean;
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  startScale: number;
  endScale: number;
  riseSpeed: number;
}

interface PooledFlare {
  active: boolean;
  sprite: THREE.Sprite;
  material: THREE.SpriteMaterial;
  age: number;
  life: number;
  startScale: number;
  endScale: number;
}

/**
 * Lightweight object-pooled VFX system:
 * - Pre-allocated InstancedMesh geometric sparks/shards (1 draw call)
 * - Pre-allocated shockwave/impulse rings
 * - Pre-allocated additive Nano Banana beam-flare sprites for vivid impact & thruster flashes
 */
export class VfxSystem {
  private instancedParticles: THREE.InstancedMesh;
  private particles: PooledParticle[] = [];
  private particleCursor = 0;

  private rings: PooledRing[] = [];
  private ringCursor = 0;

  private flares: PooledFlare[] = [];
  private flareCursor = 0;
  private beamFlareTex: THREE.Texture | null = null;
  private lightningArcTex: THREE.Texture | null = null;

  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();

  constructor(
    scene: THREE.Scene,
    beamFlareMap?: THREE.Texture,
    lightningArcMap?: THREE.Texture
  ) {
    this.beamFlareTex = beamFlareMap ?? null;
    this.lightningArcTex = lightningArcMap ?? null;
    // 1. Pre-allocated instanced geometric particle pool
    const particleGeom = new THREE.OctahedronGeometry(0.5, 0);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.instancedParticles = new THREE.InstancedMesh(
      particleGeom,
      particleMat,
      VFX.PARTICLE_POOL_SIZE
    );
    this.instancedParticles.frustumCulled = false;
    this.instancedParticles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    this.dummy.position.set(0, -100, 0);
    this.dummy.scale.set(0, 0, 0);
    this.dummy.updateMatrix();

    for (let i = 0; i < VFX.PARTICLE_POOL_SIZE; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: -100,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        age: 0,
        life: 0.1,
        baseScale: 0.1,
        gravityScale: 1,
        rotX: 0,
        rotY: 0,
        spin: 0,
        color: new THREE.Color(0xffffff)
      });
      this.instancedParticles.setMatrixAt(i, this.dummy.matrix);
      this.instancedParticles.setColorAt(i, this.tmpColor.setHex(0xffffff));
    }
    this.instancedParticles.instanceMatrix.needsUpdate = true;
    if (this.instancedParticles.instanceColor) {
      this.instancedParticles.instanceColor.needsUpdate = true;
    }
    scene.add(this.instancedParticles);

    // 2. Pre-allocated shockwave / impulse ring pool
    const ringGeom = new THREE.RingGeometry(0.68, 1.0, 24);
    ringGeom.rotateX(-Math.PI * 0.5);

    for (let i = 0; i < VFX.RING_POOL_SIZE; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(ringGeom, material);
      mesh.visible = false;
      scene.add(mesh);

      this.rings.push({
        active: false,
        mesh,
        material,
        age: 0,
        life: VFX.RING_DEFAULT_LIFE,
        startScale: 0.3,
        endScale: 2.0,
        riseSpeed: 0
      });
    }

    // 3. Pre-allocated additive flare & electric arc sprites
    for (let i = 0; i < VFX.FLARE_POOL_SIZE; i++) {
      const material = new THREE.SpriteMaterial({
        map: this.beamFlareTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(material);
      sprite.visible = false;
      scene.add(sprite);

      this.flares.push({
        active: false,
        sprite,
        material,
        age: 0,
        life: VFX.FLARE_DEFAULT_LIFE,
        startScale: 1.0,
        endScale: 2.6
      });
    }
  }

  public emit(event: VfxEvent): void {
    switch (event.kind) {
      case 'hit':
        this.emitHit(event);
        break;
      case 'blast':
        this.emitBlast(event);
        break;
      case 'jump':
        this.emitJump(event);
        break;
      case 'land':
        this.emitLand(event);
        break;
      case 'dash':
        this.emitDash(event);
        break;
      case 'rebirth':
        this.emitRebirth(event);
        break;
    }
  }

  public update(dt: number): void {
    const safeDt = Math.min(dt, 0.05);
    const drag = Math.pow(VFX.PARTICLE_DRAG, safeDt * 60);
    let dirtyParticles = false;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;

      dirtyParticles = true;
      p.age += safeDt;
      if (p.age >= p.life) {
        p.active = false;
        this.dummy.position.set(0, -100, 0);
        this.dummy.scale.set(0, 0, 0);
        this.dummy.updateMatrix();
        this.instancedParticles.setMatrixAt(i, this.dummy.matrix);
        continue;
      }

      p.vy -= VFX.PARTICLE_GRAVITY * p.gravityScale * safeDt;
      p.vx *= drag;
      p.vz *= drag;
      p.x += p.vx * safeDt;
      p.y = Math.max(0.04, p.y + p.vy * safeDt);
      p.z += p.vz * safeDt;
      p.rotX += p.spin * safeDt;
      p.rotY += p.spin * 0.7 * safeDt;

      const t = p.age / p.life;
      const scale = p.baseScale * (1 - t * t);
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.rotX, p.rotY, 0);
      this.dummy.scale.setScalar(Math.max(0.001, scale));
      this.dummy.updateMatrix();
      this.instancedParticles.setMatrixAt(i, this.dummy.matrix);
    }

    if (dirtyParticles) {
      this.instancedParticles.instanceMatrix.needsUpdate = true;
    }

    for (const r of this.rings) {
      if (!r.active) continue;
      r.age += safeDt;
      if (r.age >= r.life) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      const t = r.age / r.life;
      const eased = 1 - Math.pow(1 - t, 2.2);
      const scale = r.startScale + (r.endScale - r.startScale) * eased;
      r.mesh.scale.setScalar(scale);
      r.mesh.position.y += r.riseSpeed * safeDt;
      r.material.opacity = (1 - t) * 0.82;
    }

    for (const f of this.flares) {
      if (!f.active) continue;
      f.age += safeDt;
      if (f.age >= f.life) {
        f.active = false;
        f.sprite.visible = false;
        continue;
      }
      const t = f.age / f.life;
      const scale = f.startScale + (f.endScale - f.startScale) * Math.sqrt(t);
      f.sprite.scale.set(scale, scale, 1);
      f.material.opacity = (1 - t) * (1 - t * 0.4);
    }
  }

  /**
   * Emits a lightweight live spark / plasma ember from an in-flight beam projectile
   * using the pre-allocated particle pool (zero allocation).
   */
  public emitTrailSpark(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    colorHex: number,
    scale = 0.085
  ): void {
    this.spawnParticle(
      x + (Math.random() - 0.5) * 0.18,
      y + (Math.random() - 0.5) * 0.18,
      z + (Math.random() - 0.5) * 0.18,
      vx * 0.18 + (Math.random() - 0.5) * 3.4,
      vy * 0.18 + (Math.random() - 0.5) * 3.4,
      vz * 0.18 + (Math.random() - 0.5) * 3.4,
      0.16 + Math.random() * 0.12,
      scale * (0.75 + Math.random() * 0.6),
      0.15,
      colorHex
    );
  }

  public emitMuzzleBurst(x: number, y: number, z: number, colorHex: number): void {
    this.spawnFlare(x, y, z, 0.8, 2.2, 0.14, colorHex, true);
    this.spawnRing(x, Math.max(0.08, y * 0.4), z, 0.18, 1.05, 0.16, colorHex, 0.1);
    for (let i = 0; i < 4; i++) {
      this.spawnParticle(
        x,
        y,
        z,
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.3) * 5.0,
        (Math.random() - 0.5) * 6.5,
        0.16,
        0.09,
        0.2,
        colorHex
      );
    }
  }

  private emitHit(event: VfxEvent): void {
    const color = event.isFreeze ? VFX.HIT_FREEZE_COLOR : event.color;
    const count = Math.round(VFX.HIT_PARTICLE_COUNT * event.scale);
    for (let i = 0; i < count; i++) {
      const yaw = (i / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.6;
      const elev = (Math.random() - 0.25) * 1.1;
      const spd = VFX.HIT_PARTICLE_SPEED * (0.55 + Math.random() * 0.75) * event.scale;
      this.spawnParticle(
        event.pos.x,
        event.pos.y,
        event.pos.z,
        Math.cos(yaw) * Math.cos(elev) * spd,
        Math.sin(elev) * spd + 1.8,
        Math.sin(yaw) * Math.cos(elev) * spd,
        VFX.HIT_PARTICLE_LIFE * (0.8 + Math.random() * 0.4),
        VFX.HIT_PARTICLE_SIZE * event.scale,
        event.isFreeze ? 0.35 : 0.85,
        color
      );
    }
    this.spawnRing(
      event.pos.x,
      event.pos.y,
      event.pos.z,
      0.2,
      1.35 * event.scale,
      VFX.RING_DEFAULT_LIFE * 0.65,
      color,
      0.4
    );
    this.spawnFlare(
      event.pos.x,
      event.pos.y,
      event.pos.z,
      0.95 * event.scale,
      2.6 * event.scale,
      VFX.FLARE_DEFAULT_LIFE,
      color,
      true
    );
  }

  private emitBlast(event: VfxEvent): void {
    const count = VFX.BLAST_PARTICLE_COUNT;
    const radiusScale = Math.max(0.7, event.scale / 2.4);
    for (let i = 0; i < count; i++) {
      const yaw = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const pitch = (Math.random() - 0.15) * 1.25;
      const spd = VFX.BLAST_PARTICLE_SPEED * (0.45 + Math.random() * 0.75) * radiusScale;
      this.spawnParticle(
        event.pos.x,
        event.pos.y,
        event.pos.z,
        Math.cos(yaw) * Math.cos(pitch) * spd,
        Math.max(1.2, Math.sin(pitch) * spd + 3.0),
        Math.sin(yaw) * Math.cos(pitch) * spd,
        VFX.BLAST_PARTICLE_LIFE * (0.75 + Math.random() * 0.45),
        VFX.BLAST_PARTICLE_SIZE * (0.8 + Math.random() * 0.5) * radiusScale,
        0.75,
        event.color
      );
    }
    this.spawnRing(
      event.pos.x,
      Math.max(0.06, event.pos.y * 0.25),
      event.pos.z,
      0.4,
      event.scale * 1.25,
      VFX.RING_DEFAULT_LIFE,
      event.color,
      0.2
    );
    this.spawnFlare(
      event.pos.x,
      Math.max(0.5, event.pos.y),
      event.pos.z,
      1.6 * radiusScale,
      4.4 * radiusScale,
      VFX.FLARE_DEFAULT_LIFE * 1.45,
      event.color
    );
  }

  private emitJump(event: VfxEvent): void {
    const count = VFX.JUMP_PARTICLE_COUNT;
    for (let i = 0; i < count; i++) {
      const yaw = (i / count) * Math.PI * 2;
      const spd = VFX.JUMP_PARTICLE_SPEED * (0.7 + Math.random() * 0.4) * event.scale;
      this.spawnParticle(
        event.pos.x + Math.cos(yaw) * 0.22,
        event.pos.y + 0.08,
        event.pos.z + Math.sin(yaw) * 0.22,
        Math.cos(yaw) * spd,
        -0.6 + Math.random() * 1.4,
        Math.sin(yaw) * spd,
        VFX.JUMP_PARTICLE_LIFE,
        VFX.JUMP_PARTICLE_SIZE * event.scale,
        0.2,
        event.color
      );
    }
    this.spawnRing(
      event.pos.x,
      event.pos.y + 0.05,
      event.pos.z,
      0.35,
      1.35 * event.scale,
      VFX.RING_DEFAULT_LIFE * 0.8,
      event.color,
      -0.15
    );
  }

  private emitLand(event: VfxEvent): void {
    const count = VFX.LAND_PARTICLE_COUNT;
    for (let i = 0; i < count; i++) {
      const yaw = (i / count) * Math.PI * 2 + Math.random() * 0.25;
      const spd = VFX.LAND_PARTICLE_SPEED * (0.65 + Math.random() * 0.45) * event.scale;
      this.spawnParticle(
        event.pos.x + Math.cos(yaw) * 0.26,
        event.pos.y + 0.06,
        event.pos.z + Math.sin(yaw) * 0.26,
        Math.cos(yaw) * spd,
        0.9 + Math.random() * 1.3,
        Math.sin(yaw) * spd,
        VFX.LAND_PARTICLE_LIFE,
        VFX.LAND_PARTICLE_SIZE * event.scale,
        0.5,
        event.color
      );
    }
    this.spawnRing(
      event.pos.x,
      event.pos.y + 0.04,
      event.pos.z,
      0.42,
      1.55 * event.scale,
      VFX.RING_DEFAULT_LIFE * 0.72,
      event.color,
      0
    );
  }

  private emitDash(event: VfxEvent): void {
    const dx = event.dir ? -event.dir.x : 0;
    const dz = event.dir ? -event.dir.z : -1;
    const count = VFX.DASH_PARTICLE_COUNT;
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 0.55;
      const spreadY = (Math.random() - 0.5) * 0.45;
      const spreadZ = (Math.random() - 0.5) * 0.55;
      const spd = VFX.DASH_PARTICLE_SPEED * (0.65 + Math.random() * 0.65) * event.scale;
      this.spawnParticle(
        event.pos.x,
        event.pos.y,
        event.pos.z,
        (dx + spreadX) * spd,
        spreadY * spd * 0.5 + 0.4,
        (dz + spreadZ) * spd,
        VFX.DASH_PARTICLE_LIFE * (0.75 + Math.random() * 0.45),
        VFX.DASH_PARTICLE_SIZE * event.scale,
        0.1,
        event.color
      );
    }
    this.spawnRing(
      event.pos.x,
      Math.max(0.08, event.pos.y * 0.5),
      event.pos.z,
      0.3,
      1.45 * event.scale,
      VFX.RING_DEFAULT_LIFE * 0.75,
      event.color,
      0.25
    );
    this.spawnFlare(
      event.pos.x + dx * 0.35,
      event.pos.y,
      event.pos.z + dz * 0.35,
      0.85,
      2.1,
      VFX.FLARE_DEFAULT_LIFE * 0.9,
      event.color
    );
  }

  private emitRebirth(event: VfxEvent): void {
    const count = VFX.REBIRTH_PARTICLE_COUNT;
    for (let i = 0; i < count; i++) {
      const yaw = (i / count) * Math.PI * 2;
      const spd = VFX.REBIRTH_PARTICLE_SPEED * (0.7 + Math.random() * 0.45);
      this.spawnParticle(
        event.pos.x + Math.cos(yaw) * 0.4,
        event.pos.y + 0.25,
        event.pos.z + Math.sin(yaw) * 0.4,
        Math.cos(yaw) * spd,
        2.5 + Math.random() * 3.8,
        Math.sin(yaw) * spd,
        VFX.REBIRTH_PARTICLE_LIFE,
        VFX.REBIRTH_PARTICLE_SIZE * 1.15,
        0.15,
        event.color
      );
    }
    this.spawnRing(
      event.pos.x,
      event.pos.y + 0.12,
      event.pos.z,
      0.5,
      3.8 * (event.scale / 1.5),
      VFX.REBIRTH_RING_LIFE,
      event.color,
      0.8
    );
    this.spawnRing(
      event.pos.x,
      event.pos.y + 0.55,
      event.pos.z,
      0.4,
      2.6 * (event.scale / 1.5),
      VFX.REBIRTH_RING_LIFE * 0.85,
      0xffffff,
      1.3
    );
    this.spawnFlare(
      event.pos.x,
      event.pos.y + 0.9,
      event.pos.z,
      1.4,
      3.8,
      VFX.REBIRTH_RING_LIFE * 0.75,
      event.color
    );
  }

  private spawnParticle(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    life: number,
    baseScale: number,
    gravityScale: number,
    colorHex: number
  ): void {
    const idx = this.particleCursor;
    this.particleCursor = (this.particleCursor + 1) % this.particles.length;
    const p = this.particles[idx];
    p.active = true;
    p.x = x;
    p.y = y;
    p.z = z;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.age = 0;
    p.life = life;
    p.baseScale = baseScale;
    p.gravityScale = gravityScale;
    p.rotX = Math.random() * Math.PI;
    p.rotY = Math.random() * Math.PI;
    p.spin = (Math.random() - 0.5) * 14;
    p.color.setHex(colorHex);

    this.instancedParticles.setColorAt(idx, p.color);
    if (this.instancedParticles.instanceColor) {
      this.instancedParticles.instanceColor.needsUpdate = true;
    }
  }

  private spawnRing(
    x: number,
    y: number,
    z: number,
    startScale: number,
    endScale: number,
    life: number,
    colorHex: number,
    riseSpeed: number
  ): void {
    const idx = this.ringCursor;
    this.ringCursor = (this.ringCursor + 1) % this.rings.length;
    const r = this.rings[idx];
    r.active = true;
    r.age = 0;
    r.life = life;
    r.startScale = startScale;
    r.endScale = endScale;
    r.riseSpeed = riseSpeed;
    r.material.color.setHex(colorHex);
    r.material.opacity = 0.85;
    r.mesh.position.set(x, y, z);
    r.mesh.scale.setScalar(startScale);
    r.mesh.visible = true;
  }

  private spawnFlare(
    x: number,
    y: number,
    z: number,
    startScale: number,
    endScale: number,
    life: number,
    colorHex: number,
    useLightning = false
  ): void {
    const idx = this.flareCursor;
    this.flareCursor = (this.flareCursor + 1) % this.flares.length;
    const f = this.flares[idx];
    f.active = true;
    f.age = 0;
    f.life = life;
    f.startScale = startScale;
    f.endScale = endScale;
    f.material.map = useLightning && this.lightningArcTex ? this.lightningArcTex : this.beamFlareTex;
    f.material.rotation = Math.random() * Math.PI * 2;
    f.material.color.setHex(colorHex);
    f.material.opacity = 1.0;
    f.sprite.position.set(x, y, z);
    f.sprite.scale.set(startScale, startScale, 1);
    f.sprite.visible = true;
  }
}
