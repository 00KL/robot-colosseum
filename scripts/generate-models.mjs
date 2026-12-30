import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/models');
fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Creates a unit-centered or tapered box geometry with flat normals and proportional UVs.
 */
function makeBoxGeometry(w, h, d, topScaleX = 1, topScaleZ = 1) {
  const hx = w / 2;
  const hy = h / 2;
  const hz = d / 2;
  const tx = hx * topScaleX;
  const tz = hz * topScaleZ;

  const b0 = [-hx, -hy, -hz];
  const b1 = [hx, -hy, -hz];
  const b2 = [hx, -hy, hz];
  const b3 = [-hx, -hy, hz];
  const t0 = [-tx, hy, -tz];
  const t1 = [tx, hy, -tz];
  const t2 = [tx, hy, tz];
  const t3 = [-tx, hy, tz];

  const quads = [
    { verts: [b3, b2, t2, t3], u: w, v: h }, // +Z front
    { verts: [b1, b0, t0, t1], u: w, v: h }, // -Z back
    { verts: [b2, b1, t1, t2], u: d, v: h }, // +X right
    { verts: [b0, b3, t3, t0], u: d, v: h }, // -X left
    { verts: [t3, t2, t1, t0], u: w, v: d }, // +Y top
    { verts: [b0, b1, b2, b3], u: w, v: d }  // -Y bottom
  ];

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let f = 0; f < quads.length; f++) {
    const { verts, u, v } = quads[f];
    const [v0, v1, v2, v3] = verts;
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

    const base = f * 4;
    const su = Math.max(0.25, u * 1.4);
    const sv = Math.max(0.25, v * 1.4);
    const faceUVs = [
      [0, 0],
      [su, 0],
      [su, sv],
      [0, sv]
    ];
    for (let k = 0; k < 4; k++) {
      positions.push(verts[k][0], verts[k][1], verts[k][2]);
      normals.push(nx, ny, nz);
      uvs.push(faceUVs[k][0], faceUVs[k][1]);
    }
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices)
  };
}

/**
 * Creates a closed cylinder/cone frustum along Y (rotated via node.rot for Z-barrels or verniers).
 */
