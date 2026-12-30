import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/models');
fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Helper to push a flat-shaded quad (2 CCW triangles) with proportional UVs.
 */
function pushFlatQuad(positions, normals, uvs, indices, v0, v1, v2, v3, uScale = 1, vScale = 1) {
  const ax = v1[0] - v0[0];
  const ay = v1[1] - v0[1];
  const az = v1[2] - v0[2];
  const bx = v2[0] - v0[0];
  const by = v2[1] - v0[1];
  const bz = v2[2] - v0[2];
  let nx = ay * bz - az * by;
  let ny = az * bx - ax * bz;
  let nz = ax * by - ay * bx;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len;
  ny /= len;
  nz /= len;

  const base = positions.length / 3;
  const verts = [v0, v1, v2, v3];
  const qUvs = [
    [0, 0],
    [uScale, 0],
    [uScale, vScale],
    [0, vScale]
  ];
  for (let i = 0; i < 4; i++) {
    positions.push(verts[i][0], verts[i][1], verts[i][2]);
    normals.push(nx, ny, nz);
    uvs.push(qUvs[i][0], qUvs[i][1]);
  }
  indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

/**
 * Creates a true 3D beveled/chamfered armor block (60 triangles per plate, 5x a standard box)
 * with octagonal chamfered cross-section and angled top/bottom bevel rings that catch realistic
 * specular highlights like Master Grade Gunpla / Armored Core armor plates.
 */
function makeBeveledBoxGeometry(w, h, d, topScaleX = 1, topScaleZ = 1, bevelFrac = 0.16) {
  const hx = w * 0.5;
  const hy = h * 0.5;
  const hz = d * 0.5;
  const tx = hx * topScaleX;
  const tz = hz * topScaleZ;

  const bY = Math.min(hy * 0.35, Math.min(hx, hz) * bevelFrac * 1.15);
  const bIn = Math.min(hx, hz, tx, tz) * bevelFrac;

  function makeOctRing(y, rx, rz, cornerChamfer) {
    const c = Math.min(rx * 0.42, rz * 0.42, cornerChamfer);
    // 8 points CCW looking from +Y down
    return [
      [rx - c, y, rz],
      [rx, y, rz - c],
      [rx, y, -rz + c],
      [rx - c, y, -rz],
      [-rx + c, y, -rz],
      [-rx, y, -rz + c],
      [-rx, y, rz - c],
      [-rx + c, y, rz]
    ];
  }

  const cMid = Math.min(hx, hz) * bevelFrac * 1.15;
  const cTop = Math.min(tx, tz) * bevelFrac * 1.15;
  const r0 = makeOctRing(-hy, Math.max(0.005, hx - bIn), Math.max(0.005, hz - bIn), cMid * 0.7);
  const r1 = makeOctRing(-hy + bY, hx, hz, cMid);
  const r2 = makeOctRing(hy - bY, tx, tz, cTop);
  const r3 = makeOctRing(hy, Math.max(0.005, tx - bIn), Math.max(0.005, tz - bIn), cTop * 0.7);

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const rings = [r0, r1, r2, r3];
  const bandScales = [Math.max(0.15, bY * 1.8), Math.max(0.25, h * 1.4), Math.max(0.15, bY * 1.8)];

  for (let band = 0; band < 3; band++) {
    const low = rings[band];
    const high = rings[band + 1];
    const vScale = bandScales[band];
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      // low[i] -> low[next] is CCW when viewed from +Y, so outward facing quad is [low[next], low[i], high[i], high[next]]
      const segLen = Math.hypot(low[i][0] - low[next][0], low[i][2] - low[next][2]);
      const uScale = Math.max(0.15, segLen * 1.6);
      pushFlatQuad(
        positions,
        normals,
        uvs,
        indices,
        low[next],
        low[i],
        high[i],
        high[next],
        uScale,
        vScale
      );
    }
  }

  // Top cap (+Y)
  const topBase = positions.length / 3;
  positions.push(0, hy, 0);
  normals.push(0, 1, 0);
  uvs.push(0.5, 0.5);
  for (let i = 0; i < 8; i++) {
    positions.push(r3[i][0], r3[i][1], r3[i][2]);
    normals.push(0, 1, 0);
    uvs.push(0.5 + (r3[i][0] / Math.max(0.01, tx)) * 0.5, 0.5 + (r3[i][2] / Math.max(0.01, tz)) * 0.5);
  }
  for (let i = 0; i < 8; i++) {
    const next = (i + 1) % 8;
    indices.push(topBase, topBase + 1 + i, topBase + 1 + next);
  }

  // Bottom cap (-Y)
  const botBase = positions.length / 3;
  positions.push(0, -hy, 0);
  normals.push(0, -1, 0);
  uvs.push(0.5, 0.5);
  for (let i = 0; i < 8; i++) {
    positions.push(r0[i][0], r0[i][1], r0[i][2]);
    normals.push(0, -1, 0);
    uvs.push(0.5 + (r0[i][0] / Math.max(0.01, hx)) * 0.5, 0.5 + (r0[i][2] / Math.max(0.01, hz)) * 0.5);
  }
  for (let i = 0; i < 8; i++) {
    const next = (i + 1) % 8;
    indices.push(botBase, botBase + 1 + next, botBase + 1 + i);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices)
  };
}

/**
 * Creates a smooth sculpted helmet dome / armor ellipsoid (~200 triangles) for badass mecha heads.
 */
function makeDomeGeometry(rx, ry, rz, segU = 14, segV = 8) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    // Latitude from -0.45*PI/2 (slightly tucked lower rim) to +PI/2 (crown peak)
    const phi = -0.32 * Math.PI + v * (0.82 * Math.PI);
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Slight aerodynamic sweep toward back (-Z)
      const backSweep = sinT < 0 ? 1.12 : 1.0;
      const x = rx * cosPhi * cosT;
      const y = ry * sinPhi;
      const z = rz * cosPhi * sinT * backSweep;

      let nx = cosPhi * cosT / Math.max(0.01, rx);
      let ny = sinPhi / Math.max(0.01, ry);
      let nz = cosPhi * sinT / Math.max(0.01, rz * backSweep);
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;

      positions.push(x, y, z);
      normals.push(nx, ny, nz);
      uvs.push(u * 1.5, v * 1.2);
    }
  }

  const stride = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = (iv + 1) * stride + iu;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices)
  };
}

/**
 * Creates a smooth closed cylinder/cone frustum along Y (default 14 segments).
 */
function makeCylinderGeometry(radiusTop, radiusBottom, height, segments = 14) {
  const hy = height / 2;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const slope = (radiusBottom - radiusTop) / Math.max(0.0001, height);

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const theta = u * Math.PI * 2;
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const nLen = Math.hypot(c, slope, s) || 1;
    const nx = c / nLen;
    const nny = slope / nLen;
    const nz = s / nLen;

    positions.push(c * radiusBottom, -hy, s * radiusBottom);
    normals.push(nx, nny, nz);
    uvs.push(u, 0);

    positions.push(c * radiusTop, hy, s * radiusTop);
    normals.push(nx, nny, nz);
    uvs.push(u, 1);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, d, a, d, b);
  }

  if (radiusTop > 0.001) {
    const centerIdx = positions.length / 3;
    positions.push(0, hy, 0);
    normals.push(0, 1, 0);
    uvs.push(0.5, 0.5);
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      positions.push(c * radiusTop, hy, s * radiusTop);
      normals.push(0, 1, 0);
      uvs.push(0.5 + c * 0.5, 0.5 + s * 0.5);
    }
    for (let i = 0; i < segments; i++) {
      indices.push(centerIdx, centerIdx + 1 + i + 1, centerIdx + 1 + i);
    }
  }

  if (radiusBottom > 0.001) {
    const centerIdx = positions.length / 3;
    positions.push(0, -hy, 0);
    normals.push(0, -1, 0);
    uvs.push(0.5, 0.5);
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      positions.push(c * radiusBottom, -hy, s * radiusBottom);
      normals.push(0, -1, 0);
      uvs.push(0.5 + c * 0.5, 0.5 + s * 0.5);
    }
    for (let i = 0; i < segments; i++) {
      indices.push(centerIdx, centerIdx + 1 + i, centerIdx + 1 + i + 1);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices)
  };
}

function eulerXYZToQuat(rx, ry, rz) {
  const cx = Math.cos(rx / 2);
  const sx = Math.sin(rx / 2);
  const cy = Math.cos(ry / 2);
  const sy = Math.sin(ry / 2);
  const cz = Math.cos(rz / 2);
  const sz = Math.sin(rz / 2);
  return [
    sx * cy * cz + cx * sy * sz,
    cx * sy * cz - sx * cy * sz,
    cx * cy * sz + sx * sy * cz,
    cx * cy * cz - sx * sy * sz
  ];
}

function pbr(name, rgba, metallic = 0.52, roughness = 0.32, emissive = null) {
  const mat = {
    name,
    pbrMetallicRoughness: {
      baseColorFactor: rgba,
      metallicFactor: metallic,
      roughnessFactor: roughness
    }
  };
  if (emissive) {
    mat.emissiveFactor = emissive;
  }
  return mat;
}

function makeStandardMaterials(spec) {
  return [
    pbr('armor_primary', spec.primary, spec.primaryMetal ?? 0.58, spec.primaryRough ?? 0.3),
    pbr('armor_secondary', spec.secondary, spec.secondaryMetal ?? 0.36, spec.secondaryRough ?? 0.34),
    pbr('frame_dark', spec.frame, 0.72, 0.38),
    pbr('visor_glow', spec.visor, 0.1, 0.12, spec.visorEmissive),
    pbr('accent_trim', spec.accent, 0.78, 0.24, spec.accentEmissive ?? null)
  ];
}

const MAT = {
  PRIMARY: 0,
  SECONDARY: 1,
  FRAME: 2,
  VISOR: 3,
  ACCENT: 4
};

