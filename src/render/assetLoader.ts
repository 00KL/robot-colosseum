import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  BODY_MODEL_FILES,
  GUN_MODEL_FILES,
  LEGS_MODEL_FILES,
  PAINT_SCHEMES,
  type Loadout,
  type PaintSchemeId
} from '../config/parts';

export interface LoadedModels {
  bodies: Record<string, THREE.Group>;
  guns: Record<string, THREE.Group>;
  legs: Record<string, THREE.Group>;
  obstacleBlock: THREE.Group;
}

const STANDARD_MATERIAL_SLOTS = [
  'armor_primary',
  'armor_secondary',
  'frame_dark',
  'visor_glow',
  'accent_trim'
] as const;

export class AssetLoader {
  private loader = new GLTFLoader();
  private cache = new Map<string, THREE.Group>();

  public async loadAll(): Promise<LoadedModels> {
    const bodyEntries = Object.entries(BODY_MODEL_FILES);
    const gunEntries = Object.entries(GUN_MODEL_FILES);
    const legsEntries = Object.entries(LEGS_MODEL_FILES);

    const [bodyResults, gunResults, legsResults, obstacleBlock] = await Promise.all([
      Promise.all(
        bodyEntries.map(async ([id, url]) => [
          id,
          await this.loadModelWithFallback(url, () => this.createFallbackRobo())
        ] as const)
      ),
      Promise.all(
        gunEntries.map(async ([id, url]) => [
          id,
          await this.loadModelWithFallback(url, () => this.createFallbackGun())
        ] as const)
      ),
      Promise.all(
        legsEntries.map(async ([id, url]) => [
          id,
          await this.loadModelWithFallback(url, () => this.createFallbackLegs())
        ] as const)
      ),
      this.loadModelWithFallback('/models/arena-block.glb', () => this.createFallbackBlock())
    ]);

    return {
      bodies: Object.fromEntries(bodyResults),
      guns: Object.fromEntries(gunResults),
      legs: Object.fromEntries(legsResults),
      obstacleBlock
    };
  }

