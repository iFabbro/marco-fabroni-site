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
- No visible city markers, dots, city labels, decorative route nodes, particles or second beam.
- `prefers-reduced-motion` leaves a static visible trace.

### Shader behavior

The fragment shader computes the wrapped distance behind the moving head and discards fragments outside the permitted wake:

```glsl
float behind=mod(phase-vUv.x+1.0,1.0);
if(behind>0.22)discard;
```

This is a hard visibility boundary, not merely a reduction in opacity. Preserve this behavior: do not reintroduce a faint full-route tube or a glow ahead of the head.

## City arrival beat

The filament now eases its travel speed as it approaches each chronological city stop and briefly increases the head's brightness at the stop itself. The effect is derived from the same arc-length stop thresholds used by the information panel. It adds no geometry, markers, particles, extra beams or route preview; the approved map transform, route curve, clipping boundary and stop synchronization remain unchanged. The effect is disabled with the animation when `prefers-reduced-motion` is active.

## Category reconciliation — 9 December 2026

Seven previously empty season levels were filled and their evidence URLs/titles stored directly on the season records in `career-route.json`: Modena 2010–11 (A1), Segrate 2011–12 (A2), Corigliano 2012–13 and 2013–14 (A2), Sora 2014–15 and 2015–16 (A2, with promotion to SuperLega in 2015–16), and Aurispa Alessano 2024–25 (A3). The Corigliano season classifications are retained as secondary-source evidence. The two Lube seasons (1997–98 and 1998–99) remain marked as disputed and must not be collapsed into a single asserted category.

## Route data model — schema version 2

The route data is stored in `career-route.json`. Its normalized model separates:

- `clubs`: canonical club names and historical aliases;
- `locations`: canonical city records and approximate coordinates;
- `seasons`: individual seasons, with level and evidence status;
- `route_stops`: chronological club stints linked by IDs to a club, city and one or more seasons;
- `candidate_stops`: unresolved candidate affiliations excluded from the active route.

The top-level `cities` array is retained as a **renderer-compatibility projection**: one ordered coordinate vertex per active route stop. It can repeat a physical city when the career returns there (for example Siena in 2020–21). It is not the canonical city catalogue; use `locations` for that. The renderer currently consumes this projection to preserve the approved geometry and animation implementation. The information panel reads the normalized `route_stops`, `clubs`, `locations` and `seasons` records; it does not infer career details from the compatibility array.

The active chronology runs from Lube Macerata through Sarlux Sarroch (2023–24), then Aurispa Alessano (2024–25). The athlete directly confirmed the club affiliation and that home matches were played in Tricase. The source name Aurispa Links per la Vita Lecce is retained as a documentary alias. Tricase is the route location for the home-match venue; its coordinates are approximate town-centre coordinates, not exact venue coordinates.

The Lube 1997–99 categories remain explicitly disputed: the biographical summary describes one season in C and one in B1, while the LegaVolley profile records 1998–99 as Lube Banca Marche Treia A1. Do not silently choose one interpretation.

Coordinates remain approximate, not verified venue coordinates. The route's closed final-to-first segment is an animation-loop device, not a claim about a real-world journey. No city names or markers are rendered on the map. A compact information strip below the map displays the active club, season, location and category while the luminous head travels through the corresponding route segment. Its progress thresholds are derived from the exact Catmull–Rom control-point parameters and converted into the same cached arc-length domain used by `TubeGeometry`. Each stop therefore changes at its own geographic vertex, not at a nearest-point estimate or an equal time interval. Repeated cities remain separate chronological stops because each occurrence has its own ordered control-point index. Runtime guards fail closed if stop order, club/location/season references, or renderer coordinates drift out of alignment. It adds no markers or labels to the map.

The source matrix and evidence notes are maintained in [VERIFICA_FONTI_CARRIERA_2026-12-09.md](../../docs/VERIFICA_FONTI_CARRIERA_2026-12-09.md).

## Explicit exclusions

- No volleyball, ball model, ball physics, impacts or impact waves in the approved direction.
- No DEM, procedural elevation, terrain mesh, mountains or contour lines.
- No visible city markers, dots, labels or route nodes.
- No animated map, camera movement, orbit controls or zoom controls.
- No production page, navigation, analytics, legal content, hosting, DNS or deploy configuration changes.

## Technical limits and verification

This is a controlled visual composition, not a fluid-dynamics or optical simulation. The beam shader animates light intensity along a tube mesh; it does not simulate laser propagation, reflection, refraction or physical interaction with the surface.

Natural Earth 1:10m is generalized cartography, not survey-grade or cadastral data. The shallow extrusion is a presentation treatment, not geographic elevation.

**Visual verification recorded on 9 December 2026:** the user loaded the latest branch locally and confirmed that no route trace is visible ahead of the luminous head. The map orientation, flat graphite treatment and moving flow were explicitly approved visually.

**Data reconciliation recorded on 9 December 2026:** the career model now separates clubs, locations, seasons and chronological stints. The source matrix documents remaining discrepancies and evidence strength. The route is still provisional and must be confirmed by the athlete before publication.

**Not yet verified:** automated browser testing, mobile visual review, reduced-motion behavior on a real device, performance benchmarking, accessibility audit and fallback behavior when WebGL/CDN access is unavailable. Do not claim these checks have passed until they are run.

## Next development gate

1. Preserve the approved map, camera, shader clipping and motion style as a visual baseline.
2. Confirm unresolved season details and the 2024–25 affiliation with primary sources or the athlete's own documentary record.
3. Verify city coordinates against the actual club venues; do not infer them from ambiguous club names.
4. Only after route data approval, design the next information layer (season, club and category) without introducing permanent visual clutter.
5. Keep all work on the isolated prototype branch until the user separately approves production integration.

The detailed project checkpoint is maintained in [the career prototype status document](../../docs/PROTOTYPE_CARRIERA_STATO_2026-12-09.md).


## Athlete confirmation — 2024–25

The athlete confirmed playing for Aurispa Alessano and playing home matches in Tricase. The route model separates the club's Alessano identity from Tricase as the home-match location. Tricase coordinates `[18.35421, 39.93018]` are an approximate town-centre reference, not a surveyed Palazzetto dello Sport coordinate.
