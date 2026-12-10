# THE CORE — Refined Three.js study

**Branch:** `feature/landing-page-core-cinematic`  
**Path:** `lab/the-core-threejs-refined/index.html`  
**Status:** isolated visual/interaction experiment; awaiting user review.  
**Production:** unchanged.

## Purpose

This is a new, separate Three.js study following the user's selection of Three.js as the primary renderer. It does not replace or edit either `lab/the-core-assembly/` (the approved SVG/CSS visual baseline) or `lab/core-interaction-proof/` (the first renderer comparison).

## Art direction carried forward

- Board 03 — THE CORE ASSEMBLY, with Monolith restraint.
- Three principal structural layers: rear framed plane, translucent middle plane, and outer graphite frame.
- Compact central socket and lime-lit core.
- Satin graphite, smoked translucent glass, restrained metal highlights.
- Asymmetric placement, perspective camera, soft studio key/fill/rim lighting.
- No environment-map dependency, particle field, random motion, continuous object spin, or post-processing stack.

## Interaction

The central nucleus is the only primary visible control. Pointer, touch and native keyboard activation are provided by a semantic button. The sequence is deterministic:

1. Idle: restrained core pulse.
2. Activating: core emission rises.
3. Assembling: rear plane, middle plane and outer frame settle in order.
4. Locking: core light and connection details intensify.
5. Transitioning: core-originating radial light fills the panel.
6. Complete: the test stops for inspection; it does not navigate to the public site.

Reset returns the layers and light to their initial state. Reduced-motion mode skips the long assembly. WebGL initialization failure reveals a static CSS fallback and keeps a simplified interaction available.

## Technical implementation

- Single self-contained HTML experiment.
- Three.js pinned to `0.169.0`, imported on demand from jsDelivr.
- Procedural geometry: beveled ExtrudeGeometry structural ring, BoxGeometry planes/housing, tube connections, core and soft shadow.
- MeshStandardMaterial / MeshPhysicalMaterial, controlled emissive core and point light.
- Pixel ratio capped at 1.5; ResizeObserver updates camera and renderer dimensions.
- Animation loop pauses when the document is hidden.
- No assets or files from the original prototype are modified.

## Known limitations / validation still required

- The scene is a refined direction study, not final production art.
- CDN import requires network access. A local vendored dependency or an approved static fallback strategy must be selected before production.
- No automated browser test, real-device FPS measurement, memory profiling, WebGL-loss test or accessibility audit has yet been run.
- The CSS static fallback is intentionally simplified and is not yet a visual match for the full Three.js object.
- The final full-screen transition and homepage handoff are not wired in this isolated study.

## Review checklist

- [ ] User confirms the object feels more premium and architecturally credible than the first proof.
- [ ] Review layer separation, proportions, glass readability and lime intensity.
- [ ] Review core hit target alignment on desktop and mobile.
- [ ] Test the assembly sequence and reset.
- [ ] Test the reference Intel iMac and a modern mobile device.
- [ ] Record frame rate, initialization time and any visual artifacts.
- [ ] Refine geometry/materials before integration.

**Scope:** no homepage, production route, shared CSS/JS, main branch, PR, merge, hosting or deployment changes.
