import * as THREE from 'three';
import { RENDER } from '../config/physics';

export interface ArenaTextures {
  holosseumFloorMap: THREE.CanvasTexture;
  orbitalFloorMap: THREE.Texture;
  urbanFloorMap: THREE.Texture;
  colonySkyboxMap: THREE.Texture;
  mechaArmorMap: THREE.Texture;
  weaponMetalMap: THREE.Texture;
  beamFlareMap: THREE.Texture;
  wallMap: THREE.CanvasTexture;
  obstacleMap: THREE.CanvasTexture;
}

function loadImageTexture(
  loader: THREE.TextureLoader,
  url: string,
  repeat: boolean
): THREE.Texture {
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  return tex;
}

export function createArenaTextures(): ArenaTextures {
  const loader = new THREE.TextureLoader();

  const orbitalFloorMap = loadImageTexture(loader, '/textures/arena-orbital-floor.jpg', false);
  const urbanFloorMap = loadImageTexture(loader, '/textures/arena-urban-floor.jpg', false);
  const colonySkyboxMap = loadImageTexture(loader, '/textures/arena-colony-skybox.jpg', false);
  const mechaArmorMap = loadImageTexture(loader, '/textures/mecha-armor-panel.jpg', true);
  const weaponMetalMap = loadImageTexture(loader, '/textures/weapon-metal.jpg', true);
  const beamFlareMap = loadImageTexture(loader, '/textures/beam-flare-sprite.jpg', false);

  return {
    holosseumFloorMap: createHolosseumFloorTexture(RENDER.FLOOR_TEX_SIZE),
    orbitalFloorMap,
    urbanFloorMap,
    colonySkyboxMap,
    mechaArmorMap,
    weaponMetalMap,
    beamFlareMap,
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

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(size * 0.14, size * 0.14);
    ctx.lineTo(size * 0.86, size * 0.86);
    ctx.moveTo(size * 0.86, size * 0.14);
    ctx.lineTo(size * 0.14, size * 0.86);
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
    const stripeGap = 22;
    for (let i = -size; i < size * 2; i += stripeGap) {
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
    const meshStep = 24;
    for (let x = -size; x < size * 2; x += meshStep) {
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

    ctx.strokeStyle = 'rgba(8, 13, 24, 0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad + 4, pad + 4, size - (pad + 4) * 2, size - (pad + 4) * 2);

    ctx.strokeStyle = 'rgba(10, 16, 28, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(size * 0.5, pad + 4);
    ctx.lineTo(size * 0.5, size - pad - 4);
    ctx.stroke();

    const bandY = Math.floor(size * 0.24);
    const bandH = Math.max(8, Math.floor(size * 0.075));
    const glowGrad = ctx.createLinearGradient(0, bandY - 4, 0, bandY + bandH + 4);
    glowGrad.addColorStop(0, 'rgba(34, 211, 238, 0.0)');
    glowGrad.addColorStop(0.3, 'rgba(56, 189, 248, 0.9)');
    glowGrad.addColorStop(0.5, 'rgba(186, 230, 253, 1.0)');
    glowGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.9)');
    glowGrad.addColorStop(1, 'rgba(34, 211, 238, 0.0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(pad + 2, bandY - 4, size - (pad + 2) * 2, bandH + 8);

    ctx.fillStyle = 'rgba(186, 230, 253, 0.4)';
    const boltOff = pad + 10;
    for (const bx of [boltOff, size - boltOff - 4]) {
      for (const by of [boltOff, size - boltOff - 4]) {
        ctx.fillRect(bx, by, 4, 4);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
