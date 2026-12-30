import * as THREE from 'three';
import {
  ARENA,
  ARENA_PRESETS,
  CAMERA,
  COMBAT,
  DEFAULT_ARENA,
  PHYSICS,
  RENDER,
  type ArenaId,
  type ObstacleBox
} from '../config/physics';
import { BODIES, GUNS, type Loadout } from '../config/parts';
import { clamp } from '../sim/math';
import type { ArenaSimulation } from '../sim/simulation';
import type { RoboState } from '../sim/types';
import { AssetLoader, type LoadedModels } from './assetLoader';
import { GarageStage } from './garageStage';
import { extractArticulatedRig, RoboAnimator, type ArticulatedRig } from './roboAnimator';
import {
  createArenaTextures,
  createStudioEnvironmentMap,
  type ArenaTextures
} from './textures';
import { VfxSystem } from './vfxSystem';

interface RoboVisual {
  root: THREE.Group;
  modelHolder: THREE.Group;
  visualKey: string;
  rig: ArticulatedRig;
  shadow: THREE.Mesh;
  ring: THREE.Mesh;
  shield: THREE.Mesh;
  muzzleFlash: THREE.Sprite;
  muzzleLightning: THREE.Sprite;
  muzzleFlashTimer: number;
  materials: THREE.MeshStandardMaterial[];
  baseEmissives: THREE.Color[];
}

interface GunVisualEntry {
  group: THREE.Group;
  arcLines: THREE.Line[];
  lightningSprite: THREE.Sprite;
  flareSprite: THREE.Sprite;
  spinRings: THREE.Mesh[];
}

export class ArenaRenderer {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private roboVisuals: [RoboVisual | null, RoboVisual | null] = [null, null];

  private dirLight!: THREE.DirectionalLight;
  private fillLight!: THREE.DirectionalLight;
  private rimLight!: THREE.DirectionalLight;
  private arenaGroup = new THREE.Group();
  private currentArenaId: ArenaId | null = null;

  private skyDome: THREE.Mesh | null = null;
  private holoDomeGrid: THREE.LineSegments | null = null;
  private outerHoloRingInner: THREE.Mesh | null = null;
  private outerHoloRingOuter: THREE.Mesh | null = null;

  private gunMeshes = new Map<number, GunVisualEntry>();
  private bombMeshes = new Map<
    number,
    { mesh: THREE.Mesh; shadow: THREE.Mesh; dangerRing: THREE.Mesh; trailBeads: THREE.Mesh[] }
  >();
  private podMeshes = new Map<
    number,
    { mesh: THREE.Mesh; shadow: THREE.Mesh; dangerRing: THREE.Mesh }
  >();
  private blastMeshes = new Map<number, THREE.Object3D>();
  private ghostMeshes = new Map<number, THREE.Mesh>();

  private textures: ArenaTextures;
  private vfx: VfxSystem;
  private garage: GarageStage;
  private animator = new RoboAnimator();
  private lastRenderTimeMs = performance.now();

  // Shared lightweight geometries for realistic Gundam beam shots & ordnance
  private beamCoreGeom = new THREE.CylinderGeometry(0.06, 0.06, 1.15, 6);
  private beamAuraGeom = new THREE.CylinderGeometry(0.16, 0.12, 1.4, 8);
  private sniperRingGeom = new THREE.TorusGeometry(0.32, 0.04, 6, 14);
  private gunWaveGeom = new THREE.TorusGeometry(0.32, 0.085, 6, 16);
  private gunFlameGeom = new THREE.DodecahedronGeometry(0.28, 0);
  private gunTrailGeom = new THREE.ConeGeometry(0.14, RENDER.GUN_TRAIL_LENGTH, 6, 1, true);
  private bombGeom = new THREE.SphereGeometry(0.32, 12, 10);
  private bombTrailGeom = new THREE.SphereGeometry(0.14, 8, 6);
  private seekerPodGeom = new THREE.OctahedronGeometry(0.36, 0);
  private spiderPodGeom = new THREE.CylinderGeometry(0.36, 0.42, 0.24, 6);
  private satPodGeom = new THREE.TorusGeometry(0.34, 0.1, 8, 14);
  private dolphinPodGeom = new THREE.ConeGeometry(0.32, 0.68, 6);
  private wallPodGeom = new THREE.BoxGeometry(0.56, 0.4, 0.26);
  private blastGeom = new THREE.SphereGeometry(1, 16, 12);
  private blastWireGeom = new THREE.IcosahedronGeometry(1.06, 1);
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
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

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

    this.beamCoreGeom.rotateX(Math.PI * 0.5);
    this.beamAuraGeom.rotateX(Math.PI * 0.5);
    this.gunTrailGeom.rotateX(-Math.PI * 0.5);
    this.dolphinPodGeom.rotateX(Math.PI * 0.5);
    this.shadowGeom.rotateX(-Math.PI * 0.5);
    this.dangerRingGeom.rotateX(-Math.PI * 0.5);

