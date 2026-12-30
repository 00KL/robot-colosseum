import * as THREE from 'three';
import { GARAGE } from '../config/physics';
import { BODIES, type Loadout } from '../config/parts';
import { clamp } from '../sim/math';
import type { RoboState, Vec3 } from '../sim/types';
import { AssetLoader, type LoadedModels } from './assetLoader';
import { extractArticulatedRig, RoboAnimator, type ArticulatedRig } from './roboAnimator';

/**
 * Dedicated 3D Holographic Garage Showcase scene.
 * Supports 360-degree mouse drag rotation, scroll zoom, idle auto-rotation,
 * live part/paint swapping, and celebratory pose + hologram ring pulse on swap.
 */
export class GarageStage {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private turntable = new THREE.Group();
  private holoRingOuter: THREE.Mesh;
  private holoRingInner: THREE.Mesh;
  private swapWaveRing: THREE.Mesh;
  private swapWaveMat: THREE.MeshBasicMaterial;
  private underLight: THREE.PointLight;

  private mechaRoot: THREE.Group | null = null;
  private mechaRig: ArticulatedRig | null = null;
  private currentKey = '';
  private currentLoadout: Loadout | null = null;

  private animator = new RoboAnimator();
  private previewYaw = 0.45;
  private targetZoom: number = GARAGE.CAMERA_DEFAULT_DIST;
  private currentZoom: number = GARAGE.CAMERA_DEFAULT_DIST;
  private isDragging = false;
  private lastPointerX = 0;
  private idleTimerSec: number = GARAGE.IDLE_AUTOROTATE_DELAY_SEC;
  private swapPulseTimer = 0;
  private active = false;

