import * as THREE from 'three';
import { RENDER } from '../config/physics';

export interface ArenaTextures {
  floorMap: THREE.CanvasTexture;
  wallMap: THREE.CanvasTexture;
  obstacleMap: THREE.CanvasTexture;
}

export function createArenaTextures(): ArenaTextures {
  return {
    floorMap: createHolosseumFloorTexture(RENDER.FLOOR_TEX_SIZE),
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

    // 1. Dark metallic radial gradient base
    const grad = ctx.createRadialGradient(cx, cy, size * 0.04, cx, cy, size * 0.72);
    grad.addColorStop(0, '#1e3250');
    grad.addColorStop(0.45, '#132036');
    grad.addColorStop(0.85, '#0d1628');
    grad.addColorStop(1, '#09101e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // 2. Modular armor plates + subtle alternating shading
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
        // Plate seam
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, py + 0.5, step - 1, step - 1);

        // Micro-rivets at plate corners
        ctx.fillStyle = 'rgba(148, 197, 255, 0.22)';
        const rOff = 5;
        ctx.fillRect(px + rOff, py + rOff, 2, 2);
        ctx.fillRect(px + step - rOff - 2, py + rOff, 2, 2);
        ctx.fillRect(px + rOff, py + step - rOff - 2, 2, 2);
        ctx.fillRect(px + step - rOff - 2, py + step - rOff - 2, 2, 2);
      }
    }

    // 3. Tactical luminous cross axes & quadrant lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, size * 0.07);
    ctx.lineTo(cx, size * 0.93);
    ctx.moveTo(size * 0.07, cy);
    ctx.lineTo(size * 0.93, cy);
    ctx.stroke();

    // Diagonal tactical guide ticks
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(size * 0.14, size * 0.14);
    ctx.lineTo(size * 0.86, size * 0.86);
    ctx.moveTo(size * 0.86, size * 0.14);
    ctx.lineTo(size * 0.14, size * 0.86);
    ctx.stroke();

    // 4. Concentric Holosseum central rings
    const rings = [
      { r: size * 0.07, alpha: 0.48, width: 2.2 },
      { r: size * 0.15, alpha: 0.34, width: 1.8 },
      { r: size * 0.28, alpha: 0.2, width: 1.5 }
    ];
    for (const ring of rings) {
      ctx.strokeStyle = `rgba(56, 189, 248, ${ring.alpha})`;
      ctx.lineWidth = ring.width;
      ctx.beginPath();
      ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Hazard / attention perimeter frame
    const band = Math.max(10, Math.floor(size * 0.032));
    ctx.save();
    ctx.fillStyle = 'rgba(12, 22, 40, 0.92)';
    ctx.fillRect(0, 0, size, band);
    ctx.fillRect(0, size - band, size, band);
    ctx.fillRect(0, 0, band, size);
    ctx.fillRect(size - band, 0, band, size);

    // Diagonal cyan/amber caution chevrons inside perimeter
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

    // Inner bright cyan perimeter border line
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

    // Vertical holographic energy gradient (stronger near base & crown)
    const vGrad = ctx.createLinearGradient(0, 0, 0, size);
    vGrad.addColorStop(0, 'rgba(56, 189, 248, 0.62)');
    vGrad.addColorStop(0.12, 'rgba(56, 189, 248, 0.16)');
    vGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
    vGrad.addColorStop(0.88, 'rgba(56, 189, 248, 0.24)');
    vGrad.addColorStop(1, 'rgba(125, 211, 252, 0.75)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle horizontal scanlines
    ctx.fillStyle = 'rgba(186, 230, 253, 0.18)';
    for (let y = 0; y < size; y += 6) {
      ctx.fillRect(0, y, size, 1.5);
    }

    // Diagonal tactical energy mesh
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)';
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

    // Top and bottom bright rim bars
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
    // Brushed dark alloy base
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, '#3a4c68');
    grad.addColorStop(0.5, '#27354c');
    grad.addColorStop(1, '#1a2436');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Beveled panel inset
    const pad = Math.floor(size * 0.08);
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, size - pad * 2, size - pad * 2);

    ctx.strokeStyle = 'rgba(8, 13, 24, 0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad + 4, pad + 4, size - (pad + 4) * 2, size - (pad + 4) * 2);

    // Vertical panel seam
    ctx.strokeStyle = 'rgba(10, 16, 28, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(size * 0.5, pad + 4);
    ctx.lineTo(size * 0.5, size - pad - 4);
    ctx.stroke();

    // Glowing cyan depth-readability stripe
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

    // Corner micro-bolts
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