    this.textures = createArenaTextures();
    this.assets.setSurfaceTextures({
      mechaArmorMap: this.textures.mechaArmorMap,
      mechaArmorNormalMap: this.textures.mechaArmorNormalMap,
      weaponMetalMap: this.textures.weaponMetalMap,
      weaponMetalNormalMap: this.textures.weaponMetalNormalMap
    });

    // Studio/colony PMREM IBL reflection map for realistic metallic specular highlights
    const envMap = createStudioEnvironmentMap(this.renderer);
    this.scene.environment = envMap;

    this.vfx = new VfxSystem(
      this.scene,
      this.textures.beamFlareMap,
      this.textures.lightningArcMap
    );
    this.garage = new GarageStage(
      canvas,
      assets,
      models,
      this.textures.colonySkyboxMap,
      envMap
    );

    this.buildLights();
    this.buildSkyDome();
    this.scene.add(this.arenaGroup);
    this.syncArenaEnvironment(DEFAULT_ARENA);

    window.addEventListener('resize', this.onResize);
  }

  private buildLights(): void {
    const ambient = new THREE.AmbientLight(0xdbeafe, RENDER.AMBIENT_INTENSITY);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(
      RENDER.HEMI_SKY,
      RENDER.HEMI_GROUND,
      RENDER.HEMI_INTENSITY
    );
    this.scene.add(hemi);

    this.dirLight = new THREE.DirectionalLight(RENDER.DIR_LIGHT_COLOR, RENDER.DIR_LIGHT_INTENSITY);
    this.dirLight.position.set(
      RENDER.DIR_LIGHT_POS[0],
      RENDER.DIR_LIGHT_POS[1],
      RENDER.DIR_LIGHT_POS[2]
    );
    this.scene.add(this.dirLight);

    this.fillLight = new THREE.DirectionalLight(RENDER.FILL_LIGHT_COLOR, RENDER.FILL_LIGHT_INTENSITY);
    this.fillLight.position.set(
      RENDER.FILL_LIGHT_POS[0],
      RENDER.FILL_LIGHT_POS[1],
      RENDER.FILL_LIGHT_POS[2]
    );
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight(RENDER.RIM_LIGHT_COLOR, RENDER.RIM_LIGHT_INTENSITY);
    this.rimLight.position.set(
      RENDER.RIM_LIGHT_POS[0],
      RENDER.RIM_LIGHT_POS[1],
      RENDER.RIM_LIGHT_POS[2]
    );
    this.scene.add(this.rimLight);
  }

  private buildSkyDome(): void {
    const domeGeom = new THREE.SphereGeometry(RENDER.SKYDOME_RADIUS, 32, 20);
    const domeMat = new THREE.MeshBasicMaterial({
      map: this.textures.colonySkyboxMap,
      side: THREE.BackSide,
      fog: false,
      color: 0xb8d4f2
    });
    this.skyDome = new THREE.Mesh(domeGeom, domeMat);
    this.scene.add(this.skyDome);

    // Subtle virtual-sim geodesic wireframe inside the sky dome so the hyper-real scene retains its Holosseum VR identity
    const holoSphere = new THREE.IcosahedronGeometry(RENDER.SKYDOME_RADIUS - 4, 2);
    this.holoDomeGrid = new THREE.LineSegments(
      new THREE.WireframeGeometry(holoSphere),
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: RENDER.HOLO_DOME_GRID_OPACITY,
        fog: false
      })
    );
    this.scene.add(this.holoDomeGrid);
  }

  private clearArenaGroup(): void {
    while (this.arenaGroup.children.length > 0) {
      const child = this.arenaGroup.children[0];
      this.arenaGroup.remove(child);
    }
    this.outerHoloRingInner = null;
    this.outerHoloRingOuter = null;
  }

  public syncArenaEnvironment(arenaId: ArenaId): void {
    if (this.currentArenaId === arenaId) return;
    this.currentArenaId = arenaId;

    this.clearArenaGroup();

    const preset = ARENA_PRESETS[arenaId];
    this.renderer.setClearColor(preset.clearColor);
    this.scene.fog = new THREE.Fog(preset.fogColor, RENDER.FOG_NEAR, RENDER.FOG_FAR);
    this.dirLight.color.setHex(preset.keyLightColor);
    this.dirLight.intensity = preset.keyLightIntensity;
    this.fillLight.color.setHex(preset.fillLightColor);
    this.rimLight.color.setHex(preset.rimLightColor);

    const width = ARENA.HALF_WIDTH * 2;
    const depth = ARENA.HALF_DEPTH * 2;

    // 1. Arena deck floor (Nano Banana AI floor texture for orbital/urban, procedural for holosseum)
    const floorMap =
      arenaId === 'orbital'
        ? this.textures.orbitalFloorMap
        : arenaId === 'urban'
          ? this.textures.urbanFloorMap
          : this.textures.holosseumFloorMap;

    const floorNormal =
      arenaId === 'orbital'
        ? this.textures.orbitalFloorNormalMap
        : arenaId === 'urban'
          ? this.textures.urbanFloorNormalMap
          : null;

    const floorMat = new THREE.MeshStandardMaterial({
      color: preset.floorTint,
      map: floorMap,
      normalMap: floorNormal,
      normalScale: new THREE.Vector2(RENDER.FLOOR_NORMAL_SCALE, RENDER.FLOOR_NORMAL_SCALE),
      roughness: arenaId === 'urban' ? 0.68 : 0.44,
      metalness: arenaId === 'urban' ? 0.22 : 0.42,
      envMapIntensity: RENDER.ENV_MAP_INTENSITY * 0.85
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.5, depth), floorMat);
    floor.position.set(0, -0.25, 0);
    this.arenaGroup.add(floor);

    // 2. Chamfered structural Holosseum projection plinth beneath arena
    const baseMat = new THREE.MeshStandardMaterial({
      color: RENDER.BASE_COLOR,
      map: this.textures.weaponMetalMap,
      roughness: 0.52,
      metalness: 0.58
    });
    const trimMat = new THREE.MeshBasicMaterial({
      color: preset.wallEdgeColor,
      transparent: true,
      opacity: 0.72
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
    this.arenaGroup.add(upperBase);

    const upperTrim = new THREE.Mesh(
      new THREE.BoxGeometry(
        width + RENDER.BASE_UPPER_MARGIN * 2 + 0.14,
        0.1,
        depth + RENDER.BASE_UPPER_MARGIN * 2 + 0.14
      ),
      trimMat
    );
    upperTrim.position.set(0, -0.52, 0);
    this.arenaGroup.add(upperTrim);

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
    this.arenaGroup.add(lowerBase);

    // 3. Arena-specific realistic exterior diorama props
    if (arenaId === 'orbital') {
      this.buildOrbitalHangarDiorama(preset.wallEdgeColor);
    } else if (arenaId === 'urban') {
      this.buildUrbanSkylineDiorama(preset.wallEdgeColor);
    } else {
      this.buildHolosseumDiorama(preset.wallEdgeColor);
    }

    // 4. Translucent Holosseum containment field walls (virtual-sim boundary)
    const wallBoxGeom = new THREE.BoxGeometry(width, ARENA.WALL_HEIGHT, depth);
    const sideWallMat = new THREE.MeshBasicMaterial({
      color: preset.wallColor,
      map: this.textures.wallMap,
      transparent: true,
      opacity: arenaId === 'holosseum' ? RENDER.WALL_OPACITY : RENDER.WALL_OPACITY * 0.72,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const invisibleFaceMat = new THREE.MeshBasicMaterial({ visible: false });
    const wallMesh = new THREE.Mesh(wallBoxGeom, [
      sideWallMat,
      sideWallMat,
      invisibleFaceMat,
      invisibleFaceMat,
      sideWallMat,
      sideWallMat
    ]);
    wallMesh.position.set(0, ARENA.WALL_HEIGHT * 0.5, 0);
    this.arenaGroup.add(wallMesh);

    const wallEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(wallBoxGeom),
      new THREE.LineBasicMaterial({
        color: preset.wallEdgeColor,
        transparent: true,
        opacity: RENDER.WALL_EDGE_OPACITY
      })
    );
    wallEdges.position.copy(wallMesh.position);
    this.arenaGroup.add(wallEdges);

    // 5. Tactical cover obstacles for the active arena
    const template = arenaId === 'urban' ? this.models.urbanBuilding : this.models.obstacleBlock;
    for (const obs of preset.obstacles) {
      const block = this.assets.cloneWithUniqueMaterials(template);
      block.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          if (arenaId !== 'urban' && obj.material.name === 'block_body') {
            obj.material.map = this.textures.weaponMetalMap;
            obj.material.bumpMap = this.textures.weaponMetalMap;
            obj.material.bumpScale = 0.02;
            obj.material.color.setHex(0x8ba2bf);
            obj.material.needsUpdate = true;
          } else if (arenaId === 'urban' && obj.material.name === 'urban_concrete') {
            obj.material.map = this.textures.mechaArmorMap;
            obj.material.color.setHex(0x64748b);
            obj.material.needsUpdate = true;
          }
        }
      });
      block.scale.set(obs.width, obs.height, obs.depth);
      block.position.set(obs.x, ARENA.FLOOR_Y, obs.z);
      this.arenaGroup.add(block);
    }
  }

  private buildOrbitalHangarDiorama(accentColor: number): void {
    // Heavy industrial Gundam launch-bay gantry arches framing the arena outside playable bounds
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x3b4a62,
      map: this.textures.weaponMetalMap,
      roughness: 0.45,
      metalness: 0.65
    });
    const hazardMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.4,
      metalness: 0.35
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.85
    });

    const archPositions = [-8.5, 0, 8.5];
    for (const zPos of archPositions) {
      // Left & right towering launch gantry columns
      for (const side of [-1, 1]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(1.1, 11.5, 1.3), steelMat);
        col.position.set(side * 14.4, 4.8, zPos);
        this.arenaGroup.add(col);

        const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.55, 1.36), hazardMat);
        stripe.position.set(side * 14.4, 0.6, zPos);
        this.arenaGroup.add(stripe);

        const stripLight = new THREE.Mesh(new THREE.BoxGeometry(0.16, 9.2, 0.25), glowMat);
        stripLight.position.set(side * 13.78, 4.8, zPos);
        this.arenaGroup.add(stripLight);
      }
      // Overhead hangar crane truss spanning across the bay
      const overheadBeam = new THREE.Mesh(new THREE.BoxGeometry(29.8, 0.72, 0.9), steelMat);
      overheadBeam.position.set(0, 10.6, zPos);
      this.arenaGroup.add(overheadBeam);
    }

    // Flanking orbital deck catwalks + colony ring
    this.addOuterHoloRings(accentColor, 0x38bdf8);
  }

  private buildUrbanSkylineDiorama(accentColor: number): void {
    // 360° surrounding metropolitan skyscraper skyline (outside playable area, hyper-real VR city feel)
    const bldgMatA = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      map: this.textures.mechaArmorMap,
      roughness: 0.55,
      metalness: 0.4
    });
    const bldgMatB = new THREE.MeshStandardMaterial({
      color: 0x172033,
      map: this.textures.weaponMetalMap,
      roughness: 0.5,
      metalness: 0.5
    });
    const winCyanMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75
    });
    const winAmberMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.72
    });
    const holoEdgeMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.28
    });

    const towers: Array<[number, number, number, number, number]> = [
      [-17, -15, 4.2, 16, 4.0],
      [-10, -18, 5.0, 22, 4.5],
      [-2, -19, 4.6, 14, 4.2],
      [6, -18, 5.4, 24, 4.4],
      [15, -16, 4.8, 18, 4.6],
      [-19, -6, 4.4, 15, 4.8],
      [-18, 4, 4.8, 20, 4.6],
      [-17, 14, 4.5, 13, 4.5],
      [19, -7, 4.6, 19, 4.6],
      [18, 3, 4.4, 15, 5.0],
      [17, 14, 4.8, 17, 4.4],
      [-8, 19, 5.2, 12, 4.2],
      [3, 20, 4.8, 14, 4.4]
    ];

    for (let i = 0; i < towers.length; i++) {
      const [tx, tz, tw, th, td] = towers[i];
      const tower = new THREE.Group();
      tower.position.set(tx, -1.6, tz);

      const geom = new THREE.BoxGeometry(tw, th, td);
      const mesh = new THREE.Mesh(geom, i % 2 === 0 ? bldgMatA : bldgMatB);
      mesh.position.y = th * 0.5;
      tower.add(mesh);

      // Subtle virtual-sim glowing cyan wireframe edges on skyline buildings
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geom), holoEdgeMat);
      edges.position.y = th * 0.5;
      tower.add(edges);

      // Horizontal lit window floor bands
      const bandCount = Math.floor(th / 3.4);
      const winMat = i % 3 === 0 ? winAmberMat : winCyanMat;
      for (let b = 1; b <= bandCount; b++) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.08, 0.24, td + 0.08), winMat);
        band.position.y = b * 3.1;
        tower.add(band);
      }

      this.arenaGroup.add(tower);
    }

    this.addOuterHoloRings(accentColor, 0x22d3ee);
  }

  private buildHolosseumDiorama(accentColor: number): void {
    const pillarMat = new THREE.MeshStandardMaterial({
      color: RENDER.PILLAR_BODY_COLOR,
      map: this.textures.weaponMetalMap,
      roughness: 0.42,
      metalness: 0.58
    });
    const pillarGlowMat = new THREE.MeshBasicMaterial({
      color: accentColor,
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

      pillarGroup.add(new THREE.Mesh(pillarGeom, pillarMat));
      pillarGroup.add(new THREE.Mesh(stripGeom, pillarGlowMat));

      const stripB = new THREE.Mesh(stripGeom, pillarGlowMat);
      stripB.rotation.y = Math.PI * 0.5;
      pillarGroup.add(stripB);

      const beacon = new THREE.Mesh(capGeom, pillarGlowMat);
      beacon.position.y = RENDER.PILLAR_HEIGHT * 0.5 + 0.08;
      pillarGroup.add(beacon);

      this.arenaGroup.add(pillarGroup);
    }

    this.addOuterHoloRings(RENDER.HOLO_RING_INNER_COLOR, RENDER.HOLO_RING_OUTER_COLOR);
  }

  private addOuterHoloRings(innerColor: number, outerColor: number): void {
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: innerColor,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.outerHoloRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(RENDER.HOLO_RING_INNER_RADIUS, RENDER.HOLO_RING_INNER_TUBE, 8, 64),
      innerRingMat
    );
    this.outerHoloRingInner.rotation.x = Math.PI * 0.5;
    this.outerHoloRingInner.position.y = RENDER.HOLO_RING_INNER_Y;
    this.arenaGroup.add(this.outerHoloRingInner);

    const outerRingMat = new THREE.MeshBasicMaterial({
      color: outerColor,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.outerHoloRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(RENDER.HOLO_RING_OUTER_RADIUS, RENDER.HOLO_RING_OUTER_TUBE, 8, 72),
      outerRingMat
    );
    this.outerHoloRingOuter.rotation.x = Math.PI * 0.5;
    this.outerHoloRingOuter.position.y = RENDER.HOLO_RING_OUTER_Y;
    this.arenaGroup.add(this.outerHoloRingOuter);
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

    // Realistic Gundam dual-layer beam + crackling electric muzzle flash attached at gun barrel tip
    const gunSpec = GUNS[robo.loadout.gun];
    const muzzleFlash = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.beamFlareMap,
        color: gunSpec.color,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    muzzleFlash.visible = false;

    const muzzleLightning = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.lightningArcMap,
        color: gunSpec.color,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    muzzleLightning.visible = false;

    const gunMount = modelHolder.getObjectByName('gun_mount');
    if (gunMount) {
      const tipZ = robo.loadout.gun === 'sniper' ? 1.32 : robo.loadout.gun === 'basic' ? 0.96 : 0.82;
      muzzleFlash.position.set(0, 0.04, tipZ);
      muzzleLightning.position.set(0, 0.04, tipZ + 0.05);
      gunMount.add(muzzleFlash, muzzleLightning);
    } else {
      muzzleFlash.position.set(
        COMBAT.MUZZLE_OFFSET_RIGHT,
        COMBAT.MUZZLE_OFFSET_Y,
        COMBAT.MUZZLE_OFFSET_FORWARD + 0.35
      );
      muzzleLightning.position.copy(muzzleFlash.position);
      root.add(muzzleFlash, muzzleLightning);
    }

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
      muzzleLightning,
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
      if (vis) {
        vis.muzzleFlashTimer = 5;
        const worldTip = new THREE.Vector3();
        vis.muzzleFlash.getWorldPosition(worldTip);
        const gunColor = GUNS[sim.robos[owner].loadout.gun].color;
        this.vfx.emitMuzzleBurst(worldTip.x, worldTip.y, worldTip.z, gunColor);
      }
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

    this.syncArenaEnvironment(sim.arenaId);

    if (this.skyDome) {
      this.skyDome.rotation.y += RENDER.SKYDOME_ROTATE_SPEED * renderDt;
    }
    if (this.holoDomeGrid) {
      this.holoDomeGrid.rotation.y -= RENDER.SKYDOME_ROTATE_SPEED * 1.4 * renderDt;
    }
    if (this.outerHoloRingInner) {
      this.outerHoloRingInner.rotation.z += RENDER.HOLO_RING_INNER_SPEED * renderDt;
    }
    if (this.outerHoloRingOuter) {
      this.outerHoloRingOuter.rotation.z += RENDER.HOLO_RING_OUTER_SPEED * renderDt;
    }

    this.syncRobosForLoadout(sim);

    this.updateRoboVisual(
      this.roboVisuals[0],
      sim.robos[0],
      sim.robos[1],
      sim.obstacles,
      sim.tickCount,
      timeSec,
      renderDt
    );
    this.updateRoboVisual(
      this.roboVisuals[1],
      sim.robos[1],
      sim.robos[0],
      sim.obstacles,
      sim.tickCount,
      timeSec,
      renderDt
    );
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
    obstacles: readonly ObstacleBox[],
    tickCount: number,
    timeSec: number,
    dt: number
  ): void {
    if (!vis) return;

    const body = BODIES[robo.loadout.body];

    vis.root.position.set(robo.pos.x, robo.pos.y, robo.pos.z);
    vis.root.rotation.set(0, robo.facingYaw, 0);

    this.animator.update(vis.rig, vis.modelHolder, robo, opponent.pos, timeSec, dt);

    // Additive Gundam beam + crackling lightning muzzle flash flare
    if (vis.muzzleFlashTimer > 0) {
      vis.muzzleFlashTimer--;
      vis.muzzleFlash.visible = true;
      vis.muzzleLightning.visible = true;
      const s = RENDER.MUZZLE_FLARE_SCALE * (0.55 + vis.muzzleFlashTimer * 0.24);
      vis.muzzleFlash.scale.set(s, s, 1);
      vis.muzzleLightning.scale.set(s * 1.25, s * 1.25, 1);
      const flashAlpha = Math.min(1, vis.muzzleFlashTimer * 0.28);
      (vis.muzzleFlash.material as THREE.SpriteMaterial).opacity = flashAlpha;
      const lMat = vis.muzzleLightning.material as THREE.SpriteMaterial;
      lMat.opacity = flashAlpha;
      lMat.rotation = Math.random() * Math.PI * 2;
    } else {
      vis.muzzleFlash.visible = false;
      vis.muzzleLightning.visible = false;
    }

    // Rebirth shield & blink
    const isRebirth = robo.lifeState === 'rebirth';
    vis.shield.visible = isRebirth;
    if (isRebirth) {
      vis.shield.rotation.y += 0.06;
    }
    vis.modelHolder.visible =
      !isRebirth || Math.floor(tickCount / RENDER.REBIRTH_BLINK_PERIOD) % 2 === 0;

    // Material states: hit flash, freeze tint, Phantom stealth dash alpha
    const isStealthDash = robo.dashPhase === 'active' && body.dashStealthAlpha < 1.0;
    for (let i = 0; i < vis.materials.length; i++) {
      const mat = vis.materials[i];
      if (robo.hitFlashFrames > 0) {
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity = 0.9;
      } else if (robo.freezeFrames > 0) {
        mat.emissive.setHex(0x22d3ee);
        mat.emissiveIntensity = 0.55;
      } else {
        mat.emissive.copy(vis.baseEmissives[i]);
        mat.emissiveIntensity = mat.name === 'visor_glow' ? 1.85 : 1.0;
      }
      const targetOpacity = isStealthDash ? body.dashStealthAlpha : 1.0;
      if (mat.opacity !== targetOpacity) {
        mat.transparent = targetOpacity < 1.0;
        mat.opacity = targetOpacity;
        mat.needsUpdate = true;
      }
    }

    const shadowY = this.getSurfaceHeightAt(robo.pos.x, robo.pos.z, robo.pos.y, obstacles);
    const heightAbove = Math.max(0, robo.pos.y - shadowY);
    const shadowScale = clamp(
      1 - heightAbove * RENDER.BLOB_SHADOW_HEIGHT_FADE,
      RENDER.BLOB_SHADOW_MIN_SCALE,
      1
    );
    vis.shadow.position.set(robo.pos.x, shadowY + 0.025, robo.pos.z);
    vis.shadow.scale.setScalar(shadowScale);
  }

  private getSurfaceHeightAt(
    x: number,
    z: number,
    entityY: number,
    obstacles: readonly ObstacleBox[]
  ): number {
    for (const box of obstacles) {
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

  private createElectricArcLine(colorHex: number): THREE.Line {
    const segs = RENDER.ELECTRIC_ARC_SEGMENTS;
    const positions = new Float32Array((segs + 1) * 3);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    return new THREE.Line(geom, mat);
  }

  private updateElectricArcLine(
    line: THREE.Line,
    phase: number,
    length: number,
    radius: number
  ): void {
    const attr = line.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const segs = RENDER.ELECTRIC_ARC_SEGMENTS;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = 0.45 - t * length;
      const env = Math.sin(t * Math.PI);
      const angle = phase + t * Math.PI * 3.4 + (Math.random() - 0.5) * 1.1;
      const r = radius * env * (0.55 + Math.random() * 0.75);
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = Math.sin(angle) * r;
      arr[i * 3 + 2] = z;
    }
    attr.needsUpdate = true;
  }

  private syncGuns(sim: ArenaSimulation): void {
    const activeIds = new Set<number>();
    const nowSec = performance.now() * 0.001;

    for (const g of sim.guns) {
      activeIds.add(g.id);
      let entry = this.gunMeshes.get(g.id);
      const isSniper = g.instantKnockdown && g.speed >= 30;

      if (!entry) {
        const group = new THREE.Group();
        const spinRings: THREE.Mesh[] = [];

        if (g.kind === 'wave') {
          const ringOuter = new THREE.Mesh(
            this.gunWaveGeom,
            new THREE.MeshBasicMaterial({
              color: g.color,
              transparent: true,
              opacity: 0.88,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          const ringMid = new THREE.Mesh(
            this.gunWaveGeom,
            new THREE.MeshBasicMaterial({
              color: 0xffffff,
              transparent: true,
              opacity: 0.9,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          ringMid.scale.setScalar(0.68);
          ringMid.rotation.x = Math.PI * 0.35;
          group.add(ringOuter, ringMid);
          spinRings.push(ringOuter, ringMid);
        } else if (g.kind === 'flame') {
          const core = new THREE.Mesh(
            this.gunFlameGeom,
            new THREE.MeshBasicMaterial({ color: 0xfffbeb })
          );
          core.scale.setScalar(0.62);
          const aura = new THREE.Mesh(
            this.gunFlameGeom,
            new THREE.MeshBasicMaterial({
              color: g.color,
              transparent: true,
              opacity: 0.82,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          group.add(core, aura);
          spinRings.push(aura);
        } else {
          // Multi-layer incandescent Gundam beam bolt + plasma sleeve
          const core = new THREE.Mesh(
            this.beamCoreGeom,
            new THREE.MeshBasicMaterial({ color: 0xffffff })
          );
          const aura = new THREE.Mesh(
            this.beamAuraGeom,
            new THREE.MeshBasicMaterial({
              color: g.color,
              transparent: true,
              opacity: 0.76,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          group.add(core, aura);

          // Spinning acceleration shock rings along the beam
          const ringCount = isSniper ? 3 : 1;
          for (let r = 0; r < ringCount; r++) {
            const shock = new THREE.Mesh(
              this.sniperRingGeom,
              new THREE.MeshBasicMaterial({
                color: r === 0 ? 0xffffff : g.color,
                transparent: true,
                opacity: 0.72,
                blending: THREE.AdditiveBlending,
                depthWrite: false
              })
            );
            shock.position.z = -0.2 - r * 0.45;
            shock.scale.setScalar(isSniper ? 0.9 + r * 0.32 : 0.72);
            group.add(shock);
            spinRings.push(shock);
          }
        }

        // Additive energy wake trail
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
        trail.position.z = -RENDER.GUN_TRAIL_LENGTH * 0.52;
        group.add(trail);

        // 2 crackling 3D electric lightning filament arcs spiraling around every shot!
        const arcA = this.createElectricArcLine(0xffffff);
        const arcB = this.createElectricArcLine(g.color);
        group.add(arcA, arcB);

        // Spinning Nano Banana electric plasma lightning burst sprite
        const lightningSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.textures.lightningArcMap,
            color: g.color,
            transparent: true,
            opacity: 0.88,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        lightningSprite.position.z = 0.08;
        lightningSprite.scale.set(RENDER.LIGHTNING_SPRITE_SCALE, RENDER.LIGHTNING_SPRITE_SCALE, 1);
        group.add(lightningSprite);

        // Additive Nano Banana star flare at beam head
        const flareSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.textures.beamFlareMap,
            color: g.color,
            transparent: true,
            opacity: 0.92,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        flareSprite.position.z = 0.28;
        flareSprite.scale.set(RENDER.BEAM_FLARE_SCALE, RENDER.BEAM_FLARE_SCALE, 1);
        group.add(flareSprite);

        this.scene.add(group);
        entry = {
          group,
          arcLines: [arcA, arcB],
          lightningSprite,
          flareSprite,
          spinRings
        };
        this.gunMeshes.set(g.id, entry);
      }

      entry.group.position.set(g.pos.x, g.pos.y, g.pos.z);
      entry.group.lookAt(g.pos.x + g.vel.x, g.pos.y + g.vel.y, g.pos.z + g.vel.z);
      const scale = g.radius / 0.2;
      entry.group.scale.set(
        scale,
        scale,
        isSniper ? scale * RENDER.SNIPER_BEAM_SCALE_Z : scale * 1.48
      );

      // Animate crackling 3D electric arcs & spinning plasma rings every frame!
      const arcLen = isSniper ? 2.2 : 1.75;
      const arcRad = g.kind === 'wave' ? RENDER.ELECTRIC_ARC_RADIUS * 1.45 : RENDER.ELECTRIC_ARC_RADIUS;
      this.updateElectricArcLine(entry.arcLines[0], nowSec * 24 + g.id, arcLen, arcRad);
      this.updateElectricArcLine(entry.arcLines[1], -nowSec * 29 + g.id * 1.7, arcLen, arcRad * 1.15);

      const lMat = entry.lightningSprite.material as THREE.SpriteMaterial;
      lMat.rotation = nowSec * 14 + g.id;
      const pulse = 0.85 + 0.3 * Math.sin(nowSec * 42 + g.id * 3);
      entry.lightningSprite.scale.set(
        RENDER.LIGHTNING_SPRITE_SCALE * pulse,
        RENDER.LIGHTNING_SPRITE_SCALE * pulse,
        1
      );
      entry.flareSprite.scale.set(
        RENDER.BEAM_FLARE_SCALE * (0.9 + 0.2 * pulse),
        RENDER.BEAM_FLARE_SCALE * (0.9 + 0.2 * pulse),
        1
      );

      for (let r = 0; r < entry.spinRings.length; r++) {
        entry.spinRings[r].rotation.z += (r % 2 === 0 ? 0.24 : -0.2);
      }

      // Shed live glowing electric/plasma sparks into the arena behind flying shots
      if ((sim.tickCount + g.id) % RENDER.PROJECTILE_SPARK_INTERVAL === 0) {
        this.vfx.emitTrailSpark(
          g.pos.x,
          g.pos.y,
          g.pos.z,
          -g.vel.x,
          -g.vel.y,
          -g.vel.z,
          g.color,
          g.kind === 'flame' ? 0.14 : 0.085
        );
      }
    }

    for (const [id, entry] of this.gunMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.group);
        entry.group.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.Sprite) {
            (obj.material as THREE.Material).dispose();
          } else if (obj instanceof THREE.Line) {
            obj.geometry.dispose();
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
            emissiveIntensity: 0.9,
            roughness: 0.25,
            metalness: 0.4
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
          bead.scale.setScalar(1 - k * 0.16);
        }
      }

      const surfaceY = this.getSurfaceHeightAt(b.pos.x, b.pos.z, b.pos.y, sim.obstacles);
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
            emissiveIntensity: 0.7,
            roughness: 0.3,
            metalness: 0.5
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
      const surfaceY = this.getSurfaceHeightAt(p.pos.x, p.pos.z, p.pos.y, sim.obstacles);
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
      let obj = this.blastMeshes.get(b.id);
      if (!obj) {
        if (b.shape === 'sphere') {
          // Multi-layer Gundam plasma explosion: white flash core + colored plasma shell + shock wireframe
          const group = new THREE.Group();
          const core = new THREE.Mesh(
            this.blastGeom,
            new THREE.MeshBasicMaterial({
              color: 0xffffff,
              transparent: true,
              opacity: 0.92,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          core.scale.setScalar(0.58);
          core.name = 'blast_core';

          const shell = new THREE.Mesh(
            this.blastGeom,
            new THREE.MeshBasicMaterial({
              color: b.color,
              transparent: true,
              opacity: 0.65,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          shell.name = 'blast_shell';

          const wire = new THREE.Mesh(
            this.blastWireGeom,
            new THREE.MeshBasicMaterial({
              color: b.color,
              transparent: true,
              opacity: 0.45,
              wireframe: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          wire.name = 'blast_wire';

          group.add(core, shell, wire);
          obj = group;
        } else {
          const geom = b.shape === 'shockwave' ? this.shockwaveGeom : this.wallBlastGeom;
          obj = new THREE.Mesh(
            geom,
            new THREE.MeshBasicMaterial({
              color: b.color,
              transparent: true,
              opacity: 0.68,
              side: THREE.DoubleSide,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
        }
        this.scene.add(obj);
        this.blastMeshes.set(b.id, obj);
      }

      const progress = 1 - b.remainingFrames / Math.max(b.totalFrames, 1);

      if (b.shape === 'shockwave' && obj instanceof THREE.Mesh) {
        const curRadius =
          b.radius *
          (COMBAT.SHOCKWAVE_MIN_RADIUS_RATIO +
            (1 - COMBAT.SHOCKWAVE_MIN_RADIUS_RATIO) * Math.min(1, progress * 1.15));
        obj.position.set(b.pos.x, b.pos.y + b.height * 0.45, b.pos.z);
        obj.scale.set(curRadius, b.height * (1 - progress * 0.45), curRadius);
        (obj.material as THREE.MeshBasicMaterial).opacity =
          Math.pow(Math.max(0, 1 - progress), COMBAT.BLAST_VISUAL_FADE_POWER) * 0.78;
      } else if (b.shape === 'wall' && obj instanceof THREE.Mesh) {
        const openScale = Math.min(1, progress * 6.5);
        obj.position.set(b.pos.x, b.pos.y + b.height * 0.5 * openScale, b.pos.z);
        obj.rotation.set(0, b.yaw, 0);
        obj.scale.set(b.halfWidth * 2, b.height * openScale, 1);
        const fadeOut = b.remainingFrames < 18 ? b.remainingFrames / 18 : 1;
        (obj.material as THREE.MeshBasicMaterial).opacity = 0.52 * fadeOut;
      } else {
        const radiusScale =
          b.radius * (0.45 + 0.62 * Math.sin(Math.min(1, progress * 1.4) * Math.PI * 0.5));
        obj.position.set(b.pos.x, b.pos.y, b.pos.z);
        obj.scale.setScalar(radiusScale);
        obj.rotation.y += 0.04;
        const fade = Math.pow(Math.max(0, 1 - progress), COMBAT.BLAST_VISUAL_FADE_POWER);
        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const m = child.material as THREE.MeshBasicMaterial;
            if (child.name === 'blast_core') {
              m.opacity = Math.max(0, 1 - progress * 1.6) * 0.95;
            } else if (child.name === 'blast_wire') {
              m.opacity = fade * 0.48;
            } else {
              m.opacity = fade * 0.68;
            }
          }
        });
      }
    }

    for (const [id, obj] of this.blastMeshes) {
      if (!activeIds.has(id)) {
        this.scene.remove(obj);
        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            (child.material as THREE.Material).dispose();
          }
        });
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
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        this.scene.add(mesh);
        this.ghostMeshes.set(ghost.id, mesh);
      }
      mesh.position.set(ghost.pos.x, ghost.pos.y + PHYSICS.ROBO_HEIGHT * 0.5, ghost.pos.z);
      mesh.rotation.y = ghost.yaw;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (ghost.remainingFrames / ghost.totalFrames) * 0.4;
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
