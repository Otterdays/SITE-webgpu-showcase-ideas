<div align="center">

<img src="./assets/hero-banner.svg" alt="webgpu-showcase-ideas — Interactive visual and architecture blueprint for five flagship WebGPU showcase concepts" width="100%" />

# webgpu-showcase-ideas

**Standalone, zero-dependency interactive blueprint comparing five flagship WebGPU + FSR real-time showcase concepts with live canvas simulations, split-screen upscaling inspection, and adaptive frame budgets.**

<p align="center">
  <a href="#showcase-concepts"><img src="https://img.shields.io/badge/Blueprint-5_Concepts-E8A848?style=for-the-badge&amp;labelColor=12151B" alt="Blueprint: 5 Concepts" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Stack-HTML_CSS_JS-49C5B1?style=for-the-badge&amp;labelColor=12151B" alt="Stack: HTML CSS JS" /></a>
  <a href="#rendering-pipeline"><img src="https://img.shields.io/badge/Pipeline-WebGPU_%2B_FSR-5AA9E6?style=for-the-badge&amp;labelColor=12151B" alt="Pipeline: WebGPU + FSR" /></a>
  <br />
  <a href="#highlights"><img src="https://img.shields.io/badge/Budgets-60Hz_/_120Hz-D9785F?style=for-the-badge&amp;labelColor=12151B" alt="Budgets: 60Hz / 120Hz" /></a>
  <a href="https://github.com/Otterdays/SITE-webgpu-showcase-ideas/stargazers"><img src="https://img.shields.io/github/stars/Otterdays/SITE-webgpu-showcase-ideas?style=for-the-badge&amp;labelColor=12151B&amp;color=E8A848&amp;logo=github&amp;logoColor=white" alt="GitHub Stars" /></a>
  <a href="https://github.com/Otterdays/SITE-webgpu-showcase-ideas/commits"><img src="https://img.shields.io/github/last-commit/Otterdays/SITE-webgpu-showcase-ideas?style=for-the-badge&amp;labelColor=12151B&amp;color=5AA9E6" alt="Last Commit" /></a>
</p>

<p align="center">
  <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
  <a href="#showcase-concepts">Concepts</a> &nbsp;·&nbsp;
  <a href="#rendering-pipeline">Pipeline</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#controls">Controls</a> &nbsp;·&nbsp;
  <a href="#project-structure">Structure</a>
</p>

</div>

---

## Highlights

- **Zero build step, zero runtime dependencies** — pure `index.html`, `styles.css`, and `app.js` run directly in any modern browser.
- **Interactive split-compare stage** — drag the wipe divider to compare simulated raw half-resolution internal passes against reconstructed temporal + FSR RCAS output, or toggle **Final Output** and **X-Ray Vectors**.
- **Dual device budget profiles** — switch between **Laptop 120Hz** and **Phone 60Hz** to inspect per-pass millisecond budgets and adaptive scaling rules.
- **5-stage WebGPU & FSR walkthrough** — interactive pipeline strip covering GPU compute/culling, half-res shading, motion vectors & jitter, temporal + FSR EASU, and RCAS & governor.
- **Shortlist & notes workflow** — compare all five directions in a side-by-side matrix, shortlist favorites, and jot down personal notes per concept.

---

## Showcase Concepts

| # | Concept | Visual Hook | Core WebGPU Tech |
| :---: | :--- | :--- | :--- |
| `1` | **Living Glass Terrarium** | Sealed miniature world in refractive glass with reactive custom creatures | PBR glass refraction, GPU skeletal/IK compute, volumetric mist, FSR RCAS |
| `2` | **Relativistic Black Hole** | Gravitational lensing and relativistic plasma you can stir with one finger | Geodesic raymarch, Navier-Stokes compute, motion-vector TAAU + FSR |
| `3` | **Zero-Mesh GI World** | Carvable math-only architecture with real-time colored bounced lighting | SDF raymarching, Radiance Cascades compute, spatial-temporal denoiser |
| `4` | **Living Mind Palace** | 3D cosmos mapping ideas, papers, code, and cross-disciplinary links | GPU compute clustering & particle simulation |
| `5` | **Artificial Life Engine** | Hypnotic self-organizing organisms weaving glowing networks under touch | Ping-pong compute textures, 500k agent scatter, separable blur, FSR RCAS |

---

## Rendering Pipeline

Each concept models the same five-stage reconstruction pipeline designed to keep complex visuals smooth on both laptops and phones:

```mermaid
flowchart LR
    A["1. GPU Compute & Culling (~1.4 ms)"] --> B["2. Half-Res Shading (~3.8 ms)"]
    B --> C["3. Motion Vectors & Jitter (~0.6 ms)"]
    C --> D["4. Temporal + FSR EASU (~1.2 ms)"]
    D --> E["5. RCAS & Governor (~0.5 ms)"]
```

---

## Quick Start

Open [`index.html`](./index.html) directly in a browser, or serve the folder locally:

```bash
git clone https://github.com/Otterdays/SITE-webgpu-showcase-ideas.git
cd SITE-webgpu-showcase-ideas
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Controls

| Input | Action |
| :--- | :--- |
| `1`–`5` | Switch between the five showcase concepts |
| `←` / `→` | Move the split-screen comparison bar when focused |
| **Pointer drag / click** | Interact with the active concept canvas simulation |
| **View mode buttons** | Toggle `Split Compare`, `Final Output`, or `X-Ray Vectors` |
| **Device budget toggle** | Compare `Laptop 120Hz` vs. `Phone 60Hz` pass timings |

---

## Project Structure

```text
SITE-webgpu-showcase-ideas/
├── assets/
│   └── hero-banner.svg    # GitHub-safe SVG hero banner
├── .gitignore             # Ignores .DS_Store and node_modules/
├── app.js                 # Concept definitions, canvas simulations & UI state (1,815 lines)
├── index.html             # Semantic blueprint layout & controls (221 lines)
├── README.md              # Repository overview
└── styles.css             # Dark studio design tokens & responsive layout (873 lines)
```

---

<div align="center">

<sub>Maintained by <a href="https://github.com/Otterdays">Otterdays</a> · Standalone local WebGPU blueprint &nbsp;·&nbsp; <a href="#webgpu-showcase-ideas">Back to top ↑</a></sub>

</div>