function buildHierarchicalGLB(materials, rootNodeSpec) {
  const chunks = [];
  let byteOffset = 0;

  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const nodes = [];
  let totalTriangles = 0;

  function pushTypedArray(typedArray, target) {
    const raw = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const pad = (4 - (raw.length % 4)) % 4;
    const aligned = pad > 0 ? Buffer.concat([raw, Buffer.alloc(pad)]) : raw;
    const bvIndex = bufferViews.length;
    bufferViews.push({
      buffer: 0,
      byteOffset,
      byteLength: raw.length,
      target
    });
    chunks.push(aligned);
    byteOffset += aligned.length;
    return bvIndex;
  }

  function createPrimitiveMesh(name, prim) {
    const geom =
      prim.kind === 'cyl'
        ? makeCylinderGeometry(prim.rTop, prim.rBot, prim.h, prim.seg ?? 14)
        : prim.kind === 'dome'
          ? makeDomeGeometry(prim.rx, prim.ry, prim.rz, prim.segU ?? 14, prim.segV ?? 8)
          : makeBeveledBoxGeometry(
              prim.size[0],
              prim.size[1],
              prim.size[2],
              prim.topScaleX ?? 1,
              prim.topScaleZ ?? 1,
              prim.bevel ?? 0.16
            );

    totalTriangles += geom.indices.length / 3;

    const posBv = pushTypedArray(geom.positions, 34962);
    const normBv = pushTypedArray(geom.normals, 34962);
    const uvBv = pushTypedArray(geom.uvs, 34962);
    const idxBv = pushTypedArray(geom.indices, 34963);

    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < geom.positions.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        const val = geom.positions[i + k];
        if (val < min[k]) min[k] = val;
        if (val > max[k]) max[k] = val;
      }
    }

    const posAcc = accessors.length;
    accessors.push({
      bufferView: posBv,
      componentType: 5126,
      count: geom.positions.length / 3,
      type: 'VEC3',
      min,
      max
    });

    const normAcc = accessors.length;
    accessors.push({
      bufferView: normBv,
      componentType: 5126,
      count: geom.normals.length / 3,
      type: 'VEC3'
    });

    const uvAcc = accessors.length;
    accessors.push({
      bufferView: uvBv,
      componentType: 5126,
      count: geom.uvs.length / 2,
      type: 'VEC2'
    });

    const idxAcc = accessors.length;
    accessors.push({
      bufferView: idxBv,
      componentType: 5123,
      count: geom.indices.length,
      type: 'SCALAR'
    });

    const meshIndex = meshes.length;
    meshes.push({
      name: `${name}_mesh`,
      primitives: [
        {
          attributes: {
            POSITION: posAcc,
            NORMAL: normAcc,
            TEXCOORD_0: uvAcc
          },
          indices: idxAcc,
          material: prim.material
        }
      ]
    });
    return meshIndex;
  }

  function addNode(spec) {
    const nodeIndex = nodes.length;
    const node = { name: spec.name };
    nodes.push(node);

    if (spec.pos && (spec.pos[0] !== 0 || spec.pos[1] !== 0 || spec.pos[2] !== 0)) {
      node.translation = spec.pos;
    }
    if (spec.rot && (spec.rot[0] !== 0 || spec.rot[1] !== 0 || spec.rot[2] !== 0)) {
      node.rotation = eulerXYZToQuat(spec.rot[0], spec.rot[1], spec.rot[2]);
    }
    if (spec.scale && (spec.scale[0] !== 1 || spec.scale[1] !== 1 || spec.scale[2] !== 1)) {
      node.scale = spec.scale;
    }
    if (spec.prim) {
      node.mesh = createPrimitiveMesh(spec.name, spec.prim);
    }
    if (spec.children && spec.children.length > 0) {
      node.children = spec.children.map((child) => addNode(child));
    }
    return nodeIndex;
  }

  const rootIndex = addNode(rootNodeSpec);
  const binBuffer = Buffer.concat(chunks);

  const gltf = {
    asset: { version: '2.0', generator: 'custom-robo-arena-gframe-highpoly-v4' },
    scene: 0,
    scenes: [{ name: 'Scene', nodes: [rootIndex] }],
    nodes,
    meshes,
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuffer.length }]
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jsonPad > 0) {
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  }

  let binOut = binBuffer;
  const binPad = (4 - (binOut.length % 4)) % 4;
  if (binPad > 0) {
    binOut = Buffer.concat([binOut, Buffer.alloc(binPad, 0x00)]);
  }

  const totalLength = 12 + 8 + jsonBuf.length + 8 + binOut.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4);

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binOut.length, 0);
  binHeader.writeUInt32LE(0x004e4942, 4);

  return {
    data: Buffer.concat([header, jsonHeader, jsonBuf, binHeader, binOut]),
    triangles: totalTriangles
  };
}

function boxPart(name, size, pos, material, extra = {}) {
  return {
    name,
    pos,
    rot: extra.rot,
    scale: extra.scale,
    prim: {
      kind: 'box',
      size,
      material,
      topScaleX: extra.topScaleX ?? 1,
      topScaleZ: extra.topScaleZ ?? 1,
      bevel: extra.bevel ?? 0.16
    },
    children: extra.children
  };
}

function cylPart(name, rTop, rBot, h, pos, material, extra = {}) {
  return {
    name,
    pos,
    rot: extra.rot,
    scale: extra.scale,
    prim: {
      kind: 'cyl',
      rTop,
      rBot,
      h,
      seg: extra.seg ?? 14,
      material
    },
    children: extra.children
  };
}

function domePart(name, rx, ry, rz, pos, material, extra = {}) {
  return {
    name,
    pos,
    rot: extra.rot,
    scale: extra.scale,
    prim: {
      kind: 'dome',
      rx,
      ry,
      rz,
      segU: extra.segU ?? 14,
      segV: extra.segV ?? 8,
      material
    },
    children: extra.children
  };
}

/**
 * Builds a high-poly sculpted Gundam / Mobile Suit helmet with curved dome cranium,
 * armored brow cowl, recessed optic cavity, twin eyes or tactical visor, sculpted cheek/jaw armor,
 * ear vulcan pods, forehead sensor camera, and archetype-specific crown/crests.
 */
