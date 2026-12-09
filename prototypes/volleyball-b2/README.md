# Volleyball Career — B2 3D model

Isolated B2 model study. This branch is stacked on the approved B1 workstream and must not be merged into `main`.

## Preview

Open `index.html` in a modern browser with WebGL enabled and internet access. Three.js 0.169.0 is loaded as an ES module from jsDelivr; no build step is required.

- Drag to orbit the model.
- Use the wheel to zoom.
- Pause/resume the ball's slow display rotation.
- Reset the camera.

## What B2 implements

- Italy geometry derived from Natural Earth 1:50m country polygons, including mainland, Sicily and Sardinia.
- Extruded land masses with visible side walls.
- Procedural stylized elevation and restrained contour strokes.
- Blue/yellow volleyball with curved panel surfaces, seams and material response; no logo, text or brand mark.
- Graphite studio lighting, shadows, orbit and responsive canvas sizing.
- Static explanatory fallback when WebGL/Three.js initialization fails.

## Explicit limitations

- Natural Earth is generalized cartography, not survey-grade coastline data.
- The elevation is procedural visual relief, not a measured DEM.
- The visual reference is the blue/yellow Mikasa V200W: the official product material describes an 18-panel design and a double-dimpled microfiber surface. This prototype uses an original, simplified 18-panel-style mesh and procedural dimple texture, without any logo, lettering or brand mark; it is not a certified or exact product replica. Reference: https://mikasasports.com/shop/indoor-volleyball/v200w/ and https://mikasasports.com/the-new-v200w/
- No gravity, collision, bounce, trajectory, soft-body deformation, city marker or real career data is implemented. Those belong to B3/B4/C.
- Three.js is loaded from CDN for this isolated prototype; this is not a production dependency.
- Performance must be measured on the target iMac and mobile devices; no frame-rate guarantee is made.

## Source and licensing

- Italy polygon source: Natural Earth 1:50m Admin 0 countries, public-domain cartographic data. Source repository: https://github.com/martynafford/natural-earth-geojson
- Natural Earth overview and terms: https://www.naturalearthdata.com/
- Three.js 0.169.0: https://threejs.org/ (MIT license).

No production pages, navigation, analytics, legal content, hosting, DNS or deploy configuration are changed.