  public cloneWithUniqueMaterials(template: THREE.Group): THREE.Group {
    const clone = template.clone(true);
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        if (Array.isArray(obj.material)) {
          obj.material = obj.material.map((m) => m.clone());
        } else if (obj.material) {
          obj.material = obj.material.clone();
        }
      }
    });
    return clone;
  }

  /**
   * Assembles an articulated mecha from cached Body + Gun + Legs templates with unique materials
   * and applies either the selected paint palette or the Body's factory colors onto attachments.
   */
  public assembleRoboModel(models: LoadedModels, loadout: Loadout): THREE.Group {
    const bodyTemplate = models.bodies[loadout.body] ?? models.bodies.shining;
    const gunTemplate = models.guns[loadout.gun] ?? models.guns.basic;
    const legsTemplate = models.legs[loadout.legs] ?? models.legs.standard;

    const assembled = this.cloneWithUniqueMaterials(bodyTemplate);

    // Extract factory palette from the body before mounting attachments
    const factoryPalette = this.extractMaterialPalette(assembled);

    const gunMount = assembled.getObjectByName('gun_mount');
    if (gunMount && gunTemplate) {
      const gunInstance = this.cloneWithUniqueMaterials(gunTemplate);
      gunMount.add(gunInstance);
    }

    const legMountL = assembled.getObjectByName('leg_mount_l');
    if (legMountL && legsTemplate) {
      const legLInstance = this.cloneWithUniqueMaterials(legsTemplate);
      legMountL.add(legLInstance);
    }

    const legMountR = assembled.getObjectByName('leg_mount_r');
    if (legMountR && legsTemplate) {
      const legRInstance = this.cloneWithUniqueMaterials(legsTemplate);
      legMountR.add(legRInstance);
    }

    const paintId: PaintSchemeId = loadout.paint ?? 'factory';
    this.applyPaintScheme(assembled, paintId, factoryPalette);

    return assembled;
  }

  public applyPaintScheme(
    root: THREE.Object3D,
    paintId: PaintSchemeId,
    factoryPalette?: Map<string, { color: THREE.Color; emissive: THREE.Color }>
  ): void {
    const scheme = PAINT_SCHEMES[paintId] ?? PAINT_SCHEMES.factory;

    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || !(obj.material instanceof THREE.MeshStandardMaterial)) {
        return;
      }
      const mat = obj.material;
      const slot = mat.name;

      if (scheme.override) {
        if (slot === 'armor_primary') {
          mat.color.setHex(scheme.override.armor_primary);
        } else if (slot === 'armor_secondary') {
          mat.color.setHex(scheme.override.armor_secondary);
        } else if (slot === 'frame_dark') {
          mat.color.setHex(scheme.override.frame_dark);
        } else if (slot === 'visor_glow') {
          mat.color.setHex(scheme.override.visor_glow);
          mat.emissive.setHex(scheme.override.visor_emissive);
        } else if (slot === 'accent_trim') {
          mat.color.setHex(scheme.override.accent_trim);
        }
        mat.needsUpdate = true;
      } else if (factoryPalette) {
        const ref = factoryPalette.get(slot);
        if (ref) {
          mat.color.copy(ref.color);
          mat.emissive.copy(ref.emissive);
          mat.needsUpdate = true;
        }
      }
    });
  }

  private extractMaterialPalette(
    root: THREE.Object3D
  ): Map<string, { color: THREE.Color; emissive: THREE.Color }> {
    const palette = new Map<string, { color: THREE.Color; emissive: THREE.Color }>();
    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || !(obj.material instanceof THREE.MeshStandardMaterial)) {
        return;
      }
      const name = obj.material.name;
      if (
        !palette.has(name) &&
        (STANDARD_MATERIAL_SLOTS as readonly string[]).includes(name)
      ) {
        palette.set(name, {
          color: obj.material.color.clone(),
          emissive: obj.material.emissive.clone()
        });
      }
    });
    return palette;
  }

  private async loadModelWithFallback(
    url: string,
    fallbackFactory: () => THREE.Group
  ): Promise<THREE.Group> {
    const cached = this.cache.get(url);
    if (cached) {
      return cached;
    }
    try {
      const gltf = await this.loader.loadAsync(url);
      const group = new THREE.Group();
      group.add(gltf.scene);
      this.cache.set(url, group);
      return group;
    } catch {
      const fallback = fallbackFactory();
      this.cache.set(url, fallback);
      return fallback;
    }
  }

  private createFallbackRobo(): THREE.Group {
    const root = new THREE.Group();
    root.name = 'root';

    const matPrimary = new THREE.MeshStandardMaterial({
      name: 'armor_primary',
      color: 0x2a76eb,
      roughness: 0.4,
      metalness: 0.4
    });
    const matSecondary = new THREE.MeshStandardMaterial({
      name: 'armor_secondary',
      color: 0xe2e8f0,
      roughness: 0.4,
      metalness: 0.25
    });
    const matVisor = new THREE.MeshStandardMaterial({
      name: 'visor_glow',
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      roughness: 0.25
    });

    const pelvis = new THREE.Group();
    pelvis.name = 'pelvis';
    pelvis.position.set(0, 0.6, 0);
    root.add(pelvis);

    const torso = new THREE.Group();
    torso.name = 'torso';
    torso.position.set(0, 0.08, 0);
    const torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.52, 0.42), matPrimary);
    torsoMesh.position.set(0, 0.26, 0);
    torso.add(torsoMesh);
    pelvis.add(torso);

    const head = new THREE.Group();
    head.name = 'head';
    head.position.set(0, 0.56, 0);
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.34), matSecondary);
    headMesh.position.set(0, 0.18, 0);
    head.add(headMesh);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.08), matVisor);
    visor.name = 'visor';
    visor.position.set(0, 0.18, 0.17);
    head.add(visor);
    torso.add(head);

    const armL = new THREE.Group();
    armL.name = 'arm_l';
    armL.position.set(-0.46, 0.44, 0);
    torso.add(armL);

    const armR = new THREE.Group();
    armR.name = 'arm_r';
    armR.position.set(0.46, 0.44, 0);
    const gunMount = new THREE.Group();
    gunMount.name = 'gun_mount';
    gunMount.position.set(0, -0.3, 0.32);
    armR.add(gunMount);
    torso.add(armR);

    const backpack = new THREE.Group();
    backpack.name = 'backpack';
    backpack.position.set(0, 0.3, -0.25);
    const wingL = new THREE.Group();
    wingL.name = 'wing_l';
    const wingR = new THREE.Group();
    wingR.name = 'wing_r';
    const thrusterGlow = new THREE.Group();
    thrusterGlow.name = 'thruster_glow';
    backpack.add(wingL, wingR, thrusterGlow);
    torso.add(backpack);

    const legL = new THREE.Group();
    legL.name = 'leg_l';
    legL.position.set(-0.2, -0.04, 0);
    const legMountL = new THREE.Group();
    legMountL.name = 'leg_mount_l';
    legMountL.position.set(0, -0.22, 0);
    legL.add(legMountL);
    pelvis.add(legL);

    const legR = new THREE.Group();
    legR.name = 'leg_r';
    legR.position.set(0.2, -0.04, 0);
    const legMountR = new THREE.Group();
    legMountR.name = 'leg_mount_r';
    legMountR.position.set(0, -0.22, 0);
    legR.add(legMountR);
    pelvis.add(legR);

    return root;
  }

  private createFallbackGun(): THREE.Group {
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.16, 0.56),
      new THREE.MeshStandardMaterial({
        name: 'armor_primary',
        color: 0x38bdf8,
        roughness: 0.35,
        metalness: 0.45
      })
    );
    mesh.position.set(0, 0, 0.28);
    g.add(mesh);
    return g;
  }

  private createFallbackLegs(): THREE.Group {
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.34, 0.32),
      new THREE.MeshStandardMaterial({
        name: 'armor_secondary',
        color: 0xcbd5e1,
        roughness: 0.4,
        metalness: 0.3
      })
    );
    mesh.position.set(0, -0.17, 0.03);
    g.add(mesh);
    return g;
  }

  private createFallbackBlock(): THREE.Group {
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshStandardMaterial({ color: 0x2a3952, roughness: 0.5, metalness: 0.3 })
    );
    mesh.position.y = 0.5;
    g.add(mesh);
    return g;
  }
}
