import * as THREE from 'three';
import { ARENA, CAMERA, COMBAT, PHYSICS, RENDER } from '../config/physics';
import { BODIES, type Loadout } from '../config/parts';
import { clamp } from '../sim/math';
import type { ArenaSimulation } from '../sim/simulation';
import type { RoboState } from '../sim/types';
import { AssetLoader, type LoadedModels } from './assetLoader';
import { GarageStage } from './garageStage';
import { extractArticulatedRig, RoboAnimator, type ArticulatedRig } from './roboAnimator';
import { createArenaTextures, type ArenaTextures } from './textures';
import { VfxSystem } from './vfxSystem';

interface RoboVisual {
  root: THREE.Group;
  modelHolder: THREE.Group;
  visualKey: string;
  rig: ArticulatedRig;
  shadow: THREE.Mesh;
  ring: THREE.Mesh;
  shield: THREE.Mesh;
  muzzleFlash: THREE.Mesh;
  muzzleFlashTimer: number;
  materials: THREE.MeshStandardMaterial[];
  baseEmissives: THREE.Color[];
}

export class ArenaRenderer {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private roboVisuals: [RoboVisual | null, RoboVisual | null] = [null, null];

  private gunMeshes = new Map<number, THREE.Group>();
  private bombMeshes = new Map<
    number,
    { mesh: THREE.Mesh; shadow: THREE.Mesh; dangerRing: THREE.Mesh; trailBeads: THREE.Mesh[] }
  >();
  private podMeshes = new Map<
    number,
    { mesh: THREE.Mesh; shadow: THREE.Mesh; dangerRing: THREE.Mesh }
  >();
  private blastMeshes = new Map<number, THREE.Mesh>();
  private ghostMeshes = new Map<number, THREE.Mesh>();

  private textures: ArenaTextures;
  private vfx: VfxSystem;
  private garage: GarageStage;
  private animator = new RoboAnimator();
  private outerHoloRingInner: THREE.Mesh | null = null;
  private outerHoloRingOuter: THREE.Mesh | null = null;
  private lastRenderTimeMs = performance.now();

