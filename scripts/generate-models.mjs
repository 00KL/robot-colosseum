import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/models');
fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Creates a unit-centered or tapered box geometry with flat normals.
 * @param {number} w Width (X)
 * @param {number} h Height (Y)
 * @param {number} d Depth (Z)
 * @param {number} [topScaleX=1]
 * @param {number} [topScaleZ=1]
 */
function makeBoxGeometry(w, h, d, topScaleX = 1, topScaleZ = 1) {
  const hx = w / 2;
  const hy = h / 2;
  const hz = d / 2;
  const tx = hx * topScaleX;
  const tz = hz * topScaleZ;

  // 8 corners
  const b0 = [-hx, -hy, -hz];
  const b1 = [hx, -hy, -hz];
  const b2 = [hx, -hy, hz];
  const b3 = [-hx, -hy, hz];
  const t0 = [-tx, hy, -tz];
  const t1 = [tx, hy, -tz];
  const t2 = [tx, hy, tz];
  const t3 = [-tx, hy, tz];

  // Faces in CCW winding looking from outside
  const quads = [
    [b3, b2, t2, t3], // +Z front
    [b1, b0, t0, t1], // -Z back
    [b2, b1, t1, t2], // +X right
    [b0, b3, t3, t0], // -X left
    [t3, t2, t1, t0], // +Y top
    [b0, b1, b2, b3]  // -Y bottom
  ];

  const positions = [];
  const normals = [];
  const indices = [];

  for (let f = 0; f < quads.length; f++) {
    const [v0, v1, v2, v3] = quads[f];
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
    for (const v of [v0, v1, v2, v3]) {
      positions.push(v[0], v[1], v[2]);
      normals.push(nx, ny, nz);
    }
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint16Array(indices)
  };
}

/**
 * Builds a valid glTF 2.0 binary (.glb) buffer from a list of named parts and materials.
 */
function buildGLB(materials, parts) {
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

  for (const part of parts) {
    const geom = makeBoxGeometry(
      part.size[0],
      part.size[1],
      part.size[2],
      part.topScaleX ?? 1,
      part.topScaleZ ?? 1
    );

    const posBv = pushTypedArray(geom.positions, 34962);
    const normBv = pushTypedArray(geom.normals, 34962);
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

    const idxAcc = accessors.length;
    accessors.push({
      bufferView: idxBv,
      componentType: 5123,
      count: geom.indices.length,
      type: 'SCALAR'
    });

    const meshIndex = meshes.length;
    meshes.push({
      name: `${part.name}_mesh`,
      primitives: [
        {
          attributes: {
            POSITION: posAcc,
            NORMAL: normAcc
          },
          indices: idxAcc,
          material: part.material
        }
      ]
    });

    const node = {
      name: part.name,
      mesh: meshIndex,
      translation: part.pos
    };
    if (part.rot) {
      node.rotation = eulerXYZToQuat(part.rot[0], part.rot[1], part.rot[2]);
    }
    nodes.push(node);
  }

  const rootIndex = nodes.length;
  nodes.push({
    name: 'root',
    children: nodes.map((_, i) => i)
  });

  const binBuffer = Buffer.concat(chunks);
  const gltf = {
    asset: { version: '2.0', generator: 'custom-robo-arena-model-gen' },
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
  header.writeUInt32LE(0x46546c67, 0); // "glTF"
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4); // "JSON"

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binOut.length, 0);
  binHeader.writeUInt32LE(0x004e4942, 4); // "BIN\0"

  return Buffer.concat([header, jsonHeader, jsonBuf, binHeader, binOut]);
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

