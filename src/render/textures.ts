import * as THREE from 'three';
import { RENDER } from '../config/physics';

export interface ArenaTextures {
  holosseumFloorMap: THREE.CanvasTexture;
  orbitalFloorMap: THREE.Texture;
  orbitalFloorNormalMap: THREE.CanvasTexture;
  urbanFloorMap: THREE.Texture;
  urbanFloorNormalMap: THREE.CanvasTexture;
  colonySkyboxMap: THREE.Texture;
  mechaArmorMap: THREE.Texture;
  mechaArmorNormalMap: THREE.CanvasTexture;
  weaponMetalMap: THREE.Texture;
  weaponMetalNormalMap: THREE.CanvasTexture;
  beamFlareMap: THREE.Texture;
  lightningArcMap: THREE.Texture;
  wallMap: THREE.CanvasTexture;
  obstacleMap: THREE.CanvasTexture;
}

/**
 * Generates a real tangent-space Normal Map via Sobel gradient filtering on a Canvas2D
 * whenever an AI-generated albedo texture finishes loading.
 */
function createDynamicSobelNormalMap(repeat: boolean): {
  normalTex: THREE.CanvasTexture;
  updateFromImage: (img: HTMLImageElement, strength: number) => void;
} {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Neutral flat tangent normal (128, 128, 255) until image finishes loading
    ctx.fillStyle = 'rgb(128, 128, 255)';
    ctx.fillRect(0, 0, size, size);
  }

  const normalTex = new THREE.CanvasTexture(canvas);
  normalTex.anisotropy = 4;
  if (repeat) {
    normalTex.wrapS = THREE.RepeatWrapping;
    normalTex.wrapT = THREE.RepeatWrapping;
  }
  normalTex.needsUpdate = true;

  const updateFromImage = (img: HTMLImageElement, strength: number) => {
    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = size;
    srcCanvas.height = size;
    const srcCtx = srcCanvas.getContext('2d');
    if (!srcCtx || !ctx) return;

    srcCtx.drawImage(img, 0, 0, size, size);
    const srcData = srcCtx.getImageData(0, 0, size, size).data;
    const outImg = ctx.createImageData(size, size);
    const out = outImg.data;

    const luma = new Float32Array(size * size);
    for (let i = 0; i < size * size; i++) {
      const p = i * 4;
      luma[i] = (srcData[p] * 0.299 + srcData[p + 1] * 0.587 + srcData[p + 2] * 0.114) / 255;
    }

    const at = (x: number, y: number): number => {
      const wx = ((x % size) + size) % size;
      const wy = ((y % size) + size) % size;
      return luma[wy * size + wx];
    };

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const tl = at(x - 1, y - 1);
        const t = at(x, y - 1);
        const tr = at(x + 1, y - 1);
        const l = at(x - 1, y);
        const r = at(x + 1, y);
        const bl = at(x - 1, y + 1);
        const b = at(x, y + 1);
        const br = at(x + 1, y + 1);

        const dX = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
        const dY = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
        const dZ = 1.0;
        const invLen = 1 / Math.hypot(dX, dY, dZ);

        const idx = (y * size + x) * 4;
        out[idx] = Math.round((-dX * invLen * 0.5 + 0.5) * 255);
        out[idx + 1] = Math.round((-dY * invLen * 0.5 + 0.5) * 255);
        out[idx + 2] = Math.round((dZ * invLen * 0.5 + 0.5) * 255);
        out[idx + 3] = 255;
      }
    }

    ctx.putImageData(outImg, 0, 0);
    normalTex.needsUpdate = true;
  };

  return { normalTex, updateFromImage };
}

function loadImageWithNormal(
  loader: THREE.TextureLoader,
  url: string,
  repeat: boolean,
  normalStrength: number
): { map: THREE.Texture; normalMap: THREE.CanvasTexture } {
  const { normalTex, updateFromImage } = createDynamicSobelNormalMap(repeat);
  const map = loader.load(url, (loaded) => {
    if (loaded.image instanceof HTMLImageElement) {
      updateFromImage(loaded.image, normalStrength);
    }
  });
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  if (repeat) {
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
  }
  return { map, normalMap: normalTex };
}

