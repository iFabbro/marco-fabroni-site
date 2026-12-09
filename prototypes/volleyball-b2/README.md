# Volleyball Career — B3 ball physics

Isolated B3 physics study, stacked on the B2 model branch. This branch is stacked on the approved B1 workstream and must not be merged into `main`.

## Preview

Open `index.html` through a local HTTP server in a modern browser with WebGL enabled and internet access. Three.js 0.169.0 is loaded as an ES module from jsDelivr; no build step is required.

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/prototypes/volleyball-b2/` from the repository root.

The map and camera remain fixed. B3 animates only the ball; resize adapts the renderer without changing the camera pose.

## What B2 provides

- Italy geometry derived from Natural Earth 1:50m country polygons, including mainland, Sicily and Sardinia.
- Extruded land masses with visible side walls.
- Procedural stylized elevation and restrained contour strokes.
- An original classic-white volleyball model with an ivory shell, restrained grey panel seams and subtle dimple texture.
- Fixed camera, fixed map and fixed ball; no shadows or animated scene elements.
- Static explanatory fallback when WebGL/Three.js initialization fails.

## B3 physics implementation

- Gravity and frame-delta clamping for stable integration.
- Collision detection against the procedural terrain surface, only where the ball is over the Italy geometry.
- Restitution and horizontal damping at impact.
- Directional impulses between illustrative test waypoints to demonstrate travel; these are not real cities or career stops.
- Ball rotation derived from translational velocity, with no idle spin.
- Short squash/stretch response at impact, kept separate from rigid-body position and velocity.
- No map animation, camera movement, shadows, impact waves, real career data or city markers; those remain outside B3.

## Explicit limitations

- Natural Earth is generalized cartography, not survey-grade coastline data.
- The elevation is procedural visual relief, not a measured DEM.
- The visual reference is the classic white Mikasa specific branded model. Official product material describes an 18-panel design and a double-dimpled microfiber surface. This is an original, simplified visual interpretation, not an exact or certified product replica. It contains no Mikasa logo, name, lettering or other brand mark. References: https://mikasasports.com/shop/indoor-volleyball/v200w/ and https://mikasasports.com/the-new-v200w/
- B2 contains no gravity, collision, bounce, trajectory, rotation, deformation, city marker or real career data. B3 is reserved exclusively for the ball's physical movement; the map and camera remain fixed.
- B4 will separately address the localized topographic impact signal.
- Three.js is loaded from CDN for this isolated prototype; this is not a production dependency.
- Performance must be measured on the target iMac and mobile devices; no frame-rate guarantee is made.

## Source and licensing

- Italy polygon source: Natural Earth 1:50m Admin 0 countries, public-domain cartographic data. Source repository: https://github.com/martynafford/natural-earth-geojson
- Natural Earth overview and terms: https://www.naturalearthdata.com/
- Three.js 0.169.0: https://threejs.org/ (MIT license).

No production pages, navigation, analytics, legal content, hosting, DNS or deploy configuration are changed.