  // Shared lightweight geometries
  private gunGeom = new THREE.CapsuleGeometry(0.14, 0.42, 4, 8);
  private gunWaveGeom = new THREE.TorusGeometry(0.28, 0.08, 6, 14);
  private gunFlameGeom = new THREE.DodecahedronGeometry(0.26, 0);
  private gunTrailGeom = new THREE.ConeGeometry(0.12, RENDER.GUN_TRAIL_LENGTH, 6, 1, true);
  private bombGeom = new THREE.SphereGeometry(0.32, 12, 10);
  private bombTrailGeom = new THREE.SphereGeometry(0.14, 8, 6);
  private seekerPodGeom = new THREE.OctahedronGeometry(0.36, 0);
  private spiderPodGeom = new THREE.CylinderGeometry(0.36, 0.42, 0.24, 6);
  private satPodGeom = new THREE.TorusGeometry(0.34, 0.1, 8, 14);
  private dolphinPodGeom = new THREE.ConeGeometry(0.32, 0.68, 6);
  private wallPodGeom = new THREE.BoxGeometry(0.56, 0.4, 0.26);
  private blastGeom = new THREE.SphereGeometry(1, 16, 12);
  private shockwaveGeom = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true);
  private wallBlastGeom = new THREE.BoxGeometry(1, 1, COMBAT.WALL_BARRIER_THICKNESS);
  private ghostGeom = new THREE.CapsuleGeometry(0.36, 0.72, 4, 8);
  private shadowGeom = new THREE.CircleGeometry(0.72, 18);
  private dangerRingGeom = new THREE.RingGeometry(0.84, 1.0, 28);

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
    this.gunTrailGeom.rotateX(-Math.PI * 0.5);
    this.dolphinPodGeom.rotateX(Math.PI * 0.5);
    this.shadowGeom.rotateX(-Math.PI * 0.5);
    this.dangerRingGeom.rotateX(-Math.PI * 0.5);

    this.textures = createArenaTextures();
    this.vfx = new VfxSystem(this.scene);
    this.garage = new GarageStage(canvas, assets, models);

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

    const rim = new THREE.DirectionalLight(RENDER.RIM_LIGHT_COLOR, RENDER.RIM_LIGHT_INTENSITY);
    rim.position.set(
      RENDER.RIM_LIGHT_POS[0],
      RENDER.RIM_LIGHT_POS[1],
      RENDER.RIM_LIGHT_POS[2]
    );
    this.scene.add(rim);
  }

  private buildBasicArena(): void {
    const width = ARENA.HALF_WIDTH * 2;
    const depth = ARENA.HALF_DEPTH * 2;

    // Textured Holosseum tactical floor
    const floorMat = new THREE.MeshStandardMaterial({
      color: RENDER.FLOOR_COLOR,
      map: this.textures.floorMap,
      roughness: RENDER.FLOOR_ROUGHNESS,
      metalness: RENDER.FLOOR_METALNESS
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.5, depth), floorMat);
    floor.position.set(0, -0.25, 0);
    this.scene.add(floor);

    // Chamfered solid structural base pedestal beneath the Holosseum
    const baseMat = new THREE.MeshStandardMaterial({
      color: RENDER.BASE_COLOR,
      roughness: 0.55,
      metalness: 0.5
    });
    const trimMat = new THREE.MeshBasicMaterial({
      color: RENDER.BASE_TRIM_COLOR,
      transparent: true,
      opacity: 0.65
    });

    const upperBase = new THREE.Mesh(
      new THREE.BoxGeometry(
        width + RENDER.BASE_UPPER_MARGIN * 2,
        RENDER.BASE_UPPER_HEIGHT,
        depth + RENDER.BASE_UPPER_MARGIN * 2
      ),
      baseMat
    );
    upperBase.position.set(0, -0.5 - RENDER.BASE_UPPER_HEIGHT * 0.5, 0);
    this.scene.add(upperBase);

    const upperTrim = new THREE.Mesh(
      new THREE.BoxGeometry(
        width + RENDER.BASE_UPPER_MARGIN * 2 + 0.14,
        0.1,
        depth + RENDER.BASE_UPPER_MARGIN * 2 + 0.14
      ),
      trimMat
    );
    upperTrim.position.set(0, -0.52, 0);
    this.scene.add(upperTrim);

    const lowerBase = new THREE.Mesh(
      new THREE.BoxGeometry(
        width + RENDER.BASE_LOWER_MARGIN * 2,
        RENDER.BASE_LOWER_HEIGHT,
        depth + RENDER.BASE_LOWER_MARGIN * 2
      ),
      baseMat
    );
    lowerBase.position.set(
      0,
      -0.5 - RENDER.BASE_UPPER_HEIGHT - RENDER.BASE_LOWER_HEIGHT * 0.5,
      0
    );
    this.scene.add(lowerBase);

    // 4 luminous structural corner pillars framing the Holosseum
    const pillarMat = new THREE.MeshStandardMaterial({
      color: RENDER.PILLAR_BODY_COLOR,
      roughness: 0.42,
      metalness: 0.58
    });
    const pillarGlowMat = new THREE.MeshBasicMaterial({
      color: RENDER.PILLAR_GLOW_COLOR,
      transparent: true,
      opacity: 0.88
    });
    const pillarGeom = new THREE.BoxGeometry(
      RENDER.PILLAR_WIDTH,
      RENDER.PILLAR_HEIGHT,
      RENDER.PILLAR_WIDTH
    );
    const stripGeom = new THREE.BoxGeometry(
      RENDER.PILLAR_WIDTH * 1.06,
      RENDER.PILLAR_HEIGHT * 0.82,
      0.14
    );
    const capGeom = new THREE.BoxGeometry(
      RENDER.PILLAR_WIDTH * 1.25,
      0.24,
      RENDER.PILLAR_WIDTH * 1.25
    );

    const corners: Array<[number, number]> = [
      [-RENDER.PILLAR_OFFSET, -RENDER.PILLAR_OFFSET],
      [RENDER.PILLAR_OFFSET, -RENDER.PILLAR_OFFSET],
      [-RENDER.PILLAR_OFFSET, RENDER.PILLAR_OFFSET],
      [RENDER.PILLAR_OFFSET, RENDER.PILLAR_OFFSET]
    ];
    for (const [cx, cz] of corners) {
      const pillarGroup = new THREE.Group();
      pillarGroup.position.set(cx, RENDER.PILLAR_HEIGHT * 0.5 - 0.5, cz);

      const core = new THREE.Mesh(pillarGeom, pillarMat);
      pillarGroup.add(core);

      const stripA = new THREE.Mesh(stripGeom, pillarGlowMat);
      pillarGroup.add(stripA);

      const stripB = new THREE.Mesh(stripGeom, pillarGlowMat);
      stripB.rotation.y = Math.PI * 0.5;
      pillarGroup.add(stripB);

      const beacon = new THREE.Mesh(capGeom, pillarGlowMat);
      beacon.position.y = RENDER.PILLAR_HEIGHT * 0.5 + 0.08;
      pillarGroup.add(beacon);

      this.scene.add(pillarGroup);
    }

    // 2 giant counter-rotating external holographic rings
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: RENDER.HOLO_RING_INNER_COLOR,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.outerHoloRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(RENDER.HOLO_RING_INNER_RADIUS, RENDER.HOLO_RING_INNER_TUBE, 8, 64),
      innerRingMat
    );
    this.outerHoloRingInner.rotation.x = Math.PI * 0.5;
    this.outerHoloRingInner.position.y = RENDER.HOLO_RING_INNER_Y;
    this.scene.add(this.outerHoloRingInner);

    const outerRingMat = new THREE.MeshBasicMaterial({
      color: RENDER.HOLO_RING_OUTER_COLOR,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.outerHoloRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(RENDER.HOLO_RING_OUTER_RADIUS, RENDER.HOLO_RING_OUTER_TUBE, 8, 72),
      outerRingMat
    );
    this.outerHoloRingOuter.rotation.x = Math.PI * 0.5;
    this.outerHoloRingOuter.position.y = RENDER.HOLO_RING_OUTER_Y;
    this.scene.add(this.outerHoloRingOuter);

    // Solid diorama cube walls (procedural scanline energy barriers + crisp wireframe frame)
    const wallBoxGeom = new THREE.BoxGeometry(width, ARENA.WALL_HEIGHT, depth);
    const sideWallMat = new THREE.MeshBasicMaterial({
      color: RENDER.WALL_COLOR,
      map: this.textures.wallMap,
      transparent: true,
      opacity: RENDER.WALL_OPACITY,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const invisibleFaceMat = new THREE.MeshBasicMaterial({
      visible: false
    });
    const wallMesh = new THREE.Mesh(wallBoxGeom, [
      sideWallMat,
      sideWallMat,
      invisibleFaceMat,
      invisibleFaceMat,
      sideWallMat,
      sideWallMat
    ]);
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

    // 4 Low Obstacles using arena-block.glb enhanced with procedural panel texture
    for (const obs of ARENA.OBSTACLES) {
      const block = this.assets.cloneWithUniqueMaterials(this.models.obstacleBlock);
      block.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          if (obj.material.name !== 'block_trim') {
            obj.material.map = this.textures.obstacleMap;
            obj.material.color.setHex(0xdbeafe);
            obj.material.roughness = 0.42;
            obj.material.metalness = 0.48;
            obj.material.needsUpdate = true;
          }
        }
      });
      block.scale.set(obs.width, obs.height, obs.depth);
      block.position.set(obs.x, ARENA.FLOOR_Y, obs.z);
      this.scene.add(block);
    }
  }

  private getLoadoutVisualKey(loadout: Loadout): string {
    return `${loadout.body}|${loadout.gun}|${loadout.legs}|${loadout.paint ?? 'factory'}`;
  }

  public syncRobosForLoadout(sim: ArenaSimulation): void {
    for (let i = 0; i < 2; i++) {
      const robo = sim.robos[i];
      const existing = this.roboVisuals[i];
      const key = this.getLoadoutVisualKey(robo.loadout);
      if (existing && existing.visualKey === key) {
        continue;
      }
      if (existing) {
        this.scene.remove(existing.root);
        this.scene.remove(existing.shadow);
      }
      this.roboVisuals[i] = this.createRoboVisual(robo, key);
    }
  }

  private createRoboVisual(robo: RoboState, visualKey: string): RoboVisual {
    const root = new THREE.Group();
    const modelHolder = this.assets.assembleRoboModel(this.models, robo.loadout);
    root.add(modelHolder);

    const materials: THREE.MeshStandardMaterial[] = [];
    const baseEmissives: THREE.Color[] = [];
    modelHolder.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        materials.push(obj.material);
        baseEmissives.push(obj.material.emissive.clone());
      }
    });

    const rig = extractArticulatedRig(modelHolder);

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
      visualKey,
      rig,
      shadow,
      ring,
      shield,
      muzzleFlash,
      muzzleFlashTimer: 0,
      materials,
      baseEmissives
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
    for (const ev of sim.events.vfx) {
      this.vfx.emit(ev);
    }
  }

  public updateGaragePreview(loadout: Loadout, triggerSwapPulse: boolean): void {
    this.garage.setLoadout(loadout, triggerSwapPulse);
  }

  public render(sim: ArenaSimulation, garageMode: boolean): void {
    const nowMs = performance.now();
    const renderDt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastRenderTimeMs) / 1000));
    this.lastRenderTimeMs = nowMs;
    const timeSec = nowMs * 0.001;

    this.garage.setActive(garageMode);
    if (garageMode) {
      this.garage.update(timeSec, renderDt);
      this.renderer.render(this.garage.scene, this.garage.camera);
      return;
    }

    if (this.outerHoloRingInner) {
      this.outerHoloRingInner.rotation.z += RENDER.HOLO_RING_INNER_SPEED * renderDt;
    }
    if (this.outerHoloRingOuter) {
      this.outerHoloRingOuter.rotation.z += RENDER.HOLO_RING_OUTER_SPEED * renderDt;
    }

    this.syncRobosForLoadout(sim);

    this.updateRoboVisual(this.roboVisuals[0], sim.robos[0], sim.robos[1], sim.tickCount, timeSec, renderDt);
    this.updateRoboVisual(this.roboVisuals[1], sim.robos[1], sim.robos[0], sim.tickCount, timeSec, renderDt);
    this.syncGuns(sim);
    this.syncBombs(sim, timeSec);
    this.syncPods(sim, timeSec);
    this.syncBlasts(sim);
    this.syncDashGhosts(sim);
    this.vfx.update(renderDt);

    this.updateDynamicCamera(sim);

    this.renderer.render(this.scene, this.camera);
  }

  private updateRoboVisual(
    vis: RoboVisual | null,
    robo: RoboState,
    opponent: RoboState,
    tickCount: number,
    timeSec: number,
    dt: number
  ): void {
    if (!vis) return;

    const body = BODIES[robo.loadout.body];

    // Position & facing driven by deterministic 60 Hz simulation
    vis.root.position.set(robo.pos.x, robo.pos.y, robo.pos.z);
    vis.root.rotation.set(0, robo.facingYaw, 0);

    // Articulated procedural animation on all body joints
    this.animator.update(vis.rig, vis.modelHolder, robo, opponent.pos, timeSec, dt);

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
      let group = this.gunMeshes.get(g.id);
      if (!group) {
        group = new THREE.Group();
        const coreGeom =
          g.kind === 'wave'
            ? this.gunWaveGeom
            : g.kind === 'flame'
              ? this.gunFlameGeom
              : this.gunGeom;
        const core = new THREE.Mesh(
          coreGeom,
          new THREE.MeshBasicMaterial({ color: g.color })
        );
        const trail = new THREE.Mesh(
          this.gunTrailGeom,
          new THREE.MeshBasicMaterial({
            color: g.color,
            transparent: true,
            opacity: RENDER.GUN_TRAIL_OPACITY,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
          })
        );
        trail.position.z = -RENDER.GUN_TRAIL_LENGTH * 0.55;
        group.add(core);
        group.add(trail);
        this.scene.add(group);
        this.gunMeshes.set(g.id, group);
      }
      group.position.set(g.pos.x, g.pos.y, g.pos.z);
      group.lookAt(g.pos.x + g.vel.x, g.pos.y + g.vel.y, g.pos.z + g.vel.z);
      const scale = g.radius / 0.2;
      group.scale.set(scale, scale, scale * 1.25);
    }

    for (const [id, group] of this.gunMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(group);
        group.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            (obj.material as THREE.Material).dispose();
          }
        });
        this.gunMeshes.delete(id);
      }
    }
  }

  private syncBombs(sim: ArenaSimulation, timeSec: number): void {
    const activeIds = new Set<number>();
    const pulse =
      RENDER.DANGER_RING_BASE_OPACITY +
      Math.sin(timeSec * RENDER.DANGER_RING_PULSE_SPEED) * RENDER.DANGER_RING_PULSE_OPACITY;

    for (const b of sim.bombs) {
      activeIds.add(b.id);
      let entry = this.bombMeshes.get(b.id);
      if (!entry) {
        const mesh = new THREE.Mesh(
          this.bombGeom,
          new THREE.MeshStandardMaterial({
            color: b.color,
            emissive: b.color,
            emissiveIntensity: 0.65,
            roughness: 0.28
          })
        );
        const shadow = new THREE.Mesh(
          this.shadowGeom,
          new THREE.MeshBasicMaterial({
            color: 0x030712,
            transparent: true,
            opacity: 0.42,
            depthWrite: false
          })
        );
        const dangerRing = new THREE.Mesh(
          this.dangerRingGeom,
          new THREE.MeshBasicMaterial({
            color: b.color,
            transparent: true,
            opacity: RENDER.DANGER_RING_BASE_OPACITY,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        const trailBeads: THREE.Mesh[] = [];
        for (let k = 0; k < RENDER.BOMB_TRAIL_BEADS; k++) {
          const bead = new THREE.Mesh(
            this.bombTrailGeom,
            new THREE.MeshBasicMaterial({
              color: b.color,
              transparent: true,
              opacity: RENDER.BOMB_TRAIL_OPACITY * (1 - k / (RENDER.BOMB_TRAIL_BEADS + 1)),
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          this.scene.add(bead);
          trailBeads.push(bead);
        }
        this.scene.add(mesh);
        this.scene.add(shadow);
        this.scene.add(dangerRing);
        entry = { mesh, shadow, dangerRing, trailBeads };
        this.bombMeshes.set(b.id, entry);
      }
      entry.mesh.position.set(b.pos.x, b.pos.y, b.pos.z);
      if (b.isGeoTrap && b.trapState !== 'flying') {
        entry.mesh.scale.set(1.15, 0.45, 1.15);
        entry.mesh.rotation.y += 0.08;
        for (const bead of entry.trailBeads) {
          bead.visible = false;
        }
      } else {
        entry.mesh.scale.setScalar(1);
        entry.mesh.rotation.x += 0.14;
        entry.mesh.rotation.z += 0.11;
        // Trailing luminous arc beads behind the bomb
        for (let k = 0; k < entry.trailBeads.length; k++) {
          const dtBack = (k + 1) * RENDER.BOMB_TRAIL_SPACING;
          const bx = b.pos.x - b.vel.x * dtBack;
          const by = Math.max(
            0.08,
            b.pos.y - b.vel.y * dtBack - 0.5 * b.gravity * dtBack * dtBack
          );
          const bz = b.pos.z - b.vel.z * dtBack;
          const bead = entry.trailBeads[k];
          bead.visible = true;
          bead.position.set(bx, by, bz);
          bead.scale.setScalar(1 - k * 0.18);
        }
      }

      const surfaceY = this.getSurfaceHeightAt(b.pos.x, b.pos.z, b.pos.y);
      entry.shadow.position.set(b.pos.x, surfaceY + 0.025, b.pos.z);
      entry.shadow.scale.setScalar(0.5);

      entry.dangerRing.position.set(b.pos.x, surfaceY + 0.04, b.pos.z);
      entry.dangerRing.scale.setScalar(
        b.isGeoTrap && b.trapState !== 'flying' ? b.trapTriggerRadius : b.blastRadius
      );
      (entry.dangerRing.material as THREE.MeshBasicMaterial).opacity = pulse;
    }

    for (const [id, entry] of this.bombMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.mesh);
        this.scene.remove(entry.shadow);
        this.scene.remove(entry.dangerRing);
        (entry.mesh.material as THREE.Material).dispose();
        (entry.shadow.material as THREE.Material).dispose();
        (entry.dangerRing.material as THREE.Material).dispose();
        for (const bead of entry.trailBeads) {
          this.scene.remove(bead);
          (bead.material as THREE.Material).dispose();
        }
        this.bombMeshes.delete(id);
      }
    }
  }

  private syncPods(sim: ArenaSimulation, timeSec: number): void {
    const activeIds = new Set<number>();
    const pulse =
      RENDER.DANGER_RING_BASE_OPACITY * 0.8 +
      Math.sin(timeSec * RENDER.DANGER_RING_PULSE_SPEED * 0.8) *
        (RENDER.DANGER_RING_PULSE_OPACITY * 0.75);

    for (const p of sim.pods) {
      activeIds.add(p.id);
      let entry = this.podMeshes.get(p.id);
      if (!entry) {
        const geom =
          p.behavior === 'seeker' || p.behavior === 'twin'
            ? this.seekerPodGeom
            : p.behavior === 'spider'
              ? this.spiderPodGeom
              : p.behavior === 'dolphin'
                ? this.dolphinPodGeom
                : p.behavior === 'wall'
                  ? this.wallPodGeom
                  : this.satPodGeom;
        const mesh = new THREE.Mesh(
          geom,
          new THREE.MeshStandardMaterial({
            color: p.color,
            emissive: p.color,
            emissiveIntensity: 0.5,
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
        const dangerRing = new THREE.Mesh(
          this.dangerRingGeom,
          new THREE.MeshBasicMaterial({
            color: p.color,
            transparent: true,
            opacity: RENDER.DANGER_RING_BASE_OPACITY * 0.8,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.scene.add(shadow);
        this.scene.add(dangerRing);
        entry = { mesh, shadow, dangerRing };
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

      entry.dangerRing.position.set(p.pos.x, surfaceY + 0.038, p.pos.z);
      entry.dangerRing.scale.setScalar(p.phase === 'active' ? p.blastRadius * 0.85 : p.triggerRadius);
      (entry.dangerRing.material as THREE.MeshBasicMaterial).opacity =
        p.phase === 'active' ? pulse : pulse * 0.5;
    }

    for (const [id, entry] of this.podMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.mesh);
        this.scene.remove(entry.shadow);
        this.scene.remove(entry.dangerRing);
        (entry.mesh.material as THREE.Material).dispose();
        (entry.shadow.material as THREE.Material).dispose();
        (entry.dangerRing.material as THREE.Material).dispose();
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
        const geom =
          b.shape === 'shockwave'
            ? this.shockwaveGeom
            : b.shape === 'wall'
              ? this.wallBlastGeom
              : this.blastGeom;
        mesh = new THREE.Mesh(
          geom,
          new THREE.MeshBasicMaterial({
            color: b.color,
            transparent: true,
            opacity: 0.62,
            side: b.shape === 'sphere' ? THREE.FrontSide : THREE.DoubleSide,
            blending: b.shape === 'wall' ? THREE.AdditiveBlending : THREE.NormalBlending,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.blastMeshes.set(b.id, mesh);
      }
      const progress = 1 - b.remainingFrames / Math.max(b.totalFrames, 1);
      const mat = mesh.material as THREE.MeshBasicMaterial;

      if (b.shape === 'shockwave') {
        const curRadius =
          b.radius *
          (COMBAT.SHOCKWAVE_MIN_RADIUS_RATIO +
            (1 - COMBAT.SHOCKWAVE_MIN_RADIUS_RATIO) * Math.min(1, progress * 1.15));
        mesh.position.set(b.pos.x, b.pos.y + b.height * 0.45, b.pos.z);
        mesh.scale.set(curRadius, b.height * (1 - progress * 0.45), curRadius);
        mat.opacity = Math.pow(Math.max(0, 1 - progress), COMBAT.BLAST_VISUAL_FADE_POWER) * 0.72;
      } else if (b.shape === 'wall') {
        const openScale = Math.min(1, progress * 6.5);
        mesh.position.set(b.pos.x, b.pos.y + b.height * 0.5 * openScale, b.pos.z);
        mesh.rotation.set(0, b.yaw, 0);
        mesh.scale.set(b.halfWidth * 2, b.height * openScale, 1);
        const fadeOut = b.remainingFrames < 18 ? b.remainingFrames / 18 : 1;
        mat.opacity = 0.46 * fadeOut;
      } else {
        const radiusScale =
          b.radius * (0.45 + 0.6 * Math.sin(Math.min(1, progress * 1.4) * Math.PI * 0.5));
        mesh.position.set(b.pos.x, b.pos.y, b.pos.z);
        mesh.scale.setScalar(radiusScale);
        mat.opacity = Math.pow(Math.max(0, 1 - progress), COMBAT.BLAST_VISUAL_FADE_POWER) * 0.68;
      }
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
    this.garage.resize(window.innerWidth, window.innerHeight);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };
}
