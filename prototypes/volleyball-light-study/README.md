# Volleyball Career — Flat Italy / Luminous Flow

Standalone visual prototype for the volleyball-career concept. This branch continues the luminous-flow work from PR #63 and #64, while removing the rejected procedural/DEM relief experiments. It remains isolated from the production site.

## Preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/prototypes/volleyball-light-study/`.

Three.js 0.169.0 is loaded as an ES module from jsDelivr. No build step is required; internet access and WebGL are needed.

## Current visual scope

- Recognizable Italy outline from the Natural Earth 1:10m Italy country feature, retaining only the mainland, Sicily and Sardinia; the remaining detached minor-island polygons inside the MultiPolygon are removed.
- Flat graphite top surface with a shallow extruded side wall, to create a suspended object without artificial elevation.
- Fixed, more pronounced tilt around the horizontal axis; an orthographic camera keeps the apparent scale consistent from north to south, without perspective enlargement.
- One fine acid-green filament with a compact, brighter moving head and a soft directional wake; the wake fades progressively behind the head instead of reading as a second beam or a moving dot. The animation speed and overall intensity are restrained.
- The beam follows a closed Catmull–Rom curve through provisional city coordinates; no visible markers, dots, city labels or decorative route nodes are rendered.
- The route is kept slightly above the flat surface in the same geographic coordinate frame.
- `prefers-reduced-motion` leaves a static visible trace.

## Route data and chronology caveat

The provisional route is stored separately in `career-route.json`, rather than embedded in the renderer. Each entry has a stable ID, display name, sequence index and longitude/latitude pair. The renderer validates the coordinate structure before creating the curve. This separates career data from visual code and makes a later chronology correction possible without editing the Three.js scene.

The file currently retains approximate coordinates from the previous study for Macerata, Osimo, Perugia, Cagliari, Gioia del Colle, Castellana Grotte, Pineto, Latina, Modena, Segrate, Corigliano, Sora, Siena, Reggio Emilia, Lagonegro, Porto Viro, Catania, Sarroch and Alessano. The order and membership remain provisional; this is not an authoritative career timeline and must be reconciled against the user's definitive career record before any production integration. City names are data only and are not rendered in the scene.

The closed final-to-first segment is only a visual device to make the animation loop continuously; it is not a claim about a real-world journey.

## Explicit exclusions

- No volleyball, ball physics, impacts or impact waves.
- No DEM, procedural elevation, terrain mesh, mountains or contour lines.
- No visible city markers, dots, labels or route nodes.
- No animated map, camera movement, orbit controls or zoom controls.
- No production page, navigation, analytics, legal content, hosting, DNS or deploy configuration changes.

## Technical limits and verification

This is a controlled visual composition, not a fluid-dynamics or optical simulation. The beam shader animates light intensity along a tube mesh; it does not simulate laser propagation, reflection, refraction or physical interaction with the surface.

Natural Earth 1:10m is generalized cartography, not survey-grade or cadastral data. The separate minor-island point features have been excluded to avoid detached specks and misplaced-looking fragments. The shallow extrusion is a presentation treatment, not geographic elevation. Browser rendering, projection proportions, island visibility, reduced-motion behavior and performance still require local visual review on the target Intel iMac and a mobile viewport. No browser-render or performance pass is claimed by this commit.
