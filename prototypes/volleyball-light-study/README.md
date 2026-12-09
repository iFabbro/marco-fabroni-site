# Volleyball Career — Flat Italy / Luminous Flow

Standalone visual prototype for the volleyball-career concept. This branch continues the luminous-flow work from PR #63 and #64, replacing the rejected ball/physics and procedural-relief experiments with a restrained geographic route visualization. It remains isolated from the production site.

## Preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/prototypes/volleyball-light-study/`.

Three.js 0.169.0 is loaded as an ES module from jsDelivr. No build step is required; internet access and WebGL are needed.

## Current approved visual baseline

The user visually reviewed the current prototype in the local browser on 9 December 2026 and explicitly approved the result.

- Recognizable Italy outline from Natural Earth 1:10m, retaining the mainland, Sicily and Sardinia.
- Flat graphite top surface with a shallow extruded side wall; no artificial elevation, DEM, terrain mesh, mountains or contour lines.
- Fixed frontal composition with geographic north upright, south in the foreground and the map tilted backwards around the horizontal axis.
- Orthographic camera and a fixed geography transform. Do not change the approved camera/map orientation without explicit user approval.
- One fine acid-green filament with a compact, brighter moving head and a soft wake.
- The moving head leads the wake. Shader fragments ahead of the head are discarded, so no route preview or residual line is rendered in front of the light.
- The flow follows a closed Catmull–Rom curve through provisional city coordinates. The closed final-to-first segment is only an animation-loop device, not a claim about a real-world journey.
- No visible city markers, dots, city labels, decorative route nodes, particles or second beam.
- `prefers-reduced-motion` leaves a static visible trace.

### Shader behavior

The fragment shader computes the wrapped distance behind the moving head and discards fragments outside the permitted wake:

```glsl
float behind=mod(phase-vUv.x+1.0,1.0);
if(behind>0.22)discard;
```

This is a hard visibility boundary, not merely a reduction in opacity. Preserve this behavior: do not reintroduce a faint full-route tube or a glow ahead of the head.

## Route data and chronology caveat

The provisional route is stored separately in `career-route.json`, rather than embedded in the renderer. Each entry has a stable ID, display name, sequence index and longitude/latitude pair. The renderer validates the coordinate structure before creating the curve.

The file currently retains approximate coordinates for Macerata, Osimo, Perugia, Cagliari, Gioia del Colle, Castellana Grotte, Pineto, Latina, Modena, Segrate, Corigliano, Sora, Siena, Reggio Emilia, Lagonegro, Porto Viro, Catania, Sarroch and Alessano. The order and membership remain provisional; this is not an authoritative career timeline and must be reconciled against the user's definitive career record before any production integration. City names are data only and are not rendered in the scene.

## Explicit exclusions

- No volleyball, ball model, ball physics, impacts or impact waves in the approved direction.
- No DEM, procedural elevation, terrain mesh, mountains or contour lines.
- No visible city markers, dots, labels or route nodes.
- No animated map, camera movement, orbit controls or zoom controls.
- No production page, navigation, analytics, legal content, hosting, DNS or deploy configuration changes.

## Technical limits and verification

This is a controlled visual composition, not a fluid-dynamics or optical simulation. The beam shader animates light intensity along a tube mesh; it does not simulate laser propagation, reflection, refraction or physical interaction with the surface.

Natural Earth 1:10m is generalized cartography, not survey-grade or cadastral data. The shallow extrusion is a presentation treatment, not geographic elevation.

**Verification recorded on 9 December 2026:** the user loaded the latest branch locally and confirmed that no route trace is visible ahead of the luminous head. The map orientation, flat graphite treatment and moving flow were explicitly approved visually.

**Not yet verified:** automated browser testing, mobile visual review, reduced-motion behavior on a real device, performance benchmarking, accessibility audit and fallback behavior when WebGL/CDN access is unavailable. Do not claim these checks have passed until they are run.

## Next development gate

1. Preserve the approved map, camera, shader clipping and motion style as a visual baseline.
2. Reconcile the route's city membership and order against the user's complete volleyball CV and reliable sources.
3. Verify city coordinates and club home venues; do not infer them from ambiguous club names.
4. Only after route data approval, design the next information layer (season, club and category) without introducing permanent visual clutter.
5. Keep all work on the isolated prototype branch until the user separately approves production integration.

The detailed project checkpoint is maintained in [the career prototype status document](../../docs/PROTOTYPE_CARRIERA_STATO_2026-12-09.md).
