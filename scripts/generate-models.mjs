import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/models');
fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Creates a unit-centered or tapered box geometry with flat normals and UVs.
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

  const b0 = [-hx, -hy, -hz];
  const b1 = [hx, -hy, -hz];
  const b2 = [hx, -hy, hz];
  const b3 = [-hx, -hy, hz];
  const t0 = [-tx, hy, -tz];
  const t1 = [tx, hy, -tz];
  const t2 = [tx, hy, tz];
  const t3 = [-tx, hy, tz];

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
  const uvs = [];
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
    const faceUVs = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ];
    const verts = [v0, v1, v2, v3];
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

function pbr(name, rgba, metallic = 0.38, roughness = 0.4, emissive = null) {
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
 * Standardized 5-slot material palette so runtime paint repainting works cleanly across all models:
 * 0: armor_primary
 * 1: armor_secondary
 * 2: frame_dark
 * 3: visor_glow
 * 4: accent_trim
 */
function makeStandardMaterials(spec) {
  return [
    pbr('armor_primary', spec.primary, spec.primaryMetal ?? 0.48, spec.primaryRough ?? 0.34),
    pbr('armor_secondary', spec.secondary, spec.secondaryMetal ?? 0.25, spec.secondaryRough ?? 0.38),
    pbr('frame_dark', spec.frame, 0.58, 0.48),
    pbr('visor_glow', spec.visor, 0.1, 0.18, spec.visorEmissive),
    pbr('accent_trim', spec.accent, 0.65, 0.3, spec.accentEmissive ?? null)
  ];
}

const MAT = {
  PRIMARY: 0,
  SECONDARY: 1,
  FRAME: 2,
  VISOR: 3,
  ACCENT: 4
};

/**
 * Builds a valid glTF 2.0 binary (.glb) buffer from a hierarchical tree of nodes.
 * Each node spec:
 * {
 *   name: string,
 *   pos?: [x,y,z],
 *   rot?: [rx,ry,rz],
 *   scale?: [sx,sy,sz],
 *   box?: { size: [w,h,d], material: number, topScaleX?: number, topScaleZ?: number },
 *   children?: NodeSpec[]
 * }
 */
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

  function createBoxMesh(name, box) {
    const geom = makeBoxGeometry(
      box.size[0],
      box.size[1],
      box.size[2],
      box.topScaleX ?? 1,
      box.topScaleZ ?? 1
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
          material: box.material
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
    if (spec.box) {
      node.mesh = createBoxMesh(spec.name, spec.box);
    }
    if (spec.children && spec.children.length > 0) {
      node.children = spec.children.map((child) => addNode(child));
    }
    return nodeIndex;
  }

  const rootIndex = addNode(rootNodeSpec);
  const binBuffer = Buffer.concat(chunks);

  const gltf = {
    asset: { version: '2.0', generator: 'custom-robo-arena-model-gen-v2' },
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
    box: {
      size,
      material,
      topScaleX: extra.topScaleX ?? 1,
      topScaleZ: extra.topScaleZ ?? 1
    },
    children: extra.children
  };
}

/**
 * Helper to build a fully articulated mecha body with standardized joint hierarchy:
 * root -> pelvis -> { torso -> { head(visor), arm_l, arm_r(gun_mount), backpack(wing_l, wing_r, thruster_glow) }, leg_l(leg_mount_l), leg_r(leg_mount_r) }
 */
function buildArticulatedBody(cfg) {
  const materials = makeStandardMaterials(cfg.palette);
  const hipX = cfg.hipX;
  const pelvisY = cfg.pelvisY;
  const thighLen = cfg.thighLen;
  const legMountScale = cfg.legMountScale ?? [1, 1, 1];
  const shoulderX = cfg.shoulderX;
  const shoulderY = cfg.shoulderY;

  const root = {
    name: 'root',
    children: [
      {
        name: 'pelvis',
        pos: [0, pelvisY, 0],
        children: [
          boxPart('pelvis_core', cfg.pelvisSize, [0, 0, 0], MAT.FRAME),
          boxPart('pelvis_skirt', [cfg.pelvisSize[0] * 0.88, cfg.pelvisSize[1] * 0.72, cfg.pelvisSize[2] * 1.12], [0, -0.02, 0.02], MAT.SECONDARY),
          {
            name: 'torso',
            pos: [0, cfg.waistOffsetY, 0],
            children: [
              boxPart('torso_core', cfg.torsoSize, [0, cfg.torsoSize[1] * 0.5, 0], MAT.PRIMARY, {
                topScaleX: cfg.torsoTopScaleX ?? 1.12,
                topScaleZ: cfg.torsoTopScaleZ ?? 1.04
              }),
              boxPart('chest_plate', cfg.chestSize, [0, cfg.torsoSize[1] * 0.56, cfg.torsoSize[2] * 0.52], MAT.SECONDARY, {
                topScaleX: 0.88
              }),
              boxPart('chest_core', cfg.coreSize, [0, cfg.torsoSize[1] * 0.56, cfg.torsoSize[2] * 0.52 + cfg.chestSize[2] * 0.5], MAT.VISOR),
              ...(cfg.extraTorso ?? []),
              {
                name: 'head',
                pos: [0, cfg.torsoSize[1] + 0.04, 0.02],
                children: [
                  boxPart('neck', [0.16, 0.1, 0.16], [0, 0.02, 0], MAT.FRAME),
                  boxPart('head_shell', cfg.headSize, [0, cfg.headSize[1] * 0.5 + 0.05, 0], cfg.headMat ?? MAT.SECONDARY, {
                    topScaleX: cfg.headTopScaleX ?? 0.86,
                    topScaleZ: cfg.headTopScaleZ ?? 0.9
                  }),
                  boxPart('visor', cfg.visorSize, [0, cfg.headSize[1] * 0.52 + 0.05, cfg.headSize[2] * 0.48], MAT.VISOR),
                  ...(cfg.headFeatures ?? [])
                ]
              },
              {
                name: 'arm_l',
                pos: [-shoulderX, shoulderY, 0],
                children: [
                  boxPart('shoulder_l', cfg.shoulderSize, [-0.04, 0.02, 0], cfg.shoulderMat ?? MAT.PRIMARY, {
                    rot: [0, 0, cfg.shoulderTilt ?? 0.2]
                  }),
                  boxPart('upper_arm_l', cfg.upperArmSize, [-0.05, -0.18, 0.02], MAT.FRAME),
                  boxPart('forearm_l', cfg.forearmSize, [-0.05, -0.34, 0.14], MAT.SECONDARY, {
                    rot: [0.45, 0, 0]
                  }),
                  boxPart('hand_l', [0.14, 0.12, 0.16], [-0.05, -0.4, 0.28], MAT.FRAME)
                ]
              },
              {
                name: 'arm_r',
                pos: [shoulderX, shoulderY, 0],
                children: [
                  boxPart('shoulder_r', cfg.shoulderSize, [0.04, 0.02, 0], cfg.shoulderMat ?? MAT.PRIMARY, {
                    rot: [0, 0, -(cfg.shoulderTilt ?? 0.2)]
                  }),
                  boxPart('upper_arm_r', cfg.upperArmSize, [0.05, -0.18, 0.04], MAT.FRAME),
                  boxPart('forearm_r', cfg.forearmSize, [0.05, -0.3, 0.18], MAT.FRAME, {
                    rot: [0.65, 0, 0]
                  }),
                  {
                    name: 'gun_mount',
                    pos: [0.05, -0.3, 0.34]
                  }
                ]
              },
              {
                name: 'backpack',
                pos: [0, cfg.torsoSize[1] * 0.56, -cfg.torsoSize[2] * 0.56],
                children: [
                  boxPart('backpack_core', cfg.backpackSize, [0, 0, -cfg.backpackSize[2] * 0.38], MAT.FRAME),
                  {
                    name: 'wing_l',
                    pos: [-cfg.backpackSize[0] * 0.45, cfg.wingOffsetY ?? 0.08, -cfg.backpackSize[2] * 0.5],
                    rot: cfg.wingRotL,
                    children: cfg.wingPartsL
                  },
                  {
                    name: 'wing_r',
                    pos: [cfg.backpackSize[0] * 0.45, cfg.wingOffsetY ?? 0.08, -cfg.backpackSize[2] * 0.5],
                    rot: cfg.wingRotR,
                    children: cfg.wingPartsR
                  },
                  {
                    name: 'thruster_glow',
                    pos: [0, -0.06, -cfg.backpackSize[2] * 0.9],
                    children: [
                      boxPart('thruster_nozzle_l', [0.11, 0.11, 0.12], [-cfg.thrusterSpread, 0, 0], MAT.VISOR),
                      boxPart('thruster_nozzle_r', [0.11, 0.11, 0.12], [cfg.thrusterSpread, 0, 0], MAT.VISOR)
                    ]
                  }
                ]
              }
            ]
          },
          {
            name: 'leg_l',
            pos: [-hipX, -0.04, 0],
            children: [
              boxPart('thigh_l', [cfg.thighWidth, thighLen, cfg.thighDepth], [0, -thighLen * 0.5, 0], MAT.SECONDARY, {
                topScaleX: 0.92
              }),
              boxPart('knee_joint_l', [cfg.thighWidth * 0.85, 0.09, cfg.thighDepth * 0.85], [0, -thighLen, 0.02], MAT.FRAME),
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
              boxPart('thigh_r', [cfg.thighWidth, thighLen, cfg.thighDepth], [0, -thighLen * 0.5, 0], MAT.SECONDARY, {
                topScaleX: 0.92
              }),
              boxPart('knee_joint_r', [cfg.thighWidth * 0.85, 0.09, cfg.thighDepth * 0.85], [0, -thighLen, 0.02], MAT.FRAME),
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
// 6 ARTICULATED MECHA BODIES
// ============================================================================

// 1. Shining Fighter (Ray-01 balanced hero: royal blue / white / gold crest / medium wings)
const shiningGlb = buildArticulatedBody({
  palette: {
    primary: [0.16, 0.46, 0.92, 1],
    secondary: [0.92, 0.95, 0.99, 1],
    frame: [0.15, 0.19, 0.26, 1],
    visor: [0.22, 0.92, 1.0, 1],
    visorEmissive: [0.16, 0.78, 0.96],
    accent: [0.96, 0.76, 0.22, 1]
  },
  pelvisY: 0.6,
  pelvisSize: [0.54, 0.16, 0.34],
  waistOffsetY: 0.08,
  torsoSize: [0.66, 0.52, 0.42],
  chestSize: [0.44, 0.26, 0.12],
  coreSize: [0.16, 0.13, 0.08],
  headSize: [0.34, 0.3, 0.34],
  visorSize: [0.3, 0.1, 0.08],
  headFeatures: [
    boxPart('crest_center', [0.08, 0.22, 0.32], [0, 0.42, -0.02], MAT.ACCENT, { rot: [-0.18, 0, 0] }),
    boxPart('v_fin_l', [0.2, 0.06, 0.06], [-0.12, 0.34, 0.14], MAT.ACCENT, { rot: [0, 0, 0.32] }),
    boxPart('v_fin_r', [0.2, 0.06, 0.06], [0.12, 0.34, 0.14], MAT.ACCENT, { rot: [0, 0, -0.32] })
  ],
  shoulderX: 0.46,
  shoulderY: 0.44,
  shoulderSize: [0.28, 0.24, 0.32],
  upperArmSize: [0.18, 0.24, 0.18],
  forearmSize: [0.2, 0.28, 0.2],
  backpackSize: [0.44, 0.34, 0.22],
  thrusterSpread: 0.12,
  wingRotL: [0.14, -0.32, 0.36],
  wingRotR: [0.14, 0.32, -0.36],
  wingPartsL: [
    boxPart('wing_l_main', [0.56, 0.13, 0.14], [-0.28, 0.06, -0.04], MAT.PRIMARY, { topScaleX: 0.78 }),
    boxPart('wing_l_tip', [0.22, 0.08, 0.1], [-0.52, 0.1, -0.04], MAT.ACCENT)
  ],
  wingPartsR: [
    boxPart('wing_r_main', [0.56, 0.13, 0.14], [0.28, 0.06, -0.04], MAT.PRIMARY, { topScaleX: 0.78 }),
    boxPart('wing_r_tip', [0.22, 0.08, 0.1], [0.52, 0.1, -0.04], MAT.ACCENT)
  ],
  hipX: 0.2,
  thighLen: 0.22,
  thighWidth: 0.22,
  thighDepth: 0.25,
  legMountScale: [1.0, 1.0, 1.0]
});

// 2. Little Raider (compact agile emerald / white / amber visor / twin antennas)
const raiderGlb = buildArticulatedBody({
  palette: {
    primary: [0.12, 0.78, 0.48, 1],
    secondary: [0.95, 0.97, 0.95, 1],
    frame: [0.16, 0.21, 0.24, 1],
    visor: [1.0, 0.84, 0.2, 1],
    visorEmissive: [0.95, 0.72, 0.14],
    accent: [0.98, 0.48, 0.16, 1]
  },
  pelvisY: 0.54,
  pelvisSize: [0.44, 0.14, 0.28],
  waistOffsetY: 0.07,
  torsoSize: [0.54, 0.44, 0.36],
  torsoTopScaleX: 1.05,
  chestSize: [0.36, 0.22, 0.1],
  coreSize: [0.14, 0.12, 0.07],
  headSize: [0.32, 0.28, 0.32],
  visorSize: [0.28, 0.11, 0.08],
  headFeatures: [
    boxPart('antenna_l', [0.07, 0.3, 0.1], [-0.14, 0.42, -0.02], MAT.PRIMARY, { rot: [-0.26, 0, 0.24] }),
    boxPart('antenna_r', [0.07, 0.3, 0.1], [0.14, 0.42, -0.02], MAT.PRIMARY, { rot: [-0.26, 0, -0.24] })
  ],
  shoulderX: 0.38,
  shoulderY: 0.36,
  shoulderSize: [0.22, 0.18, 0.24],
  shoulderMat: MAT.ACCENT,
  shoulderTilt: 0.16,
  upperArmSize: [0.15, 0.21, 0.15],
  forearmSize: [0.17, 0.25, 0.17],
  backpackSize: [0.36, 0.28, 0.18],
  thrusterSpread: 0.11,
  wingRotL: [0.22, -0.22, 0.22],
  wingRotR: [0.22, 0.22, -0.22],
  wingPartsL: [
    boxPart('booster_fin_l', [0.28, 0.16, 0.14], [-0.14, 0.04, -0.04], MAT.ACCENT),
    boxPart('mini_vane_l', [0.18, 0.07, 0.08], [-0.3, 0.1, -0.05], MAT.SECONDARY)
  ],
  wingPartsR: [
    boxPart('booster_fin_r', [0.28, 0.16, 0.14], [0.14, 0.04, -0.04], MAT.ACCENT),
    boxPart('mini_vane_r', [0.18, 0.07, 0.08], [0.3, 0.1, -0.05], MAT.SECONDARY)
  ],
  hipX: 0.17,
  thighLen: 0.18,
  thighWidth: 0.19,
  thighDepth: 0.22,
  legMountScale: [0.9, 0.94, 0.9]
});

// 3. Strike Vanisher (stealth crimson & obsidian angular chassis + dorsal blades)
const vanisherGlb = buildArticulatedBody({
  palette: {
    primary: [0.17, 0.15, 0.24, 1],
    secondary: [0.88, 0.18, 0.34, 1],
    frame: [0.28, 0.31, 0.4, 1],
    visor: [1.0, 0.24, 0.56, 1],
    visorEmissive: [0.95, 0.15, 0.48],
    accent: [0.96, 0.28, 0.44, 1]
  },
  pelvisY: 0.6,
  pelvisSize: [0.48, 0.16, 0.3],
  waistOffsetY: 0.08,
  torsoSize: [0.62, 0.52, 0.38],
  torsoTopScaleX: 1.22,
  torsoTopScaleZ: 0.94,
  chestSize: [0.4, 0.24, 0.12],
  coreSize: [0.12, 0.16, 0.08],
  headSize: [0.3, 0.28, 0.36],
  headMat: MAT.PRIMARY,
  headTopScaleX: 0.76,
  visorSize: [0.27, 0.07, 0.1],
  headFeatures: [
    boxPart('blade_horn', [0.06, 0.26, 0.24], [0, 0.42, 0.04], MAT.SECONDARY, { rot: [0.34, 0, 0] })
  ],
  shoulderX: 0.46,
  shoulderY: 0.46,
  shoulderSize: [0.34, 0.18, 0.32],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.36,
  upperArmSize: [0.17, 0.24, 0.17],
  forearmSize: [0.18, 0.28, 0.19],
  backpackSize: [0.4, 0.34, 0.2],
  thrusterSpread: 0.11,
  wingRotL: [-0.36, -0.22, 0.34],
  wingRotR: [-0.36, 0.22, -0.34],
  wingPartsL: [
    boxPart('dorsal_blade_l', [0.12, 0.68, 0.18], [-0.14, 0.28, -0.06], MAT.SECONDARY, { topScaleX: 0.5 }),
    boxPart('dorsal_edge_l', [0.06, 0.52, 0.08], [-0.18, 0.34, -0.12], MAT.ACCENT)
  ],
  wingPartsR: [
    boxPart('dorsal_blade_r', [0.12, 0.68, 0.18], [0.14, 0.28, -0.06], MAT.SECONDARY, { topScaleX: 0.5 }),
    boxPart('dorsal_edge_r', [0.06, 0.52, 0.08], [0.18, 0.34, -0.12], MAT.ACCENT)
  ],
  hipX: 0.19,
  thighLen: 0.22,
  thighWidth: 0.2,
  thighDepth: 0.24,
  legMountScale: [0.96, 1.0, 0.98]
});

// 4. Metal Grappler (heavy tank chassis: wide torso, massive pauldrons, thick front armor)
const grapplerGlb = buildArticulatedBody({
  palette: {
    primary: [0.42, 0.48, 0.58, 1],
    secondary: [0.88, 0.52, 0.14, 1],
    frame: [0.15, 0.17, 0.22, 1],
    visor: [1.0, 0.62, 0.12, 1],
    visorEmissive: [0.98, 0.52, 0.08],
    accent: [0.96, 0.78, 0.24, 1]
  },
  pelvisY: 0.62,
  pelvisSize: [0.68, 0.2, 0.44],
  waistOffsetY: 0.1,
  torsoSize: [0.86, 0.58, 0.54],
  torsoTopScaleX: 1.15,
  torsoTopScaleZ: 1.1,
  chestSize: [0.66, 0.38, 0.18],
  coreSize: [0.22, 0.16, 0.1],
  extraTorso: [
    boxPart('collar_guard', [0.56, 0.14, 0.36], [0, 0.58, 0.04], MAT.SECONDARY),
    boxPart('chest_bumper_l', [0.16, 0.26, 0.14], [-0.34, 0.32, 0.28], MAT.ACCENT),
    boxPart('chest_bumper_r', [0.16, 0.26, 0.14], [0.34, 0.32, 0.28], MAT.ACCENT)
  ],
  headSize: [0.34, 0.26, 0.34],
  headMat: MAT.PRIMARY,
  headTopScaleX: 0.94,
  visorSize: [0.3, 0.09, 0.1],
  headFeatures: [
    boxPart('brow_armor', [0.38, 0.08, 0.38], [0, 0.32, 0.02], MAT.SECONDARY)
  ],
  shoulderX: 0.62,
  shoulderY: 0.48,
  shoulderSize: [0.44, 0.36, 0.46],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.08,
  upperArmSize: [0.25, 0.26, 0.25],
  forearmSize: [0.28, 0.3, 0.28],
  backpackSize: [0.62, 0.46, 0.3],
  thrusterSpread: 0.2,
  wingRotL: [0.12, -0.15, 0.12],
  wingRotR: [0.12, 0.15, -0.12],
  wingPartsL: [
    boxPart('heavy_pod_l', [0.26, 0.34, 0.26], [-0.14, 0.08, -0.06], MAT.PRIMARY),
    boxPart('heavy_vent_l', [0.18, 0.12, 0.08], [-0.14, 0.26, -0.06], MAT.ACCENT)
  ],
  wingPartsR: [
    boxPart('heavy_pod_r', [0.26, 0.34, 0.26], [0.14, 0.08, -0.06], MAT.PRIMARY),
    boxPart('heavy_vent_r', [0.18, 0.12, 0.08], [0.14, 0.26, -0.06], MAT.ACCENT)
  ],
  hipX: 0.26,
  thighLen: 0.22,
  thighWidth: 0.28,
  thighDepth: 0.32,
  legMountScale: [1.14, 1.06, 1.14]
});

// 5. Aerial Beauty (sleek graceful chassis: pearl/violet, long articulated twin wings)
const beautyGlb = buildArticulatedBody({
  palette: {
    primary: [0.66, 0.38, 0.94, 1],
    secondary: [0.96, 0.95, 1.0, 1],
    frame: [0.22, 0.2, 0.32, 1],
    visor: [0.32, 0.96, 0.96, 1],
    visorEmissive: [0.24, 0.85, 0.94],
    accent: [0.98, 0.56, 0.82, 1]
  },
  pelvisY: 0.62,
  pelvisSize: [0.42, 0.15, 0.28],
  waistOffsetY: 0.08,
  torsoSize: [0.52, 0.52, 0.34],
  torsoTopScaleX: 1.14,
  torsoTopScaleZ: 0.92,
  chestSize: [0.36, 0.24, 0.1],
  coreSize: [0.14, 0.16, 0.08],
  headSize: [0.3, 0.3, 0.32],
  headMat: MAT.SECONDARY,
  headTopScaleX: 0.84,
  visorSize: [0.26, 0.09, 0.08],
  headFeatures: [
    boxPart('tiara_crest', [0.24, 0.14, 0.1], [0, 0.38, 0.1], MAT.ACCENT, { topScaleX: 0.55 }),
    boxPart('ribbon_tail', [0.12, 0.24, 0.16], [0, 0.26, -0.22], MAT.PRIMARY, { rot: [-0.4, 0, 0] })
  ],
  shoulderX: 0.38,
  shoulderY: 0.44,
  shoulderSize: [0.22, 0.2, 0.24],
  shoulderMat: MAT.SECONDARY,
  shoulderTilt: 0.26,
  upperArmSize: [0.14, 0.24, 0.14],
  forearmSize: [0.15, 0.26, 0.16],
  backpackSize: [0.34, 0.32, 0.18],
  thrusterSpread: 0.1,
  wingOffsetY: 0.12,
  wingRotL: [0.08, -0.28, 0.26],
  wingRotR: [0.08, 0.28, -0.26],
  wingPartsL: [
    boxPart('aero_wing_l_upper', [0.84, 0.1, 0.12], [-0.42, 0.14, -0.04], MAT.SECONDARY, { topScaleX: 0.72, rot: [0, 0, 0.22] }),
    boxPart('aero_wing_l_lower', [0.64, 0.08, 0.1], [-0.34, -0.08, -0.06], MAT.PRIMARY, { topScaleX: 0.7, rot: [0, 0, -0.18] }),
    boxPart('aero_wing_l_trim', [0.46, 0.05, 0.06], [-0.56, 0.18, -0.02], MAT.ACCENT, { rot: [0, 0, 0.22] })
  ],
  wingPartsR: [
    boxPart('aero_wing_r_upper', [0.84, 0.1, 0.12], [0.42, 0.14, -0.04], MAT.SECONDARY, { topScaleX: 0.72, rot: [0, 0, -0.22] }),
    boxPart('aero_wing_r_lower', [0.64, 0.08, 0.1], [0.34, -0.08, -0.06], MAT.PRIMARY, { topScaleX: 0.7, rot: [0, 0, 0.18] }),
    boxPart('aero_wing_r_trim', [0.46, 0.05, 0.06], [0.56, 0.18, -0.02], MAT.ACCENT, { rot: [0, 0, -0.22] })
  ],
  hipX: 0.17,
  thighLen: 0.24,
  thighWidth: 0.18,
  thighDepth: 0.21,
  legMountScale: [0.88, 1.0, 0.9]
});

// 6. Trick Flyer (angular delta chassis: cyan/slate/lime, vectored fins, wedge head)
const flyerGlb = buildArticulatedBody({
  palette: {
    primary: [0.1, 0.66, 0.86, 1],
    secondary: [0.22, 0.27, 0.36, 1],
    frame: [0.14, 0.18, 0.24, 1],
    visor: [0.54, 1.0, 0.28, 1],
    visorEmissive: [0.42, 0.95, 0.2],
    accent: [0.98, 0.86, 0.18, 1]
  },
  pelvisY: 0.6,
  pelvisSize: [0.5, 0.16, 0.32],
  waistOffsetY: 0.08,
  torsoSize: [0.64, 0.5, 0.42],
  torsoTopScaleX: 1.24,
  torsoTopScaleZ: 0.88,
  chestSize: [0.44, 0.22, 0.14],
  coreSize: [0.22, 0.1, 0.08],
  headSize: [0.32, 0.24, 0.42],
  headMat: MAT.PRIMARY,
  headTopScaleX: 0.64,
  headTopScaleZ: 0.72,
  visorSize: [0.26, 0.08, 0.12],
  headFeatures: [
    boxPart('wedge_fin', [0.06, 0.18, 0.38], [0, 0.34, -0.04], MAT.ACCENT, { rot: [-0.28, 0, 0] })
  ],
  shoulderX: 0.47,
  shoulderY: 0.44,
  shoulderSize: [0.32, 0.2, 0.36],
  shoulderMat: MAT.PRIMARY,
  shoulderTilt: 0.28,
  upperArmSize: [0.17, 0.23, 0.18],
  forearmSize: [0.18, 0.27, 0.2],
  backpackSize: [0.46, 0.34, 0.24],
  thrusterSpread: 0.16,
  wingRotL: [-0.18, -0.42, 0.14],
  wingRotR: [-0.18, 0.42, -0.14],
  wingPartsL: [
    boxPart('delta_wing_l', [0.68, 0.08, 0.34], [-0.34, 0.02, -0.08], MAT.PRIMARY, { topScaleX: 0.65 }),
    boxPart('delta_rudder_l', [0.08, 0.34, 0.24], [-0.56, 0.18, -0.14], MAT.ACCENT, { rot: [-0.2, 0, 0.18] })
  ],
  wingPartsR: [
    boxPart('delta_wing_r', [0.68, 0.08, 0.34], [0.34, 0.02, -0.08], MAT.PRIMARY, { topScaleX: 0.65 }),
    boxPart('delta_rudder_r', [0.08, 0.34, 0.24], [0.56, 0.18, -0.14], MAT.ACCENT, { rot: [-0.2, 0, -0.18] })
  ],
  hipX: 0.2,
  thighLen: 0.22,
  thighWidth: 0.21,
  thighDepth: 0.25,
  legMountScale: [0.96, 1.0, 1.0]
});

// ============================================================================
// 6 ATTACHABLE GUN MODELS (origin at gun_mount, barrel extends along +Z)
// ============================================================================
const NEUTRAL_PART_PALETTE = {
  primary: [0.22, 0.56, 0.94, 1],
  secondary: [0.88, 0.92, 0.96, 1],
  frame: [0.16, 0.2, 0.26, 1],
  visor: [0.24, 0.92, 1.0, 1],
  visorEmissive: [0.18, 0.78, 0.96],
  accent: [0.96, 0.76, 0.22, 1]
};

function buildPartGLB(rootName, children) {
  return buildHierarchicalGLB(makeStandardMaterials(NEUTRAL_PART_PALETTE), {
    name: rootName,
    children
  });
}

// 1. Basic Gun (balanced carbine)
const gunBasicGlb = buildPartGLB('gun_basic', [
  boxPart('receiver', [0.15, 0.18, 0.34], [0, 0.02, 0.12], MAT.FRAME),
  boxPart('shroud', [0.17, 0.14, 0.32], [0, 0.04, 0.24], MAT.PRIMARY),
  boxPart('barrel', [0.09, 0.09, 0.36], [0, 0.03, 0.48], MAT.SECONDARY),
  boxPart('muzzle_tip', [0.11, 0.11, 0.07], [0, 0.03, 0.66], MAT.VISOR)
]);

// 2. Gatling Gun (multi-barrel rotary cannon + drum)
const gunGatlingGlb = buildPartGLB('gun_gatling', [
  boxPart('housing', [0.22, 0.22, 0.3], [0, 0.02, 0.12], MAT.FRAME),
  boxPart('drum', [0.26, 0.18, 0.2], [0, -0.14, 0.14], MAT.ACCENT),
  boxPart('barrel_top', [0.06, 0.06, 0.5], [0, 0.09, 0.46], MAT.SECONDARY),
  boxPart('barrel_bl', [0.06, 0.06, 0.5], [-0.07, -0.02, 0.46], MAT.SECONDARY),
  boxPart('barrel_br', [0.06, 0.06, 0.5], [0.07, -0.02, 0.46], MAT.SECONDARY),
  boxPart('clamp_ring', [0.2, 0.2, 0.08], [0, 0.03, 0.62], MAT.PRIMARY)
]);

// 3. Sniper Gun (long railgun + optical scope)
const gunSniperGlb = buildPartGLB('gun_sniper', [
  boxPart('body', [0.14, 0.18, 0.44], [0, 0.02, 0.16], MAT.PRIMARY),
  boxPart('long_rail', [0.08, 0.08, 0.78], [0, 0.04, 0.68], MAT.FRAME),
  boxPart('rail_glow', [0.05, 0.04, 0.62], [0, 0.09, 0.64], MAT.VISOR),
  boxPart('scope_mount', [0.08, 0.1, 0.26], [0, 0.16, 0.24], MAT.ACCENT),
  boxPart('scope_lens', [0.09, 0.09, 0.06], [0, 0.16, 0.38], MAT.VISOR)
]);

// 4. Spread Gun (wide 3-way scatter muzzle)
const gunSpreadGlb = buildPartGLB('gun_spread', [
  boxPart('receiver', [0.22, 0.18, 0.32], [0, 0.02, 0.12], MAT.FRAME),
  boxPart('wide_shroud', [0.38, 0.15, 0.28], [0, 0.03, 0.34], MAT.PRIMARY, { topScaleX: 1.12 }),
  boxPart('muzzle_c', [0.09, 0.09, 0.16], [0, 0.03, 0.52], MAT.VISOR),
  boxPart('muzzle_l', [0.09, 0.09, 0.15], [-0.14, 0.03, 0.5], MAT.ACCENT, { rot: [0, -0.18, 0] }),
  boxPart('muzzle_r', [0.09, 0.09, 0.15], [0.14, 0.03, 0.5], MAT.ACCENT, { rot: [0, 0.18, 0] })
]);

// 5. Flame / Dragon Gun (short thick thermal cannon)
const gunFlameGlb = buildPartGLB('gun_flame', [
  boxPart('core_tank', [0.24, 0.24, 0.34], [0, 0.02, 0.14], MAT.PRIMARY),
  boxPart('jaw_upper', [0.22, 0.09, 0.28], [0, 0.12, 0.36], MAT.ACCENT, { rot: [-0.14, 0, 0] }),
  boxPart('jaw_lower', [0.22, 0.09, 0.26], [0, -0.08, 0.34], MAT.ACCENT, { rot: [0.14, 0, 0] }),
  boxPart('nozzle_core', [0.14, 0.14, 0.18], [0, 0.02, 0.42], MAT.VISOR),
  boxPart('fuel_can', [0.14, 0.16, 0.22], [0, -0.14, 0.12], MAT.FRAME)
]);

// 6. Wave / Pulse Gun (twin tuning-fork emitter)
const gunWaveGlb = buildPartGLB('gun_wave', [
  boxPart('base', [0.18, 0.18, 0.28], [0, 0.02, 0.1], MAT.FRAME),
  boxPart('fork_bridge', [0.3, 0.12, 0.14], [0, 0.02, 0.28], MAT.PRIMARY),
  boxPart('prong_l', [0.07, 0.12, 0.42], [-0.12, 0.02, 0.5], MAT.SECONDARY),
  boxPart('prong_r', [0.07, 0.12, 0.42], [0.12, 0.02, 0.5], MAT.SECONDARY),
  boxPart('emitter_orb', [0.14, 0.14, 0.18], [0, 0.02, 0.44], MAT.VISOR)
]);

// ============================================================================
// 6 ATTACHABLE LEG MODULES (origin at knee/leg_mount at y=0, foot rests at y=-0.34)
// ============================================================================

// 1. Standard Legs (balanced greave + classic foot)
const legsStandardGlb = buildPartGLB('legs_standard', [
  boxPart('shin', [0.22, 0.24, 0.24], [0, -0.12, 0], MAT.SECONDARY, { topScaleX: 0.9, topScaleZ: 0.9 }),
  boxPart('knee_guard', [0.16, 0.1, 0.1], [0, -0.04, 0.12], MAT.PRIMARY),
  boxPart('foot', [0.25, 0.11, 0.4], [0, -0.285, 0.06], MAT.PRIMARY)
]);

// 2. High Jump Legs (vertical spring pistons + elevated jump heel)
const legsHighJumpGlb = buildPartGLB('legs_highjump', [
  boxPart('shin', [0.2, 0.24, 0.22], [0, -0.12, 0.02], MAT.SECONDARY),
  boxPart('piston_back', [0.12, 0.26, 0.12], [0, -0.12, -0.14], MAT.ACCENT),
  boxPart('piston_glow', [0.08, 0.18, 0.08], [0, -0.14, -0.18], MAT.VISOR),
  boxPart('spring_foot', [0.24, 0.1, 0.42], [0, -0.29, 0.08], MAT.PRIMARY),
  boxPart('heel_spur', [0.14, 0.1, 0.14], [0, -0.27, -0.14], MAT.FRAME)
]);

// 3. Formula Legs (aerodynamic fairing + rear speed wheels)
const legsFormulaGlb = buildPartGLB('legs_formula', [
  boxPart('aero_shin', [0.21, 0.24, 0.28], [0, -0.12, 0.03], MAT.PRIMARY, { topScaleX: 0.85 }),
  boxPart('wheel_hub', [0.26, 0.14, 0.14], [0, -0.27, -0.14], MAT.FRAME),
  boxPart('wheel_rim', [0.28, 0.08, 0.08], [0, -0.27, -0.14], MAT.VISOR),
  boxPart('skate_foot', [0.22, 0.09, 0.44], [0, -0.295, 0.09], MAT.SECONDARY, { topScaleX: 0.8 })
]);

// 4. Feather Legs (slender tapered shins + ankle hover winglets)
const legsFeatherGlb = buildPartGLB('legs_feather', [
  boxPart('slim_shin', [0.17, 0.25, 0.19], [0, -0.125, 0], MAT.SECONDARY, { topScaleX: 0.88 }),
  boxPart('fin_l', [0.14, 0.06, 0.24], [-0.14, -0.16, -0.06], MAT.VISOR, { rot: [0.22, -0.2, 0.35] }),
  boxPart('fin_r', [0.14, 0.06, 0.24], [0.14, -0.16, -0.06], MAT.VISOR, { rot: [0.22, 0.2, -0.35] }),
  boxPart('slim_foot', [0.19, 0.09, 0.36], [0, -0.295, 0.05], MAT.PRIMARY)
]);

// 5. Stabilizer Legs (heavy armored shin shields + wide fortified base)
const legsStabilizerGlb = buildPartGLB('legs_stabilizer', [
  boxPart('heavy_shin', [0.3, 0.24, 0.3], [0, -0.12, 0.02], MAT.PRIMARY, { topScaleX: 0.86 }),
  boxPart('front_shield', [0.26, 0.22, 0.1], [0, -0.11, 0.16], MAT.ACCENT),
  boxPart('wide_foot', [0.36, 0.12, 0.48], [0, -0.28, 0.05], MAT.FRAME),
  boxPart('anchor_claws', [0.38, 0.07, 0.16], [0, -0.305, 0.22], MAT.SECONDARY)
]);

// 6. Booster Legs (oversized twin calf thruster pods)
const legsBoosterGlb = buildPartGLB('legs_booster', [
  boxPart('shin', [0.22, 0.24, 0.24], [0, -0.12, 0.02], MAT.SECONDARY),
  boxPart('calf_pod', [0.26, 0.22, 0.22], [0, -0.12, -0.16], MAT.PRIMARY, { rot: [0.24, 0, 0] }),
  boxPart('calf_nozzle', [0.18, 0.1, 0.12], [0, -0.21, -0.24], MAT.VISOR, { rot: [0.24, 0, 0] }),
  boxPart('booster_foot', [0.26, 0.1, 0.42], [0, -0.29, 0.06], MAT.FRAME)
]);

// ============================================================================
// ARENA OBSTACLE BLOCK
// ============================================================================
const blockGlb = buildHierarchicalGLB(
  [
    pbr('block_body', [0.24, 0.32, 0.44, 1], 0.4, 0.48),
    pbr('block_trim', [0.28, 0.82, 0.98, 1], 0.2, 0.25, [0.12, 0.48, 0.62]),
    pbr('block_cap', [0.34, 0.44, 0.56, 1], 0.45, 0.42)
  ],
  {
    name: 'root',
    children: [
      boxPart('base', [1.0, 0.76, 1.0], [0, 0.38, 0], 0, { topScaleX: 0.96, topScaleZ: 0.96 }),
      boxPart('trim', [0.98, 0.08, 0.98], [0, 0.8, 0], 1),
      boxPart('cap', [0.92, 0.16, 0.92], [0, 0.92, 0], 2, { topScaleX: 0.88, topScaleZ: 0.88 })
    ]
  }
);

const files = [
  // 6 Bodies
  ['body-shining.glb', shiningGlb],
  ['body-raider.glb', raiderGlb],
  ['body-vanisher.glb', vanisherGlb],
  ['body-grappler.glb', grapplerGlb],
  ['body-beauty.glb', beautyGlb],
  ['body-flyer.glb', flyerGlb],
  // 6 Guns
  ['gun-basic.glb', gunBasicGlb],
  ['gun-gatling.glb', gunGatlingGlb],
  ['gun-sniper.glb', gunSniperGlb],
  ['gun-spread.glb', gunSpreadGlb],
  ['gun-flame.glb', gunFlameGlb],
  ['gun-wave.glb', gunWaveGlb],
  // 6 Legs
  ['legs-standard.glb', legsStandardGlb],
  ['legs-highjump.glb', legsHighJumpGlb],
  ['legs-formula.glb', legsFormulaGlb],
  ['legs-feather.glb', legsFeatherGlb],
  ['legs-stabilizer.glb', legsStabilizerGlb],
  ['legs-booster.glb', legsBoosterGlb],
  // Arena block
  ['arena-block.glb', blockGlb]
];

for (const [filename, data] of files) {
  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, data);
  console.log(`Generated ${filename} (${data.length} bytes)`);
}