function makeCylinderGeometry(radiusTop, radiusBottom, height, segments = 10) {
  const hy = height / 2;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const slope = (radiusBottom - radiusTop) / Math.max(0.0001, height);

  // Side wall
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const theta = u * Math.PI * 2;
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const ny = slope;
    const nLen = Math.hypot(c, ny, s) || 1;
    const nx = c / nLen;
    const nny = ny / nLen;
    const nz = s / nLen;

    // Bottom ring
    positions.push(c * radiusBottom, -hy, s * radiusBottom);
    normals.push(nx, nny, nz);
    uvs.push(u, 0);

    // Top ring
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

  // Top cap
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

  // Bottom cap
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

function pbr(name, rgba, metallic = 0.45, roughness = 0.36, emissive = null) {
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

/**
 * Standardized 5-slot material palette (compatible with runtime Nano Banana PBR maps + Paint Palettes):
 * 0: armor_primary
 * 1: armor_secondary
 * 2: frame_dark
 * 3: visor_glow
 * 4: accent_trim
 */
function makeStandardMaterials(spec) {
  return [
    pbr('armor_primary', spec.primary, spec.primaryMetal ?? 0.52, spec.primaryRough ?? 0.34),
    pbr('armor_secondary', spec.secondary, spec.secondaryMetal ?? 0.3, spec.secondaryRough ?? 0.36),
    pbr('frame_dark', spec.frame, 0.68, 0.42),
    pbr('visor_glow', spec.visor, 0.12, 0.15, spec.visorEmissive),
    pbr('accent_trim', spec.accent, 0.72, 0.28, spec.accentEmissive ?? null)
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
        ? makeCylinderGeometry(prim.rTop, prim.rBot, prim.h, prim.seg ?? 10)
        : makeBoxGeometry(
            prim.size[0],
            prim.size[1],
            prim.size[2],
            prim.topScaleX ?? 1,
            prim.topScaleZ ?? 1
          );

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
    asset: { version: '2.0', generator: 'custom-robo-arena-gframe-gen-v3' },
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

  return Buffer.concat([header, jsonHeader, jsonBuf, binHeader, binOut]);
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
      topScaleZ: extra.topScaleZ ?? 1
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
      seg: extra.seg ?? 10,
      material
    },
    children: extra.children
  };
}

/**
 * Gundam / Mobile Suit articulated frame builder.
 * Standardized joint hierarchy preserved 100%:
 * root -> pelvis -> { torso -> { head(visor), arm_l, arm_r(gun_mount), backpack(wing_l, wing_r, thruster_glow) }, leg_l(leg_mount_l), leg_r(leg_mount_r) }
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
        cylPart('vernier_tl', 0.06, 0.1, 0.14, [-cfg.thrusterSpread, 0.09, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0] }),
        cylPart('vernier_tr', 0.06, 0.1, 0.14, [cfg.thrusterSpread, 0.09, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0] }),
        cylPart('vernier_bl', 0.06, 0.1, 0.14, [-cfg.thrusterSpread, -0.08, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0] }),
        cylPart('vernier_br', 0.06, 0.1, 0.14, [cfg.thrusterSpread, -0.08, -0.06], MAT.FRAME, { rot: [-1.3, 0, 0] })
      ]
    : [
        cylPart('vernier_l', 0.055, 0.095, 0.15, [-cfg.thrusterSpread, -0.02, -0.06], MAT.FRAME, { rot: [-1.28, 0, 0] }),
        cylPart('vernier_r', 0.055, 0.095, 0.15, [cfg.thrusterSpread, -0.02, -0.06], MAT.FRAME, { rot: [-1.28, 0, 0] })
      ];

  const thrusterGlowCores = cfg.quadThrusters
    ? [
        cylPart('glow_tl', 0.05, 0.015, 0.18, [-cfg.thrusterSpread, 0.09, -0.07], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 8 }),
        cylPart('glow_tr', 0.05, 0.015, 0.18, [cfg.thrusterSpread, 0.09, -0.07], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 8 }),
        cylPart('glow_bl', 0.05, 0.015, 0.18, [-cfg.thrusterSpread, -0.08, -0.07], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 8 }),
        cylPart('glow_br', 0.05, 0.015, 0.18, [cfg.thrusterSpread, -0.08, -0.07], MAT.VISOR, { rot: [-1.3, 0, 0], seg: 8 })
      ]
    : [
        cylPart('glow_l', 0.05, 0.012, 0.22, [-cfg.thrusterSpread, -0.03, -0.08], MAT.VISOR, { rot: [-1.28, 0, 0], seg: 8 }),
        cylPart('glow_r', 0.05, 0.012, 0.22, [cfg.thrusterSpread, -0.03, -0.08], MAT.VISOR, { rot: [-1.28, 0, 0], seg: 8 })
      ];

  const root = {
    name: 'root',
    children: [
      {
        name: 'pelvis',
        pos: [0, pelvisY, 0],
        children: [
          // Core hip frame + Gundam front codpiece + angled front/side/rear skirt armor
          boxPart('pelvis_core', cfg.pelvisSize, [0, 0, 0], MAT.FRAME),
          cylPart('hip_axle', 0.055, 0.055, hipX * 2.1, [0, -0.04, 0], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 8 }),
          boxPart('codpiece', [cfg.pelvisSize[0] * 0.34, cfg.pelvisSize[1] * 1.15, cfg.pelvisSize[2] * 0.65], [0, -0.02, cfg.pelvisSize[2] * 0.42], MAT.PRIMARY, { topScaleX: 0.8 }),
          boxPart('codpiece_v', [cfg.pelvisSize[0] * 0.18, cfg.pelvisSize[1] * 0.45, 0.05], [0, -0.02, cfg.pelvisSize[2] * 0.72], MAT.ACCENT),
          boxPart('skirt_fl', [cfg.pelvisSize[0] * 0.34, cfg.pelvisSize[1] * 1.1, 0.06], [-cfg.pelvisSize[0] * 0.32, -0.06, cfg.pelvisSize[2] * 0.52], MAT.SECONDARY, { rot: [-0.22, 0.15, 0.08] }),
          boxPart('skirt_fr', [cfg.pelvisSize[0] * 0.34, cfg.pelvisSize[1] * 1.1, 0.06], [cfg.pelvisSize[0] * 0.32, -0.06, cfg.pelvisSize[2] * 0.52], MAT.SECONDARY, { rot: [-0.22, -0.15, -0.08] }),
          boxPart('skirt_sl', [0.07, cfg.pelvisSize[1] * 1.05, cfg.pelvisSize[2] * 0.95], [-cfg.pelvisSize[0] * 0.54, -0.05, 0], MAT.SECONDARY, { rot: [0, 0, 0.24] }),
          boxPart('skirt_sr', [0.07, cfg.pelvisSize[1] * 1.05, cfg.pelvisSize[2] * 0.95], [cfg.pelvisSize[0] * 0.54, -0.05, 0], MAT.SECONDARY, { rot: [0, 0, -0.24] }),
          boxPart('skirt_rear', [cfg.pelvisSize[0] * 0.76, cfg.pelvisSize[1] * 1.0, 0.08], [0, -0.05, -cfg.pelvisSize[2] * 0.52], MAT.PRIMARY, { rot: [0.24, 0, 0] }),
          {
            name: 'torso',
            pos: [0, cfg.waistOffsetY, 0],
            children: [
              // Narrow articulated abdomen + exposed hydraulic pistons
              boxPart('waist_abdomen', [tw * 0.58, th * 0.34, td * 0.72], [0, th * 0.16, 0], MAT.FRAME, { topScaleX: 1.08 }),
              cylPart('waist_piston_l', 0.032, 0.032, th * 0.34, [-tw * 0.24, th * 0.16, td * 0.2], MAT.ACCENT, { seg: 8 }),
              cylPart('waist_piston_r', 0.032, 0.032, th * 0.34, [tw * 0.24, th * 0.16, td * 0.2], MAT.ACCENT, { seg: 8 }),
              // Sloped Mobile Suit upper chest armor
              boxPart('torso_core', [tw, th * 0.7, td], [0, th * 0.64, 0], MAT.PRIMARY, {
                topScaleX: cfg.torsoTopScaleX ?? 1.14,
                topScaleZ: cfg.torsoTopScaleZ ?? 1.04
              }),
              // Cockpit hatch + twin chest cooling intake vents
              boxPart('cockpit_hatch', [tw * 0.34, th * 0.5, td * 0.36], [0, th * 0.58, td * 0.44], MAT.SECONDARY, { topScaleX: 0.82 }),
              boxPart('chest_vent_l', [tw * 0.22, th * 0.18, 0.08], [-tw * 0.28, th * 0.66, td * 0.48], MAT.ACCENT, { rot: [0.18, -0.15, 0] }),
              boxPart('chest_vent_r', [tw * 0.22, th * 0.18, 0.08], [tw * 0.28, th * 0.66, td * 0.48], MAT.ACCENT, { rot: [0.18, 0.15, 0] }),
              boxPart('chest_core', cfg.coreSize, [0, th * 0.68, td * 0.62], MAT.VISOR),
              boxPart('collar_l', [0.08, 0.12, td * 0.68], [-tw * 0.24, th * 1.01, 0], MAT.SECONDARY, { rot: [0, 0, -0.2] }),
              boxPart('collar_r', [0.08, 0.12, td * 0.68], [tw * 0.24, th * 1.01, 0], MAT.SECONDARY, { rot: [0, 0, 0.2] }),
              ...(cfg.extraTorso ?? []),
              {
                name: 'head',
                pos: [0, th + 0.05, 0.02],
                children: [
                  cylPart('neck_col', 0.075, 0.09, 0.12, [0, 0.03, 0], MAT.FRAME, { seg: 8 }),
                  boxPart('head_shell', cfg.headSize, [0, cfg.headSize[1] * 0.52 + 0.05, 0], cfg.headMat ?? MAT.SECONDARY, {
                    topScaleX: cfg.headTopScaleX ?? 0.84,
                    topScaleZ: cfg.headTopScaleZ ?? 0.88
                  }),
                  // Sculpted faceplate + cheek guards + chin piece
                  boxPart('face_mask', [cfg.headSize[0] * 0.62, cfg.headSize[1] * 0.42, 0.07], [0, cfg.headSize[1] * 0.26 + 0.05, cfg.headSize[2] * 0.46], MAT.SECONDARY, { topScaleX: 0.85 }),
                  boxPart('chin_guard', [cfg.headSize[0] * 0.24, cfg.headSize[1] * 0.16, 0.08], [0, cfg.headSize[1] * 0.12 + 0.05, cfg.headSize[2] * 0.51], MAT.ACCENT),
                  boxPart('cheek_l', [0.05, cfg.headSize[1] * 0.56, cfg.headSize[2] * 0.72], [-cfg.headSize[0] * 0.48, cfg.headSize[1] * 0.42 + 0.05, 0.02], MAT.SECONDARY),
                  boxPart('cheek_r', [0.05, cfg.headSize[1] * 0.56, cfg.headSize[2] * 0.72], [cfg.headSize[0] * 0.48, cfg.headSize[1] * 0.42 + 0.05, 0.02], MAT.SECONDARY),
                  boxPart('visor', cfg.visorSize, [0, cfg.headSize[1] * 0.52 + 0.05, cfg.headSize[2] * 0.49], MAT.VISOR),
                  boxPart('head_cam_top', [0.09, 0.09, cfg.headSize[2] * 0.64], [0, cfg.headSize[1] + 0.07, 0], MAT.PRIMARY),
                  boxPart('head_cam_lens', [0.07, 0.06, 0.05], [0, cfg.headSize[1] + 0.07, cfg.headSize[2] * 0.34], MAT.VISOR),
                  ...(cfg.headFeatures ?? [])
                ]
              },
              {
                name: 'arm_l',
                pos: [-shoulderX, shoulderY, 0],
                children: [
                  // Layered Gundam shoulder pauldron with accent trim
                  boxPart('shoulder_l', cfg.shoulderSize, [-0.05, 0.04, 0], cfg.shoulderMat ?? MAT.PRIMARY, {
                    rot: [0, 0, cfg.shoulderTilt ?? 0.22],
                    topScaleX: 0.84
                  }),
                  boxPart('shoulder_l_trim', [cfg.shoulderSize[0] * 0.9, 0.05, cfg.shoulderSize[2] * 1.04], [-0.05, 0.04 + cfg.shoulderSize[1] * 0.46, 0], MAT.ACCENT, {
                    rot: [0, 0, cfg.shoulderTilt ?? 0.22]
                  }),
                  boxPart('upper_arm_l', cfg.upperArmSize, [-0.05, -0.17, 0.02], MAT.SECONDARY),
                  cylPart('elbow_l', 0.065, 0.065, cfg.upperArmSize[0] * 1.08, [-0.05, -0.28, 0.04], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 8 }),
                  boxPart('forearm_l', cfg.forearmSize, [-0.05, -0.35, 0.16], MAT.PRIMARY, { rot: [0.46, 0, 0] }),
                  // Arm-mounted compact tactical buckler shield
                  boxPart('buckler_shield', [0.06, 0.36, 0.24], [-0.16, -0.34, 0.16], MAT.SECONDARY, { rot: [0.42, 0, 0.12], topScaleZ: 0.72 }),
                  boxPart('buckler_core', [0.07, 0.16, 0.08], [-0.17, -0.34, 0.18], MAT.ACCENT, { rot: [0.42, 0, 0.12] }),
                  boxPart('hand_l', [0.13, 0.11, 0.15], [-0.05, -0.42, 0.3], MAT.FRAME),
                  ...(cfg.extraArmL ?? [])
                ]
              },
              {
                name: 'arm_r',
                pos: [shoulderX, shoulderY, 0],
                children: [
                  boxPart('shoulder_r', cfg.shoulderSize, [0.05, 0.04, 0], cfg.shoulderMat ?? MAT.PRIMARY, {
                    rot: [0, 0, -(cfg.shoulderTilt ?? 0.22)],
                    topScaleX: 0.84
                  }),
                  boxPart('shoulder_r_trim', [cfg.shoulderSize[0] * 0.9, 0.05, cfg.shoulderSize[2] * 1.04], [0.05, 0.04 + cfg.shoulderSize[1] * 0.46, 0], MAT.ACCENT, {
                    rot: [0, 0, -(cfg.shoulderTilt ?? 0.22)]
                  }),
                  boxPart('upper_arm_r', cfg.upperArmSize, [0.05, -0.17, 0.03], MAT.SECONDARY),
                  cylPart('elbow_r', 0.065, 0.065, cfg.upperArmSize[0] * 1.08, [0.05, -0.28, 0.06], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 8 }),
                  boxPart('forearm_r', cfg.forearmSize, [0.05, -0.31, 0.2], MAT.PRIMARY, { rot: [0.68, 0, 0] }),
                  boxPart('hand_r', [0.13, 0.11, 0.14], [0.05, -0.31, 0.31], MAT.FRAME),
                  {
                    name: 'gun_mount',
                    pos: [0.05, -0.3, 0.34]
                  }
                ]
              },
              {
                name: 'backpack',
                pos: [0, th * 0.62, -td * 0.56],
                children: [
                  boxPart('backpack_core', cfg.backpackSize, [0, 0, -cfg.backpackSize[2] * 0.4], MAT.FRAME, { topScaleX: 0.9 }),
                  boxPart('backpack_cap', [cfg.backpackSize[0] * 0.84, cfg.backpackSize[1] * 0.72, cfg.backpackSize[2] * 0.45], [0, 0.04, -cfg.backpackSize[2] * 0.78], MAT.PRIMARY),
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
              boxPart('thigh_trim_l', [cfg.thighWidth * 0.72, thighLen * 0.65, 0.05], [0, -thighLen * 0.45, cfg.thighDepth * 0.48], MAT.PRIMARY),
              cylPart('knee_drum_l', 0.07, 0.07, cfg.thighWidth * 1.04, [0, -thighLen, 0.01], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 8 }),
              {
                name: 'leg_mount_l',
                pos: [0, -thighLen, 0],
                scale: legMountScale
              }
            ]
          },
          {
            name: 'leg_r',
            pos: [hipX, -0.04, 0],
            children: [
              boxPart('thigh_r', [cfg.thighWidth, thighLen, cfg.thighDepth], [0, -thighLen * 0.5, 0], MAT.SECONDARY, { topScaleX: 0.94 }),
              boxPart('thigh_trim_r', [cfg.thighWidth * 0.72, thighLen * 0.65, 0.05], [0, -thighLen * 0.45, cfg.thighDepth * 0.48], MAT.PRIMARY),
              cylPart('knee_drum_r', 0.07, 0.07, cfg.thighWidth * 1.04, [0, -thighLen, 0.01], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 8 }),
              {
                name: 'leg_mount_r',
                pos: [0, -thighLen, 0],
                scale: legMountScale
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
// 6 GUNDAM / MOBILE SUIT ARTICULATED BODIES
// ============================================================================

// 1. RX-01 Shining Frame (Classic Hero Gundam: golden V-fin, beam saber hilts, swept wing binders)
const shiningGlb = buildMobileFrameBody({
  palette: {
    primary: [0.16, 0.44, 0.9, 1],
    secondary: [0.94, 0.96, 0.99, 1],
    frame: [0.18, 0.21, 0.27, 1],
    visor: [0.24, 0.95, 1.0, 1],
    visorEmissive: [0.16, 0.82, 0.98],
    accent: [0.96, 0.76, 0.2, 1]
  },
  pelvisY: 0.6,
  pelvisSize: [0.52, 0.16, 0.34],
  waistOffsetY: 0.08,
  torsoSize: [0.64, 0.54, 0.42],
  coreSize: [0.14, 0.12, 0.07],
  headSize: [0.33, 0.29, 0.34],
  visorSize: [0.28, 0.085, 0.08],
  headFeatures: [
    boxPart('v_center_gem', [0.07, 0.09, 0.07], [0, 0.34, 0.17], MAT.ACCENT),
    boxPart('v_fin_l', [0.34, 0.055, 0.04], [-0.18, 0.41, 0.16], MAT.ACCENT, { rot: [0, 0.18, 0.42] }),
    boxPart('v_fin_r', [0.34, 0.055, 0.04], [0.18, 0.41, 0.16], MAT.ACCENT, { rot: [0, -0.18, -0.42] }),
    boxPart('v_sub_l', [0.22, 0.04, 0.035], [-0.13, 0.36, 0.17], MAT.SECONDARY, { rot: [0, 0.15, 0.24] }),
    boxPart('v_sub_r', [0.22, 0.04, 0.035], [0.13, 0.36, 0.17], MAT.SECONDARY, { rot: [0, -0.15, -0.24] })
  ],
  shoulderX: 0.46,
  shoulderY: 0.46,
  shoulderSize: [0.3, 0.24, 0.34],
  upperArmSize: [0.17, 0.22, 0.18],
  forearmSize: [0.19, 0.27, 0.2],
  backpackSize: [0.44, 0.36, 0.22],
  backpackExtras: [
    cylPart('saber_hilt_l', 0.032, 0.032, 0.34, [-0.22, 0.24, -0.06], MAT.SECONDARY, { rot: [-0.32, 0, 0.24], seg: 8 }),
    cylPart('saber_hilt_r', 0.032, 0.032, 0.34, [0.22, 0.24, -0.06], MAT.SECONDARY, { rot: [-0.32, 0, -0.24], seg: 8 })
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

// 2. MR-04 Raider Scout (GM Sniper / Recon Mobile Suit: wide tactical visor, recon radome, whip antennas)
const raiderGlb = buildMobileFrameBody({
  palette: {
    primary: [0.16, 0.68, 0.46, 1],
    secondary: [0.92, 0.94, 0.92, 1],
    frame: [0.18, 0.22, 0.25, 1],
    visor: [1.0, 0.84, 0.2, 1],
    visorEmissive: [0.96, 0.72, 0.14],
    accent: [0.96, 0.48, 0.16, 1]
  },
  pelvisY: 0.54,
  pelvisSize: [0.44, 0.14, 0.28],
  waistOffsetY: 0.07,
  torsoSize: [0.54, 0.46, 0.36],
  torsoTopScaleX: 1.06,
  coreSize: [0.13, 0.11, 0.07],
  headSize: [0.31, 0.27, 0.32],
  visorSize: [0.29, 0.12, 0.09],
  headFeatures: [
    cylPart('comm_whip_l', 0.014, 0.022, 0.42, [-0.15, 0.44, -0.05], MAT.ACCENT, { rot: [-0.28, 0, 0.22], seg: 6 }),
    cylPart('comm_whip_r', 0.014, 0.022, 0.42, [0.15, 0.44, -0.05], MAT.ACCENT, { rot: [-0.28, 0, -0.22], seg: 6 }),
    boxPart('visor_brow', [0.33, 0.05, 0.18], [0, 0.28, 0.11], MAT.PRIMARY)
  ],
  shoulderX: 0.39,
  shoulderY: 0.38,
  shoulderSize: [0.24, 0.19, 0.26],
  shoulderMat: MAT.ACCENT,
  shoulderTilt: 0.18,
  extraArmL: [
    cylPart('recon_radome', 0.14, 0.14, 0.07, [-0.14, 0.18, -0.02], MAT.SECONDARY, { rot: [0, 0, 0.55], seg: 10 }),
    cylPart('radome_lens', 0.06, 0.06, 0.08, [-0.14, 0.18, 0.02], MAT.VISOR, { rot: [0, 0, 0.55], seg: 8 })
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

// 3. SV-09 Phantom Frame (Stealth Blitz/Exia Mecha: swept blade pauldrons, dorsal stealth stabilizers)
const vanisherGlb = buildMobileFrameBody({
  palette: {
    primary: [0.17, 0.16, 0.24, 1],
    secondary: [0.88, 0.17, 0.32, 1],
    frame: [0.26, 0.29, 0.38, 1],
    visor: [1.0, 0.24, 0.56, 1],
    visorEmissive: [0.98, 0.16, 0.48],
    accent: [0.98, 0.32, 0.46, 1]
  },
  pelvisY: 0.6,
  pelvisSize: [0.48, 0.16, 0.3],
  waistOffsetY: 0.08,
  torsoSize: [0.62, 0.54, 0.38],
  torsoTopScaleX: 1.24,
  torsoTopScaleZ: 0.94,
  coreSize: [0.12, 0.18, 0.08],
  headSize: [0.3, 0.28, 0.36],
  headMat: MAT.PRIMARY,
  headTopScaleX: 0.74,
  visorSize: [0.27, 0.065, 0.1],
  headFeatures: [
    boxPart('stealth_horn', [0.05, 0.3, 0.22], [0, 0.44, 0.06], MAT.SECONDARY, { rot: [0.42, 0, 0] }),
    boxPart('ear_blade_l', [0.05, 0.24, 0.18], [-0.16, 0.34, -0.02], MAT.ACCENT, { rot: [-0.4, 0, 0.26] }),
    boxPart('ear_blade_r', [0.05, 0.24, 0.18], [0.16, 0.34, -0.02], MAT.ACCENT, { rot: [-0.4, 0, -0.26] })
  ],
  shoulderX: 0.47,
  shoulderY: 0.47,
  shoulderSize: [0.36, 0.2, 0.34],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.38,
  upperArmSize: [0.16, 0.23, 0.16],
  forearmSize: [0.18, 0.27, 0.19],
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

// 4. MG-88 Heavy Titan (Heavyarms / Virtue / Dom Siege Mecha: shoulder missile pods, quad thrusters, fortress chest)
const grapplerGlb = buildMobileFrameBody({
  palette: {
    primary: [0.42, 0.47, 0.56, 1],
    secondary: [0.88, 0.5, 0.14, 1],
    frame: [0.16, 0.18, 0.23, 1],
    visor: [1.0, 0.62, 0.12, 1],
    visorEmissive: [0.98, 0.54, 0.08],
    accent: [0.96, 0.78, 0.24, 1]
  },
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
  headSize: [0.34, 0.26, 0.34],
  headMat: MAT.PRIMARY,
  headTopScaleX: 0.94,
  visorSize: [0.3, 0.09, 0.1],
  headFeatures: [
    boxPart('fortress_brow', [0.4, 0.09, 0.38], [0, 0.33, 0.02], MAT.SECONDARY),
    cylPart('head_antenna', 0.02, 0.025, 0.24, [0.16, 0.4, -0.06], MAT.ACCENT, { rot: [-0.2, 0, -0.15], seg: 6 })
  ],
  shoulderX: 0.62,
  shoulderY: 0.5,
  shoulderSize: [0.44, 0.36, 0.46],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.08,
  upperArmSize: [0.24, 0.26, 0.24],
  forearmSize: [0.27, 0.3, 0.27],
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

// 5. AB-07 Seraph Wing (Wing Zero / Freedom Gundam: 4-layered articulated feathered wing binders!)
const beautyGlb = buildMobileFrameBody({
  palette: {
    primary: [0.66, 0.38, 0.94, 1],
    secondary: [0.97, 0.97, 1.0, 1],
    frame: [0.22, 0.2, 0.32, 1],
    visor: [0.32, 0.96, 0.98, 1],
    visorEmissive: [0.24, 0.88, 0.96],
    accent: [0.98, 0.56, 0.82, 1]
  },
  pelvisY: 0.62,
  pelvisSize: [0.42, 0.15, 0.28],
  waistOffsetY: 0.08,
  torsoSize: [0.52, 0.54, 0.34],
  torsoTopScaleX: 1.14,
  torsoTopScaleZ: 0.92,
  coreSize: [0.13, 0.16, 0.08],
  headSize: [0.3, 0.29, 0.32],
  headMat: MAT.SECONDARY,
  headTopScaleX: 0.84,
  visorSize: [0.26, 0.085, 0.08],
  headFeatures: [
    boxPart('seraph_tiara_l', [0.28, 0.05, 0.04], [-0.14, 0.39, 0.15], MAT.ACCENT, { rot: [0, 0.15, 0.45] }),
    boxPart('seraph_tiara_r', [0.28, 0.05, 0.04], [0.14, 0.39, 0.15], MAT.ACCENT, { rot: [0, -0.15, -0.45] }),
    boxPart('seraph_plume', [0.09, 0.28, 0.16], [0, 0.28, -0.22], MAT.PRIMARY, { rot: [-0.45, 0, 0] })
  ],
  shoulderX: 0.39,
  shoulderY: 0.46,
  shoulderSize: [0.23, 0.2, 0.25],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.28,
  upperArmSize: [0.14, 0.23, 0.14],
  forearmSize: [0.15, 0.26, 0.16],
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

// 6. TF-12 Delta Vector (Zeta Gundam / Variable Fighter: delta wing binders, twin tail rudders, turbine pods)
const flyerGlb = buildMobileFrameBody({
  palette: {
    primary: [0.1, 0.64, 0.86, 1],
    secondary: [0.24, 0.29, 0.38, 1],
    frame: [0.14, 0.18, 0.24, 1],
    visor: [0.54, 1.0, 0.28, 1],
    visorEmissive: [0.42, 0.95, 0.2],
    accent: [0.98, 0.86, 0.18, 1]
  },
  pelvisY: 0.6,
  pelvisSize: [0.5, 0.16, 0.32],
  waistOffsetY: 0.08,
  torsoSize: [0.64, 0.52, 0.42],
  torsoTopScaleX: 1.24,
  torsoTopScaleZ: 0.88,
  coreSize: [0.22, 0.1, 0.08],
  headSize: [0.31, 0.24, 0.42],
  headMat: MAT.PRIMARY,
  headTopScaleX: 0.62,
  headTopScaleZ: 0.72,
  visorSize: [0.26, 0.08, 0.12],
  headFeatures: [
    boxPart('zeta_fin', [0.055, 0.22, 0.42], [0, 0.36, -0.04], MAT.ACCENT, { rot: [-0.26, 0, 0] }),
    boxPart('zeta_v_l', [0.24, 0.045, 0.04], [-0.14, 0.34, 0.16], MAT.SECONDARY, { rot: [0, 0.25, 0.36] }),
    boxPart('zeta_v_r', [0.24, 0.045, 0.04], [0.14, 0.34, 0.16], MAT.SECONDARY, { rot: [0, -0.25, -0.36] })
  ],
  shoulderX: 0.47,
  shoulderY: 0.45,
  shoulderSize: [0.33, 0.2, 0.36],
  shoulderMat: MAT.PRIMARY,
  shoulderTilt: 0.28,
  upperArmSize: [0.16, 0.22, 0.17],
  forearmSize: [0.18, 0.26, 0.19],
  backpackSize: [0.48, 0.36, 0.24],
  thrusterSpread: 0.16,
  wingRotL: [-0.18, -0.44, 0.14],
  wingRotR: [-0.18, 0.44, -0.14],
  wingPartsL: [
    boxPart('delta_wing_l', [0.76, 0.07, 0.36], [-0.38, 0.02, -0.08], MAT.PRIMARY, { topScaleX: 0.6 }),
    cylPart('delta_turbine_l', 0.07, 0.09, 0.34, [-0.26, -0.04, -0.14], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
    boxPart('delta_rudder_l', [0.06, 0.38, 0.24], [-0.62, 0.2, -0.14], MAT.ACCENT, { rot: [-0.22, 0, 0.2] })
  ],
  wingPartsR: [
    boxPart('delta_wing_r', [0.76, 0.07, 0.36], [0.38, 0.02, -0.08], MAT.PRIMARY, { topScaleX: 0.6 }),
    cylPart('delta_turbine_r', 0.07, 0.09, 0.34, [0.26, -0.04, -0.14], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
    boxPart('delta_rudder_r', [0.06, 0.38, 0.24], [0.62, 0.2, -0.14], MAT.ACCENT, { rot: [-0.22, 0, -0.2] })
  ],
  hipX: 0.2,
  thighLen: 0.22,
  thighWidth: 0.21,
  thighDepth: 0.24,
  legMountScale: [0.96, 1.0, 1.0]
});

// ============================================================================
// 6 REALISTIC MILITARY-MECHA GUNS (cylindrical barrels, scopes, E-pacs, muzzle brakes)
// ============================================================================
const NEUTRAL_PART_PALETTE = {
  primary: [0.22, 0.54, 0.92, 1],
  secondary: [0.88, 0.92, 0.96, 1],
  frame: [0.18, 0.21, 0.26, 1],
  visor: [0.24, 0.94, 1.0, 1],
  visorEmissive: [0.18, 0.82, 0.98],
  accent: [0.96, 0.76, 0.22, 1]
};

function buildPartGLB(rootName, children) {
  return buildHierarchicalGLB(makeStandardMaterials(NEUTRAL_PART_PALETTE), {
    name: rootName,
    children
  });
}

// 1. RX Beam Rifle (Gundam signature rifle: long cylindrical barrel, E-pac, top sensor scope)
const gunBasicGlb = buildPartGLB('gun_basic', [
  boxPart('receiver', [0.13, 0.17, 0.38], [0, 0.03, 0.16], MAT.FRAME),
  boxPart('upper_shroud', [0.15, 0.11, 0.42], [0, 0.09, 0.28], MAT.PRIMARY, { topScaleX: 0.86 }),
  boxPart('e_pac_mag', [0.09, 0.16, 0.14], [0, -0.1, 0.22], MAT.SECONDARY, { rot: [0.18, 0, 0] }),
  boxPart('e_pac_glow', [0.1, 0.05, 0.1], [0, -0.09, 0.22], MAT.VISOR),
  cylPart('main_barrel', 0.042, 0.048, 0.52, [0, 0.05, 0.62], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('muzzle_brake', 0.056, 0.052, 0.12, [0, 0.05, 0.88], MAT.SECONDARY, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  cylPart('muzzle_core', 0.034, 0.034, 0.04, [0, 0.05, 0.94], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  boxPart('scope_arm', [0.04, 0.09, 0.12], [0, 0.18, 0.26], MAT.FRAME),
  cylPart('top_sensor', 0.052, 0.052, 0.2, [0, 0.23, 0.3], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  cylPart('sensor_lens', 0.042, 0.042, 0.04, [0, 0.23, 0.41], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 8 })
]);

// 2. G-06 Heavy Rotary Gatling (6-barrel circular rotary cluster + drum magazine + gun shield)
const gunGatlingGlb = buildPartGLB('gun_gatling', [
  boxPart('breech', [0.22, 0.22, 0.34], [0, 0.03, 0.14], MAT.FRAME),
  boxPart('top_shield', [0.26, 0.08, 0.38], [0, 0.16, 0.26], MAT.PRIMARY),
  cylPart('ammo_drum', 0.14, 0.14, 0.18, [-0.14, -0.06, 0.16], MAT.ACCENT, { rot: [0, 0, Math.PI * 0.5], seg: 10 }),
  ...[0, 1, 2, 3, 4, 5].map((idx) => {
    const a = (idx / 6) * Math.PI * 2;
    return cylPart(
      `rotary_barrel_${idx}`,
      0.022,
      0.022,
      0.66,
      [Math.cos(a) * 0.072, 0.03 + Math.sin(a) * 0.072, 0.58],
      MAT.SECONDARY,
      { rot: [Math.PI * 0.5, 0, 0], seg: 6 }
    );
  }),
  cylPart('clamp_mid', 0.105, 0.105, 0.05, [0, 0.03, 0.56], MAT.PRIMARY, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('clamp_tip', 0.105, 0.105, 0.06, [0, 0.03, 0.84], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('center_glow', 0.036, 0.036, 0.08, [0, 0.03, 0.89], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 8 })
]);

// 3. Long-Range Rail Sniper (twin magnetic rails, huge optical scope, slotted muzzle brake)
const gunSniperGlb = buildPartGLB('gun_sniper', [
  boxPart('chassis', [0.13, 0.18, 0.48], [0, 0.02, 0.18], MAT.PRIMARY),
  boxPart('cheek_stock', [0.1, 0.14, 0.24], [0, 0.02, -0.12], MAT.FRAME),
  boxPart('rail_upper', [0.06, 0.045, 0.96], [0, 0.085, 0.78], MAT.FRAME),
  boxPart('rail_lower', [0.06, 0.045, 0.92], [0, 0.0, 0.76], MAT.FRAME),
  boxPart('plasma_channel', [0.035, 0.035, 0.88], [0, 0.042, 0.76], MAT.VISOR),
  boxPart('muzzle_brake', [0.11, 0.13, 0.14], [0, 0.042, 1.26], MAT.SECONDARY),
  cylPart('scope_tube', 0.055, 0.048, 0.38, [0, 0.19, 0.32], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('scope_hood', 0.068, 0.058, 0.1, [0, 0.19, 0.53], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('scope_optic', 0.054, 0.054, 0.04, [0, 0.19, 0.58], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 8 })
]);

// 4. Tri-Scatter Beam Bazooka (triple cylindrical bore launcher + octagonal blast shroud)
const gunSpreadGlb = buildPartGLB('gun_spread', [
  boxPart('receiver', [0.22, 0.18, 0.36], [0, 0.02, 0.14], MAT.FRAME),
  boxPart('wide_shroud', [0.42, 0.17, 0.32], [0, 0.04, 0.38], MAT.PRIMARY, { topScaleX: 1.1 }),
  cylPart('bore_c', 0.055, 0.05, 0.34, [0, 0.04, 0.54], MAT.SECONDARY, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  cylPart('bore_l', 0.052, 0.048, 0.3, [-0.14, 0.04, 0.52], MAT.ACCENT, { rot: [Math.PI * 0.5, -0.18, 0], seg: 8 }),
  cylPart('bore_r', 0.052, 0.048, 0.3, [0.14, 0.04, 0.52], MAT.ACCENT, { rot: [Math.PI * 0.5, 0.18, 0], seg: 8 }),
  cylPart('glow_c', 0.04, 0.04, 0.05, [0, 0.04, 0.71], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  cylPart('glow_l', 0.036, 0.036, 0.05, [-0.16, 0.04, 0.67], MAT.VISOR, { rot: [Math.PI * 0.5, -0.18, 0], seg: 8 }),
  cylPart('glow_r', 0.036, 0.036, 0.05, [0.16, 0.04, 0.67], MAT.VISOR, { rot: [Math.PI * 0.5, 0.18, 0], seg: 8 })
]);

// 5. Thermite Plasma Incinerator (twin fuel canisters, heat-shield cylinder, dragon thermal jaws)
const gunFlameGlb = buildPartGLB('gun_flame', [
  boxPart('core_body', [0.22, 0.2, 0.34], [0, 0.04, 0.14], MAT.PRIMARY),
  cylPart('fuel_tank_l', 0.068, 0.068, 0.32, [-0.11, -0.1, 0.2], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  cylPart('fuel_tank_r', 0.068, 0.068, 0.32, [0.11, -0.1, 0.2], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 8 }),
  cylPart('heat_shroud', 0.11, 0.095, 0.36, [0, 0.04, 0.44], MAT.FRAME, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  boxPart('jaw_top', [0.2, 0.065, 0.28], [0, 0.15, 0.54], MAT.SECONDARY, { rot: [-0.18, 0, 0] }),
  boxPart('jaw_bot', [0.2, 0.065, 0.26], [0, -0.07, 0.52], MAT.SECONDARY, { rot: [0.18, 0, 0] }),
  cylPart('igniter_core', 0.075, 0.055, 0.12, [0, 0.04, 0.62], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 8 })
]);

// 6. Harmonic Beam Cannon (twin-prong rail accelerator + plasma containment rings)
const gunWaveGlb = buildPartGLB('gun_wave', [
  boxPart('base', [0.18, 0.18, 0.3], [0, 0.02, 0.12], MAT.FRAME),
  cylPart('rear_capacitor', 0.085, 0.085, 0.22, [0, 0.02, -0.04], MAT.ACCENT, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  boxPart('fork_bridge', [0.34, 0.12, 0.14], [0, 0.03, 0.3], MAT.PRIMARY),
  boxPart('prong_l', [0.065, 0.12, 0.54], [-0.14, 0.03, 0.58], MAT.SECONDARY),
  boxPart('prong_r', [0.065, 0.12, 0.54], [0.14, 0.03, 0.58], MAT.SECONDARY),
  cylPart('coil_1', 0.075, 0.075, 0.06, [0, 0.03, 0.46], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 }),
  cylPart('coil_2', 0.09, 0.09, 0.07, [0, 0.03, 0.68], MAT.VISOR, { rot: [Math.PI * 0.5, 0, 0], seg: 10 })
]);

// ============================================================================
// 6 DETAILED GUNDAM / MOBILE SUIT LEG MODULES (knee at y=0, foot rests at y=-0.34)
// ============================================================================

const legsStandardGlb = buildPartGLB('legs_standard', [
  boxPart('knee_shield', [0.18, 0.13, 0.1], [0, -0.03, 0.13], MAT.PRIMARY, { topScaleX: 0.78 }),
  boxPart('shin_armor', [0.22, 0.23, 0.24], [0, -0.13, 0], MAT.SECONDARY, { topScaleX: 0.88, topScaleZ: 0.9 }),
  cylPart('calf_vernier', 0.04, 0.065, 0.1, [0, -0.14, -0.14], MAT.FRAME, { rot: [0.45, 0, 0], seg: 8 }),
  boxPart('ankle_collar', [0.25, 0.07, 0.26], [0, -0.23, 0.02], MAT.SECONDARY),
  boxPart('foot_toe', [0.24, 0.095, 0.3], [0, -0.292, 0.11], MAT.PRIMARY, { topScaleX: 0.82 }),
  boxPart('foot_heel', [0.22, 0.09, 0.18], [0, -0.295, -0.09], MAT.FRAME)
]);

const legsHighJumpGlb = buildPartGLB('legs_highjump', [
  boxPart('knee_cap', [0.17, 0.12, 0.1], [0, -0.03, 0.12], MAT.ACCENT, { topScaleX: 0.75 }),
  boxPart('shin_armor', [0.2, 0.23, 0.22], [0, -0.13, 0.02], MAT.SECONDARY),
  cylPart('jump_piston', 0.055, 0.065, 0.26, [0, -0.13, -0.14], MAT.ACCENT, { seg: 8 }),
  cylPart('jump_glow', 0.04, 0.025, 0.16, [0, -0.21, -0.17], MAT.VISOR, { rot: [0.25, 0, 0], seg: 8 }),
  boxPart('spring_toe', [0.23, 0.095, 0.32], [0, -0.292, 0.11], MAT.PRIMARY, { topScaleX: 0.8 }),
  boxPart('heel_strut', [0.15, 0.095, 0.18], [0, -0.292, -0.11], MAT.FRAME)
]);

const legsFormulaGlb = buildPartGLB('legs_formula', [
  boxPart('aero_knee', [0.18, 0.13, 0.14], [0, -0.04, 0.14], MAT.PRIMARY, { topScaleX: 0.7 }),
  boxPart('aero_shin', [0.21, 0.23, 0.28], [0, -0.13, 0.03], MAT.PRIMARY, { topScaleX: 0.84 }),
  cylPart('drive_wheel', 0.09, 0.09, 0.26, [0, -0.25, -0.13], MAT.FRAME, { rot: [0, 0, Math.PI * 0.5], seg: 10 }),
  cylPart('wheel_glow', 0.05, 0.05, 0.28, [0, -0.25, -0.13], MAT.VISOR, { rot: [0, 0, Math.PI * 0.5], seg: 8 }),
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
  cylPart('calf_pod_l', 0.065, 0.09, 0.22, [-0.08, -0.14, -0.16], MAT.PRIMARY, { rot: [0.34, 0, 0], seg: 10 }),
  cylPart('calf_pod_r', 0.065, 0.09, 0.22, [0.08, -0.14, -0.16], MAT.PRIMARY, { rot: [0.34, 0, 0], seg: 10 }),
  cylPart('calf_glow_l', 0.05, 0.02, 0.12, [-0.08, -0.24, -0.2], MAT.VISOR, { rot: [0.34, 0, 0], seg: 8 }),
  cylPart('calf_glow_r', 0.05, 0.02, 0.12, [0.08, -0.24, -0.2], MAT.VISOR, { rot: [0.34, 0, 0], seg: 8 }),
  boxPart('booster_foot', [0.25, 0.095, 0.42], [0, -0.292, 0.06], MAT.FRAME)
]);

// ============================================================================
// REALISTIC TACTICAL COVER MODELS (Orbital Barricade + Urban Combat Building)
// ============================================================================

const blockGlb = buildHierarchicalGLB(
  [
    pbr('block_body', [0.28, 0.34, 0.44, 1], 0.5, 0.44),
    pbr('block_trim', [0.24, 0.86, 1.0, 1], 0.15, 0.22, [0.14, 0.58, 0.72]),
    pbr('block_cap', [0.36, 0.42, 0.52, 1], 0.55, 0.38),
    pbr('block_hazard', [0.94, 0.72, 0.18, 1], 0.35, 0.4)
  ],
  {
    name: 'root',
    children: [
      boxPart('base_bulkhead', [1.0, 0.72, 1.0], [0, 0.36, 0], 0, { topScaleX: 0.94, topScaleZ: 0.94 }),
      boxPart('corner_post_fl', [0.14, 0.84, 0.14], [-0.44, 0.42, 0.44], 2),
      boxPart('corner_post_fr', [0.14, 0.84, 0.14], [0.44, 0.42, 0.44], 2),
      boxPart('corner_post_bl', [0.14, 0.84, 0.14], [-0.44, 0.42, -0.44], 2),
      boxPart('corner_post_br', [0.14, 0.84, 0.14], [0.44, 0.42, -0.44], 2),
      boxPart('hazard_bar_f', [0.72, 0.1, 0.04], [0, 0.18, 0.49], 3),
      boxPart('hazard_bar_b', [0.72, 0.1, 0.04], [0, 0.18, -0.49], 3),
      boxPart('holo_trim', [0.96, 0.07, 0.96], [0, 0.78, 0], 1),
      boxPart('armor_cap', [0.88, 0.16, 0.88], [0, 0.92, 0], 2, { topScaleX: 0.84, topScaleZ: 0.84 })
    ]
  }
);

const urbanBuildingGlb = buildHierarchicalGLB(
  [
    pbr('urban_concrete', [0.34, 0.38, 0.44, 1], 0.2, 0.72),
    pbr('urban_glass', [0.16, 0.56, 0.78, 1], 0.65, 0.2, [0.06, 0.24, 0.36]),
    pbr('urban_steel', [0.22, 0.26, 0.32, 1], 0.6, 0.45),
    pbr('urban_holo', [0.22, 0.9, 1.0, 1], 0.1, 0.2, [0.15, 0.68, 0.82])
  ],
  {
    name: 'root',
    children: [
      boxPart('bunker_core', [0.96, 0.88, 0.96], [0, 0.44, 0], 0),
      boxPart('window_band_1', [0.98, 0.14, 0.98], [0, 0.34, 0], 1),
      boxPart('window_band_2', [0.98, 0.14, 0.98], [0, 0.62, 0], 1),
      boxPart('roof_parapet', [1.0, 0.12, 1.0], [0, 0.94, 0], 2),
      boxPart('holo_crown', [1.01, 0.035, 1.01], [0, 0.99, 0], 3),
      boxPart('roof_hvac', [0.36, 0.14, 0.32], [-0.18, 1.05, -0.14], 2),
      cylPart('roof_comm', 0.02, 0.035, 0.36, [0.28, 1.15, 0.2], 2, { seg: 6 })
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

for (const [filename, data] of files) {
  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, data);
  console.log(`Generated ${filename} (${data.length} bytes)`);
}
