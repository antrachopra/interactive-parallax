# BEYOND THE HORIZON — Interactive Parallax Scrolling Experience

An immersive multi-layered parallax scrolling expedition across deep orbital space, an exoplanetary canyon descent, and the Singularity Gate transition.

## Project Overview

BEYOND THE HORIZON showcases scroll-choreographed storytelling where foreground, mid-ground, and background elements translate, scale, and rotate at distinct speeds tied directly to scroll progress.

## Features

- **Six Atmospheric Chapters**:
  1. `Prologue`: Five-layer vertical & split-headline parallax combining a starfield `<canvas>`, deep-space nebula backdrop, eclipsed corona, orbital station vector silhouette, and foreground mountain ridges.
  2. `Orbital Drift`: Multi-directional planetary rings, asteroid layers, and drifting log cards moving at independent scroll speeds.
  3. `Exoplanet Descent`: Layered canyon vista, drifting bioluminescent mist, foreground basalt ridges, and a scroll-scrubbed Vanguard Probe flight path.
  4. `Horizon Array`: Staggered parallax discovery cards detailing frontier propulsion and sensor systems.
  5. `Singularity Gate`: Pinned `ScrollTrigger` transition expanding concentric aperture rings and solar dawn glow.
  6. `Epilogue`: Rising horizon ridge reveal, division selector (`Cartographer`, `Astrophysicist`, `Horizon Pilot`), and validated Expedition Boarding Pass terminal.
- **Velocity-Reactive Starfield**: HTML5 `<canvas>` multi-depth starfield that stretches subtly with scroll speed.
- **Navigation & Telemetry HUD**: Live `DIST (LY)` distance readout, right-side chapter progress rail, desktop scroll-spy links, and responsive mobile drawer.

## Technologies Used

- **GSAP 3.12.5 + ScrollTrigger** (vendored locally under `assets/vendor/`) with a lightweight native scroll fallback and `prefers-reduced-motion` support.
- **HTML5 & CSS3**: Multi-plane atmospheric layering, custom SVG landscapes, responsive layout breakpoints.
- **Vanilla JavaScript (ES6+)**: Starfield canvas renderer, `IntersectionObserver` active chapter tracking, and form validation.

## Installation Instructions

GSAP and ScrollTrigger are included locally in `assets/vendor/`, so no `npm install` or build step is needed.

```bash
git clone https://github.com/antrachopra/techfest-interactive-parallax.git
cd techfest-interactive-parallax
```

## Steps to Run Locally

1. **Using Python's built-in HTTP server (recommended)**:
   ```bash
   python -m http.server 8103
   ```
   Then open `http://127.0.0.1:8103` in your browser.
2. **Direct File Open**: Open `index.html` directly in any modern browser.

## Screenshots

![BEYOND THE HORIZON Parallax Hero Preview](screenshots/preview.png)
