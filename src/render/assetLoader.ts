import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BODIES, type BodyId } from '../config/parts';

export interface LoadedModels {
  bodies: Record<BodyId, THREE.Group>;
  obstacleBlock: THREE.Group;
}

export class AssetLoader {
  private loader = new GLTFLoader();

  public async loadAll(): Promise<LoadedModels> {
    const [shining, raider, vanisher, obstacleBlock] = await Promise.all([
      this.loadModelWithFallback(BODIES.shining.modelFile, () =>
        this.createFallbackRobo(BODIES.shining.primaryColor, BODIES.shining.accentColor)
      ),
      this.loadModelWithFallback(BODIES.raider.modelFile, () =>
        this.createFallbackRobo(BODIES.raider.primaryColor, BODIES.raider.accentColor)
      ),
      this.loadModelWithFallback(BODIES.vanisher.modelFile, () =>
        this.createFallbackRobo(BODIES.vanisher.primaryColor, BODIES.vanisher.accentColor)
      ),
      this.loadModelWithFallback('/models/arena-block.glb', () => this.createFallbackBlock())
    ]);

    return {
      bodies: { shining, raider, vanisher },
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

  private async loadModelWithFallback(
    url: string,
    fallbackFactory: () => THREE.Group
  ): Promise<THREE.Group> {
    try {
      const gltf = await this.loader.loadAsync(url);
      const group = new THREE.Group();
      group.add(gltf.scene);
      return group;
    } catch {
      return fallbackFactory();
    }
  }

  private createFallbackRobo(primaryHex: number, accentHex: number): THREE.Group {
    const g = new THREE.Group();
    const matPrimary = new THREE.MeshStandardMaterial({
      color: primaryHex,
      roughness: 0.4,
      metalness: 0.4
    });
    const matAccent = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.45,
      roughness: 0.25
    });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.56, 0.44), matPrimary);
    torso.position.set(0, 0.9, 0);
    torso.name = 'torso';
    g.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.36), matPrimary);
    head.position.set(0, 1.36, 0);
    head.name = 'head';
    g.add(head);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.08), matAccent);
    visor.position.set(0, 1.36, 0.18);
    g.add(visor);

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.58, 0.28), matPrimary);
    legL.position.set(-0.2, 0.29, 0);
    legL.name = 'leg_l';
    g.add(legL);

    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.58, 0.28), matPrimary);
    legR.position.set(0.2, 0.29, 0);
    legR.name = 'leg_r';
    g.add(legR);

    const gun = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.6), matAccent);
    gun.position.set(0.48, 0.85, 0.42);
    gun.name = 'gun_barrel';
    g.add(gun);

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
