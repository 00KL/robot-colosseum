import * as THREE from 'three';
import { ARENA, CAMERA, COMBAT, PHYSICS, RENDER } from '../config/physics';
import { BODIES, type BodyId } from '../config/parts';
import { clamp } from '../sim/math';
import type { ArenaSimulation } from '../sim/simulation';
import type { RoboState } from '../sim/types';
import { AssetLoader, type LoadedModels } from './assetLoader';

interface RoboVisual {
  root: THREE.Group;
  modelHolder: THREE.Group;
  bodyId: BodyId;
  shadow: THREE.Mesh;
  ring: THREE.Mesh;
  shield: THREE.Mesh;
  muzzleFlash: THREE.Mesh;
  muzzleFlashTimer: number;
  materials: THREE.MeshStandardMaterial[];
  baseEmissives: THREE.Color[];
  parts: {
    legL: THREE.Object3D | null;
    legR: THREE.Object3D | null;
    armR: THREE.Object3D | null;
    gunBarrel: THREE.Object3D | null;
    legLBaseY: number;
    legRBaseY: number;
    armRBaseZ: number;
    gunBaseZ: number;
  };
}

export class ArenaRenderer {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private roboVisuals: [RoboVisual | null, RoboVisual | null] = [null, null];

  private gunMeshes = new Map<number, THREE.Mesh>();
  private bombMeshes = new Map<number, { mesh: THREE.Mesh; shadow: THREE.Mesh }>();
  private podMeshes = new Map<number, { mesh: THREE.Mesh; shadow: THREE.Mesh }>();
  private blastMeshes = new Map<number, THREE.Mesh>();
  private ghostMeshes = new Map<number, THREE.Mesh>();

  // Shared lightweight geometries
  private gunGeom = new THREE.CapsuleGeometry(0.14, 0.42, 4, 8);
  private bombGeom = new THREE.SphereGeometry(0.32, 12, 10);
  private seekerPodGeom = new THREE.OctahedronGeometry(0.36, 0);
  private spiderPodGeom = new THREE.CylinderGeometry(0.36, 0.42, 0.24, 6);
  private satPodGeom = new THREE.TorusGeometry(0.34, 0.1, 8, 14);
  private blastGeom = new THREE.SphereGeometry(1, 16, 12);
  private ghostGeom = new THREE.CapsuleGeometry(0.36, 0.72, 4, 8);
  private shadowGeom = new THREE.CircleGeometry(0.72, 18);

  private camPos = new THREE.Vector3(0, 12, 18);
  private camLook = new THREE.Vector3(0, 1, 0);
  private shakeIntensity = 0;

