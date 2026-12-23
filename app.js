(() => {
  'use strict';

  const CONCEPTS = {
    terrarium: {
      id: 'terrarium',
      shortName: 'Living Glass Terrarium',
      title: 'Living Glass Terrarium & Ship-in-a-Bottle Biosphere',
      lead: 'A sealed miniature ecosystem inside hand-blown refractive glass — with custom-modeled creatures, procedural IK locomotion, swirling mist, and sunlit caustics reconstructed from half-res in real time.',
      hint: 'Click or tap the glass to ripple the vessel and attract the creatures · Slide the center bar to compare raw vs. FSR output',
      leftBadge: 'RAW 0.5x REFRACTION + MIST',
      rightBadge: 'TEMPORAL + FSR RCAS GLASS',
      moment: 'You hand someone your phone and they see an impossible miniature world trapped inside a tilted glass vessel or ship-in-a-bottle. Sunlight bends through condensation on the curved glass, a tiny custom-modeled salamander climbs over wet moss with real foot placement, miniature koi ripple a sunlit pool, and tapping the glass makes every creature look up and react.',
      mastery: 'Unites artistic worldbuilding, custom 3D creature modeling & procedural inverse kinematics, physically-based glass refraction/dispersion, subsurface leaf lighting, and closed-loop micro-climate physics — all running effortlessly in a mobile browser.',
      hook: 'Miniature sealed world in refractive glass with reactive custom creatures',
      domains: '3D creature craft, procedural IK, optics & caustics, closed-loop ecology',
      tech: 'PBR glass refraction, GPU skeletal/IK compute, volumetric mist, FSR RCAS',
      feasibility: 'High (bounded volume makes culling & LOD clean)',
      budgets: {
        laptop: {
          scaleText: '0.67x -> 1.0x',
          fpsTarget: 120,
          passes: [
            { name: 'Creature AI, IK & Micro-Climate Compute', ms: 1.1, color: '#e8a848' },
            { name: 'Half-Res Volumetric Mist & Caustics', ms: 1.9, color: '#5aa9e6' },
            { name: 'PBR Foliage, Creatures & Glass Refraction', ms: 2.3, color: '#49c5b1' },
            { name: 'Temporal Accumulation + FSR RCAS', ms: 1.0, color: '#d9785f' }
          ],
          scaling: [
            ['Internal shading scale', '67% -> 100% dynamic'],
            ['Active foliage blades', '48,000 instanced GPU strands'],
            ['Refraction & mist steps', '48 volumetric steps + dispersion'],
            ['Creature IK & physics', 'Full spine + 6-limb terrain IK']
          ]
        },
        phone: {
          scaleText: '0.50x -> 1.0x',
          fpsTarget: 60,
          passes: [
            { name: 'Creature AI, IK & Micro-Climate Compute', ms: 1.7, color: '#e8a848' },
            { name: 'Half-Res Volumetric Mist & Caustics', ms: 3.6, color: '#5aa9e6' },
            { name: 'PBR Foliage, Creatures & Glass Refraction', ms: 4.5, color: '#49c5b1' },
            { name: 'Temporal Accumulation + FSR RCAS', ms: 1.6, color: '#d9785f' }
          ],
          scaling: [
            ['Internal shading scale', '50% -> 67% dynamic'],
            ['Active foliage blades', '14,000 instanced GPU strands'],
            ['Refraction & mist steps', '20 jittered steps + temporal denoise'],
            ['Creature IK & physics', 'Full spine + 4-limb terrain IK']
          ]
        }
      }
    },

    blackhole: {
      id: 'blackhole',
      shortName: 'Relativistic Black Hole',
      title: 'Interactive Relativistic Black Hole & Accretion Fluid',
      lead: 'Kerr-metric gravitational lensing wrapped around a live GPU plasma simulation, reconstructed from half resolution in real time.',
      hint: 'Drag across the disk to stir plasma into the event horizon · Slide the center bar to compare raw 0.5x vs. upscaled',
      leftBadge: 'RAW 0.5x GEODESIC RAYMARCH',
      rightBadge: 'TEMPORAL + FSR RCAS OUTPUT',
      moment: 'You tilt your phone or drag a finger across the screen: glowing plasma shears into the event horizon, gravitational lensing bends the far side of the disk overhead, and sliding the X-Ray wipe exposes the raw half-res raymarch transforming into crisp cinema optics.',
      mastery: 'Fuses general relativity (geodesic integration & relativistic Doppler beaming), GPU fluid/particle advection, and AAA temporal upscaling in one unmistakable live physics showcase.',
      hook: 'Gravitational lensing & relativistic plasma you can stir with one finger',
      domains: 'General relativity, fluid dynamics, real-time raymarching, signal processing',
      tech: 'Geodesic raymarch, Navier-Stokes compute, motion-vector TAAU + FSR',
      feasibility: 'High (half-res raymarch + temporal reprojection)',
      budgets: {
        laptop: {
          scaleText: '0.67x -> 1.0x',
          fpsTarget: 120,
          passes: [
            { name: 'Accretion Fluid & Particle Compute', ms: 1.2, color: '#e8a848' },
            { name: 'Geodesic Raymarch (0.67x Internal)', ms: 3.1, color: '#5aa9e6' },
            { name: 'Motion Vectors + Temporal Reprojection', ms: 1.1, color: '#49c5b1' },
            { name: 'FSR EASU + RCAS + Bloom', ms: 0.9, color: '#d9785f' }
          ],
          scaling: [
            ['Internal raymarch scale', '67% -> 85% dynamic'],
            ['Geodesic steps / pixel', '64 adaptive RK4 steps'],
            ['Accretion particles', '262,144 GPU advected'],
            ['Upscaler pipeline', 'Halton jitter + TAAU + RCAS']
          ]
        },
        phone: {
          scaleText: '0.50x -> 1.0x',
          fpsTarget: 60,
          passes: [
            { name: 'Accretion Fluid & Particle Compute', ms: 1.9, color: '#e8a848' },
            { name: 'Geodesic Raymarch (0.50x Internal)', ms: 6.4, color: '#5aa9e6' },
            { name: 'Motion Vectors + Temporal Reprojection', ms: 1.8, color: '#49c5b1' },
            { name: 'FSR EASU + RCAS + Bloom', ms: 1.5, color: '#d9785f' }
          ],
          scaling: [
            ['Internal raymarch scale', '50% -> 60% dynamic'],
            ['Geodesic steps / pixel', '36 adaptive RK2 steps + blue noise'],
            ['Accretion particles', '65,536 GPU advected'],
            ['Upscaler pipeline', 'Blue-noise jitter + TAAU + RCAS']
          ]
        }
      }
    },

    gi: {
      id: 'gi',
      shortName: 'Zero-Mesh GI World',
      title: 'Zero-Mesh Real-Time Global Illumination World',
      lead: 'Pure mathematical architecture built from Signed Distance Fields with zero 3D model files — lit instantaneously by Radiance Cascades bounced light.',
      hint: 'Move or drag the glowing light orb through the chambers · Click to cycle light spectrum · Slide bar to inspect cascades',
      leftBadge: 'COARSE RADIANCE PROBES',
      rightBadge: 'MERGED CASCADES + FSR',
      moment: 'You drag a glowing amber orb around a sculptural corridor made purely of equations. Soft colored shadows and bounced neon reflections flood corners with zero latency — and tapping a wall carves a doorway while global illumination recalculates live.',
      mastery: 'Demonstrates frontier graphics research (Radiance Cascades GI + constructive SDF geometry + procedural PBR materials) with a kilobyte-scale download and zero baked lightmaps.',
      hook: 'Carvable math-only architecture with real-time colored bounced lighting',
      domains: 'Signed distance geometry, light transport, Radiance Cascades, procedural art',
      tech: 'SDF raymarching, Radiance Cascades compute, spatial-temporal denoiser',
      feasibility: 'High (cascade hierarchy scales cleanly to mobile)',
      budgets: {
        laptop: {
          scaleText: '0.75x -> 1.0x',
          fpsTarget: 120,
          passes: [
            { name: 'SDF G-Buffer & Normal Evaluation', ms: 1.6, color: '#e8a848' },
            { name: 'Radiance Cascades (6 Angular Levels)', ms: 2.8, color: '#5aa9e6' },
            { name: 'Cascade Merge & Spatial Denoise', ms: 1.2, color: '#49c5b1' },
            { name: 'FSR RCAS + Filmic Tonemap', ms: 0.7, color: '#d9785f' }
          ],
          scaling: [
            ['Cascade hierarchy', '6 levels (4x angular branching)'],
            ['Internal probe scale', '75% primary + full SDF edges'],
            ['External 3D mesh assets', '0 KB (100% analytical SDFs)'],
            ['Interactive sculpting', 'Live CSG boolean union/subtract']
          ]
        },
        phone: {
          scaleText: '0.50x -> 1.0x',
          fpsTarget: 60,
          passes: [
            { name: 'SDF G-Buffer & Normal Evaluation', ms: 3.1, color: '#e8a848' },
            { name: 'Radiance Cascades (4 Angular Levels)', ms: 5.4, color: '#5aa9e6' },
            { name: 'Cascade Merge & Spatial Denoise', ms: 2.1, color: '#49c5b1' },
            { name: 'FSR RCAS + Filmic Tonemap', ms: 1.2, color: '#d9785f' }
          ],
          scaling: [
            ['Cascade hierarchy', '4 levels (bilinear interval merge)'],
            ['Internal probe scale', '50% primary + temporal history'],
            ['External 3D mesh assets', '0 KB (100% analytical SDFs)'],
            ['Interactive sculpting', 'Live CSG boolean union/subtract']
          ]
        }
      }
    },

    mindpalace: {
      id: 'mindpalace',
      shortName: 'Living Mind Palace',
      title: 'Living Knowledge Universe — 1M+ GPU Mind Palace',
      lead: 'An interactive 3D cosmos mapping your actual knowledge base — ideas, papers, code, and cross-disciplinary links — simulated entirely in WebGPU compute.',
      hint: 'Drag to orbit your 3D knowledge clusters · Hover nodes to trace synaptic paths · Slide bar for density comparison',
      leftBadge: 'RAW 0.5x POINT CLOUD',
      rightBadge: 'VOLUMETRIC + FSR CRISP',
      moment: 'You open your browser and orbit a luminous constellation of your own brain: physics, shaders, biology, music, AI. Tap any cluster and the camera dives smoothly from a million-particle nebula right into a living interactive note or math proof.',
      mastery: 'Directly proves both your expansive intellectual breadth and GPU systems engineering — Barnes-Hut / spatial-hash layout, GPU frustum culling, indirect drawing, and crisp high-DPI text/filament rendering.',
      hook: 'Explorable 3D nebula of your own real ideas, notes, and cross-links',
      domains: 'Your full knowledge graph, graph algorithms, GPU culling, data storytelling',
      tech: 'Compute spatial hashing, drawIndirect, instanced filaments, FSR sharpening',
      feasibility: 'Very High (point/filament rendering flies on mobile)',
      budgets: {
        laptop: {
          scaleText: '0.75x -> 1.0x',
          fpsTarget: 120,
          passes: [
            { name: 'Force Layout & Spatial Hash Compute', ms: 1.5, color: '#e8a848' },
            { name: 'GPU Frustum Culling + drawIndirect', ms: 0.8, color: '#5aa9e6' },
            { name: 'Volumetric Nebula & Filament Pass', ms: 2.2, color: '#49c5b1' },
            { name: 'MSDF Crisp Labels + FSR RCAS', ms: 0.8, color: '#d9785f' }
          ],
          scaling: [
            ['Simulated knowledge nodes', '1,000,000+ GPU particles'],
            ['JavaScript per-frame work', '< 0.2 ms (uniforms only)'],
            ['Volumetric glow buffer', '50% internal -> FSR upscaled'],
            ['Typography rendering', 'Native resolution MSDF overlays']
          ]
        },
        phone: {
          scaleText: '0.50x -> 1.0x',
          fpsTarget: 60,
          passes: [
            { name: 'Force Layout & Spatial Hash Compute', ms: 2.6, color: '#e8a848' },
            { name: 'GPU Frustum Culling + drawIndirect', ms: 1.3, color: '#5aa9e6' },
            { name: 'Volumetric Nebula & Filament Pass', ms: 4.1, color: '#49c5b1' },
            { name: 'MSDF Crisp Labels + FSR RCAS', ms: 1.4, color: '#d9785f' }
          ],
          scaling: [
            ['Simulated knowledge nodes', '250,000 GPU particles'],
            ['JavaScript per-frame work', '< 0.3 ms (touch + camera)'],
            ['Volumetric glow buffer', '50% internal -> FSR upscaled'],
            ['Typography rendering', 'Native resolution MSDF overlays']
          ]
        }
      }
    },

    alife: {
      id: 'alife',
      shortName: 'Artificial Life Engine',
      title: 'Continuous Artificial Life & Spectral Caustic Optics',
      lead: 'Hundreds of thousands of emergent Physarum & Lenia-inspired organisms weaving vascular intelligence beneath a real-time refractive caustic surface.',
      hint: 'Move or hold inside the dish to feed nutrient currents · Watch emergent transport networks self-organize live',
      leftBadge: 'RAW 0.5x TRAIL BUFFER',
      rightBadge: 'EASU + RCAS + CAUSTICS',
      moment: 'Under your thumb, a microscopic bioluminescent ecosystem awakens — hundreds of thousands of simple mathematical agents sense trails, weave pulsing neural highways around your finger, and shimmer beneath optical water caustics.',
      mastery: 'Shows mastery of emergent complex systems, ping-pong compute textures, shared workgroup memory convolutions, and optical rendering — and it feels unmistakably alive.',
      hook: 'Hypnotic self-organizing organisms weaving glowing networks under touch',
      domains: 'Complex systems, emergence, computational biology, optical caustics',
      tech: 'Ping-pong compute textures, 500k agent scatter, separable blur, FSR RCAS',
      feasibility: 'Very High (compute textures are ideal for mobile GPUs)',
      budgets: {
        laptop: {
          scaleText: '0.67x -> 1.0x',
          fpsTarget: 120,
          passes: [
            { name: '500k Agent Sense & Steer Compute', ms: 1.8, color: '#e8a848' },
            { name: 'Diffusion / Decay Ping-Pong Texture', ms: 0.9, color: '#5aa9e6' },
            { name: 'Heightfield & Spectral Caustics', ms: 1.9, color: '#49c5b1' },
            { name: 'FSR EASU + RCAS Edge Sharpen', ms: 0.8, color: '#d9785f' }
          ],
          scaling: [
            ['Active autonomous agents', '524,288 GPU threads'],
            ['Trail simulation grid', '1024 x 640 fp16 ping-pong'],
            ['Optical post-processing', 'Heightfield normal + dispersion'],
            ['Upscaling strategy', 'EASU edge-directed + RCAS']
          ]
        },
        phone: {
          scaleText: '0.50x -> 1.0x',
          fpsTarget: 60,
          passes: [
            { name: '150k Agent Sense & Steer Compute', ms: 3.2, color: '#e8a848' },
            { name: 'Diffusion / Decay Ping-Pong Texture', ms: 1.6, color: '#5aa9e6' },
            { name: 'Heightfield & Spectral Caustics', ms: 3.1, color: '#49c5b1' },
            { name: 'FSR EASU + RCAS Edge Sharpen', ms: 1.4, color: '#d9785f' }
          ],
          scaling: [
            ['Active autonomous agents', '131,072 GPU threads'],
            ['Trail simulation grid', '512 x 320 fp16 ping-pong'],
            ['Optical post-processing', 'Fast specular + chromatic shift'],
            ['Upscaling strategy', 'EASU edge-directed + RCAS']
          ]
        }
      }
    }
  };

  const PIPELINE_STAGES = [
    {
      title: '1. Keep JavaScript out of the frame loop (GPU Compute & Indirect Draw)',
      mentalModel: 'Most web demos bottleneck on CPU-to-GPU chatter: JavaScript updates positions in a loop and uploads buffers every frame. In WebGPU, your physics, creature IK, fluid advection, and frustum culling all execute inside @compute shaders on the GPU, writing draw counts directly into a drawIndirect buffer.',
      why: 'Mental rule: JavaScript only sends camera rotation, touch coordinates, and timestamp deltas (~128 bytes/frame). The GPU owns the entire simulation.',
      codeLabel: 'WGSL compute dispatch mental model',
      code: `@compute @workgroup_size(64)
fn step_simulation(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  var agent = agents[i];
  agent.vel += sample_force_field(agent.pos, uniforms.pointer);
  agent.pos += agent.vel * uniforms.dt;
  agents[i] = agent;
  // Write visible index straight into GPU indirect draw buffer
}`
    },
    {
      title: '2. Render the heavy optics at 50%–67% internal resolution',
      mentalModel: 'Pixel count grows quadratically. Rendering raymarching, glass refraction, volumetric mist, or Radiance Cascades at 0.5x width and 0.5x height cuts shading work by 75% — turning a 20fps mobile slideshow into a locked 60–120fps showcase with huge thermal headroom.',
      why: 'Mental rule: Never shade pixels at native Retina DPR (3x on modern phones = 9x more pixels!) when mathematical reconstruction can recover the sharpness.',
      codeLabel: 'Dynamic internal target sizing',
      code: `// Phone viewport: 390x844 @ DPR 3 -> 1170x2532 native (~3.0M px)
// Internal 0.5x buffer: 585x1266 (~0.74M px = 4x fewer ray steps!)
const scale = governor.currentScale; // 0.50 .. 0.85
const renderW = Math.floor(canvas.width * scale);
const renderH = Math.floor(canvas.height * scale);`
    },
    {
      title: '3. Sub-pixel Halton jitter + Motion Vectors',
      mentalModel: 'Each frame shifts the camera projection by a tiny sub-pixel offset (a Halton sequence) so consecutive frames sample different micro-positions inside every native pixel. Simultaneously, each pixel outputs a 2D motion vector telling the next pass where that exact surface was on the previous frame.',
      why: 'Mental rule: One half-res frame is incomplete, but four jittered frames combined via motion vectors contain true native-resolution detail.',
      codeLabel: 'Sub-pixel jitter & velocity output',
      code: `// Shift clip-space projection by < 0.5 texels per frame
let jitter = halton_2_3(uniforms.frame_index % 16u) - 0.5;
clip_pos.xy += jitter * (2.0 / vec2<f32>(internal_res));

// Output screen-space velocity for temporal reprojection
let prev_uv = ndc_to_uv(prev_clip_pos);
let velocity = curr_uv - prev_uv;`
    },
    {
      title: '4. Temporal Accumulation + FSR EASU (Edge-Adaptive Spatial Upsampling)',
      mentalModel: 'Reproject the previous history frame using motion vectors, clamp history to the local 3x3 neighborhood (to eliminate ghosting when creatures or plasma move fast), and apply an EASU-style Lanczos edge-directed filter that reconstructs clean diagonal edges instead of blurry bilinear pixels.',
      why: 'Mental rule: Temporal history recovers fine textures and denoises raymarching; edge-directed spatial upscaling keeps fast motion crisp.',
      codeLabel: 'Neighborhood-clamped temporal + edge upsample',
      code: `let hist_uv = uv - textureSample(velocity_tex, samp, uv).xy;
var history = textureSample(history_tex, samp, hist_uv).rgb;
// Variance clip prevents ghosting on fast-moving creatures/plasma
history = clamp(history, local_min, local_max);
let resolved = mix(history, current_easu_sample, 0.12);`
    },
    {
      title: '5. FSR RCAS Sharpening + Closed-Loop Frame Governor',
      mentalModel: 'Finish with AMD FSR’s Robust Contrast Adaptive Sharpening (RCAS): a tiny 5-tap WGSL shader that sharpens micro-contrast on moss, glass highlights, and silhouettes without ringing halos. Meanwhile, a frame-time governor watches GPU timestamps and smoothly nudges internal scale up or down to hold 60/120fps.',
      why: 'Mental rule: Expose this final step in your live "X-Ray" split-screen slider — letting people watch the upscaler work in real time is the ultimate engineering mic-drop.',
      codeLabel: 'RCAS 5-tap contrast adaptive sharpening',
      code: `// Sample 4 cardinal neighbors + center (n, s, e, w, c)
let min_rgb = min(c, min(min(n, s), min(e, w)));
let max_rgb = max(c, max(max(n, s), max(e, w)));
// Adaptive negative lobe: sharpens crisp edges, avoids noise halos
let amp = clamp(min(min_rgb, 1.0 - max_rgb) / max_rgb, 0.0, 1.0);
let weight = -sqrt(amp) * sharpness;
let out_color = (c + (n + s + e + w) * weight) / (1.0 + 4.0 * weight);`
    }
  ];

  const STORAGE_KEY = 'webgpu_showcase_blueprint_v2';

  const state = {
    conceptId: 'terrarium',
    viewMode: 'split', // 'split' | 'final' | 'xray'
    device: 'laptop',  // 'laptop' | 'phone'
    splitPos: 0.5,
    activeStage: 0,
    pointer: { x: 0.5, y: 0.5, active: false, down: false },
    shortlist: {},
    notes: {},
    fps: 60,
    time: 0,
    lastTap: { x: 0.5, y: 0.5, time: -10 }
  };

  // Load saved shortlist & notes
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.shortlist) state.shortlist = saved.shortlist;
    if (saved.notes) state.notes = saved.notes;
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        shortlist: state.shortlist,
        notes: state.notes
      }));
    } catch (_) {}
  }

  // DOM Elements
  const canvas = document.getElementById('stageCanvas');
  const ctx = canvas.getContext('2d');
  const lowCanvas = document.createElement('canvas');
  const lowCtx = lowCanvas.getContext('2d');

  const viewportFrame = document.getElementById('viewportFrame');
  const wipeLine = document.getElementById('wipeLine');
  const splitBadges = document.getElementById('splitBadges');
  const leftBadge = document.getElementById('leftBadge');
  const rightBadge = document.getElementById('rightBadge');
  const interactionHint = document.getElementById('interactionHint');
  const fpsReadout = document.getElementById('fpsReadout');
  const scaleReadout = document.getElementById('scaleReadout');

  const conceptTitle = document.getElementById('conceptTitle');
  const conceptLead = document.getElementById('conceptLead');
  const shortlistBtn = document.getElementById('shortlistBtn');
  const specMoment = document.getElementById('specMoment');
  const specMastery = document.getElementById('specMastery');
  const budgetBar = document.getElementById('budgetBar');
  const passList = document.getElementById('passList');
  const scalingList = document.getElementById('scalingList');
  const conceptNote = document.getElementById('conceptNote');

  const stageTitle = document.getElementById('stageTitle');
  const stageMentalModel = document.getElementById('stageMentalModel');
  const stageWhyItMatters = document.getElementById('stageWhyItMatters');
  const stageCodeLabel = document.getElementById('stageCodeLabel');
  const stageCode = document.getElementById('stageCode');
  const matrixBody = document.getElementById('matrixBody');

  // --- Simulation State for All 5 Concepts ---

  // 1. Living Glass Terrarium
  const terrariumSim = (() => {
    const spores = Array.from({ length: 46 }, (_, i) => ({
      x: 0.25 + ((i * 37) % 100) * 0.005,
      y: 0.28 + ((i * 53) % 100) * 0.0044,
      r: 1.1 + (i % 3) * 0.7,
      phase: i * 0.85,
      speed: 0.4 + (i % 5) * 0.15,
      hue: i % 3 === 0 ? '#74f0c5' : '#f4cf7a'
    }));

    const droplets = Array.from({ length: 24 }, (_, i) => ({
      x: 0.2 + ((i * 41) % 60) * 0.01,
      y: 0.22 + ((i * 29) % 52) * 0.01,
      r: 1.2 + (i % 3) * 0.9
    }));

    const fish = Array.from({ length: 4 }, (_, i) => ({
      x: 0.46 + i * 0.06,
      y: 0.75 + (i % 2) * 0.03,
      vx: (i % 2 === 0 ? 1 : -1) * (0.045 + i * 0.008),
      vy: 0,
      phase: i * 1.7,
      color: i % 2 === 0 ? '#f49d5b' : '#f6d98a'
    }));

    const moths = Array.from({ length: 5 }, (_, i) => ({
      x: 0.35 + i * 0.07,
      y: 0.42 + (i % 2) * 0.08,
      vx: 0,
      vy: 0,
      phase: i * 1.3,
      targetX: 0.5,
      targetY: 0.45
    }));

    const gecko = {
      t: 0.35,
      dir: 1,
      speed: 0.09,
      lookX: 0.5,
      lookY: 0.5
    };

    const ferns = Array.from({ length: 16 }, (_, i) => ({
      baseX: 0.27 + (i / 15) * 0.44,
      height: 0.07 + ((i * 19) % 10) * 0.011,
      lean: ((i % 2 === 0 ? -1 : 1) * (0.02 + (i % 4) * 0.01)),
      phase: i * 0.7,
      hue: i % 3 === 0 ? '#4ec98f' : i % 3 === 1 ? '#2f9e6f' : '#73db9c'
    }));

    return { spores, droplets, fish, moths, gecko, ferns };
  })();

  // 2. Relativistic Black Hole
  const bhParticles = Array.from({ length: 240 }, (_, i) => {
    const r = 0.14 + Math.pow((i % 120) / 120, 1.15) * 0.36;
    return {
      r,
      baseR: r,
      angle: (i * 2.39996) % (Math.PI * 2),
      speed: 0.22 / Math.pow(r, 1.35),
      size: 1.0 + (i % 4) * 0.55,
      temp: 1 - (r - 0.14) / 0.36,
      stir: 0
    };
  });

  // 3. Zero-Mesh SDF + Radiance Cascades GI
  const giScene = {
    lightX: 0.48,
    lightY: 0.5,
    hueIdx: 0,
    palettes: [
      { core: '#ffd180', glow: [232, 168, 72], bounce: [73, 197, 177] },
      { core: '#7ef3dc', glow: [73, 197, 177], bounce: [232, 148, 88] },
      { core: '#ff9d7a', glow: [235, 118, 84], bounce: [98, 172, 238] }
    ],
    blocks: [
      { x: 0.2, y: 0.22, w: 0.13, h: 0.22, bounce: [73, 197, 177] },
      { x: 0.62, y: 0.18, w: 0.16, h: 0.15, bounce: [232, 168, 72] },
      { x: 0.65, y: 0.56, w: 0.14, h: 0.24, bounce: [98, 172, 238] },
      { x: 0.24, y: 0.64, w: 0.19, h: 0.13, bounce: [217, 120, 95] }
    ],
    circles: [
      { x: 0.46, y: 0.26, r: 0.055, bounce: [232, 168, 72] },
      { x: 0.48, y: 0.72, r: 0.05, bounce: [73, 197, 177] }
    ]
  };

  // 4. Living Knowledge Universe (Mind Palace)
  const mindPalace = (() => {
    const clusters = [
      { name: 'Relativity & Optics', x: -0.95, y: -0.35, z: 0.2, color: '#e8a848' },
      { name: 'WebGPU & Shaders', x: 0.9, y: -0.25, z: -0.3, color: '#49c5b1' },
      { name: 'Artificial Life', x: 0.1, y: 0.78, z: 0.35, color: '#69c98d' },
      { name: 'AI & Cognition', x: -0.35, y: 0.15, z: -0.85, color: '#5aa9e6' },
      { name: 'Music & Acoustics', x: 0.55, y: 0.32, z: 0.72, color: '#d9785f' }
    ];
    const nodes = [];
    clusters.forEach((c, ci) => {
      nodes.push({ x: c.x, y: c.y, z: c.z, cluster: ci, r: 4.5, label: c.name, hub: true });
      for (let i = 0; i < 36; i++) {
        const theta = (i * 2.3999) + ci;
        const phi = Math.acos(1 - 2 * ((i + 0.5) / 36));
        const rad = 0.16 + ((i * 17) % 100) * 0.0036;
        nodes.push({
          x: c.x + rad * Math.sin(phi) * Math.cos(theta),
          y: c.y + rad * Math.sin(phi) * Math.sin(theta),
          z: c.z + rad * Math.cos(phi),
          cluster: ci,
          r: 1.4 + (i % 3) * 0.65,
          hub: false
        });
      }
    });
    const links = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!n.hub) {
        const hubIdx = n.cluster * 37;
        if (i % 2 === 0) links.push([i, hubIdx]);
        if (i % 7 === 0) {
          const otherHub = ((n.cluster + 1) % clusters.length) * 37;
          links.push([i, otherHub]);
        }
      }
    }
    return { clusters, nodes, links, yaw: 0.4, pitch: 0.18, dragStart: null };
  })();

  // 5. Artificial Life (Physarum-inspired agent field)
  const alifeSim = (() => {
    const gw = 160;
    const gh = 100;
    const trail = new Float32Array(gw * gh);
    const nextTrail = new Float32Array(gw * gh);
    const agentCount = 1400;
    const agents = new Float32Array(agentCount * 3); // x, y, angle
    for (let i = 0; i < agentCount; i++) {
      const a = (i / agentCount) * Math.PI * 2;
      const rad = 18 + (i % 30);
      agents[i * 3] = gw * 0.5 + Math.cos(a) * rad;
      agents[i * 3 + 1] = gh * 0.5 + Math.sin(a) * rad * 0.7;
      agents[i * 3 + 2] = a + Math.PI;
    }
    const imgCanvas = document.createElement('canvas');
    imgCanvas.width = gw;
    imgCanvas.height = gh;
    const imgCtx = imgCanvas.getContext('2d');
    const imgData = imgCtx.createImageData(gw, gh);
    return { gw, gh, trail, nextTrail, agents, agentCount, imgCanvas, imgCtx, imgData };
  })();

  // --- UI Rendering & Synchronization ---
  function renderConceptInfo() {
    const c = CONCEPTS[state.conceptId];
    const budget = c.budgets[state.device];

    conceptTitle.textContent = c.title;
    conceptLead.textContent = c.lead;
    leftBadge.textContent = c.leftBadge;
    rightBadge.textContent = c.rightBadge;
    interactionHint.textContent = c.hint;
    scaleReadout.textContent = budget.scaleText;

    specMoment.textContent = c.moment;
    specMastery.textContent = c.mastery;

    const isShort = Boolean(state.shortlist[c.id]);
    shortlistBtn.setAttribute('aria-pressed', String(isShort));
    shortlistBtn.querySelector('span').textContent = isShort ? 'Shortlisted' : 'Shortlist';

    conceptNote.value = state.notes[c.id] || '';

    // GPU Frame Budget bar + breakdown
    const totalMs = budget.passes.reduce((sum, p) => sum + p.ms, 0);
    const frameBudgetMs = state.device === 'laptop' ? 8.33 : 16.67;

    budgetBar.innerHTML = budget.passes.map((p) => {
      const pct = Math.min(100, (p.ms / frameBudgetMs) * 100);
      return `<span class="budget-seg" style="width:${pct.toFixed(1)}%;background:${p.color}"></span>`;
    }).join('');

    passList.innerHTML = budget.passes.map((p) => `
      <li class="pass-row">
        <span class="pass-label">
          <span class="pass-dot" style="background:${p.color}"></span>
          ${p.name}
        </span>
        <span class="pass-time">${p.ms.toFixed(1)} ms</span>
      </li>
    `).join('') + `
      <li class="pass-row pass-total">
        <span class="pass-label">Total GPU frame (target &le; ${frameBudgetMs.toFixed(1)} ms)</span>
        <span class="pass-time">${totalMs.toFixed(1)} ms</span>
      </li>
    `;

    scalingList.innerHTML = budget.scaling.map(([k, v]) => `
      <div class="scaling-row">
        <dt>${k}</dt>
        <dd>${v}</dd>
      </div>
    `).join('');

    document.querySelectorAll('.concept-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.concept === state.conceptId);
    });

    renderMatrix();
  }

  function renderPipelineStage() {
    const s = PIPELINE_STAGES[state.activeStage];
    stageTitle.textContent = s.title;
    stageMentalModel.textContent = s.mentalModel;
    stageWhyItMatters.textContent = s.why;
    stageCodeLabel.textContent = s.codeLabel;
    stageCode.textContent = s.code;

    document.querySelectorAll('.pipe-step').forEach((btn, idx) => {
      const active = idx === state.activeStage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderMatrix() {
    const keys = Object.keys(CONCEPTS);
    matrixBody.innerHTML = keys.map((key) => {
      const c = CONCEPTS[key];
      const active = key === state.conceptId;
      const isShort = Boolean(state.shortlist[key]);
      return `
        <tr data-concept="${key}" class="${active ? 'is-active' : ''}">
          <td>${c.shortName}</td>
          <td>${c.hook}</td>
          <td>${c.domains}</td>
          <td>${c.tech}</td>
          <td>${c.feasibility}</td>
          <td><span class="status-tag ${isShort ? 'is-shortlisted' : ''}">${isShort ? 'Shortlisted' : active ? 'Viewing' : 'Inspect'}</span></td>
        </tr>
      `;
    }).join('');
  }

  function updateViewModeUI() {
    const showSplit = state.viewMode === 'split';
    wipeLine.classList.toggle('is-hidden', !showSplit);
    splitBadges.classList.toggle('is-hidden', !showSplit);
    wipeLine.style.left = `${(state.splitPos * 100).toFixed(2)}%`;
    wipeLine.setAttribute('aria-valuenow', String(Math.round(state.splitPos * 100)));

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === state.viewMode);
    });
    document.querySelectorAll('.device-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.device === state.device);
    });
  }

  // --- Event Listeners ---
  document.querySelectorAll('.concept-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.conceptId = btn.dataset.concept;
      renderConceptInfo();
    });
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.view;
      updateViewModeUI();
    });
  });

  document.querySelectorAll('.device-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.device = btn.dataset.device;
      updateViewModeUI();
      renderConceptInfo();
    });
  });

  shortlistBtn.addEventListener('click', () => {
    state.shortlist[state.conceptId] = !state.shortlist[state.conceptId];
    saveState();
    renderConceptInfo();
  });

  conceptNote.addEventListener('input', () => {
    state.notes[state.conceptId] = conceptNote.value;
    saveState();
  });

  document.querySelectorAll('.pipe-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeStage = Number(btn.dataset.stage);
      renderPipelineStage();
    });
  });

  matrixBody.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-concept]');
    if (!row) return;
    state.conceptId = row.dataset.concept;
    renderConceptInfo();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Wipe slider dragging
  let draggingWipe = false;
  function setSplitFromClientX(clientX) {
    const rect = viewportFrame.getBoundingClientRect();
    const pct = (clientX - rect.left) / rect.width;
    state.splitPos = Math.max(0.06, Math.min(0.94, pct));
    wipeLine.style.left = `${(state.splitPos * 100).toFixed(2)}%`;
    wipeLine.setAttribute('aria-valuenow', String(Math.round(state.splitPos * 100)));
  }

  wipeLine.addEventListener('pointerdown', (e) => {
    draggingWipe = true;
    wipeLine.setPointerCapture(e.pointerId);
    e.stopPropagation();
  });
  wipeLine.addEventListener('pointermove', (e) => {
    if (draggingWipe) setSplitFromClientX(e.clientX);
  });
  wipeLine.addEventListener('pointerup', () => { draggingWipe = false; });
  wipeLine.addEventListener('pointercancel', () => { draggingWipe = false; });

  wipeLine.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      state.splitPos = Math.max(0.06, state.splitPos - 0.04);
      updateViewModeUI();
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      state.splitPos = Math.min(0.94, state.splitPos + 0.04);
      updateViewModeUI();
      e.preventDefault();
    }
  });

  // Canvas pointer interaction
  function updatePointer(e) {
    const rect = canvas.getBoundingClientRect();
    state.pointer.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.pointer.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  }

  canvas.addEventListener('pointerdown', (e) => {
    updatePointer(e);
    state.pointer.down = true;
    state.pointer.active = true;
    state.lastTap = { x: state.pointer.x, y: state.pointer.y, time: state.time };

    if (state.conceptId === 'gi') {
      giScene.lightX = state.pointer.x;
      giScene.lightY = state.pointer.y;
      giScene.hueIdx = (giScene.hueIdx + 1) % giScene.palettes.length;
    } else if (state.conceptId === 'mindpalace') {
      mindPalace.dragStart = { x: e.clientX, y: e.clientY, yaw: mindPalace.yaw, pitch: mindPalace.pitch };
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    updatePointer(e);
    state.pointer.active = true;

    if (state.conceptId === 'gi') {
      giScene.lightX = state.pointer.x;
      giScene.lightY = state.pointer.y;
    } else if (state.conceptId === 'mindpalace' && state.pointer.down && mindPalace.dragStart) {
      const dx = e.clientX - mindPalace.dragStart.x;
      const dy = e.clientY - mindPalace.dragStart.y;
      mindPalace.yaw = mindPalace.dragStart.yaw + dx * 0.008;
      mindPalace.pitch = Math.max(-1.1, Math.min(1.1, mindPalace.dragStart.pitch + dy * 0.007));
    }
  });

  window.addEventListener('pointerup', () => {
    state.pointer.down = false;
    mindPalace.dragStart = null;
  });

  canvas.addEventListener('pointerleave', () => {
    if (!state.pointer.down) state.pointer.active = false;
  });

  // Keyboard shortcuts 1-5
  window.addEventListener('keydown', (e) => {
    if (document.activeElement === conceptNote) return;
    const keys = Object.keys(CONCEPTS);
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx < keys.length) {
      state.conceptId = keys[idx];
      renderConceptInfo();
    }
  });

  // Resize canvas crisply
  function resizeCanvas() {
    const rect = viewportFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width * dpr));
    const h = Math.max(200, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }
  window.addEventListener('resize', resizeCanvas);

  // --- Renderers for Each Concept ---

  function drawTerrarium(c, w, h, t, isXray) {
    // Ambient dark tabletop backdrop
    const bg = c.createRadialGradient(w * 0.5, h * 0.44, h * 0.05, w * 0.5, h * 0.5, w * 0.68);
    bg.addColorStop(0, '#131d1b');
    bg.addColorStop(0.55, '#0b1012');
    bg.addColorStop(1, '#06080b');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Tabletop surface reflection
    const tableY = h * 0.855;
    const tableGrad = c.createLinearGradient(0, tableY, 0, h);
    tableGrad.addColorStop(0, '#13191e');
    tableGrad.addColorStop(1, '#080b0e');
    c.fillStyle = tableGrad;
    c.fillRect(0, tableY, w, h - tableY);

    // Subtle tabletop shadow under bottle
    c.save();
    c.fillStyle = 'rgba(0, 0, 0, 0.55)';
    c.beginPath();
    c.ellipse(w * 0.5, tableY + h * 0.015, w * 0.25, h * 0.032, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Bottle silhouette path helper (bulbous apothecary terrarium vessel)
    function traceVesselPath() {
      const cx = w * 0.5;
      const topY = h * 0.14;
      const neckW = w * 0.068;
      const bodyW = w * 0.275;
      const shoulderY = h * 0.26;
      const midY = h * 0.57;
      const baseY = h * 0.855;

      c.beginPath();
      c.moveTo(cx - neckW, topY);
      c.lineTo(cx + neckW, topY);
      c.lineTo(cx + neckW, shoulderY - h * 0.02);
      c.bezierCurveTo(cx + neckW, shoulderY + h * 0.05, cx + bodyW, shoulderY + h * 0.08, cx + bodyW, midY);
      c.bezierCurveTo(cx + bodyW, baseY - h * 0.03, cx + bodyW * 0.72, baseY, cx + bodyW * 0.42, baseY);
      c.lineTo(cx - bodyW * 0.42, baseY);
      c.bezierCurveTo(cx - bodyW * 0.72, baseY, cx - bodyW, baseY - h * 0.03, cx - bodyW, midY);
      c.bezierCurveTo(cx - bodyW, shoulderY + h * 0.08, cx - neckW, shoulderY + h * 0.05, cx - neckW, shoulderY - h * 0.02);
      c.closePath();
    }

    // Cork stopper at top
    const cx = w * 0.5;
    c.save();
    const corkGrad = c.createLinearGradient(cx - w * 0.055, 0, cx + w * 0.055, 0);
    corkGrad.addColorStop(0, '#5a3d27');
    corkGrad.addColorStop(0.45, '#8e623f');
    corkGrad.addColorStop(1, '#4c321e');
    c.fillStyle = corkGrad;
    c.beginPath();
    c.roundRect(cx - w * 0.058, h * 0.075, w * 0.116, h * 0.078, 5);
    c.fill();
    c.strokeStyle = 'rgba(255,220,175,0.18)';
    c.lineWidth = 1;
    c.stroke();
    c.restore();

    // Clip interior of the glass vessel
    c.save();
    traceVesselPath();
    c.clip();

    // Warm sunlit mist inside vessel
    const inGrad = c.createRadialGradient(w * 0.42, h * 0.34, h * 0.04, w * 0.5, h * 0.55, w * 0.32);
    inGrad.addColorStop(0, '#23423a');
    inGrad.addColorStop(0.5, '#122423');
    inGrad.addColorStop(1, '#091214');
    c.fillStyle = inGrad;
    c.fillRect(w * 0.2, h * 0.12, w * 0.6, h * 0.76);

    // Volumetric sunbeams angled through glass
    c.save();
    c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 3; i++) {
      const sway = Math.sin(t * 0.4 + i) * w * 0.015;
      const beam = c.createLinearGradient(w * 0.34, h * 0.2, w * 0.58, h * 0.78);
      beam.addColorStop(0, 'rgba(242, 206, 128, 0.16)');
      beam.addColorStop(0.65, 'rgba(116, 232, 188, 0.06)');
      beam.addColorStop(1, 'rgba(116, 232, 188, 0)');
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(w * (0.31 + i * 0.08) + sway, h * 0.16);
      c.lineTo(w * (0.39 + i * 0.08) + sway, h * 0.16);
      c.lineTo(w * (0.64 + i * 0.09) + sway, h * 0.84);
      c.lineTo(w * (0.50 + i * 0.09) + sway, h * 0.84);
      c.closePath();
      c.fill();
    }
    c.restore();

    // Distant miniature wooden sailboat hull perched inside moss ridge (ship-in-a-bottle nod!)
    c.save();
    const shipX = w * 0.57;
    const shipY = h * 0.58;
    const rock = Math.sin(t * 1.1) * 0.03;
    c.translate(shipX, shipY);
    c.rotate(rock);
    // Tiny sails
    c.fillStyle = 'rgba(235, 224, 198, 0.78)';
    c.beginPath();
    c.moveTo(0, -h * 0.115);
    c.quadraticCurveTo(w * 0.038, -h * 0.075, w * 0.012, -h * 0.035);
    c.lineTo(-w * 0.014, -h * 0.035);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-w * 0.022, -h * 0.09);
    c.quadraticCurveTo(-w * 0.052, -h * 0.06, -w * 0.035, -h * 0.035);
    c.lineTo(-w * 0.018, -h * 0.035);
    c.closePath();
    c.fill();
    // Mast
    c.strokeStyle = '#9c7853';
    c.lineWidth = Math.max(1.2, w * 0.0022);
    c.beginPath();
    c.moveTo(0, -h * 0.125);
    c.lineTo(0, -h * 0.015);
    c.stroke();
    // Hull
    c.fillStyle = '#5c3c24';
    c.beginPath();
    c.moveTo(-w * 0.048, -h * 0.02);
    c.lineTo(w * 0.048, -h * 0.02);
    c.quadraticCurveTo(w * 0.034, h * 0.014, 0, h * 0.015);
    c.quadraticCurveTo(-w * 0.034, h * 0.014, -w * 0.048, -h * 0.02);
    c.closePath();
    c.fill();
    c.restore();

    // Background moss hill & curved driftwood branch
    c.fillStyle = '#183b2d';
    c.beginPath();
    c.moveTo(w * 0.2, h * 0.72);
    c.quadraticCurveTo(w * 0.36, h * 0.53, w * 0.54, h * 0.65);
    c.quadraticCurveTo(w * 0.68, h * 0.72, w * 0.8, h * 0.62);
    c.lineTo(w * 0.8, h * 0.88);
    c.lineTo(w * 0.2, h * 0.88);
    c.closePath();
    c.fill();

    // Driftwood branch arch (gecko climbs along this Bezier curve!)
    const b0 = { x: w * 0.27, y: h * 0.66 };
    const b1 = { x: w * 0.38, y: h * 0.45 };
    const b2 = { x: w * 0.51, y: h * 0.56 };
    c.strokeStyle = '#5f4632';
    c.lineWidth = Math.max(5, h * 0.018);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(b0.x, b0.y);
    c.quadraticCurveTo(b1.x, b1.y, b2.x, b2.y);
    c.stroke();
    c.strokeStyle = '#8b684a';
    c.lineWidth = Math.max(2, h * 0.005);
    c.beginPath();
    c.moveTo(b0.x, b0.y - 2);
    c.quadraticCurveTo(b1.x, b1.y - 2, b2.x, b2.y - 2);
    c.stroke();

    // Swaying procedural ferns
    terrariumSim.ferns.forEach((f) => {
      const fx = w * f.baseX;
      const fy = h * (0.68 + Math.sin(f.baseX * 12) * 0.03);
      const sway = Math.sin(t * 1.4 + f.phase) * w * 0.012;
      const tipX = fx + w * f.lean + sway;
      const tipY = fy - h * f.height;
      c.strokeStyle = f.hue;
      c.lineWidth = Math.max(1.5, w * 0.0025);
      c.beginPath();
      c.moveTo(fx, fy);
      c.quadraticCurveTo((fx + tipX) * 0.5, fy - h * f.height * 0.6, tipX, tipY);
      c.stroke();

      // Tiny frond leaflets
      for (let k = 1; k <= 4; k++) {
        const u = k / 5;
        const lx = fx + (tipX - fx) * u;
        const ly = fy + (tipY - fy) * u;
        const sz = (1 - u * 0.5) * h * 0.013;
        c.fillStyle = f.hue;
        c.beginPath();
        c.ellipse(lx - sz * 0.7, ly, sz, sz * 0.35, -0.45, 0, Math.PI * 2);
        c.ellipse(lx + sz * 0.7, ly, sz, sz * 0.35, 0.45, 0, Math.PI * 2);
        c.fill();
      }
    });

    // Clear miniature water pool on right side with caustics
    const poolGrad = c.createLinearGradient(w * 0.44, h * 0.67, w * 0.76, h * 0.82);
    poolGrad.addColorStop(0, 'rgba(42, 165, 160, 0.52)');
    poolGrad.addColorStop(1, 'rgba(15, 58, 72, 0.78)');
    c.fillStyle = poolGrad;
    c.beginPath();
    c.moveTo(w * 0.42, h * 0.71);
    c.quadraticCurveTo(w * 0.6, h * 0.685, w * 0.78, h * 0.71);
    c.lineTo(w * 0.78, h * 0.82);
    c.lineTo(w * 0.42, h * 0.82);
    c.closePath();
    c.fill();

    // Animated caustic ribbons inside pool
    c.save();
    c.strokeStyle = 'rgba(145, 248, 224, 0.28)';
    c.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      const ry = h * (0.725 + i * 0.015);
      for (let x = w * 0.45; x <= w * 0.74; x += w * 0.02) {
        const yOff = Math.sin(x * 0.04 + t * 2.4 + i) * 2.5;
        if (x === w * 0.45) c.moveTo(x, ry + yOff);
        else c.lineTo(x, ry + yOff);
      }
      c.stroke();
    }
    c.restore();

    // Tiny swimming koi / axolotls inside water pool
    terrariumSim.fish.forEach((f) => {
      f.x += f.vx * 0.016;
      if (f.x < 0.46 || f.x > 0.71) f.vx *= -1;
      const fy = f.y + Math.sin(t * 3 + f.phase) * 0.008;
      const px = w * f.x;
      const py = h * fy;
      const dir = Math.sign(f.vx);
      c.save();
      c.translate(px, py);
      c.scale(dir, 1);
      c.fillStyle = f.color;
      c.beginPath();
      c.ellipse(0, 0, w * 0.014, h * 0.008, 0, 0, Math.PI * 2);
      c.fill();
      // Wiggling tail
      const tailWag = Math.sin(t * 11 + f.phase) * h * 0.008;
      c.beginPath();
      c.moveTo(-w * 0.012, 0);
      c.lineTo(-w * 0.025, tailWag - h * 0.007);
      c.lineTo(-w * 0.025, tailWag + h * 0.007);
      c.closePath();
      c.fill();
      c.restore();
    });

    // Procedural IK Creature (bioluminescent moss gecko crawling on driftwood branch)
    const tapAge = t - state.lastTap.time;
    const speedBoost = tapAge < 2.2 ? 2.4 : 1.0;
    const g = terrariumSim.gecko;
    g.t += g.dir * g.speed * speedBoost * 0.016;
    if (g.t > 0.85) { g.t = 0.85; g.dir = -1; }
    if (g.t < 0.15) { g.t = 0.15; g.dir = 1; }

    function evalBranch(u) {
      const inv = 1 - u;
      return {
        x: inv * inv * b0.x + 2 * inv * u * b1.x + u * u * b2.x,
        y: inv * inv * b0.y + 2 * inv * u * b1.y + u * u * b2.y
      };
    }

    const spinePts = [];
    for (let s = 0; s < 6; s++) {
      const u = Math.max(0.02, Math.min(0.98, g.t - g.dir * s * 0.042));
      const p = evalBranch(u);
      p.y -= h * 0.012 + Math.sin(t * 9 + s) * 1.2;
      spinePts.push(p);
    }

    // Draw gecko legs (IK targets anchored to branch!)
    c.strokeStyle = '#7bf5c2';
    c.lineWidth = Math.max(1.5, w * 0.0024);
    [1, 3].forEach((idx, legPair) => {
      const hip = spinePts[idx];
      const stepOffset = Math.sin(t * 10 + legPair * Math.PI) * w * 0.008;
      const footU = Math.max(0.02, Math.min(0.98, g.t - g.dir * idx * 0.042));
      const foot = evalBranch(footU);
      c.beginPath();
      c.moveTo(hip.x, hip.y);
      c.lineTo(hip.x + stepOffset * 0.6, hip.y + h * 0.01);
      c.lineTo(foot.x + stepOffset, foot.y);
      c.stroke();
    });

    // Draw gecko spine & glowing head
    for (let s = spinePts.length - 1; s >= 0; s--) {
      const p = spinePts[s];
      const rad = s === 0 ? h * 0.014 : Math.max(2, (1 - s / 7) * h * 0.011);
      c.fillStyle = s === 0 ? '#a9ffda' : '#49d49d';
      c.beginPath();
      c.arc(p.x, p.y, rad, 0, Math.PI * 2);
      c.fill();
    }
    // Glowing eye
    c.fillStyle = '#091214';
    c.beginPath();
    c.arc(spinePts[0].x + g.dir * 3, spinePts[0].y - 2, 1.8, 0, Math.PI * 2);
    c.fill();

    // Bioluminescent fluttering moths / fireflies attracted toward glass tap
    terrariumSim.moths.forEach((m, i) => {
      const attract = tapAge < 3.5;
      const tx = attract ? Math.max(0.3, Math.min(0.7, state.lastTap.x)) : 0.5 + Math.sin(t * 0.7 + i * 1.4) * 0.14;
      const ty = attract ? Math.max(0.3, Math.min(0.62, state.lastTap.y)) : 0.44 + Math.cos(t * 0.9 + i * 1.1) * 0.1;
      m.vx += (tx - m.x) * 0.06;
      m.vy += (ty - m.y) * 0.06;
      m.vx *= 0.92;
      m.vy *= 0.92;
      m.x += m.vx * 0.06;
      m.y += m.vy * 0.06;

      const mx = w * m.x;
      const my = h * m.y;
      const wing = Math.abs(Math.sin(t * 18 + m.phase)) * h * 0.012;

      const glow = c.createRadialGradient(mx, my, 1, mx, my, h * 0.032);
      glow.addColorStop(0, 'rgba(246, 206, 112, 0.85)');
      glow.addColorStop(1, 'rgba(246, 206, 112, 0)');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(mx, my, h * 0.032, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#fff1c1';
      c.beginPath();
      c.ellipse(mx - 3, my - wing * 0.3, 4.5, Math.max(1.5, wing * 0.6), -0.4, 0, Math.PI * 2);
      c.ellipse(mx + 3, my - wing * 0.3, 4.5, Math.max(1.5, wing * 0.6), 0.4, 0, Math.PI * 2);
      c.fill();
    });

    // Layered terrarium substrate cross-section (moss -> dark soil -> pebbles)
    c.fillStyle = '#251c16';
    c.fillRect(w * 0.2, h * 0.785, w * 0.6, h * 0.08);
    c.fillStyle = '#181412';
    c.fillRect(w * 0.2, h * 0.822, w * 0.6, h * 0.05);
    // Pebbles in drainage layer
    for (let i = 0; i < 28; i++) {
      c.fillStyle = i % 2 === 0 ? '#4d5259' : '#363b42';
      const px = w * (0.26 + (i / 27) * 0.48);
      const py = h * (0.836 + (i % 3) * 0.006);
      c.beginPath();
      c.ellipse(px, py, w * 0.011, h * 0.007, (i % 5) * 0.3, 0, Math.PI * 2);
      c.fill();
    }

    // Floating mist spores
    terrariumSim.spores.forEach((s) => {
      const sx = w * (s.x + Math.sin(t * s.speed + s.phase) * 0.025);
      const sy = h * (s.y + Math.cos(t * s.speed * 0.8 + s.phase) * 0.02);
      c.fillStyle = s.hue;
      c.globalAlpha = 0.28 + 0.32 * Math.sin(t * 2 + s.phase);
      c.beginPath();
      c.arc(sx, sy, s.r, 0, Math.PI * 2);
      c.fill();
    });
    c.globalAlpha = 1;

    // Condensation droplets on inside glass
    terrariumSim.droplets.forEach((d) => {
      c.fillStyle = 'rgba(215, 245, 245, 0.22)';
      c.beginPath();
      c.arc(w * d.x, h * d.y, d.r, 0, Math.PI * 2);
      c.fill();
    });

    // Glass tap ripple animation
    if (tapAge >= 0 && tapAge < 1.3) {
      const p = tapAge / 1.3;
      c.strokeStyle = `rgba(170, 245, 225, ${(1 - p) * 0.65})`;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(w * state.lastTap.x, h * state.lastTap.y, p * h * 0.22, 0, Math.PI * 2);
      c.stroke();
    }

    // X-Ray overlay inside terrarium (IK skeleton + moisture flow vectors)
    if (isXray) {
      c.save();
      c.strokeStyle = 'rgba(73, 197, 177, 0.72)';
      c.lineWidth = 1.2;
      // Branch IK spline
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(b0.x, b0.y);
      c.quadraticCurveTo(b1.x, b1.y, b2.x, b2.y);
      c.stroke();
      c.setLineDash([]);
      // Spine IK joints
      spinePts.forEach((p) => {
        c.strokeStyle = '#e8a848';
        c.strokeRect(p.x - 4, p.y - 4, 8, 8);
      });
      // Micro-climate moisture flow field
      c.strokeStyle = 'rgba(90, 169, 230, 0.65)';
      for (let gx = 0.29; gx <= 0.71; gx += 0.06) {
        for (let gy = 0.3; gy <= 0.65; gy += 0.08) {
          const ang = Math.sin(gx * 8 + t) * 0.9 - Math.PI * 0.5;
          const x1 = w * gx;
          const y1 = h * gy;
          c.beginPath();
          c.moveTo(x1, y1);
          c.lineTo(x1 + Math.cos(ang) * 14, y1 + Math.sin(ang) * 14);
          c.stroke();
        }
      }
      c.restore();
    }

    c.restore(); // end vessel clip

    // Outer glass shell rim + chromatic dispersion specular reflections
    c.save();
    traceVesselPath();
    c.strokeStyle = 'rgba(195, 238, 242, 0.42)';
    c.lineWidth = Math.max(2, w * 0.003);
    c.stroke();

    // Left glass highlight curve
    c.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    c.lineWidth = Math.max(3, w * 0.005);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(w * 0.285, h * 0.42);
    c.quadraticCurveTo(w * 0.252, h * 0.57, w * 0.292, h * 0.74);
    c.stroke();

    // Subtle warm amber chromatic dispersion rim on right side
    c.strokeStyle = 'rgba(232, 168, 72, 0.28)';
    c.lineWidth = Math.max(2, w * 0.003);
    c.beginPath();
    c.moveTo(w * 0.725, h * 0.44);
    c.quadraticCurveTo(w * 0.752, h * 0.58, w * 0.71, h * 0.75);
    c.stroke();
    c.restore();
  }

  function drawBlackHole(c, w, h, t, isXray) {
    c.fillStyle = '#050609';
    c.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    const unit = Math.min(w, h);
    const ehR = unit * 0.135;

    // Background lensed starfield
    for (let i = 0; i < 90; i++) {
      const sx = ((i * 97.3) % 100) * 0.01 * w;
      const sy = ((i * 53.7) % 100) * 0.01 * h;
      const dx = sx - cx;
      const dy = sy - cy;
      const d = Math.hypot(dx, dy);
      if (d < ehR * 1.15) continue;
      const bend = (ehR * ehR * 0.55) / (d + 1);
      const lx = sx + (dx / d) * bend;
      const ly = sy + (dy / d) * bend;
      c.fillStyle = `rgba(215, 228, 250, ${0.18 + (i % 5) * 0.1})`;
      c.fillRect(lx, ly, 1.5, 1.5);
    }

    // Gravitationally lensed upper & lower Einstein halo (far side of disk bent overhead)
    c.save();
    c.globalCompositeOperation = 'screen';
    const halo = c.createRadialGradient(cx, cy, ehR * 0.96, cx, cy, ehR * 2.15);
    halo.addColorStop(0, 'rgba(255, 240, 200, 0.92)');
    halo.addColorStop(0.16, 'rgba(244, 158, 66, 0.62)');
    halo.addColorStop(0.45, 'rgba(186, 74, 34, 0.22)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = halo;
    c.beginPath();
    c.arc(cx, cy, ehR * 2.15, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Accretion disk particles (back half -> event horizon -> front half)
    const tilt = 0.28;
    const ptrX = state.pointer.x * w;
    const ptrY = state.pointer.y * h;

    bhParticles.forEach((p) => {
      p.angle += p.speed * 0.018;
      const rx = p.r * unit * 1.15;
      const ry = p.r * unit * tilt;
      let px = cx + Math.cos(p.angle) * rx;
      let py = cy + Math.sin(p.angle) * ry;

      // Interactive plasma stirring near pointer
      if (state.pointer.active) {
        const dist = Math.hypot(px - ptrX, py - ptrY);
        if (dist < unit * 0.24) {
          p.stir = Math.min(1, p.stir + 0.08);
          p.angle += (1 - dist / (unit * 0.24)) * 0.09;
        }
      }
      p.stir *= 0.95;

      // Gravitational lensing lift on far side of disk (sin < 0)
      const sinA = Math.sin(p.angle);
      if (sinA < 0) {
        const lift = Math.pow(-sinA, 1.4) * ehR * 1.18 * (0.3 / (p.r + 0.14));
        py -= lift;
      }

      // Relativistic Doppler beaming: approaching left side brighter & hotter
      const doppler = 0.62 - Math.cos(p.angle) * 0.52;
      const alpha = Math.max(0.15, Math.min(1, doppler * (0.45 + p.temp * 0.6)));
      const rCol = Math.min(255, Math.round(235 + doppler * 35));
      const gCol = Math.min(255, Math.round(115 + p.temp * 110 + doppler * 45));
      const bCol = Math.min(255, Math.round(50 + doppler * 90 + p.stir * 120));

      p._x = px;
      p._y = py;
      p._front = sinA >= 0;
      p._col = `rgba(${rCol},${gCol},${bCol},${alpha.toFixed(2)})`;
    });

    // Draw back particles
    bhParticles.forEach((p) => {
      if (p._front) return;
      c.fillStyle = p._col;
      c.beginPath();
      c.arc(p._x, p._y, p.size * 1.35, 0, Math.PI * 2);
      c.fill();
    });

    // Event horizon black sphere + crisp photon ring
    c.fillStyle = '#020305';
    c.beginPath();
    c.arc(cx, cy, ehR, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = 'rgba(255, 224, 165, 0.88)';
    c.lineWidth = Math.max(1.5, unit * 0.004);
    c.beginPath();
    c.arc(cx, cy, ehR * 1.03, 0, Math.PI * 2);
    c.stroke();

    // Draw front accretion plasma streaks
    c.save();
    c.globalCompositeOperation = 'screen';
    bhParticles.forEach((p) => {
      if (!p._front) return;
      c.fillStyle = p._col;
      c.beginPath();
      c.ellipse(p._x, p._y, p.size * 3.8, p.size * 1.15, -0.05, 0, Math.PI * 2);
      c.fill();
    });
    c.restore();

    if (isXray) {
      c.save();
      c.strokeStyle = 'rgba(73, 197, 177, 0.62)';
      c.lineWidth = 1;
      for (let i = 0; i < 60; i += 2) {
        const p = bhParticles[i];
        const vx = -Math.sin(p.angle) * 18;
        const vy = Math.cos(p.angle) * 6;
        c.beginPath();
        c.moveTo(p._x, p._y);
        c.lineTo(p._x + vx, p._y + vy);
        c.stroke();
      }
      c.strokeStyle = '#e8a848';
      c.setLineDash([5, 4]);
      c.beginPath();
      c.arc(cx, cy, ehR * 1.5, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }
  }

  function drawRadianceGI(c, w, h, t, isXray) {
    c.fillStyle = '#090b0f';
    c.fillRect(0, 0, w, h);

    const pal = giScene.palettes[giScene.hueIdx];
    const lx = giScene.lightX * w;
    const ly = giScene.lightY * h;

    // Cast radial visibility rays for real-time 2D Radiance Cascade GI approximation
    const rayCount = 140;
    const maxDist = Math.hypot(w, h) * 0.78;
    const polyPts = [];
    const hitNormals = [];

    function distToScene(px, py) {
      let minD = 1e9;
      let hitColor = pal.bounce;
      for (let i = 0; i < giScene.blocks.length; i++) {
        const b = giScene.blocks[i];
        const bx = b.x * w, by = b.y * h, bw = b.w * w, bh = b.h * h;
        const cx = bx + bw * 0.5, cy = by + bh * 0.5;
        const dx = Math.abs(px - cx) - bw * 0.5;
        const dy = Math.abs(py - cy) - bh * 0.5;
        const d = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
        if (d < minD) { minD = d; hitColor = b.bounce; }
      }
      for (let i = 0; i < giScene.circles.length; i++) {
        const s = giScene.circles[i];
        const d = Math.hypot(px - s.x * w, py - s.y * h) - s.r * Math.min(w, h);
        if (d < minD) { minD = d; hitColor = s.bounce; }
      }
      return { d: minD, col: hitColor };
    }

    for (let i = 0; i < rayCount; i++) {
      const ang = (i / rayCount) * Math.PI * 2;
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);
      let dist = 2;
      let hitCol = null;
      for (let step = 0; step < 34; step++) {
        const rx = lx + dx * dist;
        const ry = ly + dy * dist;
        if (rx < 0 || rx > w || ry < 0 || ry > h) break;
        const res = distToScene(rx, ry);
        if (res.d < 1.8) {
          hitCol = res.col;
          break;
        }
        dist += Math.max(2, res.d);
        if (dist > maxDist) break;
      }
      const hx = lx + dx * dist;
      const hy = ly + dy * dist;
      polyPts.push({ x: hx, y: hy });
      if (hitCol && i % 5 === 0) {
        hitNormals.push({ x: hx, y: hy, col: hitCol, dist });
      }
    }

    // Primary direct light volume
    c.save();
    c.beginPath();
    polyPts.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    c.closePath();
    const lg = c.createRadialGradient(lx, ly, 4, lx, ly, Math.min(w, h) * 0.72);
    lg.addColorStop(0, `rgba(${pal.glow[0]}, ${pal.glow[1]}, ${pal.glow[2]}, 0.72)`);
    lg.addColorStop(0.42, `rgba(${pal.glow[0]}, ${pal.glow[1]}, ${pal.glow[2]}, 0.24)`);
    lg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = lg;
    c.fill();
    c.restore();

    // Secondary bounced GI radiance probes along lit walls
    c.save();
    c.globalCompositeOperation = 'screen';
    hitNormals.forEach((hit) => {
      const atten = Math.max(0.08, 1 - hit.dist / (Math.min(w, h) * 0.75));
      const br = Math.min(w, h) * 0.19;
      const bg = c.createRadialGradient(hit.x, hit.y, 2, hit.x, hit.y, br);
      bg.addColorStop(0, `rgba(${hit.col[0]}, ${hit.col[1]}, ${hit.col[2]}, ${(atten * 0.26).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = bg;
      c.beginPath();
      c.arc(hit.x, hit.y, br, 0, Math.PI * 2);
      c.fill();
    });
    c.restore();

    // Draw SDF architectural obstacles with lit edges
    giScene.blocks.forEach((b) => {
      const bx = b.x * w, by = b.y * h, bw = b.w * w, bh = b.h * h;
      c.fillStyle = '#11151d';
      c.fillRect(bx, by, bw, bh);
      c.strokeStyle = `rgba(${b.bounce[0]}, ${b.bounce[1]}, ${b.bounce[2]}, 0.55)`;
      c.lineWidth = 1.5;
      c.strokeRect(bx, by, bw, bh);
    });

    giScene.circles.forEach((s) => {
      const sx = s.x * w, sy = s.y * h, sr = s.r * Math.min(w, h);
      c.fillStyle = '#11151d';
      c.beginPath();
      c.arc(sx, sy, sr, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = `rgba(${s.bounce[0]}, ${s.bounce[1]}, ${s.bounce[2]}, 0.65)`;
      c.lineWidth = 1.5;
      c.stroke();
    });

    // Glowing orb emitter
    c.fillStyle = pal.core;
    c.beginPath();
    c.arc(lx, ly, Math.max(7, Math.min(w, h) * 0.018), 0, Math.PI * 2);
    c.fill();

    if (isXray) {
      c.save();
      c.strokeStyle = 'rgba(232, 168, 72, 0.35)';
      c.lineWidth = 1;
      for (let i = 0; i < polyPts.length; i += 4) {
        c.beginPath();
        c.moveTo(lx, ly);
        c.lineTo(polyPts[i].x, polyPts[i].y);
        c.stroke();
      }
      // Cascade probe grid dots
      c.fillStyle = 'rgba(73, 197, 177, 0.55)';
      for (let gx = w * 0.1; gx < w * 0.92; gx += w * 0.08) {
        for (let gy = h * 0.12; gy < h * 0.9; gy += h * 0.1) {
          c.fillRect(gx - 1.5, gy - 1.5, 3, 3);
        }
      }
      c.restore();
    }
  }

  function drawMindPalace(c, w, h, t, isXray) {
    c.fillStyle = '#06080d';
    c.fillRect(0, 0, w, h);

    if (!state.pointer.down) {
      mindPalace.yaw += 0.0032;
    }

    const cosY = Math.cos(mindPalace.yaw), sinY = Math.sin(mindPalace.yaw);
    const cosP = Math.cos(mindPalace.pitch), sinP = Math.sin(mindPalace.pitch);
    const fov = Math.min(w, h) * 0.92;

    const proj = mindPalace.nodes.map((n, idx) => {
      const wobble = Math.sin(t * 0.9 + idx * 0.25) * 0.015;
      const x1 = n.x * cosY - n.z * sinY;
      const z1 = n.x * sinY + n.z * cosY;
      const y2 = (n.y + wobble) * cosP - z1 * sinP;
      const z2 = (n.y + wobble) * sinP + z1 * cosP + 2.8;
      const scale = fov / Math.max(0.5, z2);
      return {
        sx: w * 0.5 + x1 * scale,
        sy: h * 0.5 + y2 * scale,
        z: z2,
        scale,
        node: n
      };
    });

    // Soft volumetric nebula clouds behind cluster hubs
    c.save();
    c.globalCompositeOperation = 'screen';
    mindPalace.clusters.forEach((cl, ci) => {
      const hub = proj[ci * 37];
      const rad = Math.min(w, h) * 0.22;
      const g = c.createRadialGradient(hub.sx, hub.sy, 2, hub.sx, hub.sy, rad);
      g.addColorStop(0, cl.color + '2e');
      g.addColorStop(1, '#00000000');
      c.fillStyle = g;
      c.beginPath();
      c.arc(hub.sx, hub.sy, rad, 0, Math.PI * 2);
      c.fill();
    });
    c.restore();

    // Synaptic filaments
    c.lineWidth = 1;
    mindPalace.links.forEach(([a, b]) => {
      const pa = proj[a], pb = proj[b];
      const cl = mindPalace.clusters[pa.node.cluster];
      c.strokeStyle = isXray ? 'rgba(73, 197, 177, 0.34)' : cl.color + '30';
      c.beginPath();
      c.moveTo(pa.sx, pa.sy);
      c.lineTo(pb.sx, pb.sy);
      c.stroke();
    });

    // Depth-sorted nodes
    const order = proj.map((_, i) => i).sort((a, b) => proj[b].z - proj[a].z);
    order.forEach((i) => {
      const p = proj[i];
      const cl = mindPalace.clusters[p.node.cluster];
      const r = Math.max(1.2, p.node.r * (p.scale / (Math.min(w, h) * 0.32)));
      c.fillStyle = p.node.hub ? '#ffffff' : cl.color;
      c.globalAlpha = Math.max(0.25, Math.min(1, 3.3 - p.z * 0.72));
      c.beginPath();
      c.arc(p.sx, p.sy, r, 0, Math.PI * 2);
      c.fill();

      if (p.node.hub) {
        c.globalAlpha = 0.92;
        c.font = `500 ${Math.max(11, Math.round(w * 0.0135))}px "JetBrains Mono", monospace`;
        c.fillStyle = '#eef1f5';
        c.fillText(p.node.label, p.sx + r + 8, p.sy + 4);
      }
    });
    c.globalAlpha = 1;

    if (isXray) {
      // Frustum culling bounding boxes around clusters
      c.strokeStyle = 'rgba(232, 168, 72, 0.55)';
      c.setLineDash([4, 4]);
      mindPalace.clusters.forEach((_, ci) => {
        const hub = proj[ci * 37];
        const box = 72;
        c.strokeRect(hub.sx - box * 0.5, hub.sy - box * 0.5, box, box);
      });
      c.setLineDash([]);
    }
  }

  function stepAlife() {
    const { gw, gh, trail, nextTrail, agents, agentCount, imgData } = alifeSim;
    const sensorDist = 4.2;
    const sensorAngle = 0.52;
    const turnSpeed = 0.36;
    const px = state.pointer.x * gw;
    const py = state.pointer.y * gh;

    for (let i = 0; i < agentCount; i++) {
      let x = agents[i * 3];
      let y = agents[i * 3 + 1];
      let a = agents[i * 3 + 2];

      const sample = (ang) => {
        const sx = (Math.round(x + Math.cos(ang) * sensorDist) + gw) % gw;
        const sy = (Math.round(y + Math.sin(ang) * sensorDist) + gh) % gh;
        return trail[sy * gw + sx];
      };

      const fl = sample(a - sensorAngle);
      const fc = sample(a);
      const fr = sample(a + sensorAngle);

      if (fc > fl && fc > fr) {
        // stay straight
      } else if (fl > fr) {
        a -= turnSpeed;
      } else if (fr > fl) {
        a += turnSpeed;
      } else {
        a += (Math.random() - 0.5) * 0.5;
      }

      // Gently pull toward interactive pointer nutrient source
      if (state.pointer.active) {
        const dx = px - x;
        const dy = py - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 38 && dist > 1) {
          const targetA = Math.atan2(dy, dx);
          a += Math.sin(targetA - a) * 0.28;
        }
      }

      x = (x + Math.cos(a) * 1.15 + gw) % gw;
      y = (y + Math.sin(a) * 1.15 + gh) % gh;

      agents[i * 3] = x;
      agents[i * 3 + 1] = y;
      agents[i * 3 + 2] = a;

      const idx = Math.floor(y) * gw + Math.floor(x);
      trail[idx] = Math.min(1, trail[idx] + 0.55);
    }

    // Diffuse + decay trail grid
    const data = imgData.data;
    for (let y = 0; y < gh; y++) {
      const ym = ((y - 1 + gh) % gh) * gw;
      const y0 = y * gw;
      const yp = ((y + 1) % gh) * gw;
      for (let x = 0; x < gw; x++) {
        const xm = (x - 1 + gw) % gw;
        const xp = (x + 1) % gw;
        const avg = (
          trail[ym + xm] + trail[ym + x] + trail[ym + xp] +
          trail[y0 + xm] + trail[y0 + x] * 2 + trail[y0 + xp] +
          trail[yp + xm] + trail[yp + x] + trail[yp + xp]
        ) / 10;
        const v = avg * 0.935;
        nextTrail[y0 + x] = v;

        const p = (y0 + x) * 4;
        const glow = Math.pow(v, 0.85);
        data[p] = Math.min(255, Math.round(12 + glow * 115 + Math.pow(v, 2.2) * 135));
        data[p + 1] = Math.min(255, Math.round(18 + glow * 215));
        data[p + 2] = Math.min(255, Math.round(24 + glow * 170));
        data[p + 3] = 255;
      }
    }
    trail.set(nextTrail);
    alifeSim.imgCtx.putImageData(imgData, 0, 0);
  }

  function drawAlife(c, w, h, t, isXray) {
    stepAlife();
    c.imageSmoothingEnabled = true;
    c.drawImage(alifeSim.imgCanvas, 0, 0, w, h);

    // Subtle caustic water shimmer lines on top
    c.save();
    c.globalCompositeOperation = 'screen';
    c.strokeStyle = 'rgba(232, 168, 72, 0.16)';
    c.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      const baseY = h * (0.14 + i * 0.15);
      for (let x = 0; x <= w; x += w / 24) {
        const y = baseY + Math.sin(x * 0.015 + t * 1.6 + i) * 14;
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    }
    c.restore();

    if (isXray) {
      c.save();
      c.strokeStyle = 'rgba(232, 168, 72, 0.72)';
      c.lineWidth = 1;
      for (let i = 0; i < 120; i++) {
        const ax = (alifeSim.agents[i * 3] / alifeSim.gw) * w;
        const ay = (alifeSim.agents[i * 3 + 1] / alifeSim.gh) * h;
        const ang = alifeSim.agents[i * 3 + 2];
        c.beginPath();
        c.moveTo(ax, ay);
        c.lineTo(ax + Math.cos(ang) * 14, ay + Math.sin(ang) * 14);
        c.stroke();
      }
      c.restore();
    }
  }

  function renderActiveScene(targetCtx, w, h, t, isXray) {
    switch (state.conceptId) {
      case 'terrarium': drawTerrarium(targetCtx, w, h, t, isXray); break;
      case 'blackhole': drawBlackHole(targetCtx, w, h, t, isXray); break;
      case 'gi': drawRadianceGI(targetCtx, w, h, t, isXray); break;
      case 'mindpalace': drawMindPalace(targetCtx, w, h, t, isXray); break;
      case 'alife': drawAlife(targetCtx, w, h, t, isXray); break;
    }
  }

  // --- Main Animation Loop with Live Split-Screen Raw 0.5x vs FSR Visual Compare ---
  let lastFrame = performance.now();
  let frameCounter = 0;
  let fpsTimer = lastFrame;

  function frame(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    state.time += dt;

    frameCounter++;
    if (now - fpsTimer >= 500) {
      state.fps = Math.round((frameCounter * 1000) / (now - fpsTimer));
      fpsReadout.textContent = `${state.fps} fps`;
      frameCounter = 0;
      fpsTimer = now;
    }

    resizeCanvas();
    const w = canvas.width;
    const h = canvas.height;

    const isXray = state.viewMode === 'xray';
    renderActiveScene(ctx, w, h, state.time, isXray);

    // Split Compare: visually render left side as visibly coarse low-res raw pass + pixel grid
    if (state.viewMode === 'split') {
      const splitX = Math.round(w * state.splitPos);
      const downFactor = state.device === 'phone' ? 0.14 : 0.18;
      const lw = Math.max(48, Math.round(w * downFactor));
      const lh = Math.max(32, Math.round(h * downFactor));

      if (lowCanvas.width !== lw || lowCanvas.height !== lh) {
        lowCanvas.width = lw;
        lowCanvas.height = lh;
      }

      lowCtx.imageSmoothingEnabled = false;
      lowCtx.drawImage(canvas, 0, 0, lw, lh);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(lowCanvas, 0, 0, lw, lh, 0, 0, w, h);

      // Subtle low-res pixel grid + slight desaturation to highlight pre-RCAS softness
      ctx.fillStyle = 'rgba(10, 14, 20, 0.16)';
      ctx.fillRect(0, 0, splitX, h);

      const cell = Math.max(5, Math.round(w / lw));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 0; gx < splitX; gx += cell) {
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, h);
      }
      for (let gy = 0; gy < h; gy += cell) {
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(splitX, gy + 0.5);
      }
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }

  // Initialize
  resizeCanvas();
  renderConceptInfo();
  renderPipelineStage();
  updateViewModeUI();
  requestAnimationFrame(frame);
})();