  private readonly fakeOpponentPos: Vec3 = { x: 0, y: 1.0, z: 5.0 };

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly assets: AssetLoader,
    private readonly models: LoadedModels,
    skyboxMap?: THREE.Texture,
    envMap?: THREE.Texture
  ) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(GARAGE.BG_COLOR);
    this.scene.fog = new THREE.Fog(GARAGE.FOG_COLOR, GARAGE.FOG_NEAR, GARAGE.FOG_FAR);
    if (envMap) {
      this.scene.environment = envMap;
    }

    if (skyboxMap) {
      const backdropDome = new THREE.Mesh(
        new THREE.SphereGeometry(22, 24, 16),
        new THREE.MeshBasicMaterial({
          map: skyboxMap,
          side: THREE.BackSide,
          color: 0x3b587a,
          fog: false
        })
      );
      this.scene.add(backdropDome);
    }

    this.camera = new THREE.PerspectiveCamera(
      GARAGE.CAMERA_FOV,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );

    // Dramatic 3-point studio lighting + cyan pedestal under-glow
    this.scene.add(new THREE.AmbientLight(0xdbeafe, 0.42));
    this.scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.48));

    const key = new THREE.DirectionalLight(GARAGE.KEY_LIGHT_COLOR, GARAGE.KEY_LIGHT_INTENSITY);
    key.position.set(GARAGE.KEY_LIGHT_POS[0], GARAGE.KEY_LIGHT_POS[1], GARAGE.KEY_LIGHT_POS[2]);
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(GARAGE.FILL_LIGHT_COLOR, GARAGE.FILL_LIGHT_INTENSITY);
    fill.position.set(GARAGE.FILL_LIGHT_POS[0], GARAGE.FILL_LIGHT_POS[1], GARAGE.FILL_LIGHT_POS[2]);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(GARAGE.RIM_LIGHT_COLOR, GARAGE.RIM_LIGHT_INTENSITY);
    rim.position.set(GARAGE.RIM_LIGHT_POS[0], GARAGE.RIM_LIGHT_POS[1], GARAGE.RIM_LIGHT_POS[2]);
    this.scene.add(rim);

    this.underLight = new THREE.PointLight(
      GARAGE.UNDER_LIGHT_COLOR,
      GARAGE.UNDER_LIGHT_INTENSITY,
      GARAGE.UNDER_LIGHT_DISTANCE
    );
    this.underLight.position.set(0, 0.45, 0.6);
    this.scene.add(this.underLight);

    // Dark reflective hangar floor backdrop
    const hangarFloor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 48),
      new THREE.MeshStandardMaterial({
        color: 0x0b1220,
        roughness: 0.62,
        metalness: 0.45
      })
    );
    hangarFloor.rotation.x = -Math.PI * 0.5;
    hangarFloor.position.y = -GARAGE.PEDESTAL_HEIGHT;
    this.scene.add(hangarFloor);

    // Subtle hangar grid under pedestal
    const hangarGrid = new THREE.GridHelper(20, 20, 0x1e3a5f, 0x112038);
    hangarGrid.position.y = -GARAGE.PEDESTAL_HEIGHT + 0.01;
    this.scene.add(hangarGrid);

    // Chamfered metallic turntable pedestal
    const basePlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(
        GARAGE.PEDESTAL_RADIUS * 0.94,
        GARAGE.PEDESTAL_RADIUS * 1.12,
        GARAGE.PEDESTAL_HEIGHT,
        36
      ),
      new THREE.MeshStandardMaterial({
        color: 0x162238,
        roughness: 0.38,
        metalness: 0.65
      })
    );
    basePlinth.position.y = -GARAGE.PEDESTAL_HEIGHT * 0.5;
    this.scene.add(basePlinth);

    const topPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(
        GARAGE.PEDESTAL_RADIUS * 0.88,
        GARAGE.PEDESTAL_RADIUS * 0.92,
        0.04,
        36
      ),
      new THREE.MeshStandardMaterial({
        color: 0x1e2f4d,
        roughness: 0.35,
        metalness: 0.55
      })
    );
    topPlate.position.y = -0.02;
    this.scene.add(topPlate);

    // Glowing concentric holographic pedestal rings
    const innerRingGeom = new THREE.RingGeometry(
      GARAGE.PEDESTAL_RADIUS * 0.84,
      GARAGE.PEDESTAL_RADIUS * 0.92,
      40
    );
    innerRingGeom.rotateX(-Math.PI * 0.5);
    this.holoRingInner = new THREE.Mesh(
      innerRingGeom,
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.holoRingInner.position.y = 0.015;
    this.scene.add(this.holoRingInner);

    this.holoRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(GARAGE.PEDESTAL_RING_OUTER, 0.028, 8, 56),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.holoRingOuter.rotation.x = Math.PI * 0.5;
    this.holoRingOuter.position.y = 0.08;
    this.scene.add(this.holoRingOuter);

    // Subtle translucent holographic cylinder aura around pedestal edge
    const holoAura = new THREE.Mesh(
      new THREE.CylinderGeometry(
        GARAGE.PEDESTAL_RADIUS * 0.96,
        GARAGE.PEDESTAL_RADIUS * 0.96,
        0.52,
        36,
        1,
        true
      ),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.09,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    holoAura.position.y = 0.26;
    this.scene.add(holoAura);

    // Swap highlight expanding pulse ring
    this.swapWaveMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const waveGeom = new THREE.RingGeometry(0.75, 1.0, 36);
    waveGeom.rotateX(-Math.PI * 0.5);
    this.swapWaveRing = new THREE.Mesh(waveGeom, this.swapWaveMat);
    this.swapWaveRing.visible = false;
    this.scene.add(this.swapWaveRing);

    this.scene.add(this.turntable);

    // Interactive 360 drag & scroll zoom listeners
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });
  }

  public setActive(active: boolean): void {
    this.active = active;
    if (!active) {
      this.isDragging = false;
      this.canvas.style.cursor = 'default';
    }
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public setLoadout(loadout: Loadout, triggerSwapPulse: boolean): void {
    const key = `${loadout.body}|${loadout.gun}|${loadout.legs}|${loadout.paint ?? 'factory'}`;
    const changed = key !== this.currentKey;
    this.currentLoadout = { ...loadout };

    if (changed || !this.mechaRoot) {
      if (this.mechaRoot) {
        this.turntable.remove(this.mechaRoot);
      }
      this.mechaRoot = this.assets.assembleRoboModel(this.models, loadout);
      this.mechaRig = extractArticulatedRig(this.mechaRoot);
      this.turntable.add(this.mechaRoot);
      this.currentKey = key;
    }

    if (triggerSwapPulse) {
      this.swapPulseTimer = GARAGE.SWAP_PULSE_DURATION_SEC;
    }
  }

  public update(timeSec: number, dt: number): void {
    const safeDt = clamp(dt, 0.001, 0.05);

    if (!this.isDragging) {
      this.idleTimerSec += safeDt;
      if (this.idleTimerSec >= GARAGE.IDLE_AUTOROTATE_DELAY_SEC) {
        this.previewYaw += GARAGE.AUTO_ROTATE_SPEED * safeDt;
      }
    }

    this.turntable.rotation.y = this.previewYaw;
    this.holoRingOuter.rotation.z += GARAGE.PEDESTAL_HOLO_SPEED * safeDt;
    this.holoRingOuter.position.y = 0.09 + Math.sin(timeSec * 2.2) * 0.03;

    // Celebratory pose + vertical holographic scan wave when swapping a part
    let showcasePulse = 0;
    if (this.swapPulseTimer > 0) {
      this.swapPulseTimer = Math.max(0, this.swapPulseTimer - safeDt);
      const t = 1 - this.swapPulseTimer / GARAGE.SWAP_PULSE_DURATION_SEC;
      showcasePulse = Math.sin(t * Math.PI);

      this.swapWaveRing.visible = true;
      this.swapWaveRing.position.y = 0.08 + t * 1.65;
      this.swapWaveRing.scale.setScalar(0.9 + t * 0.95);
      this.swapWaveMat.opacity = (1 - t) * 0.85;
      this.underLight.intensity = GARAGE.UNDER_LIGHT_INTENSITY + showcasePulse * 1.6;
    } else {
      this.swapWaveRing.visible = false;
      this.underLight.intensity =
        GARAGE.UNDER_LIGHT_INTENSITY + Math.sin(timeSec * 2.6) * 0.22;
    }

    // Animate mecha procedurally in ready idle pose
    if (this.mechaRoot && this.mechaRig && this.currentLoadout) {
      const dummyState = this.makePreviewRoboState(this.currentLoadout);
      this.animator.update(
        this.mechaRig,
        this.mechaRoot,
        dummyState,
        this.fakeOpponentPos,
        timeSec,
        safeDt,
        showcasePulse
      );
    }

    // Smooth camera zoom & split-screen horizontal framing (mecha framed on left/center)
    const alpha = 1 - Math.exp(-GARAGE.CAMERA_SMOOTH * safeDt);
    this.currentZoom += (this.targetZoom - this.currentZoom) * alpha;

    const wideScreen = window.innerWidth > 860;
    const xOffset = wideScreen ? GARAGE.CAMERA_VIEW_OFFSET_X : 0;

    this.camera.position.set(xOffset, GARAGE.CAMERA_ELEVATION_Y, this.currentZoom);
    this.camera.lookAt(xOffset, GARAGE.CAMERA_LOOK_Y, 0);
  }

  private makePreviewRoboState(loadout: Loadout): RoboState {
    const body = BODIES[loadout.body];
    return {
      id: 0,
      name: body.name,
      loadout,
      pos: { x: 0, y: 0, z: 0 },
      vel: { x: 0, y: 0, z: 0 },
      facingYaw: 0,
      grounded: true,
      onObstacle: false,
      hp: body.maxHp,
      maxHp: body.maxHp,
      downGauge: 0,
      downThreshold: body.downThreshold,
      ticksSinceHit: 999,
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
      dashDirX: 0,
      dashDirZ: 1,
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

  private onPointerDown = (e: PointerEvent): void => {
    if (!this.active || e.button !== 0) return;
    this.isDragging = true;
    this.lastPointerX = e.clientX;
    this.idleTimerSec = 0;
    this.canvas.style.cursor = 'grabbing';
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.active) return;
    if (!this.isDragging) {
      this.canvas.style.cursor = 'grab';
      return;
    }
    const dx = e.clientX - this.lastPointerX;
    this.lastPointerX = e.clientX;
    this.previewYaw += dx * GARAGE.ORBIT_DRAG_SENSITIVITY;
    this.idleTimerSec = 0;
  };

  private onPointerUp = (): void => {
    if (!this.isDragging) return;
    this.isDragging = false;
    if (this.active) {
      this.canvas.style.cursor = 'grab';
    }
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.active) return;
    e.preventDefault();
    this.targetZoom = clamp(
      this.targetZoom + e.deltaY * GARAGE.ZOOM_WHEEL_SENSITIVITY,
      GARAGE.CAMERA_MIN_DIST,
      GARAGE.CAMERA_MAX_DIST
    );
  };
}