  constructor(
    canvas: HTMLCanvasElement,
    private readonly assets: AssetLoader,
    private readonly models: LoadedModels
  ) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, RENDER.MAX_PIXEL_RATIO));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(RENDER.CLEAR_COLOR);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(RENDER.FOG_COLOR, RENDER.FOG_NEAR, RENDER.FOG_FAR);

    this.camera = new THREE.PerspectiveCamera(
      CAMERA.FOV,
      window.innerWidth / window.innerHeight,
      CAMERA.NEAR,
      CAMERA.FAR
    );
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);

    this.gunGeom.rotateX(Math.PI * 0.5);
    this.shadowGeom.rotateX(-Math.PI * 0.5);

    this.buildLights();
    this.buildBasicArena();

    window.addEventListener('resize', this.onResize);
  }

  private buildLights(): void {
    const ambient = new THREE.AmbientLight(0xffffff, RENDER.AMBIENT_INTENSITY);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(
      RENDER.HEMI_SKY,
      RENDER.HEMI_GROUND,
      RENDER.HEMI_INTENSITY
    );
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(RENDER.DIR_LIGHT_COLOR, RENDER.DIR_LIGHT_INTENSITY);
    dir.position.set(
      RENDER.DIR_LIGHT_POS[0],
      RENDER.DIR_LIGHT_POS[1],
      RENDER.DIR_LIGHT_POS[2]
    );
    this.scene.add(dir);

    const fill = new THREE.DirectionalLight(RENDER.FILL_LIGHT_COLOR, RENDER.FILL_LIGHT_INTENSITY);
    fill.position.set(
      RENDER.FILL_LIGHT_POS[0],
      RENDER.FILL_LIGHT_POS[1],
      RENDER.FILL_LIGHT_POS[2]
    );
    this.scene.add(fill);
  }

  private buildBasicArena(): void {
    const width = ARENA.HALF_WIDTH * 2;
    const depth = ARENA.HALF_DEPTH * 2;

    // Holosseum floor
    const floorMat = new THREE.MeshStandardMaterial({
      color: RENDER.FLOOR_COLOR,
      roughness: 0.72,
      metalness: 0.2
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.5, depth), floorMat);
    floor.position.set(0, -0.25, 0);
    this.scene.add(floor);

    // Arena tactical grid
    const grid = new THREE.GridHelper(
      width,
      ARENA.GRID_DIVISIONS,
      RENDER.FLOOR_GRID_PRIMARY,
      RENDER.FLOOR_GRID_SECONDARY
    );
    grid.position.y = 0.015;
    this.scene.add(grid);

    // Center Holosseum ring emblem
    const centerRing = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 2.85, 32),
      new THREE.MeshBasicMaterial({
        color: RENDER.WALL_EDGE_COLOR,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide
      })
    );
    centerRing.rotation.x = -Math.PI * 0.5;
    centerRing.position.y = 0.02;
    this.scene.add(centerRing);

    // Solid diorama cube walls (translucent energy barriers + crisp wireframe frame)
    const wallBoxGeom = new THREE.BoxGeometry(width, ARENA.WALL_HEIGHT, depth);
    const wallMat = new THREE.MeshBasicMaterial({
      color: RENDER.WALL_COLOR,
      transparent: true,
      opacity: RENDER.WALL_OPACITY,
      side: THREE.BackSide,
      depthWrite: false
    });
    const wallMesh = new THREE.Mesh(wallBoxGeom, wallMat);
    wallMesh.position.set(0, ARENA.WALL_HEIGHT * 0.5, 0);
    this.scene.add(wallMesh);

    const wallEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(wallBoxGeom),
      new THREE.LineBasicMaterial({
        color: RENDER.WALL_EDGE_COLOR,
        transparent: true,
        opacity: RENDER.WALL_EDGE_OPACITY
      })
    );
    wallEdges.position.copy(wallMesh.position);
    this.scene.add(wallEdges);

    // 4 Low Obstacles using arena-block.glb
    for (const obs of ARENA.OBSTACLES) {
      const block = this.assets.cloneWithUniqueMaterials(this.models.obstacleBlock);
      block.scale.set(obs.width, obs.height, obs.depth);
      block.position.set(obs.x, ARENA.FLOOR_Y, obs.z);
      this.scene.add(block);
    }
  }

  public syncRobosForLoadout(sim: ArenaSimulation): void {
    for (let i = 0; i < 2; i++) {
      const robo = sim.robos[i];
      const existing = this.roboVisuals[i];
      if (existing && existing.bodyId === robo.loadout.body) {
        continue;
      }
      if (existing) {
        this.scene.remove(existing.root);
        this.scene.remove(existing.shadow);
      }
      this.roboVisuals[i] = this.createRoboVisual(robo);
    }
  }

  private createRoboVisual(robo: RoboState): RoboVisual {
    const root = new THREE.Group();
    const modelHolder = this.assets.cloneWithUniqueMaterials(this.models.bodies[robo.loadout.body]);
    root.add(modelHolder);

    const materials: THREE.MeshStandardMaterial[] = [];
    const baseEmissives: THREE.Color[] = [];
    modelHolder.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        materials.push(obj.material);
        baseEmissives.push(obj.material.emissive.clone());
      }
    });

    const legL = modelHolder.getObjectByName('leg_l') ?? null;
    const legR = modelHolder.getObjectByName('leg_r') ?? null;
    const armR = modelHolder.getObjectByName('arm_r') ?? null;
    const gunBarrel = modelHolder.getObjectByName('gun_barrel') ?? null;

    // Ground identification ring
    const ringColor = robo.id === 0 ? RENDER.P1_RING_COLOR : RENDER.P2_RING_COLOR;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.66, 0.8, 24),
      new THREE.MeshBasicMaterial({
        color: ringColor,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide
      })
    );
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.y = 0.03;

    // Blob shadow (projected onto floor / obstacle surface)
    const shadow = new THREE.Mesh(
      this.shadowGeom,
      new THREE.MeshBasicMaterial({
        color: 0x030712,
        transparent: true,
        opacity: RENDER.BLOB_SHADOW_OPACITY,
        depthWrite: false
      })
    );
    shadow.position.y = 0.025;
    shadow.add(ring);
    this.scene.add(shadow);

    // Rebirth invulnerability aura shield
    const shield = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 16, 12),
      new THREE.MeshBasicMaterial({
        color: RENDER.SHIELD_COLOR,
        transparent: true,
        opacity: RENDER.SHIELD_OPACITY,
        wireframe: true
      })
    );
    shield.position.y = 0.85;
    shield.visible = false;
    root.add(shield);

    // Muzzle flash sphere
    const muzzleFlash = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    muzzleFlash.position.set(
      COMBAT.MUZZLE_OFFSET_RIGHT,
      COMBAT.MUZZLE_OFFSET_Y,
      COMBAT.MUZZLE_OFFSET_FORWARD + 0.2
    );
    muzzleFlash.visible = false;
    root.add(muzzleFlash);

    this.scene.add(root);

    return {
      root,
      modelHolder,
      bodyId: robo.loadout.body,
      shadow,
      ring,
      shield,
      muzzleFlash,
      muzzleFlashTimer: 0,
      materials,
      baseEmissives,
      parts: {
        legL,
        legR,
        armR,
        gunBarrel,
        legLBaseY: legL ? legL.position.y : 0,
        legRBaseY: legR ? legR.position.y : 0,
        armRBaseZ: armR ? armR.position.z : 0,
        gunBaseZ: gunBarrel ? gunBarrel.position.z : 0
      }
    };
  }

  public notifySimEvents(sim: ArenaSimulation): void {
    if (sim.events.cameraShake > this.shakeIntensity) {
      this.shakeIntensity = sim.events.cameraShake;
    }
    for (const owner of sim.events.muzzleFlashOwner) {
      const vis = this.roboVisuals[owner];
      if (vis) vis.muzzleFlashTimer = 3;
    }
  }

  public render(sim: ArenaSimulation, orbitPreview: boolean): void {
    this.syncRobosForLoadout(sim);

    this.updateRoboVisual(this.roboVisuals[0], sim.robos[0], sim.tickCount);
    this.updateRoboVisual(this.roboVisuals[1], sim.robos[1], sim.tickCount);
    this.syncGuns(sim);
    this.syncBombs(sim);
    this.syncPods(sim);
    this.syncBlasts(sim);
    this.syncDashGhosts(sim);

    if (orbitPreview) {
      const t = performance.now() * 0.00035;
      this.camera.position.set(Math.sin(t) * 18.5, 11.5, Math.cos(t) * 18.5);
      this.camera.lookAt(0, 1.0, 0);
    } else {
      this.updateDynamicCamera(sim);
    }

    this.renderer.render(this.scene, this.camera);
  }

  private updateRoboVisual(vis: RoboVisual | null, robo: RoboState, tickCount: number): void {
    if (!vis) return;

    const body = BODIES[robo.loadout.body];

    // Position & facing
    const bob =
      robo.grounded && robo.lifeState === 'active'
        ? Math.abs(Math.sin(robo.moveCycle)) * RENDER.BOB_AMP
        : 0;
    vis.root.position.set(robo.pos.x, robo.pos.y + bob, robo.pos.z);
    vis.root.rotation.set(0, robo.facingYaw, 0);

    // Procedural posture: knockdown tumble, down lying flat, or active lean
    if (robo.lifeState === 'knockdown') {
      vis.modelHolder.position.set(0, 0.75, 0);
      vis.modelHolder.rotation.set(-robo.knockdownSpin, 0, robo.knockdownSpin * 0.45);
    } else if (robo.lifeState === 'down') {
      vis.modelHolder.position.set(0, 0.28, 0);
      vis.modelHolder.rotation.set(-Math.PI * 0.5, 0, 0);
    } else {
      vis.modelHolder.position.set(0, 0, 0);
      vis.modelHolder.rotation.set(robo.tiltX, 0, robo.tiltZ);
    }

    // Procedural limb bob & gun recoil
    const stride = robo.grounded && robo.lifeState === 'active' ? Math.sin(robo.moveCycle) * 0.08 : 0;
    if (vis.parts.legL) vis.parts.legL.position.y = vis.parts.legLBaseY + Math.max(0, stride);
    if (vis.parts.legR) vis.parts.legR.position.y = vis.parts.legRBaseY + Math.max(0, -stride);
    const recoil = robo.recoilAmount * RENDER.RECOIL_DIST;
    if (vis.parts.armR) vis.parts.armR.position.z = vis.parts.armRBaseZ - recoil;
    if (vis.parts.gunBarrel) vis.parts.gunBarrel.position.z = vis.parts.gunBaseZ - recoil * 1.2;

    // Muzzle flash
    if (vis.muzzleFlashTimer > 0) {
      vis.muzzleFlashTimer--;
      vis.muzzleFlash.visible = true;
      const s = 0.7 + vis.muzzleFlashTimer * 0.25;
      vis.muzzleFlash.scale.setScalar(s);
    } else {
      vis.muzzleFlash.visible = false;
    }

    // Rebirth shield & blink
    const isRebirth = robo.lifeState === 'rebirth';
    vis.shield.visible = isRebirth;
    if (isRebirth) {
      vis.shield.rotation.y += 0.06;
    }
    vis.modelHolder.visible =
      !isRebirth || Math.floor(tickCount / RENDER.REBIRTH_BLINK_PERIOD) % 2 === 0;

    // Material states: hit flash, freeze tint, Strike Vanisher dash stealth alpha
    const isStealthDash = robo.dashPhase === 'active' && body.dashStealthAlpha < 1.0;
    for (let i = 0; i < vis.materials.length; i++) {
      const mat = vis.materials[i];
      if (robo.hitFlashFrames > 0) {
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity = 0.85;
      } else if (robo.freezeFrames > 0) {
        mat.emissive.setHex(0x22d3ee);
        mat.emissiveIntensity = 0.5;
      } else {
        mat.emissive.copy(vis.baseEmissives[i]);
        mat.emissiveIntensity = 1.0;
      }
      const targetOpacity = isStealthDash ? body.dashStealthAlpha : 1.0;
      if (mat.opacity !== targetOpacity) {
        mat.transparent = targetOpacity < 1.0;
        mat.opacity = targetOpacity;
        mat.needsUpdate = true;
      }
    }

    // Project blob shadow onto floor or obstacle beneath robo
    const shadowY = this.getSurfaceHeightAt(robo.pos.x, robo.pos.z, robo.pos.y);
    const heightAbove = Math.max(0, robo.pos.y - shadowY);
    const shadowScale = clamp(1 - heightAbove * RENDER.BLOB_SHADOW_HEIGHT_FADE, RENDER.BLOB_SHADOW_MIN_SCALE, 1);
    vis.shadow.position.set(robo.pos.x, shadowY + 0.025, robo.pos.z);
    vis.shadow.scale.setScalar(shadowScale);
  }

  private getSurfaceHeightAt(x: number, z: number, entityY: number): number {
    for (const box of ARENA.OBSTACLES) {
      if (
        Math.abs(x - box.x) <= box.width * 0.5 &&
        Math.abs(z - box.z) <= box.depth * 0.5 &&
        entityY >= box.height - 0.1
      ) {
        return box.height;
      }
    }
    return ARENA.FLOOR_Y;
  }

  private syncGuns(sim: ArenaSimulation): void {
    const activeIds = new Set<number>();
    for (const g of sim.guns) {
      activeIds.add(g.id);
      let mesh = this.gunMeshes.get(g.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          this.gunGeom,
          new THREE.MeshBasicMaterial({ color: g.color })
        );
        this.scene.add(mesh);
        this.gunMeshes.set(g.id, mesh);
      }
      mesh.position.set(g.pos.x, g.pos.y, g.pos.z);
      mesh.lookAt(g.pos.x + g.vel.x, g.pos.y + g.vel.y, g.pos.z + g.vel.z);
      const scale = g.radius / 0.2;
      mesh.scale.set(scale, scale, scale * 1.25);
    }

    for (const [id, mesh] of this.gunMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        (mesh.material as THREE.Material).dispose();
        this.gunMeshes.delete(id);
      }
    }
  }

  private syncBombs(sim: ArenaSimulation): void {
    const activeIds = new Set<number>();
    for (const b of sim.bombs) {
      activeIds.add(b.id);
      let entry = this.bombMeshes.get(b.id);
      if (!entry) {
        const mesh = new THREE.Mesh(
          this.bombGeom,
          new THREE.MeshStandardMaterial({
            color: b.color,
            emissive: b.color,
            emissiveIntensity: 0.55,
            roughness: 0.3
          })
        );
        const shadow = new THREE.Mesh(
          this.shadowGeom,
          new THREE.MeshBasicMaterial({
            color: b.color,
            transparent: true,
            opacity: 0.35,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.scene.add(shadow);
        entry = { mesh, shadow };
        this.bombMeshes.set(b.id, entry);
      }
      entry.mesh.position.set(b.pos.x, b.pos.y, b.pos.z);
      entry.mesh.rotation.x += 0.14;
      entry.mesh.rotation.z += 0.11;
      const surfaceY = this.getSurfaceHeightAt(b.pos.x, b.pos.z, b.pos.y);
      entry.shadow.position.set(b.pos.x, surfaceY + 0.03, b.pos.z);
      entry.shadow.scale.setScalar(0.55);
    }

    for (const [id, entry] of this.bombMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.mesh);
        this.scene.remove(entry.shadow);
        (entry.mesh.material as THREE.Material).dispose();
        (entry.shadow.material as THREE.Material).dispose();
        this.bombMeshes.delete(id);
      }
    }
  }

  private syncPods(sim: ArenaSimulation): void {
    const activeIds = new Set<number>();
    for (const p of sim.pods) {
      activeIds.add(p.id);
      let entry = this.podMeshes.get(p.id);
      if (!entry) {
        const geom =
          p.behavior === 'seeker'
            ? this.seekerPodGeom
            : p.behavior === 'spider'
              ? this.spiderPodGeom
              : this.satPodGeom;
        const mesh = new THREE.Mesh(
          geom,
          new THREE.MeshStandardMaterial({
            color: p.color,
            emissive: p.color,
            emissiveIntensity: 0.45,
            roughness: 0.35,
            metalness: 0.4
          })
        );
        const shadow = new THREE.Mesh(
          this.shadowGeom,
          new THREE.MeshBasicMaterial({
            color: 0x030712,
            transparent: true,
            opacity: 0.35,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.scene.add(shadow);
        entry = { mesh, shadow };
        this.podMeshes.set(p.id, entry);
      }
      entry.mesh.position.set(p.pos.x, p.pos.y, p.pos.z);
      entry.mesh.rotation.y = p.yaw;
      if (p.behavior === 'satellite') {
        entry.mesh.rotation.x = Math.PI * 0.5;
      }
      const surfaceY = this.getSurfaceHeightAt(p.pos.x, p.pos.z, p.pos.y);
      entry.shadow.position.set(p.pos.x, surfaceY + 0.025, p.pos.z);
      entry.shadow.scale.setScalar(0.45);
    }

    for (const [id, entry] of this.podMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.mesh);
        this.scene.remove(entry.shadow);
        (entry.mesh.material as THREE.Material).dispose();
        (entry.shadow.material as THREE.Material).dispose();
        this.podMeshes.delete(id);
      }
    }
  }

  private syncBlasts(sim: ArenaSimulation): void {
    const activeIds = new Set<number>();
    for (const b of sim.blasts) {
      activeIds.add(b.id);
      let mesh = this.blastMeshes.get(b.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          this.blastGeom,
          new THREE.MeshBasicMaterial({
            color: b.color,
            transparent: true,
            opacity: 0.62,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.blastMeshes.set(b.id, mesh);
      }
      const progress = 1 - b.remainingFrames / Math.max(b.totalFrames, 1);
      const radiusScale = b.radius * (0.45 + 0.6 * Math.sin(Math.min(1, progress * 1.4) * Math.PI * 0.5));
      mesh.position.set(b.pos.x, b.pos.y, b.pos.z);
      mesh.scale.setScalar(radiusScale);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.pow(Math.max(0, 1 - progress), COMBAT.BLAST_VISUAL_FADE_POWER) * 0.68;
    }

    for (const [id, mesh] of this.blastMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        (mesh.material as THREE.Material).dispose();
        this.blastMeshes.delete(id);
      }
    }
  }

  private syncDashGhosts(sim: ArenaSimulation): void {
    const activeIds = new Set<number>();
    for (const ghost of sim.dashGhosts) {
      activeIds.add(ghost.id);
      let mesh = this.ghostMeshes.get(ghost.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          this.ghostGeom,
          new THREE.MeshBasicMaterial({
            color: ghost.color,
            transparent: true,
            opacity: 0.35,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.ghostMeshes.set(ghost.id, mesh);
      }
      mesh.position.set(ghost.pos.x, ghost.pos.y + PHYSICS.ROBO_HEIGHT * 0.5, ghost.pos.z);
      mesh.rotation.y = ghost.yaw;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (ghost.remainingFrames / ghost.totalFrames) * 0.35;
    }

    for (const [id, mesh] of this.ghostMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(mesh);
        (mesh.material as THREE.Material).dispose();
        this.ghostMeshes.delete(id);
      }
    }
  }

  private updateDynamicCamera(sim: ArenaSimulation): void {
    const a = sim.robos[0].pos;
    const b = sim.robos[1].pos;

    const midX = clamp((a.x + b.x) * 0.5, -CAMERA.PAN_CLAMP_X, CAMERA.PAN_CLAMP_X);
    const midY = (a.y + b.y) * 0.5 + CAMERA.LOOK_Y_OFFSET;
    const midZ = clamp((a.z + b.z) * 0.5, -CAMERA.PAN_CLAMP_Z, CAMERA.PAN_CLAMP_Z);

    const separation = Math.hypot(a.x - b.x, a.z - b.z, (a.y - b.y) * 0.7);
    const dist = clamp(
      CAMERA.DISTANCE_PADDING + separation * CAMERA.DISTANCE_FACTOR,
      CAMERA.MIN_DISTANCE,
      CAMERA.MAX_DISTANCE
    );

    const desiredPosX = midX * 0.82;
    const desiredPosY = CAMERA.ELEVATION_BASE + dist * CAMERA.ELEVATION_FACTOR;
    const desiredPosZ = midZ + dist * CAMERA.Z_OFFSET_RATIO;

    this.camPos.x += (desiredPosX - this.camPos.x) * CAMERA.SMOOTH_POS;
    this.camPos.y += (desiredPosY - this.camPos.y) * CAMERA.SMOOTH_POS;
    this.camPos.z += (desiredPosZ - this.camPos.z) * CAMERA.SMOOTH_POS;

    this.camLook.x += (midX - this.camLook.x) * CAMERA.SMOOTH_LOOK;
    this.camLook.y += (midY - this.camLook.y) * CAMERA.SMOOTH_LOOK;
    this.camLook.z += (midZ - this.camLook.z) * CAMERA.SMOOTH_LOOK;

    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeIntensity > 0.005) {
      shakeX = (Math.random() * 2 - 1) * this.shakeIntensity;
      shakeY = (Math.random() * 2 - 1) * this.shakeIntensity;
      this.shakeIntensity *= CAMERA.SHAKE_DECAY;
    } else {
      this.shakeIntensity = 0;
    }

    this.camera.position.set(this.camPos.x + shakeX, this.camPos.y + shakeY, this.camPos.z);
    this.camera.lookAt(this.camLook);
  }

  private onResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };
}