function buildSculptedHelmet(cfg) {
  const [hw, hh, hd] = cfg.headSize;
  const domeMat = cfg.headMat ?? MAT.SECONDARY;
  const cy = hh * 0.54 + 0.05;

  const optics = cfg.twinEyes
    ? [
        boxPart('optic_cavity', [hw * 0.78, hh * 0.3, 0.08], [0, cy - 0.01, hd * 0.39], MAT.FRAME, { bevel: 0.08 }),
        boxPart('eye_l', [hw * 0.24, hh * 0.12, 0.05], [-hw * 0.19, cy - 0.01, hd * 0.45], MAT.VISOR, { rot: [0, 0.18, -0.1], bevel: 0.06 }),
        boxPart('eye_r', [hw * 0.24, hh * 0.12, 0.05], [hw * 0.19, cy - 0.01, hd * 0.45], MAT.VISOR, { rot: [0, -0.18, 0.1], bevel: 0.06 }),
        // Hidden nominal visor node for hierarchy compatibility
        boxPart('visor', [hw * 0.12, hh * 0.08, 0.04], [0, cy + 0.02, hd * 0.44], MAT.VISOR, { bevel: 0.05 })
      ]
    : [
        boxPart('optic_cavity', [hw * 0.84, hh * 0.34, 0.09], [0, cy, hd * 0.38], MAT.FRAME, { bevel: 0.08 }),
        domePart('visor', hw * 0.44, hh * 0.22, hd * 0.22, [0, cy, hd * 0.34], MAT.VISOR, { segU: 12, segV: 6 })
      ];

  return [
    cylPart('neck_col', 0.072, 0.09, 0.12, [0, 0.03, 0], MAT.FRAME, { seg: 12 }),
    cylPart('neck_ring', 0.096, 0.096, 0.035, [0, 0.05, 0], MAT.ACCENT, { seg: 12 }),
    // Sculpted curved cranial helmet shell
    domePart('helmet_dome', hw * 0.54, hh * 0.58, hd * 0.58, [0, cy + 0.02, -0.01], domeMat, { segU: 16, segV: 9 }),
    // Swept upper armored helmet brow cowl
    boxPart('helmet_brow', [hw * 0.94, hh * 0.22, hd * 0.62], [0, cy + hh * 0.22, hd * 0.19], domeMat, {
      rot: [0.22, 0, 0],
      topScaleX: 0.82
    }),
    // Sculpted lower faceplate + Gundam mouth vents + chin block
    boxPart('faceplate', [hw * 0.58, hh * 0.4, hd * 0.34], [0, cy - hh * 0.22, hd * 0.34], MAT.SECONDARY, {
      topScaleX: 0.88,
      rot: [-0.08, 0, 0]
    }),
    boxPart('mouth_vent_1', [hw * 0.28, 0.02, 0.04], [0, cy - hh * 0.22, hd * 0.51], MAT.FRAME, { bevel: 0.05 }),
    boxPart('mouth_vent_2', [hw * 0.24, 0.02, 0.04], [0, cy - hh * 0.28, hd * 0.5], MAT.FRAME, { bevel: 0.05 }),
    boxPart('chin_guard', [hw * 0.24, hh * 0.16, 0.09], [0, cy - hh * 0.36, hd * 0.47], MAT.ACCENT),
    // Layered angled cheek armor guards (left & right)
    boxPart('cheek_armor_l', [0.075, hh * 0.54, hd * 0.68], [-hw * 0.48, cy - 0.04, 0.03], domeMat, { rot: [0.08, 0.16, -0.1] }),
    boxPart('cheek_armor_r', [0.075, hh * 0.54, hd * 0.68], [hw * 0.48, cy - 0.04, 0.03], domeMat, { rot: [0.08, -0.16, 0.1] }),
    // Ear vulcan / sensor pods (cylindrical mechanical drums on helmet sides)
    cylPart('ear_pod_l', 0.068, 0.068, 0.06, [-hw * 0.54, cy + 0.02, -0.02], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
    cylPart('ear_pod_r', 0.068, 0.068, 0.06, [hw * 0.54, cy + 0.02, -0.02], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
    cylPart('ear_accent_l', 0.042, 0.042, 0.07, [-hw * 0.55, cy + 0.02, -0.02], MAT.ACCENT, { rot: [0, 0, Math.PI * 0.5], seg: 10 }),
    cylPart('ear_accent_r', 0.042, 0.042, 0.07, [hw * 0.55, cy + 0.02, -0.02], MAT.ACCENT, { rot: [0, 0, Math.PI * 0.5], seg: 10 }),
    // Rear helmet nape collar guard
    boxPart('helmet_nape', [hw * 0.78, hh * 0.34, hd * 0.32], [0, cy - hh * 0.22, -hd * 0.38], MAT.PRIMARY, { rot: [-0.28, 0, 0] }),
    // Top Mohawk sensor camera pod with front & rear glowing optics
    boxPart('sensor_crest_housing', [0.1, 0.11, hd * 0.76], [0, cy + hh * 0.52, -0.02], MAT.PRIMARY, { topScaleX: 0.76 }),
    boxPart('forehead_cam', [0.072, 0.06, 0.05], [0, cy + hh * 0.52, hd * 0.37], MAT.VISOR, { bevel: 0.06 }),
    boxPart('rear_cam', [0.065, 0.05, 0.04], [0, cy + hh * 0.52, -hd * 0.4], MAT.VISOR, { bevel: 0.06 }),
    ...optics,
    ...(cfg.headFeatures ?? [])
  ];
}

/**
 * High-poly articulated Gundam / Mobile Suit frame builder with elbow (forearm_l/r),
 * knee (knee_l/r), and front skirt (skirt_fl/fr) sub-joints.
 */
function buildMobileFrameBody(cfg) {
  const materials = makeStandardMaterials(cfg.palette);
  const hipX = cfg.hipX;
  const pelvisY = cfg.pelvisY;
  const thighLen = cfg.thighLen;
  const legMountScale = cfg.legMountScale ?? [1, 1, 1];
  const shoulderX = cfg.shoulderX;
  const shoulderY = cfg.shoulderY;
  const [tw, th, td] = cfg.torsoSize;

  const thrusterBells = cfg.quadThrusters
    ? [
        cylPart('vernier_tl', 0.062, 0.105, 0.15, [-cfg.thrusterSpread, 0.09, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0], seg: 14 }),
        cylPart('vernier_tr', 0.062, 0.105, 0.15, [cfg.thrusterSpread, 0.09, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0], seg: 14 }),
        cylPart('vernier_bl', 0.062, 0.105, 0.15, [-cfg.thrusterSpread, -0.08, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0], seg: 14 }),
        cylPart('vernier_br', 0.062, 0.105, 0.15, [cfg.thrusterSpread, -0.08, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0], seg: 14 })
      ]
    : [
        cylPart('vernier_l', 0.058, 0.1, 0.16, [-cfg.thrusterSpread, -0.02, -0.06], MAT.FRAME, { rot: [-1.28, 0, 0], seg: 14 }),
        cylPart('vernier_r', 0.058, 0.1, 0.16, [cfg.thrusterSpread, -0.02, -0.06], MAT.FRAME, { rot: [-1.28, 0, 0], seg: 14 })
      ];

  const thrusterGlowCores = cfg.quadThrusters
    ? [
        cylPart('glow_tl', 0.052, 0.015, 0.2, [-cfg.thrusterSpread, 0.09, -0.08], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 10 }),
        cylPart('glow_tr', 0.052, 0.015, 0.2, [cfg.thrusterSpread, 0.09, -0.08], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 10 }),
        cylPart('glow_bl', 0.052, 0.015, 0.2, [-cfg.thrusterSpread, -0.08, -0.08], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 10 }),
        cylPart('glow_br', 0.052, 0.015, 0.2, [cfg.thrusterSpread, -0.08, -0.08], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 10 })
      ]
    : [
        cylPart('glow_l', 0.052, 0.012, 0.24, [-cfg.thrusterSpread, -0.03, -0.09], MAT.VISOR, { rot: [-1.28, 0, 0], seg: 10 }),
        cylPart('glow_r', 0.052, 0.012, 0.24, [cfg.thrusterSpread, -0.03, -0.09], MAT.VISOR, { rot: [-1.28, 0, 0], seg: 10 })
      ];

  const root = {
    name: 'root',
    children: [
      {
        name: 'pelvis',
        pos: [0, pelvisY, 0],
        children: [
          boxPart('pelvis_core', cfg.pelvisSize, [0, 0, 0], MAT.FRAME),
          cylPart('hip_axle', 0.058, 0.058, hipX * 2.12, [0, -0.04, 0], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
          boxPart('codpiece', [cfg.pelvisSize[0] * 0.34, cfg.pelvisSize[1] * 1.18, cfg.pelvisSize[2] * 0.68], [0, -0.02, cfg.pelvisSize[2] * 0.44], MAT.PRIMARY, { topScaleX: 0.78 }),
          boxPart('codpiece_v', [cfg.pelvisSize[0] * 0.2, cfg.pelvisSize[1] * 0.48, 0.06], [0, -0.02, cfg.pelvisSize[2] * 0.75], MAT.ACCENT),
          // Articulated front waist skirts (lift smoothly with legs during sprint & jump!)
          {
            name: 'skirt_fl',
            pos: [-cfg.pelvisSize[0] * 0.32, 0.02, cfg.pelvisSize[2] * 0.48],
            rot: [-0.18, 0.14, 0.06],
            children: [
              boxPart('skirt_fl_plate', [cfg.pelvisSize[0] * 0.34, cfg.pelvisSize[1] * 1.18, 0.065], [0, -0.09, 0.03], MAT.SECONDARY)
            ]
          },
          {
            name: 'skirt_fr',
            pos: [cfg.pelvisSize[0] * 0.32, 0.02, cfg.pelvisSize[2] * 0.48],
            rot: [-0.18, -0.14, -0.06],
            children: [
              boxPart('skirt_fr_plate', [cfg.pelvisSize[0] * 0.34, cfg.pelvisSize[1] * 1.18, 0.065], [0, -0.09, 0.03], MAT.SECONDARY)
            ]
          },
          boxPart('skirt_sl', [0.075, cfg.pelvisSize[1] * 1.12, cfg.pelvisSize[2] * 0.96], [-cfg.pelvisSize[0] * 0.55, -0.06, 0], MAT.SECONDARY, { rot: [0, 0, 0.24] }),
          boxPart('skirt_sr', [0.075, cfg.pelvisSize[1] * 1.12, cfg.pelvisSize[2] * 0.96], [cfg.pelvisSize[0] * 0.55, -0.06, 0], MAT.SECONDARY, { rot: [0, 0, -0.24] }),
          boxPart('skirt_rear', [cfg.pelvisSize[0] * 0.78, cfg.pelvisSize[1] * 1.05, 0.09], [0, -0.06, -cfg.pelvisSize[2] * 0.54], MAT.PRIMARY, { rot: [0.24, 0, 0] }),
          {
            name: 'torso',
            pos: [0, cfg.waistOffsetY, 0],
            children: [
              boxPart('waist_abdomen', [tw * 0.58, th * 0.34, td * 0.72], [0, th * 0.16, 0], MAT.FRAME, { topScaleX: 1.08 }),
              cylPart('waist_piston_l', 0.034, 0.034, th * 0.36, [-tw * 0.24, th * 0.16, td * 0.22], MAT.ACCENT, { seg: 10 }),
              cylPart('waist_piston_r', 0.034, 0.034, th * 0.36, [tw * 0.24, th * 0.16, td * 0.22], MAT.ACCENT, { seg: 10 }),
              boxPart('torso_core', [tw, th * 0.7, td], [0, th * 0.64, 0], MAT.PRIMARY, {
                topScaleX: cfg.torsoTopScaleX ?? 1.14,
                topScaleZ: cfg.torsoTopScaleZ ?? 1.04
              }),
              boxPart('cockpit_hatch', [tw * 0.36, th * 0.52, td * 0.38], [0, th * 0.58, td * 0.44], MAT.SECONDARY, { topScaleX: 0.8 }),
              boxPart('chest_vent_l', [tw * 0.23, th * 0.19, 0.09], [-tw * 0.29, th * 0.66, td * 0.48], MAT.ACCENT, { rot: [0.18, -0.16, 0] }),
              boxPart('chest_vent_r', [tw * 0.23, th * 0.19, 0.09], [tw * 0.29, th * 0.66, td * 0.48], MAT.ACCENT, { rot: [0.18, 0.16, 0] }),
              boxPart('chest_core', cfg.coreSize, [0, th * 0.68, td * 0.64], MAT.VISOR),
              boxPart('collar_l', [0.085, 0.13, td * 0.7], [-tw * 0.24, th * 1.01, 0], MAT.SECONDARY, { rot: [0, 0, -0.2] }),
              boxPart('collar_r', [0.085, 0.13, td * 0.7], [tw * 0.24, th * 1.01, 0], MAT.SECONDARY, { rot: [0, 0, 0.2] }),
              ...(cfg.extraTorso ?? []),
              {
                name: 'head',
                pos: [0, th + 0.05, 0.02],
                children: buildSculptedHelmet(cfg)
              },
              {
                name: 'arm_l',
                pos: [-shoulderX, shoulderY, 0],
                children: [
                  boxPart('shoulder_l', cfg.shoulderSize, [-0.05, 0.04, 0], cfg.shoulderMat ?? MAT.PRIMARY, {
                    rot: [0, 0, cfg.shoulderTilt ?? 0.22],
                    topScaleX: 0.82
                  }),
                  boxPart('shoulder_l_trim', [cfg.shoulderSize[0] * 0.9, 0.055, cfg.shoulderSize[2] * 1.04], [-0.05, 0.04 + cfg.shoulderSize[1] * 0.46, 0], MAT.ACCENT, {
                    rot: [0, 0, cfg.shoulderTilt ?? 0.22]
                  }),
                  boxPart('upper_arm_l', cfg.upperArmSize, [-0.05, -0.16, 0.01], MAT.SECONDARY),
                  ...(cfg.extraArmL ?? []),
                  // Articulated left elbow pivot!
                  {
                    name: 'forearm_l',
                    pos: [-0.05, -0.28, 0.02],
                    children: [
                      cylPart('elbow_l', 0.068, 0.068, cfg.upperArmSize[0] * 1.12, [0, 0, 0], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
                      boxPart('forearm_l_mesh', cfg.forearmSize, [0, -0.12, 0.1], MAT.PRIMARY, { rot: [0.55, 0, 0] }),
                      boxPart('buckler_shield', [0.065, 0.38, 0.26], [-0.12, -0.12, 0.1], MAT.SECONDARY, { rot: [0.52, 0, 0.1], topScaleZ: 0.72 }),
                      boxPart('buckler_core', [0.075, 0.17, 0.09], [-0.13, -0.12, 0.12], MAT.ACCENT, { rot: [0.52, 0, 0.1] }),
                      boxPart('hand_l', [0.13, 0.11, 0.15], [0, -0.21, 0.24], MAT.FRAME)
                    ]
                  }
                ]
              },
              {
                name: 'arm_r',
                pos: [shoulderX, shoulderY, 0],
                children: [
                  boxPart('shoulder_r', cfg.shoulderSize, [0.05, 0.04, 0], cfg.shoulderMat ?? MAT.PRIMARY, {
                    rot: [0, 0, -(cfg.shoulderTilt ?? 0.22)],
                    topScaleX: 0.82
                  }),
                  boxPart('shoulder_r_trim', [cfg.shoulderSize[0] * 0.9, 0.055, cfg.shoulderSize[2] * 1.04], [0.05, 0.04 + cfg.shoulderSize[1] * 0.46, 0], MAT.ACCENT, {
                    rot: [0, 0, -(cfg.shoulderTilt ?? 0.22)]
                  }),
                  boxPart('upper_arm_r', cfg.upperArmSize, [0.05, -0.16, 0.02], MAT.SECONDARY),
                  // Articulated right elbow pivot holding the weapon!
                  {
                    name: 'forearm_r',
                    pos: [0.05, -0.28, 0.04],
                    children: [
                      cylPart('elbow_r', 0.068, 0.068, cfg.upperArmSize[0] * 1.12, [0, 0, 0], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
                      boxPart('forearm_r_mesh', cfg.forearmSize, [0, -0.05, 0.15], MAT.PRIMARY, { rot: [0.85, 0, 0] }),
                      boxPart('hand_r', [0.13, 0.11, 0.14], [0, -0.04, 0.27], MAT.FRAME),
                      {
                        name: 'gun_mount',
                        pos: [0, -0.03, 0.31]
                      }
                    ]
                  }
                ]
              },
              {
                name: 'backpack',
                pos: [0, th * 0.62, -td * 0.56],
                children: [
                  boxPart('backpack_core', cfg.backpackSize, [0, 0, -cfg.backpackSize[2] * 0.4], MAT.FRAME, { topScaleX: 0.9 }),
                  boxPart('backpack_cap', [cfg.backpackSize[0] * 0.86, cfg.backpackSize[1] * 0.74, cfg.backpackSize[2] * 0.46], [0, 0.04, -cfg.backpackSize[2] * 0.78], MAT.PRIMARY),
                  ...(cfg.backpackExtras ?? []),
                  ...thrusterBells,
                  {
                    name: 'wing_l',
                    pos: [-cfg.backpackSize[0] * 0.48, cfg.wingOffsetY ?? 0.1, -cfg.backpackSize[2] * 0.55],
                    rot: cfg.wingRotL,
                    children: cfg.wingPartsL
                  },
                  {
                    name: 'wing_r',
                    pos: [cfg.backpackSize[0] * 0.48, cfg.wingOffsetY ?? 0.1, -cfg.backpackSize[2] * 0.55],
                    rot: cfg.wingRotR,
                    children: cfg.wingPartsR
                  },
                  {
                    name: 'thruster_glow',
                    pos: [0, -0.04, -cfg.backpackSize[2] * 0.95],
                    children: thrusterGlowCores
                  }
                ]
              }
            ]
          },
          {
            name: 'leg_l',
            pos: [-hipX, -0.04, 0],
            children: [
              boxPart('thigh_l', [cfg.thighWidth, thighLen, cfg.thighDepth], [0, -thighLen * 0.5, 0], MAT.SECONDARY, { topScaleX: 0.94 }),
              boxPart('thigh_trim_l', [cfg.thighWidth * 0.74, thighLen * 0.68, 0.06], [0, -thighLen * 0.45, cfg.thighDepth * 0.48], MAT.PRIMARY),
              // Articulated left knee pivot!
              {
                name: 'knee_l',
                pos: [0, -thighLen, 0],
                children: [
                  cylPart('knee_drum_l', 0.072, 0.072, cfg.thighWidth * 1.06, [0, 0, 0.01], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
                  {
                    name: 'leg_mount_l',
                    pos: [0, 0, 0],
                    scale: legMountScale
                  }
                ]
              }
            ]
          },
          {
            name: 'leg_r',
            pos: [hipX, -0.04, 0],
            children: [
              boxPart('thigh_r', [cfg.thighWidth, thighLen, cfg.thighDepth], [0, -thighLen * 0.5, 0], MAT.SECONDARY, { topScaleX: 0.94 }),
              boxPart('thigh_trim_r', [cfg.thighWidth * 0.74, thighLen * 0.68, 0.06], [0, -thighLen * 0.45, cfg.thighDepth * 0.48], MAT.PRIMARY),
              // Articulated right knee pivot!
              {
                name: 'knee_r',
                pos: [0, -thighLen, 0],
                children: [
                  cylPart('knee_drum_r', 0.072, 0.072, cfg.thighWidth * 1.06, [0, 0, 0.01], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
                  {
                    name: 'leg_mount_r',
                    pos: [0, 0, 0],
                    scale: legMountScale
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  return buildHierarchicalGLB(materials, root);
}

// ============================================================================
// 6 HIGH-POLY GUNDAM / MOBILE SUIT BODIES WITH SCULPTED HELMETS
// ============================================================================

const shiningGlb = buildMobileFrameBody({
  palette: {
    primary: [0.16, 0.46, 0.92, 1],
    secondary: [0.95, 0.97, 1.0, 1],
    frame: [0.18, 0.21, 0.27, 1],
    visor: [0.24, 0.96, 1.0, 1],
    visorEmissive: [0.18, 0.85, 1.0],
    accent: [0.98, 0.78, 0.2, 1]
  },
  twinEyes: true,
  pelvisY: 0.6,
  pelvisSize: [0.52, 0.16, 0.34],
  waistOffsetY: 0.08,
  torsoSize: [0.64, 0.54, 0.42],
  coreSize: [0.14, 0.12, 0.07],
  headSize: [0.34, 0.3, 0.35],
  headFeatures: [
    boxPart('v_center_gem', [0.075, 0.095, 0.075], [0, 0.35, 0.19], MAT.ACCENT),
    boxPart('v_fin_l', [0.36, 0.055, 0.04], [-0.19, 0.42, 0.18], MAT.ACCENT, { rot: [0, 0.2, 0.42] }),
    boxPart('v_fin_r', [0.36, 0.055, 0.04], [0.19, 0.42, 0.18], MAT.ACCENT, { rot: [0, -0.2, -0.42] }),
    boxPart('v_sub_l', [0.23, 0.04, 0.035], [-0.14, 0.37, 0.19], MAT.SECONDARY, { rot: [0, 0.16, 0.24] }),
    boxPart('v_sub_r', [0.23, 0.04, 0.035], [0.14, 0.37, 0.19], MAT.SECONDARY, { rot: [0, -0.16, -0.24] })
  ],
  shoulderX: 0.46,
  shoulderY: 0.46,
  shoulderSize: [0.3, 0.24, 0.34],
  upperArmSize: [0.17, 0.22, 0.18],
  forearmSize: [0.19, 0.26, 0.2],
  backpackSize: [0.44, 0.36, 0.22],
  backpackExtras: [
    cylPart('saber_hilt_l', 0.034, 0.034, 0.35, [-0.22, 0.24, -0.06], MAT.SECONDARY, { rot: [-0.32, 0, 0.24], seg: 10 }),
    cylPart('saber_hilt_r', 0.034, 0.034, 0.35, [0.22, 0.24, -0.06], MAT.SECONDARY, { rot: [-0.32, 0, -0.24], seg: 10 })
  ],
  thrusterSpread: 0.13,
  wingRotL: [0.14, -0.34, 0.34],
  wingRotR: [0.14, 0.34, -0.34],
  wingPartsL: [
    boxPart('binder_l_base', [0.64, 0.14, 0.14], [-0.32, 0.06, -0.04], MAT.PRIMARY, { topScaleX: 0.72 }),
    boxPart('binder_l_sub', [0.48, 0.09, 0.1], [-0.28, -0.08, -0.05], MAT.SECONDARY, { rot: [0, 0, -0.18] }),
    boxPart('binder_l_tip', [0.24, 0.07, 0.09], [-0.62, 0.11, -0.04], MAT.ACCENT)
  ],
  wingPartsR: [
    boxPart('binder_r_base', [0.64, 0.14, 0.14], [0.32, 0.06, -0.04], MAT.PRIMARY, { topScaleX: 0.72 }),
    boxPart('binder_r_sub', [0.48, 0.09, 0.1], [0.28, -0.08, -0.05], MAT.SECONDARY, { rot: [0, 0, 0.18] }),
    boxPart('binder_r_tip', [0.24, 0.07, 0.09], [0.62, 0.11, -0.04], MAT.ACCENT)
  ],
  hipX: 0.2,
  thighLen: 0.22,
  thighWidth: 0.21,
  thighDepth: 0.24,
  legMountScale: [1.0, 1.0, 1.0]
});

const raiderGlb = buildMobileFrameBody({
  palette: {
    primary: [0.16, 0.72, 0.48, 1],
    secondary: [0.93, 0.95, 0.93, 1],
    frame: [0.18, 0.22, 0.25, 1],
    visor: [1.0, 0.86, 0.22, 1],
    visorEmissive: [0.98, 0.76, 0.16],
    accent: [0.98, 0.5, 0.16, 1]
  },
  twinEyes: false,
  pelvisY: 0.54,
  pelvisSize: [0.44, 0.14, 0.28],
  waistOffsetY: 0.07,
  torsoSize: [0.54, 0.46, 0.36],
  torsoTopScaleX: 1.06,
  coreSize: [0.13, 0.11, 0.07],
  headSize: [0.32, 0.28, 0.33],
  headFeatures: [
    cylPart('comm_whip_l', 0.014, 0.024, 0.44, [-0.15, 0.46, -0.06], MAT.ACCENT, { rot: [-0.28, 0, 0.22], seg: 8 }),
    cylPart('comm_whip_r', 0.014, 0.024, 0.44, [0.15, 0.46, -0.06], MAT.ACCENT, { rot: [-0.28, 0, -0.22], seg: 8 }),
    cylPart('rangefinder_pod', 0.052, 0.052, 0.18, [-0.19, 0.26, 0.08], MAT.PRIMARY, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
    cylPart('rangefinder_lens', 0.038, 0.038, 0.04, [-0.19, 0.26, 0.18], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 })
  ],
  shoulderX: 0.39,
  shoulderY: 0.38,
  shoulderSize: [0.24, 0.19, 0.26],
  shoulderMat: MAT.ACCENT,
  shoulderTilt: 0.18,
  extraArmL: [
    cylPart('recon_radome', 0.145, 0.145, 0.07, [-0.14, 0.18, -0.02], MAT.SECONDARY, { rot: [0, 0, 0.55], seg: 14 }),
    cylPart('radome_lens', 0.062, 0.062, 0.08, [-0.14, 0.18, 0.02], MAT.VISOR, { rot: [0, 0, 0.55], seg: 10 })
  ],
  upperArmSize: [0.15, 0.2, 0.15],
  forearmSize: [0.17, 0.24, 0.17],
  backpackSize: [0.38, 0.3, 0.2],
  thrusterSpread: 0.11,
  wingRotL: [0.2, -0.24, 0.24],
  wingRotR: [0.2, 0.24, -0.24],
  wingPartsL: [
    boxPart('recon_pod_l', [0.34, 0.14, 0.16], [-0.18, 0.04, -0.04], MAT.ACCENT, { topScaleX: 0.78 }),
    boxPart('recon_vane_l', [0.22, 0.06, 0.08], [-0.36, 0.1, -0.05], MAT.SECONDARY)
  ],
  wingPartsR: [
    boxPart('recon_pod_r', [0.34, 0.14, 0.16], [0.18, 0.04, -0.04], MAT.ACCENT, { topScaleX: 0.78 }),
    boxPart('recon_vane_r', [0.22, 0.06, 0.08], [0.36, 0.1, -0.05], MAT.SECONDARY)
  ],
  hipX: 0.17,
  thighLen: 0.18,
  thighWidth: 0.18,
  thighDepth: 0.21,
  legMountScale: [0.9, 0.94, 0.9]
});

const vanisherGlb = buildMobileFrameBody({
  palette: {
    primary: [0.17, 0.16, 0.25, 1],
    secondary: [0.9, 0.18, 0.34, 1],
    frame: [0.26, 0.29, 0.38, 1],
    visor: [1.0, 0.24, 0.56, 1],
    visorEmissive: [1.0, 0.18, 0.5],
    accent: [0.98, 0.34, 0.48, 1]
  },
  twinEyes: true,
  pelvisY: 0.6,
  pelvisSize: [0.48, 0.16, 0.3],
  waistOffsetY: 0.08,
  torsoSize: [0.62, 0.54, 0.38],
  torsoTopScaleX: 1.24,
  torsoTopScaleZ: 0.94,
  coreSize: [0.12, 0.18, 0.08],
  headSize: [0.31, 0.29, 0.37],
  headMat: MAT.PRIMARY,
  headFeatures: [
    boxPart('stealth_horn', [0.055, 0.32, 0.24], [0, 0.45, 0.07], MAT.SECONDARY, { rot: [0.44, 0, 0] }),
    boxPart('ear_blade_l', [0.055, 0.28, 0.18], [-0.17, 0.34, -0.03], MAT.ACCENT, { rot: [-0.42, 0, 0.28] }),
    boxPart('ear_blade_r', [0.055, 0.28, 0.18], [0.17, 0.34, -0.03], MAT.ACCENT, { rot: [-0.42, 0, -0.28] })
  ],
  shoulderX: 0.47,
  shoulderY: 0.47,
  shoulderSize: [0.36, 0.2, 0.34],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.38,
  upperArmSize: [0.16, 0.23, 0.16],
  forearmSize: [0.18, 0.26, 0.19],
  backpackSize: [0.4, 0.36, 0.2],
  thrusterSpread: 0.11,
  wingRotL: [-0.38, -0.24, 0.32],
  wingRotR: [-0.38, 0.24, -0.32],
  wingPartsL: [
    boxPart('dorsal_blade_l', [0.12, 0.78, 0.2], [-0.16, 0.32, -0.06], MAT.SECONDARY, { topScaleX: 0.42 }),
    boxPart('dorsal_edge_l', [0.05, 0.62, 0.09], [-0.21, 0.38, -0.14], MAT.ACCENT),
    boxPart('dorsal_fin_l', [0.32, 0.08, 0.14], [-0.3, 0.08, -0.04], MAT.PRIMARY, { rot: [0, 0, 0.2] })
  ],
  wingPartsR: [
    boxPart('dorsal_blade_r', [0.12, 0.78, 0.2], [0.16, 0.32, -0.06], MAT.SECONDARY, { topScaleX: 0.42 }),
    boxPart('dorsal_edge_r', [0.05, 0.62, 0.09], [0.21, 0.38, -0.14], MAT.ACCENT),
    boxPart('dorsal_fin_r', [0.32, 0.08, 0.14], [0.3, 0.08, -0.04], MAT.PRIMARY, { rot: [0, 0, -0.2] })
  ],
  hipX: 0.19,
  thighLen: 0.22,
  thighWidth: 0.2,
  thighDepth: 0.23,
  legMountScale: [0.96, 1.0, 0.98]
});

const grapplerGlb = buildMobileFrameBody({
  palette: {
    primary: [0.42, 0.48, 0.58, 1],
    secondary: [0.9, 0.52, 0.14, 1],
    frame: [0.16, 0.18, 0.23, 1],
    visor: [1.0, 0.64, 0.14, 1],
    visorEmissive: [1.0, 0.56, 0.1],
    accent: [0.98, 0.8, 0.24, 1]
  },
  twinEyes: false,
  pelvisY: 0.62,
  pelvisSize: [0.68, 0.2, 0.44],
  waistOffsetY: 0.1,
  torsoSize: [0.86, 0.6, 0.54],
  torsoTopScaleX: 1.16,
  torsoTopScaleZ: 1.1,
  coreSize: [0.22, 0.15, 0.1],
  extraTorso: [
    boxPart('siege_rollcage', [0.58, 0.14, 0.38], [0, 0.64, 0.02], MAT.SECONDARY),
    boxPart('chest_pod_l', [0.22, 0.24, 0.16], [-0.32, 0.38, 0.31], MAT.ACCENT),
    boxPart('chest_pod_r', [0.22, 0.24, 0.16], [0.32, 0.38, 0.31], MAT.ACCENT)
  ],
  headSize: [0.36, 0.28, 0.36],
  headMat: MAT.PRIMARY,
  headFeatures: [
    boxPart('fortress_brow', [0.42, 0.095, 0.4], [0, 0.34, 0.02], MAT.SECONDARY),
    cylPart('head_antenna', 0.02, 0.028, 0.28, [0.18, 0.42, -0.06], MAT.ACCENT, { rot: [-0.2, 0, -0.15], seg: 8 }),
    boxPart('jaw_ram', [0.28, 0.11, 0.14], [0, 0.12, 0.16], MAT.FRAME)
  ],
  shoulderX: 0.62,
  shoulderY: 0.5,
  shoulderSize: [0.44, 0.36, 0.46],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.08,
  upperArmSize: [0.24, 0.26, 0.24],
  forearmSize: [0.27, 0.29, 0.27],
  backpackSize: [0.64, 0.48, 0.32],
  quadThrusters: true,
  thrusterSpread: 0.21,
  wingRotL: [0.1, -0.14, 0.12],
  wingRotR: [0.1, 0.14, -0.12],
  wingPartsL: [
    boxPart('missile_pack_l', [0.26, 0.36, 0.28], [-0.15, 0.12, -0.04], MAT.PRIMARY),
    boxPart('missile_hatch_l', [0.2, 0.12, 0.08], [-0.15, 0.31, 0.02], MAT.ACCENT)
  ],
  wingPartsR: [
    boxPart('missile_pack_r', [0.26, 0.36, 0.28], [0.15, 0.12, -0.04], MAT.PRIMARY),
    boxPart('missile_hatch_r', [0.2, 0.12, 0.08], [0.15, 0.31, 0.02], MAT.ACCENT)
  ],
  hipX: 0.26,
  thighLen: 0.22,
  thighWidth: 0.27,
  thighDepth: 0.31,
  legMountScale: [1.14, 1.06, 1.14]
});

const beautyGlb = buildMobileFrameBody({
  palette: {
    primary: [0.66, 0.38, 0.96, 1],
    secondary: [0.98, 0.98, 1.0, 1],
    frame: [0.22, 0.2, 0.32, 1],
    visor: [0.32, 0.98, 1.0, 1],
    visorEmissive: [0.24, 0.9, 0.98],
    accent: [0.98, 0.56, 0.84, 1]
  },
  twinEyes: true,
  pelvisY: 0.62,
  pelvisSize: [0.42, 0.15, 0.28],
  waistOffsetY: 0.08,
  torsoSize: [0.52, 0.54, 0.34],
  torsoTopScaleX: 1.14,
  torsoTopScaleZ: 0.92,
  coreSize: [0.13, 0.16, 0.08],
  headSize: [0.31, 0.3, 0.33],
  headMat: MAT.SECONDARY,
  headFeatures: [
    boxPart('seraph_gem', [0.065, 0.09, 0.06], [0, 0.36, 0.17], MAT.VISOR),
    boxPart('seraph_tiara_l', [0.3, 0.05, 0.04], [-0.15, 0.41, 0.16], MAT.ACCENT, { rot: [0, 0.16, 0.46] }),
    boxPart('seraph_tiara_r', [0.3, 0.05, 0.04], [0.15, 0.41, 0.16], MAT.ACCENT, { rot: [0, -0.16, -0.46] }),
    boxPart('seraph_winglet_l', [0.18, 0.05, 0.14], [-0.19, 0.28, -0.02], MAT.SECONDARY, { rot: [-0.25, -0.25, 0.4] }),
    boxPart('seraph_winglet_r', [0.18, 0.05, 0.14], [0.19, 0.28, -0.02], MAT.SECONDARY, { rot: [-0.25, 0.25, -0.4] }),
    boxPart('seraph_plume', [0.09, 0.32, 0.16], [0, 0.29, -0.24], MAT.PRIMARY, { rot: [-0.46, 0, 0] })
  ],
  shoulderX: 0.39,
  shoulderY: 0.46,
  shoulderSize: [0.23, 0.2, 0.25],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.28,
  upperArmSize: [0.14, 0.23, 0.14],
  forearmSize: [0.15, 0.25, 0.16],
  backpackSize: [0.34, 0.34, 0.18],
  thrusterSpread: 0.1,
  wingOffsetY: 0.14,
  wingRotL: [0.08, -0.28, 0.26],
  wingRotR: [0.08, 0.28, -0.26],
  wingPartsL: [
    boxPart('seraph_wing_l1', [0.96, 0.11, 0.12], [-0.48, 0.18, -0.04], MAT.SECONDARY, { topScaleX: 0.65, rot: [0, 0, 0.28] }),
    boxPart('seraph_wing_l2', [0.82, 0.09, 0.1], [-0.44, 0.02, -0.06], MAT.PRIMARY, { topScaleX: 0.65, rot: [0, 0, 0.04] }),
    boxPart('seraph_wing_l3', [0.66, 0.08, 0.09], [-0.36, -0.14, -0.07], MAT.SECONDARY, { topScaleX: 0.65, rot: [0, 0, -0.22] }),
    boxPart('seraph_wing_l4', [0.46, 0.06, 0.07], [-0.58, 0.22, -0.01], MAT.ACCENT, { rot: [0, 0, 0.28] })
  ],
  wingPartsR: [
    boxPart('seraph_wing_r1', [0.96, 0.11, 0.12], [0.48, 0.18, -0.04], MAT.SECONDARY, { topScaleX: 0.65, rot: [0, 0, -0.28] }),
    boxPart('seraph_wing_r2', [0.82, 0.09, 0.1], [0.44, 0.02, -0.06], MAT.PRIMARY, { topScaleX: 0.65, rot: [0, 0, -0.04] }),
    boxPart('seraph_wing_r3', [0.66, 0.08, 0.09], [0.36, -0.14, -0.07], MAT.SECONDARY, { topScaleX: 0.65, rot: [0, 0, 0.22] }),
    boxPart('seraph_wing_r4', [0.46, 0.06, 0.07], [0.58, 0.22, -0.01], MAT.ACCENT, { rot: [0, 0, -0.28] })
  ],
  hipX: 0.17,
  thighLen: 0.24,
  thighWidth: 0.18,
  thighDepth: 0.21,
  legMountScale: [0.88, 1.0, 0.9]
});

const flyerGlb = buildMobileFrameBody({
  palette: {
    primary: [0.1, 0.66, 0.88, 1],
    secondary: [0.26, 0.31, 0.4, 1],
    frame: [0.14, 0.18, 0.24, 1],
    visor: [0.54, 1.0, 0.28, 1],
    visorEmissive: [0.44, 0.98, 0.22],
    accent: [0.98, 0.86, 0.18, 1]
  },
  twinEyes: false,
  pelvisY: 0.6,
  pelvisSize: [0.5, 0.16, 0.32],
  waistOffsetY: 0.08,
  torsoSize: [0.64, 0.52, 0.42],
  torsoTopScaleX: 1.24,
  torsoTopScaleZ: 0.88,
  coreSize: [0.22, 0.1, 0.08],
  headSize: [0.32, 0.26, 0.43],
  headMat: MAT.PRIMARY,
  headFeatures: [
    boxPart('zeta_fin', [0.055, 0.24, 0.46], [0, 0.38, -0.05], MAT.ACCENT, { rot: [-0.26, 0, 0] }),
    boxPart('zeta_v_l', [0.26, 0.045, 0.04], [-0.15, 0.35, 0.18], MAT.SECONDARY, { rot: [0, 0.26, 0.38] }),
    boxPart('zeta_v_r', [0.26, 0.045, 0.04], [0.15, 0.35, 0.18], MAT.SECONDARY, { rot: [0, -0.26, -0.38] })
  ],
  shoulderX: 0.47,
  shoulderY: 0.45,
  shoulderSize: [0.33, 0.2, 0.36],
  shoulderMat: MAT.PRIMARY,
  shoulderTilt: 0.28,
  upperArmSize: [0.16, 0.22, 0.17],
  forearmSize: [0.18, 0.25, 0.19],
  backpackSize: [0.48, 0.36, 0.24],
  thrusterSpread: 0.16,
  wingRotL: [-0.18, -0.44, 0.14],
  wingRotR: [-0.18, 0.44, -0.14],
  wingPartsL: [
    boxPart('delta_wing_l', [0.76, 0.07, 0.36], [-0.38, 0.02, -0.08], MAT.PRIMARY, { topScaleX: 0.6 }),
    cylPart('delta_turbine_l', 0.07, 0.092, 0.36, [-0.26, -0.04, -0.14], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
    boxPart('delta_rudder_l', [0.06, 0.38, 0.24], [-0.62, 0.2, -0.14], MAT.ACCENT, { rot: [-0.22, 0, 0.2] })
  ],
  wingPartsR: [
    boxPart('delta_wing_r', [0.76, 0.07, 0.36], [0.38, 0.02, -0.08], MAT.PRIMARY, { topScaleX: 0.6 }),
    cylPart('delta_turbine_r', 0.07, 0.092, 0.36, [0.26, -0.04, -0.14], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
    boxPart('delta_rudder_r', [0.06, 0.38, 0.24], [0.62, 0.2, -0.14], MAT.ACCENT, { rot: [-0.22, 0, -0.2] })
  ],
  hipX: 0.2,
  thighLen: 0.22,
  thighWidth: 0.21,
  thighDepth: 0.24,
  legMountScale: [0.96, 1.0, 1.0]
});

// 7. RH-III Bio-Rahu (Inspired by Rahu I/II/III: bone-white biomechanical carapace, crimson/cobalt conduits, swept twin demon horns)
const rahuGlb = buildMobileFrameBody({
  palette: {
    primary: [0.88, 0.89, 0.92, 1],
    secondary: [0.18, 0.14, 0.22, 1],
    frame: [0.22, 0.16, 0.24, 1],
    visor: [1.0, 0.12, 0.22, 1],
    visorEmissive: [1.0, 0.08, 0.18],
    accent: [0.88, 0.16, 0.24, 1]
  },
  twinEyes: false,
  pelvisY: 0.62,
  pelvisSize: [0.54, 0.17, 0.36],
  waistOffsetY: 0.09,
  torsoSize: [0.7, 0.58, 0.44],
  torsoTopScaleX: 1.24,
  torsoTopScaleZ: 1.02,
  coreSize: [0.18, 0.22, 0.1],
  extraTorso: [
    // Biomechanical rib-cage armor + exposed crimson/cobalt organic power conduits
    cylPart('bio_cable_l', 0.036, 0.036, 0.46, [-0.24, 0.26, 0.22], MAT.ACCENT, { rot: [0.15, 0, -0.22], seg: 10 }),
    cylPart('bio_cable_r', 0.036, 0.036, 0.46, [0.24, 0.26, 0.22], MAT.ACCENT, { rot: [0.15, 0, 0.22], seg: 10 }),
    boxPart('rib_crest_l', [0.14, 0.22, 0.22], [-0.34, 0.56, 0.06], MAT.PRIMARY, { rot: [0.2, 0, 0.34] }),
    boxPart('rib_crest_r', [0.14, 0.22, 0.22], [0.34, 0.56, 0.06], MAT.PRIMARY, { rot: [0.2, 0, -0.34] })
  ],
  headSize: [0.34, 0.31, 0.4],
  headMat: MAT.PRIMARY,
  headFeatures: [
    // Iconic Rahu twin long curved horns sweeping back from the cranium
    boxPart('rahu_horn_l1', [0.07, 0.36, 0.16], [-0.14, 0.42, -0.14], MAT.PRIMARY, { rot: [-0.72, -0.18, 0.24], topScaleX: 0.65 }),
    boxPart('rahu_horn_l2', [0.05, 0.3, 0.1], [-0.22, 0.54, -0.36], MAT.ACCENT, { rot: [-1.05, -0.24, 0.28], topScaleX: 0.45 }),
    boxPart('rahu_horn_r1', [0.07, 0.36, 0.16], [0.14, 0.42, -0.14], MAT.PRIMARY, { rot: [-0.72, 0.18, -0.24], topScaleX: 0.65 }),
    boxPart('rahu_horn_r2', [0.05, 0.3, 0.1], [0.22, 0.54, -0.36], MAT.ACCENT, { rot: [-1.05, 0.24, -0.28], topScaleX: 0.45 }),
    boxPart('rahu_brow_spike', [0.07, 0.14, 0.2], [0, 0.32, 0.18], MAT.SECONDARY, { rot: [0.35, 0, 0] })
  ],
  shoulderX: 0.52,
  shoulderY: 0.49,
  shoulderSize: [0.38, 0.26, 0.38],
  shoulderMat: MAT.PRIMARY,
  shoulderTilt: 0.34,
  upperArmSize: [0.18, 0.24, 0.18],
  forearmSize: [0.2, 0.28, 0.21],
  backpackSize: [0.46, 0.42, 0.24],
  quadThrusters: true,
  thrusterSpread: 0.15,
  wingRotL: [-0.24, -0.32, 0.28],
  wingRotR: [-0.24, 0.32, -0.28],
  wingPartsL: [
    boxPart('rahu_wing_l1', [0.88, 0.13, 0.14], [-0.44, 0.16, -0.05], MAT.PRIMARY, { topScaleX: 0.52, rot: [0, 0, 0.3] }),
    boxPart('rahu_wing_l2', [0.74, 0.09, 0.1], [-0.42, -0.06, -0.08], MAT.ACCENT, { topScaleX: 0.45, rot: [0, 0, -0.14] }),
    boxPart('rahu_spine_l', [0.1, 0.52, 0.14], [-0.18, 0.34, -0.1], MAT.SECONDARY, { rot: [-0.35, 0, 0.24] })
  ],
  wingPartsR: [
    boxPart('rahu_wing_r1', [0.88, 0.13, 0.14], [0.44, 0.16, -0.05], MAT.PRIMARY, { topScaleX: 0.52, rot: [0, 0, -0.3] }),
    boxPart('rahu_wing_r2', [0.74, 0.09, 0.1], [0.42, -0.06, -0.08], MAT.ACCENT, { topScaleX: 0.45, rot: [0, 0, 0.14] }),
    boxPart('rahu_spine_r', [0.1, 0.52, 0.14], [0.18, 0.34, -0.1], MAT.SECONDARY, { rot: [-0.35, 0, -0.24] })
  ],
  hipX: 0.21,
  thighLen: 0.23,
  thighWidth: 0.22,
  thighDepth: 0.25,
  legMountScale: [1.02, 1.04, 1.02]
});

// 8. LS-05 Sky Breaker (Inspired by Lightning Sky / Breaker: cobalt-silver-gold supersonic interceptor with jet wings & quad afterburners)
const lightningGlb = buildMobileFrameBody({
  palette: {
    primary: [0.12, 0.38, 0.94, 1],
    secondary: [0.88, 0.93, 0.98, 1],
    frame: [0.16, 0.2, 0.28, 1],
    visor: [0.22, 0.98, 1.0, 1],
    visorEmissive: [0.16, 0.9, 1.0],
    accent: [1.0, 0.84, 0.14, 1]
  },
  twinEyes: false,
  pelvisY: 0.61,
  pelvisSize: [0.46, 0.15, 0.3],
  waistOffsetY: 0.08,
  torsoSize: [0.58, 0.52, 0.38],
  torsoTopScaleX: 1.2,
  torsoTopScaleZ: 0.92,
  coreSize: [0.18, 0.14, 0.08],
  headSize: [0.31, 0.27, 0.42],
  headMat: MAT.PRIMARY,
  headFeatures: [
    // Supersonic jet-fighter helmet air intakes & swept lightning crest
    boxPart('sky_crest_main', [0.06, 0.22, 0.44], [0, 0.38, -0.02], MAT.ACCENT, { rot: [-0.22, 0, 0] }),
    boxPart('sky_fin_l', [0.28, 0.05, 0.1], [-0.18, 0.3, -0.04], MAT.SECONDARY, { rot: [-0.18, -0.25, 0.36] }),
    boxPart('sky_fin_r', [0.28, 0.05, 0.1], [0.18, 0.3, -0.04], MAT.SECONDARY, { rot: [-0.18, 0.25, -0.36] })
  ],
  shoulderX: 0.44,
  shoulderY: 0.45,
  shoulderSize: [0.3, 0.2, 0.38],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.24,
  upperArmSize: [0.15, 0.22, 0.16],
  forearmSize: [0.17, 0.26, 0.18],
  backpackSize: [0.44, 0.36, 0.26],
  quadThrusters: true,
  thrusterSpread: 0.16,
  wingOffsetY: 0.12,
  wingRotL: [-0.12, -0.36, 0.18],
  wingRotR: [-0.12, 0.36, -0.18],
  wingPartsL: [
    boxPart('jet_wing_l_main', [0.96, 0.07, 0.32], [-0.48, 0.06, -0.06], MAT.PRIMARY, { topScaleX: 0.56 }),
    boxPart('jet_wing_l_stripe', [0.76, 0.08, 0.1], [-0.46, 0.06, 0.06], MAT.ACCENT),
    cylPart('jet_nacelle_l', 0.075, 0.095, 0.44, [-0.28, -0.04, -0.1], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
    boxPart('jet_tip_l', [0.06, 0.28, 0.22], [-0.88, 0.16, -0.1], MAT.SECONDARY, { rot: [-0.2, 0, 0.16] })
  ],
  wingPartsR: [
    boxPart('jet_wing_r_main', [0.96, 0.07, 0.32], [0.48, 0.06, -0.06], MAT.PRIMARY, { topScaleX: 0.56 }),
    boxPart('jet_wing_r_stripe', [0.76, 0.08, 0.1], [0.46, 0.06, 0.06], MAT.ACCENT),
    cylPart('jet_nacelle_r', 0.075, 0.095, 0.44, [0.28, -0.04, -0.1], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
    boxPart('jet_tip_r', [0.06, 0.28, 0.22], [0.88, 0.16, -0.1], MAT.SECONDARY, { rot: [-0.2, 0, -0.16] })
  ],
  hipX: 0.19,
  thighLen: 0.23,
  thighWidth: 0.19,
  thighDepth: 0.23,
  legMountScale: [0.94, 1.0, 0.96]
});

// 9. BB-08 Solar Fang (Inspired by Burning Beast / Chickenheart / Wolf: feral crimson-orange predator helmet, beast ears, mane pauldrons)
const beastGlb = buildMobileFrameBody({
  palette: {
    primary: [0.9, 0.22, 0.12, 1],
    secondary: [0.98, 0.58, 0.14, 1],
    frame: [0.2, 0.16, 0.18, 1],
    visor: [1.0, 0.9, 0.2, 1],
    visorEmissive: [1.0, 0.78, 0.12],
    accent: [1.0, 0.84, 0.22, 1]
  },
  twinEyes: true,
  pelvisY: 0.58,
  pelvisSize: [0.52, 0.16, 0.34],
  waistOffsetY: 0.08,
  torsoSize: [0.66, 0.5, 0.44],
  torsoTopScaleX: 1.22,
  torsoTopScaleZ: 1.08,
  coreSize: [0.18, 0.14, 0.08],
  extraTorso: [
    boxPart('mane_collar_l', [0.16, 0.2, 0.26], [-0.26, 0.52, 0.08], MAT.ACCENT, { rot: [0.25, -0.2, 0.35] }),
    boxPart('mane_collar_r', [0.16, 0.2, 0.26], [0.26, 0.52, 0.08], MAT.ACCENT, { rot: [0.25, 0.2, -0.35] })
  ],
  headSize: [0.34, 0.29, 0.38],
  headMat: MAT.PRIMARY,
  headFeatures: [
    // Feral Burning Beast swept wolf/lion ears + fang snout visor guard
    boxPart('beast_ear_l', [0.09, 0.34, 0.14], [-0.15, 0.42, -0.02], MAT.SECONDARY, { rot: [-0.36, -0.14, 0.32], topScaleX: 0.35 }),
    boxPart('beast_ear_r', [0.09, 0.34, 0.14], [0.15, 0.42, -0.02], MAT.SECONDARY, { rot: [-0.36, 0.14, -0.32], topScaleX: 0.35 }),
    boxPart('beast_snout', [0.22, 0.11, 0.16], [0, 0.14, 0.2], MAT.ACCENT, { topScaleX: 0.72 }),
    boxPart('beast_mane_top', [0.1, 0.18, 0.32], [0, 0.39, -0.06], MAT.ACCENT, { rot: [-0.28, 0, 0] })
  ],
  shoulderX: 0.48,
  shoulderY: 0.44,
  shoulderSize: [0.36, 0.26, 0.36],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.32,
  upperArmSize: [0.19, 0.22, 0.19],
  forearmSize: [0.22, 0.27, 0.22],
  backpackSize: [0.46, 0.34, 0.24],
  thrusterSpread: 0.15,
  wingRotL: [-0.28, -0.28, 0.24],
  wingRotR: [-0.28, 0.28, -0.24],
  wingPartsL: [
    boxPart('claw_fin_l1', [0.46, 0.12, 0.16], [-0.24, 0.1, -0.05], MAT.SECONDARY, { topScaleX: 0.55, rot: [0, 0, 0.28] }),
    boxPart('claw_fin_l2', [0.36, 0.1, 0.12], [-0.22, -0.08, -0.06], MAT.ACCENT, { topScaleX: 0.5, rot: [0, 0, -0.2] })
  ],
  wingPartsR: [
    boxPart('claw_fin_r1', [0.46, 0.12, 0.16], [0.24, 0.1, -0.05], MAT.SECONDARY, { topScaleX: 0.55, rot: [0, 0, -0.28] }),
    boxPart('claw_fin_r2', [0.36, 0.1, 0.12], [0.22, -0.08, -0.06], MAT.ACCENT, { topScaleX: 0.5, rot: [0, 0, 0.2] })
  ],
  hipX: 0.21,
  thighLen: 0.21,
  thighWidth: 0.23,
  thighDepth: 0.26,
  legMountScale: [1.04, 0.98, 1.04]
});

// 10. FB-02 Seal Titan (Inspired by Funky Big Head / Seal Head / Seal Kid: iconic oversized rounded sea-blue & pearl helmet, stout armor)
const bigheadGlb = buildMobileFrameBody({
  palette: {
    primary: [0.18, 0.62, 0.92, 1],
    secondary: [0.95, 0.97, 1.0, 1],
    frame: [0.22, 0.26, 0.34, 1],
    visor: [0.22, 0.98, 0.88, 1],
    visorEmissive: [0.15, 0.88, 0.8],
    accent: [1.0, 0.72, 0.2, 1]
  },
  twinEyes: false,
  pelvisY: 0.56,
  pelvisSize: [0.6, 0.18, 0.4],
  waistOffsetY: 0.08,
  torsoSize: [0.74, 0.46, 0.5],
  torsoTopScaleX: 1.04,
  torsoTopScaleZ: 1.04,
  coreSize: [0.22, 0.16, 0.09],
  headSize: [0.54, 0.44, 0.52],
  headMat: MAT.PRIMARY,
  headFeatures: [
    // Signature Funky Big Head / Seal Head oversized rounded dome & flipper-ear pods
    domePart('seal_crown_dome', 0.31, 0.24, 0.3, [0, 0.34, -0.01], MAT.PRIMARY, { segU: 16, segV: 8 }),
    boxPart('seal_snout_pad', [0.3, 0.14, 0.16], [0, 0.16, 0.26], MAT.SECONDARY, { topScaleX: 0.85 }),
    cylPart('seal_nose', 0.055, 0.055, 0.06, [0, 0.2, 0.34], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
    boxPart('seal_ear_fin_l', [0.14, 0.22, 0.14], [-0.32, 0.24, 0], MAT.ACCENT, { rot: [0, 0, 0.55] }),
    boxPart('seal_ear_fin_r', [0.14, 0.22, 0.14], [0.32, 0.24, 0], MAT.ACCENT, { rot: [0, 0, -0.55] })
  ],
  shoulderX: 0.54,
  shoulderY: 0.38,
  shoulderSize: [0.34, 0.3, 0.36],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.12,
  upperArmSize: [0.22, 0.22, 0.22],
  forearmSize: [0.24, 0.26, 0.24],
  backpackSize: [0.52, 0.38, 0.28],
  thrusterSpread: 0.17,
  wingRotL: [0.15, -0.2, 0.18],
  wingRotR: [0.15, 0.2, -0.18],
  wingPartsL: [
    cylPart('bubble_pod_l', 0.11, 0.13, 0.28, [-0.16, 0.04, -0.06], MAT.ACCENT, { rot: [0.3, 0, 0.2], seg: 12 }),
    boxPart('flipper_l', [0.3, 0.12, 0.14], [-0.32, 0.02, -0.06], MAT.PRIMARY, { topScaleX: 0.7 })
  ],
  wingPartsR: [
    cylPart('bubble_pod_r', 0.11, 0.13, 0.28, [0.16, 0.04, -0.06], MAT.ACCENT, { rot: [0.3, 0, -0.2], seg: 12 }),
    boxPart('flipper_r', [0.3, 0.12, 0.14], [0.32, 0.02, -0.06], MAT.PRIMARY, { topScaleX: 0.7 })
  ],
  hipX: 0.24,
  thighLen: 0.2,
  thighWidth: 0.26,
  thighDepth: 0.28,
  legMountScale: [1.08, 0.96, 1.08]
});

// ============================================================================
// 6 HIGH-POLY REALISTIC MILITARY-MECHA GUNS
// ============================================================================
const NEUTRAL_PART_PALETTE = {
  primary: [0.22, 0.54, 0.92, 1],
  secondary: [0.9, 0.94, 0.98, 1],
  frame: [0.18, 0.21, 0.26, 1],
  visor: [0.24, 0.95, 1.0, 1],
  visorEmissive: [0.18, 0.85, 1.0],
  accent: [0.98, 0.78, 0.22, 1]
};

function buildPartGLB(rootName, children) {
  return buildHierarchicalGLB(makeStandardMaterials(NEUTRAL_PART_PALETTE), {
    name: rootName,
    children
  });
}

const gunBasicGlb = buildPartGLB('gun_basic', [
  boxPart('receiver', [0.13, 0.17, 0.38], [0, 0.03, 0.16], MAT.FRAME),
  boxPart('upper_shroud', [0.15, 0.11, 0.44], [0, 0.09, 0.28], MAT.PRIMARY, { topScaleX: 0.84 }),
  boxPart('e_pac_mag', [0.09, 0.17, 0.14], [0, -0.1, 0.22], MAT.SECONDARY, { rot: [0.18, 0, 0] }),
  boxPart('e_pac_glow', [0.1, 0.05, 0.1], [0, -0.09, 0.22], MAT.VISOR),
  cylPart('main_barrel', 0.042, 0.048, 0.54, [0, 0.05, 0.63], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  cylPart('muzzle_brake', 0.058, 0.052, 0.12, [0, 0.05, 0.89], MAT.SECONDARY, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
  cylPart('muzzle_core', 0.036, 0.036, 0.04, [0, 0.05, 0.95], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  boxPart('scope_arm', [0.04, 0.09, 0.12], [0, 0.18, 0.26], MAT.FRAME),
  cylPart('top_sensor', 0.052, 0.052, 0.22, [0, 0.23, 0.3], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
  cylPart('sensor_lens', 0.042, 0.042, 0.04, [0, 0.23, 0.42], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 })
]);

const gunGatlingGlb = buildPartGLB('gun_gatling', [
  boxPart('breech', [0.22, 0.22, 0.34], [0, 0.03, 0.14], MAT.FRAME),
  boxPart('top_shield', [0.26, 0.08, 0.38], [0, 0.16, 0.26], MAT.PRIMARY),
  cylPart('ammo_drum', 0.145, 0.145, 0.19, [-0.14, -0.06, 0.16], MAT.ACCENT, { rot: [0, 0, Math.PI * 0.5], seg: 14 }),
  ...[0, 1, 2, 3, 4, 5].map((idx) => {
    const a = (idx / 6) * Math.PI * 2;
    return cylPart(
      `rotary_barrel_${idx}`,
      0.022,
      0.022,
      0.66,
      [Math.cos(a) * 0.072, 0.03 + Math.sin(a) * 0.072, 0.58],
      MAT.SECONDARY,
      { rot: [Math.PI * 0.5, 0, 0], seg: 10 }
    );
  }),
  cylPart('clamp_mid', 0.106, 0.106, 0.05, [0, 0.03, 0.56], MAT.PRIMARY, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  cylPart('clamp_tip', 0.106, 0.106, 0.06, [0, 0.03, 0.84], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  cylPart('center_glow', 0.036, 0.036, 0.08, [0, 0.03, 0.89], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 })
]);

const gunSniperGlb = buildPartGLB('gun_sniper', [
  boxPart('chassis', [0.13, 0.18, 0.48], [0, 0.02, 0.18], MAT.PRIMARY),
  boxPart('cheek_stock', [0.1, 0.14, 0.24], [0, 0.02, -0.12], MAT.FRAME),
  boxPart('rail_upper', [0.06, 0.045, 0.96], [0, 0.085, 0.78], MAT.FRAME),
  boxPart('rail_lower', [0.06, 0.045, 0.92], [0, 0.0, 0.76], MAT.FRAME),
  boxPart('plasma_channel', [0.035, 0.035, 0.88], [0, 0.042, 0.76], MAT.VISOR),
  boxPart('muzzle_brake', [0.11, 0.13, 0.14], [0, 0.042, 1.26], MAT.SECONDARY),
  cylPart('scope_tube', 0.055, 0.048, 0.38, [0, 0.19, 0.32], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  cylPart('scope_hood', 0.068, 0.058, 0.1, [0, 0.19, 0.53], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  cylPart('scope_optic', 0.054, 0.054, 0.04, [0, 0.19, 0.58], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 12 })
]);

const gunSpreadGlb = buildPartGLB('gun_spread', [
  boxPart('receiver', [0.22, 0.18, 0.36], [0, 0.02, 0.14], MAT.FRAME),
  boxPart('wide_shroud', [0.42, 0.17, 0.32], [0, 0.04, 0.38], MAT.PRIMARY, { topScaleX: 1.1 }),
  cylPart('bore_c', 0.055, 0.05, 0.34, [0, 0.04, 0.54], MAT.SECONDARY, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
  cylPart('bore_l', 0.052, 0.048, 0.3, [-0.14, 0.04, 0.52], MAT.ACCENT, { rot: [Math.PI * 0.5, -0.18, 0], seg: 12 }),
  cylPart('bore_r', 0.052, 0.048, 0.3, [0.14, 0.04, 0.52], MAT.ACCENT, { rot: [Math.PI * 0.5, 0.18, 0], seg: 12 }),
  cylPart('glow_c', 0.04, 0.04, 0.05, [0, 0.04, 0.71], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('glow_l', 0.036, 0.036, 0.05, [-0.16, 0.04, 0.67], MAT.VISOR, { rot: [Math.PI * 0.5, -0.18, 0], seg: 10 }),
  cylPart('glow_r', 0.036, 0.036, 0.05, [0.16, 0.04, 0.67], MAT.VISOR, { rot: [Math.PI * 0.5, 0.18, 0], seg: 10 })
]);

const gunFlameGlb = buildPartGLB('gun_flame', [
  boxPart('core_body', [0.22, 0.2, 0.34], [0, 0.04, 0.14], MAT.PRIMARY),
  cylPart('fuel_tank_l', 0.068, 0.068, 0.32, [-0.11, -0.1, 0.2], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
  cylPart('fuel_tank_r', 0.068, 0.068, 0.32, [0.11, -0.1, 0.2], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 12 }),
  cylPart('heat_shroud', 0.11, 0.095, 0.36, [0, 0.04, 0.44], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  boxPart('jaw_top', [0.2, 0.065, 0.28], [0, 0.15, 0.54], MAT.SECONDARY, { rot: [-0.18, 0, 0] }),
  boxPart('jaw_bot', [0.2, 0.065, 0.26], [0, -0.07, 0.52], MAT.SECONDARY, { rot: [0.18, 0, 0] }),
  cylPart('igniter_core', 0.075, 0.055, 0.12, [0, 0.04, 0.62], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 12 })
]);

const gunWaveGlb = buildPartGLB('gun_wave', [
  boxPart('base', [0.18, 0.18, 0.3], [0, 0.02, 0.12], MAT.FRAME),
  cylPart('rear_capacitor', 0.085, 0.085, 0.22, [0, 0.02, -0.04], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  boxPart('fork_bridge', [0.34, 0.12, 0.14], [0, 0.03, 0.3], MAT.PRIMARY),
  boxPart('prong_l', [0.065, 0.12, 0.54], [-0.14, 0.03, 0.58], MAT.SECONDARY),
  boxPart('prong_r', [0.065, 0.12, 0.54], [0.14, 0.03, 0.58], MAT.SECONDARY),
  cylPart('coil_1', 0.075, 0.075, 0.06, [0, 0.03, 0.46], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 14 }),
  cylPart('coil_2', 0.09, 0.09, 0.07, [0, 0.03, 0.68], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 14 })
]);

// ============================================================================
// 6 HIGH-POLY DETAILED LEG MODULES
// ============================================================================

const legsStandardGlb = buildPartGLB('legs_standard', [
  boxPart('knee_shield', [0.18, 0.14, 0.11], [0, -0.03, 0.13], MAT.PRIMARY, { topScaleX: 0.76 }),
  boxPart('shin_armor', [0.22, 0.23, 0.24], [0, -0.13, 0], MAT.SECONDARY, { topScaleX: 0.88, topScaleZ: 0.9 }),
  cylPart('calf_vernier', 0.042, 0.068, 0.1, [0, -0.14, -0.14], MAT.FRAME, { rot: [0.45, 0, 0], seg: 12 }),
  boxPart('ankle_collar', [0.25, 0.07, 0.26], [0, -0.23, 0.02], MAT.SECONDARY),
  boxPart('foot_toe', [0.24, 0.095, 0.3], [0, -0.292, 0.11], MAT.PRIMARY, { topScaleX: 0.82 }),
  boxPart('foot_heel', [0.22, 0.09, 0.18], [0, -0.295, -0.09], MAT.FRAME)
]);

const legsHighJumpGlb = buildPartGLB('legs_highjump', [
  boxPart('knee_cap', [0.17, 0.12, 0.1], [0, -0.03, 0.12], MAT.ACCENT, { topScaleX: 0.75 }),
  boxPart('shin_armor', [0.2, 0.23, 0.22], [0, -0.13, 0.02], MAT.SECONDARY),
  cylPart('jump_piston', 0.055, 0.065, 0.26, [0, -0.13, -0.14], MAT.ACCENT, { seg: 12 }),
  cylPart('jump_glow', 0.04, 0.025, 0.16, [0, -0.21, -0.17], MAT.VISOR, { rot: [0.25, 0, 0], seg: 10 }),
  boxPart('spring_toe', [0.23, 0.095, 0.32], [0, -0.292, 0.11], MAT.PRIMARY, { topScaleX: 0.8 }),
  boxPart('heel_strut', [0.15, 0.095, 0.18], [0, -0.292, -0.11], MAT.FRAME)
]);

const legsFormulaGlb = buildPartGLB('legs_formula', [
  boxPart('aero_knee', [0.18, 0.13, 0.14], [0, -0.04, 0.14], MAT.PRIMARY, { topScaleX: 0.7 }),
  boxPart('aero_shin', [0.21, 0.23, 0.28], [0, -0.13, 0.03], MAT.PRIMARY, { topScaleX: 0.84 }),
  cylPart('drive_wheel', 0.092, 0.092, 0.26, [0, -0.25, -0.13], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 14 }),
  cylPart('wheel_glow', 0.052, 0.052, 0.28, [0, -0.25, -0.13], MAT.VISOR, { rot: [0, 0, Math.PI * 0.5], seg: 12 }),
  boxPart('skate_foot', [0.21, 0.09, 0.42], [0, -0.295, 0.09], MAT.SECONDARY, { topScaleX: 0.78 })
]);

const legsFeatherGlb = buildPartGLB('legs_feather', [
  boxPart('slim_knee', [0.15, 0.12, 0.09], [0, -0.03, 0.11], MAT.ACCENT, { topScaleX: 0.72 }),
  boxPart('slim_shin', [0.17, 0.24, 0.19], [0, -0.13, 0], MAT.SECONDARY, { topScaleX: 0.86 }),
  boxPart('ankle_wing_l', [0.18, 0.05, 0.26], [-0.15, -0.16, -0.06], MAT.VISOR, { rot: [0.24, -0.22, 0.36] }),
  boxPart('ankle_wing_r', [0.18, 0.05, 0.26], [0.15, -0.16, -0.06], MAT.VISOR, { rot: [0.24, 0.22, -0.36] }),
  boxPart('slim_foot', [0.19, 0.09, 0.36], [0, -0.295, 0.06], MAT.PRIMARY, { topScaleX: 0.75 })
]);

const legsStabilizerGlb = buildPartGLB('legs_stabilizer', [
  boxPart('heavy_knee', [0.28, 0.15, 0.14], [0, -0.04, 0.17], MAT.ACCENT),
  boxPart('heavy_shin', [0.3, 0.23, 0.3], [0, -0.13, 0.02], MAT.PRIMARY, { topScaleX: 0.88 }),
  boxPart('wide_foot', [0.36, 0.11, 0.46], [0, -0.285, 0.05], MAT.FRAME),
  boxPart('recoil_claws', [0.38, 0.075, 0.16], [0, -0.302, 0.23], MAT.SECONDARY)
]);

const legsBoosterGlb = buildPartGLB('legs_booster', [
  boxPart('knee_vent', [0.18, 0.12, 0.1], [0, -0.03, 0.13], MAT.PRIMARY),
  boxPart('shin_armor', [0.22, 0.23, 0.24], [0, -0.13, 0.02], MAT.SECONDARY),
  cylPart('calf_pod_l', 0.065, 0.092, 0.22, [-0.08, -0.14, -0.16], MAT.PRIMARY, { rot: [0.34, 0, 0], seg: 14 }),
  cylPart('calf_pod_r', 0.065, 0.092, 0.22, [0.08, -0.14, -0.16], MAT.PRIMARY, { rot: [0.34, 0, 0], seg: 14 }),
  cylPart('calf_glow_l', 0.05, 0.02, 0.12, [-0.08, -0.24, -0.2], MAT.VISOR, { rot: [0.34, 0, 0], seg: 10 }),
  cylPart('calf_glow_r', 0.05, 0.02, 0.12, [0.08, -0.24, -0.2], MAT.VISOR, { rot: [0.34, 0, 0], seg: 10 }),
  boxPart('booster_foot', [0.25, 0.095, 0.42], [0, -0.292, 0.06], MAT.FRAME)
]);

// ============================================================================
// TACTICAL COVER MODELS
// ============================================================================

const blockGlb = buildHierarchicalGLB(
  [
    pbr('block_body', [0.28, 0.34, 0.44, 1], 0.52, 0.42),
    pbr('block_trim', [0.24, 0.88, 1.0, 1], 0.15, 0.2, [0.16, 0.62, 0.76]),
    pbr('block_cap', [0.36, 0.42, 0.52, 1], 0.58, 0.36),
    pbr('block_hazard', [0.96, 0.74, 0.18, 1], 0.35, 0.38)
  ],
  {
    name: 'root',
    children: [
      boxPart('base_bulkhead', [1.0, 0.72, 1.0], [0, 0.36, 0], 0, { topScaleX: 0.94, topScaleZ: 0.94, bevel: 0.08 }),
      boxPart('corner_post_fl', [0.14, 0.84, 0.14], [-0.44, 0.42, 0.44], 2, { bevel: 0.1 }),
      boxPart('corner_post_fr', [0.14, 0.84, 0.14], [0.44, 0.42, 0.44], 2, { bevel: 0.1 }),
      boxPart('corner_post_bl', [0.14, 0.84, 0.14], [-0.44, 0.42, -0.44], 2, { bevel: 0.1 }),
      boxPart('corner_post_br', [0.14, 0.84, 0.14], [0.44, 0.42, -0.44], 2, { bevel: 0.1 }),
      boxPart('hazard_bar_f', [0.72, 0.1, 0.04], [0, 0.18, 0.49], 3, { bevel: 0.06 }),
      boxPart('hazard_bar_b', [0.72, 0.1, 0.04], [0, 0.18, -0.49], 3, { bevel: 0.06 }),
      boxPart('holo_trim', [0.96, 0.07, 0.96], [0, 0.78, 0], 1, { bevel: 0.06 }),
      boxPart('armor_cap', [0.88, 0.16, 0.88], [0, 0.92, 0], 2, { topScaleX: 0.84, topScaleZ: 0.84, bevel: 0.08 })
    ]
  }
);

const urbanBuildingGlb = buildHierarchicalGLB(
  [
    pbr('urban_concrete', [0.34, 0.38, 0.44, 1], 0.22, 0.7),
    pbr('urban_glass', [0.16, 0.58, 0.82, 1], 0.72, 0.18, [0.08, 0.28, 0.42]),
    pbr('urban_steel', [0.22, 0.26, 0.32, 1], 0.62, 0.42),
    pbr('urban_holo', [0.22, 0.92, 1.0, 1], 0.1, 0.18, [0.16, 0.72, 0.86])
  ],
  {
    name: 'root',
    children: [
      boxPart('bunker_core', [0.96, 0.88, 0.96], [0, 0.44, 0], 0, { bevel: 0.04 }),
      boxPart('window_band_1', [0.98, 0.14, 0.98], [0, 0.34, 0], 1, { bevel: 0.03 }),
      boxPart('window_band_2', [0.98, 0.14, 0.98], [0, 0.62, 0], 1, { bevel: 0.03 }),
      boxPart('roof_parapet', [1.0, 0.12, 1.0], [0, 0.94, 0], 2, { bevel: 0.04 }),
      boxPart('holo_crown', [1.01, 0.035, 1.01], [0, 0.99, 0], 3, { bevel: 0.02 }),
      boxPart('roof_hvac', [0.36, 0.14, 0.32], [-0.18, 1.05, -0.14], 2, { bevel: 0.06 }),
      cylPart('roof_comm', 0.02, 0.035, 0.36, [0.28, 1.15, 0.2], 2, { seg: 8 })
    ]
  }
);

const files = [
  ['body-shining.glb', shiningGlb],
  ['body-raider.glb', raiderGlb],
  ['body-vanisher.glb', vanisherGlb],
  ['body-grappler.glb', grapplerGlb],
  ['body-beauty.glb', beautyGlb],
  ['body-flyer.glb', flyerGlb],
  ['body-rahu.glb', rahuGlb],
  ['body-lightning.glb', lightningGlb],
  ['body-beast.glb', beastGlb],
  ['body-bighead.glb', bigheadGlb],
  ['gun-basic.glb', gunBasicGlb],
  ['gun-gatling.glb', gunGatlingGlb],
  ['gun-sniper.glb', gunSniperGlb],
  ['gun-spread.glb', gunSpreadGlb],
  ['gun-flame.glb', gunFlameGlb],
  ['gun-wave.glb', gunWaveGlb],
  ['legs-standard.glb', legsStandardGlb],
  ['legs-highjump.glb', legsHighJumpGlb],
  ['legs-formula.glb', legsFormulaGlb],
  ['legs-feather.glb', legsFeatherGlb],
  ['legs-stabilizer.glb', legsStabilizerGlb],
  ['legs-booster.glb', legsBoosterGlb],
  ['arena-block.glb', blockGlb],
  ['arena-building.glb', urbanBuildingGlb]
];

for (const [filename, result] of files) {
  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, result.data);
  console.log(`Generated ${filename} (${result.data.length} bytes, ${result.triangles} tris)`);
}
