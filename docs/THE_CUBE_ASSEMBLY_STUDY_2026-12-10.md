# THE CUBE ASSEMBLY — Three.js geometry study

**Branch:** `feature/landing-page-core-cinematic`  
**Path:** `lab/the-cube-assembly/index.html`  
**Status:** isolated geometry/interaction experiment; awaiting browser and user review.  
**Production:** unchanged.

## Design intent

Replace the previous stack-of-planes reading with a recognisable, incomplete cube whose structural components occupy distinct positions in real 3D space. Preserve the graphite / smoked-glass / satin-metal palette and the restrained lime nucleus.

## Constructed geometry

- Six independent face groups, each built from bevelled extruded structural geometry, an inset translucent plate, four machined perimeter rails and corner fasteners.
- Face groups are oriented from a local +Z plane onto the six cube normals using quaternions.
- Twelve edge rails bridge the eight cube vertices.
- Eight independent corner-lock blocks with contact pins.
- A central metal cage, emissive polyhedral nucleus, inner light element and restrained glow volume.
- Perspective camera and studio key, fill, rim and hemispheric lighting; a soft shadow receiver and real shadow-map support for contact/depth cues.

The face frames have real thickness and visible edge treatment. The assembly includes separate face, edge and corner groups rather than six monolithic cubes.

## Interaction choreography

1. **Fragmented:** all six faces, twelve edge rails and eight corner locks are offset and rotated away from their final mating positions; the nucleus remains visible.
2. **Ignition:** activating the central semantic button raises the nucleus emission.
3. **Assembly:** component groups translate and rotate toward their designed final positions using deterministic easing and staggered face timing.
4. **Lock:** the edge and corner geometry settles; the nucleus becomes the internal light source.
5. **Transition:** a restrained radial light wipe fills the scene. This study stops at completion; homepage navigation is intentionally not wired yet.

Reset returns the experiment to the fragmented state. Keyboard activation uses the native button behavior; pointer and touch use the same control.

## Technical constraints

- Three.js pinned to 0.169.0 via jsDelivr dynamic import; network required.
- Procedural geometry only; no external model, texture, HDRI or post-processing.
- Pixel ratio capped at 1.35; ResizeObserver updates camera and renderer.
- Animation loop pauses when document is hidden.
- Reduced-motion path skips the long assembly sequence.
- WebGL/import failure exposes a static CSS cube fallback and keeps a simplified activation path.
- This is a prototype, not an integrated route; no production files are touched.

## Validation still required

- Browser run and visual inspection; verify object reads as a cube before activation.
- Confirm faces meet without visible gaps/intersections and corner locks align with edge rails.
- Assess whether motion has weight and precise mechanical intent rather than arbitrary drifting.
- Test on the reference Intel iMac and a modern mobile device; record load time, FPS and memory behavior.
- Inspect console, resize, context loss, keyboard focus, touch hit area and reduced-motion behavior.
- Review fallback fidelity and offline/CDN failure behavior.
- User approval before any integration work.

**No homepage, shared assets, main branch, PR, merge, hosting or deployment changes.**