function loadImageTexture(loader: THREE.TextureLoader, url: string): THREE.Texture {
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a bright metallic studio/colony environment map (IBL) via PMREMGenerator
 * so every beveled mecha armor edge, sculpted helmet dome, and gun barrel gleams realistically.
 */
export function createStudioEnvironmentMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1526);

  // Overhead warm-white hangar key strip
  const topStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  topStrip.position.set(0, 10, 2);
  topStrip.rotation.x = Math.PI * 0.5;
  envScene.add(topStrip);

  // Left cool-cyan holosseum accent reflector
  const leftPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
  );
  leftPanel.position.set(-12, 3, 0);
  leftPanel.rotation.y = Math.PI * 0.5;
  envScene.add(leftPanel);

  // Right warm-amber orbital bay reflector
  const rightPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide })
  );
  rightPanel.position.set(12, 4, -2);
  rightPanel.rotation.y = -Math.PI * 0.5;
  envScene.add(rightPanel);

  // Rear bright rim reflector
  const backPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 8),
    new THREE.MeshBasicMaterial({ color: 0x93c5fd, side: THREE.DoubleSide })
  );
  backPanel.position.set(0, 5, -13);
  envScene.add(backPanel);

  // Soft floor bounce
  const floorBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: 0x1e293b, side: THREE.DoubleSide })
  );
  floorBounce.position.set(0, -8, 0);
  floorBounce.rotation.x = -Math.PI * 0.5;
  envScene.add(floorBounce);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export function createArenaTextures(): ArenaTextures {
  const loader = new THREE.TextureLoader();

  const orbital = loadImageWithNormal(loader, '/textures/arena-orbital-floor.jpg', false, 2.2);
  const urban = loadImageWithNormal(loader, '/textures/arena-urban-floor.jpg', false, 2.0);
  const armor = loadImageWithNormal(loader, '/textures/mecha-armor-panel.jpg', true, 2.8);
  const weapon = loadImageWithNormal(loader, '/textures/weapon-metal.jpg', true, 3.0);

  return {
    holosseumFloorMap: createHolosseumFloorTexture(RENDER.FLOOR_TEX_SIZE),
    orbitalFloorMap: orbital.map,
    orbitalFloorNormalMap: orbital.normalMap,
    urbanFloorMap: urban.map,
    urbanFloorNormalMap: urban.normalMap,
    colonySkyboxMap: loadImageTexture(loader, '/textures/arena-colony-skybox.jpg'),
    mechaArmorMap: armor.map,
    mechaArmorNormalMap: armor.normalMap,
    weaponMetalMap: weapon.map,
    weaponMetalNormalMap: weapon.normalMap,
    beamFlareMap: loadImageTexture(loader, '/textures/beam-flare-sprite.jpg'),
    lightningArcMap: loadImageTexture(loader, '/textures/lightning-arc-sprite.jpg'),
    wallMap: createEnergyWallTexture(RENDER.WALL_TEX_SIZE),
    obstacleMap: createObstacleTexture(RENDER.OBSTACLE_TEX_SIZE)
  };
}

function createHolosseumFloorTexture(size: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size * 0.5;
    const cy = size * 0.5;

    const grad = ctx.createRadialGradient(cx, cy, size * 0.04, cx, cy, size * 0.72);
    grad.addColorStop(0, '#1e3250');
    grad.addColorStop(0.45, '#132036');
    grad.addColorStop(0.85, '#0d1628');
    grad.addColorStop(1, '#09101e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const cells = 12;
    const step = size / cells;
    for (let gx = 0; gx < cells; gx++) {
      for (let gy = 0; gy < cells; gy++) {
        const px = gx * step;
        const py = gy * step;
        if ((gx + gy) % 2 === 0) {
          ctx.fillStyle = 'rgba(148, 197, 255, 0.03)';
          ctx.fillRect(px + 2, py + 2, step - 4, step - 4);
        }
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, py + 0.5, step - 1, step - 1);

        ctx.fillStyle = 'rgba(148, 197, 255, 0.22)';
        const rOff = 5;
        ctx.fillRect(px + rOff, py + rOff, 2, 2);
        ctx.fillRect(px + step - rOff - 2, py + rOff, 2, 2);
        ctx.fillRect(px + rOff, py + step - rOff - 2, 2, 2);
        ctx.fillRect(px + step - rOff - 2, py + step - rOff - 2, 2, 2);
      }
    }

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, size * 0.07);
    ctx.lineTo(cx, size * 0.93);
    ctx.moveTo(size * 0.07, cy);
    ctx.lineTo(size * 0.93, cy);
    ctx.stroke();

    const rings = [
      { r: size * 0.07, alpha: 0.52, width: 2.2 },
      { r: size * 0.15, alpha: 0.36, width: 1.8 },
      { r: size * 0.28, alpha: 0.22, width: 1.5 }
    ];
    for (const ring of rings) {
      ctx.strokeStyle = `rgba(56, 189, 248, ${ring.alpha})`;
      ctx.lineWidth = ring.width;
      ctx.beginPath();
      ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const band = Math.max(10, Math.floor(size * 0.032));
    ctx.save();
    ctx.fillStyle = 'rgba(12, 22, 40, 0.92)';
    ctx.fillRect(0, 0, size, band);
    ctx.fillRect(0, size - band, size, band);
    ctx.fillRect(0, 0, band, size);
    ctx.fillRect(size - band, 0, band, size);
    ctx.beginPath();
    ctx.rect(0, 0, size, band);
    ctx.rect(0, size - band, size, band);
    ctx.rect(0, 0, band, size);
    ctx.rect(size - band, 0, band, size);
    ctx.clip();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
    ctx.lineWidth = 6;
    for (let i = -size; i < size * 2; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(band + 1, band + 1, size - (band + 1) * 2, size - (band + 1) * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createEnergyWallTexture(size: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const vGrad = ctx.createLinearGradient(0, 0, 0, size);
    vGrad.addColorStop(0, 'rgba(56, 189, 248, 0.62)');
    vGrad.addColorStop(0.12, 'rgba(56, 189, 248, 0.14)');
    vGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.06)');
    vGrad.addColorStop(0.88, 'rgba(56, 189, 248, 0.22)');
    vGrad.addColorStop(1, 'rgba(125, 211, 252, 0.72)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = 'rgba(186, 230, 253, 0.16)';
    for (let y = 0; y < size; y += 6) {
      ctx.fillRect(0, y, size, 1.5);
    }

    ctx.strokeStyle = 'rgba(125, 211, 252, 0.2)';
    ctx.lineWidth = 1;
    for (let x = -size; x < size * 2; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + size, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, size);
      ctx.lineTo(x + size, 0);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
    ctx.fillRect(0, 0, size, 4);
    ctx.fillRect(0, size - 5, size, 5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.set(4, 1);
  texture.needsUpdate = true;
  return texture;
}

function createObstacleTexture(size: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, '#3a4c68');
    grad.addColorStop(0.5, '#27354c');
    grad.addColorStop(1, '#1a2436');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const pad = Math.floor(size * 0.08);
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, size - pad * 2, size - pad * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