function pbr(name, rgba, metallic = 0.35, roughness = 0.45, emissive = null) {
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

// 1. Shining Fighter (Ray-01 inspired: crisp blue/white/gold + cyan visor + wing pack)
const shiningGlb = buildGLB(
  [
    pbr('armor_primary', [0.16, 0.46, 0.92, 1], 0.45, 0.35),
    pbr('armor_white', [0.92, 0.95, 0.98, 1], 0.2, 0.4),
    pbr('frame_dark', [0.15, 0.18, 0.24, 1], 0.55, 0.5),
    pbr('visor_glow', [0.2, 0.92, 1.0, 1], 0.1, 0.2, [0.15, 0.78, 0.95]),
    pbr('accent_gold', [0.95, 0.76, 0.22, 1], 0.65, 0.3)
  ],
  [
    { name: 'leg_l', size: [0.26, 0.52, 0.3], pos: [-0.21, 0.28, 0], material: 1, topScaleX: 0.85, topScaleZ: 0.85 },
    { name: 'foot_l', size: [0.28, 0.14, 0.42], pos: [-0.21, 0.07, 0.06], material: 0 },
    { name: 'leg_r', size: [0.26, 0.52, 0.3], pos: [0.21, 0.28, 0], material: 1, topScaleX: 0.85, topScaleZ: 0.85 },
    { name: 'foot_r', size: [0.28, 0.14, 0.42], pos: [0.21, 0.07, 0.06], material: 0 },
    { name: 'pelvis', size: [0.56, 0.18, 0.34], pos: [0, 0.58, 0], material: 2 },
    { name: 'torso', size: [0.68, 0.52, 0.44], pos: [0, 0.92, 0], material: 0, topScaleX: 1.12, topScaleZ: 1.05 },
    { name: 'chest_plate', size: [0.44, 0.28, 0.12], pos: [0, 0.95, 0.23], material: 1, topScaleX: 0.9 },
    { name: 'chest_core', size: [0.16, 0.14, 0.08], pos: [0, 0.95, 0.29], material: 3 },
    { name: 'head', size: [0.36, 0.32, 0.36], pos: [0, 1.35, 0.02], material: 1, topScaleX: 0.88, topScaleZ: 0.9 },
    { name: 'visor', size: [0.32, 0.11, 0.08], pos: [0, 1.36, 0.19], material: 3 },
    { name: 'crest', size: [0.08, 0.22, 0.34], pos: [0, 1.56, -0.02], material: 4, rot: [-0.2, 0, 0] },
    { name: 'shoulder_l', size: [0.3, 0.26, 0.34], pos: [-0.52, 1.08, 0], material: 0, rot: [0, 0, 0.18] },
    { name: 'shoulder_r', size: [0.3, 0.26, 0.34], pos: [0.52, 1.08, 0], material: 0, rot: [0, 0, -0.18] },
    { name: 'arm_l', size: [0.22, 0.46, 0.24], pos: [-0.54, 0.78, 0.08], material: 1, rot: [0.25, 0, 0] },
    { name: 'arm_r', size: [0.22, 0.46, 0.36], pos: [0.54, 0.8, 0.18], material: 2, rot: [0.4, 0, 0] },
    { name: 'gun_barrel', size: [0.16, 0.16, 0.56], pos: [0.54, 0.82, 0.48], material: 0 },
    { name: 'backpack', size: [0.46, 0.38, 0.22], pos: [0, 0.95, -0.32], material: 2 },
    { name: 'wing_l', size: [0.56, 0.14, 0.18], pos: [-0.46, 1.1, -0.38], material: 0, rot: [0.15, -0.32, 0.42] },
    { name: 'wing_r', size: [0.56, 0.14, 0.18], pos: [0.46, 1.1, -0.38], material: 0, rot: [0.15, 0.32, -0.42] }
  ]
);

// 2. Little Raider (agile emerald/white compact frame + twin antennas + light boosters)
const raiderGlb = buildGLB(
  [
    pbr('armor_emerald', [0.12, 0.78, 0.48, 1], 0.38, 0.36),
    pbr('armor_white', [0.95, 0.96, 0.94, 1], 0.18, 0.42),
    pbr('frame_dark', [0.16, 0.2, 0.22, 1], 0.5, 0.5),
    pbr('visor_amber', [1.0, 0.82, 0.18, 1], 0.1, 0.2, [0.95, 0.7, 0.12]),
    pbr('accent_orange', [0.98, 0.45, 0.16, 1], 0.4, 0.35)
  ],
  [
    { name: 'leg_l', size: [0.22, 0.46, 0.24], pos: [-0.18, 0.25, 0], material: 1, topScaleX: 0.82 },
    { name: 'foot_l', size: [0.24, 0.12, 0.36], pos: [-0.18, 0.06, 0.05], material: 0 },
    { name: 'leg_r', size: [0.22, 0.46, 0.24], pos: [0.18, 0.25, 0], material: 1, topScaleX: 0.82 },
    { name: 'foot_r', size: [0.24, 0.12, 0.36], pos: [0.18, 0.06, 0.05], material: 0 },
    { name: 'pelvis', size: [0.46, 0.16, 0.28], pos: [0, 0.52, 0], material: 2 },
    { name: 'torso', size: [0.56, 0.44, 0.38], pos: [0, 0.8, 0], material: 0, topScaleX: 1.06 },
    { name: 'chest_plate', size: [0.36, 0.24, 0.1], pos: [0, 0.82, 0.2], material: 1 },
    { name: 'head', size: [0.34, 0.3, 0.34], pos: [0, 1.18, 0.02], material: 1, topScaleX: 0.92 },
    { name: 'visor', size: [0.3, 0.12, 0.08], pos: [0, 1.18, 0.18], material: 3 },
    { name: 'ear_l', size: [0.08, 0.28, 0.12], pos: [-0.16, 1.42, -0.02], material: 0, rot: [-0.25, 0, 0.2] },
    { name: 'ear_r', size: [0.08, 0.28, 0.12], pos: [0.16, 1.42, -0.02], material: 0, rot: [-0.25, 0, -0.2] },
    { name: 'shoulder_l', size: [0.24, 0.22, 0.26], pos: [-0.42, 0.94, 0], material: 4 },
    { name: 'shoulder_r', size: [0.24, 0.22, 0.26], pos: [0.42, 0.94, 0], material: 4 },
    { name: 'arm_l', size: [0.18, 0.4, 0.2], pos: [-0.44, 0.68, 0.06], material: 1, rot: [0.25, 0, 0] },
    { name: 'arm_r', size: [0.18, 0.4, 0.3], pos: [0.44, 0.7, 0.16], material: 2, rot: [0.35, 0, 0] },
    { name: 'gun_barrel', size: [0.14, 0.14, 0.5], pos: [0.44, 0.72, 0.44], material: 0 },
    { name: 'backpack', size: [0.38, 0.3, 0.2], pos: [0, 0.84, -0.28], material: 2 },
    { name: 'thruster_l', size: [0.14, 0.26, 0.16], pos: [-0.24, 0.86, -0.34], material: 4, rot: [0.3, 0, 0.15] },
    { name: 'thruster_r', size: [0.14, 0.26, 0.16], pos: [0.24, 0.86, -0.34], material: 4, rot: [0.3, 0, -0.15] }
  ]
);

// 3. Strike Vanisher (stealth crimson/obsidian sharp angular chassis + dorsal blades)
const vanisherGlb = buildGLB(
  [
    pbr('armor_obsidian', [0.16, 0.14, 0.22, 1], 0.58, 0.32),
    pbr('armor_crimson', [0.88, 0.18, 0.34, 1], 0.45, 0.34),
    pbr('frame_steel', [0.32, 0.34, 0.42, 1], 0.6, 0.4),
    pbr('visor_magenta', [1.0, 0.22, 0.55, 1], 0.1, 0.2, [0.95, 0.15, 0.48])
  ],
  [
    { name: 'leg_l', size: [0.24, 0.54, 0.28], pos: [-0.2, 0.29, 0], material: 0, topScaleX: 0.78, topScaleZ: 0.82 },
    { name: 'foot_l', size: [0.24, 0.12, 0.44], pos: [-0.2, 0.06, 0.08], material: 1 },
    { name: 'leg_r', size: [0.24, 0.54, 0.28], pos: [0.2, 0.29, 0], material: 0, topScaleX: 0.78, topScaleZ: 0.82 },
    { name: 'foot_r', size: [0.24, 0.12, 0.44], pos: [0.2, 0.06, 0.08], material: 1 },
    { name: 'pelvis', size: [0.5, 0.18, 0.3], pos: [0, 0.6, 0], material: 2 },
    { name: 'torso', size: [0.64, 0.52, 0.4], pos: [0, 0.94, 0], material: 0, topScaleX: 1.2, topScaleZ: 0.95 },
    { name: 'chest_plate', size: [0.42, 0.26, 0.12], pos: [0, 0.96, 0.22], material: 1, topScaleX: 0.8 },
    { name: 'head', size: [0.32, 0.3, 0.38], pos: [0, 1.36, 0.03], material: 0, topScaleX: 0.76, topScaleZ: 0.82 },
    { name: 'visor', size: [0.28, 0.08, 0.1], pos: [0, 1.36, 0.2], material: 3 },
    { name: 'horn', size: [0.06, 0.24, 0.26], pos: [0, 1.54, 0.04], material: 1, rot: [0.35, 0, 0] },
    { name: 'shoulder_l', size: [0.34, 0.2, 0.34], pos: [-0.52, 1.12, 0], material: 1, rot: [0, 0, 0.34] },
    { name: 'shoulder_r', size: [0.34, 0.2, 0.34], pos: [0.52, 1.12, 0], material: 1, rot: [0, 0, -0.34] },
    { name: 'arm_l', size: [0.2, 0.46, 0.22], pos: [-0.52, 0.8, 0.08], material: 0, rot: [0.28, 0, 0] },
    { name: 'arm_r', size: [0.2, 0.46, 0.34], pos: [0.52, 0.82, 0.18], material: 2, rot: [0.42, 0, 0] },
    { name: 'gun_barrel', size: [0.14, 0.16, 0.62], pos: [0.52, 0.84, 0.52], material: 1 },
    { name: 'backpack', size: [0.42, 0.36, 0.22], pos: [0, 0.96, -0.3], material: 0 },
    { name: 'blade_l', size: [0.12, 0.68, 0.2], pos: [-0.36, 1.18, -0.38], material: 1, rot: [-0.38, -0.2, 0.32] },
    { name: 'blade_r', size: [0.12, 0.68, 0.2], pos: [0.36, 1.18, -0.38], material: 1, rot: [-0.38, 0.2, -0.32] }
  ]
);

// 4. Arena Obstacle Block (beveled Holosseum tactical cover block, unit 1x1x1 scaled in arena)
const blockGlb = buildGLB(
  [
    pbr('block_body', [0.22, 0.28, 0.38, 1], 0.35, 0.55),
    pbr('block_trim', [0.28, 0.78, 0.94, 1], 0.2, 0.3, [0.08, 0.32, 0.45]),
    pbr('block_cap', [0.32, 0.4, 0.52, 1], 0.4, 0.45)
  ],
  [
    { name: 'base', size: [1.0, 0.76, 1.0], pos: [0, 0.38, 0], material: 0, topScaleX: 0.96, topScaleZ: 0.96 },
    { name: 'trim', size: [0.98, 0.08, 0.98], pos: [0, 0.8, 0], material: 1 },
    { name: 'cap', size: [0.92, 0.16, 0.92], pos: [0, 0.92, 0], material: 2, topScaleX: 0.88, topScaleZ: 0.88 }
  ]
);

const files = [
  ['body-shining.glb', shiningGlb],
  ['body-raider.glb', raiderGlb],
  ['body-vanisher.glb', vanisherGlb],
  ['arena-block.glb', blockGlb]
];

for (const [filename, data] of files) {
  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, data);
  console.log(`Generated ${filename} (${data.length} bytes)`);
}
