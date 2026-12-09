# Italy — 3D Cartographic Relief Study

Standalone map-only prototype. This branch is based on `prototype/volleyball-b2-model` and does not target `main`.

## Preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/prototypes/volleyball-map-study/`.

A local HTTP server is required because the prototype fetches its GeoJSON and elevation tiles. Opening the HTML file directly with `file://` is not supported.

## Cartography

- Italy geometry: Natural Earth 1:10m Admin 0 Countries.
- Minor islands: Natural Earth 1:10m Minor Islands extract.
- GeoJSON source is stored locally in this directory; no city coordinates, route points, labels or career data are used.
- Geographic projection: local equirectangular projection with longitude corrected at the central latitude. The same transform is used for coast, land volume and terrain.
- The map is a single static 3D geographic object. No ball, luminous flow, animation, route, markers or physics are included.

## Elevation

The prototype samples Mapzen Terrain Tiles (Terrarium PNG) at zoom 9 from the public AWS S3 bucket. Tilezen's source documentation states that zoom 9 uses EU-DEM over most of Europe, including Italy. The Terrarium channel encoding is decoded to metres and sampled into a regular mesh. The mesh is simplified for the target presentation and the vertical scale is deliberately exaggerated for legibility.

Required attribution:

> Europe terrain data produced using Copernicus data and information funded by the European Union - EU-DEM layers.

Mapzen attribution and data-source documentation:
- https://github.com/tilezen/joerd/blob/master/docs/data-sources.md
- https://github.com/tilezen/joerd/blob/master/docs/attribution.md

Natural Earth:
- https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/
- https://www.naturalearthdata.com/

Natural Earth data is public domain. The terrain tiles are served remotely and require an internet connection. If tile requests fail or CORS prevents reading the PNG pixels, the prototype fails closed: it does not substitute invented elevation values.

## Known limitations and review gate

- Tile coverage and availability must be verified in the target browser; the public S3 endpoint is an external dependency.
- Terrain Tiles are a composite dataset. The exact source can vary by tile; the documented European zoom-9 source is EU-DEM, but this prototype does not inspect each tile's source headers.
- The DEM is a digital elevation model with finite resolution, not survey-grade local topography. The rendered mesh is a simplified visual sampling, not a navigation or engineering surface.
- Browser rendering, camera framing, coastline visibility, DEM coverage, CORS, memory and performance still require manual verification on the target Intel iMac and a mobile viewport.
- No CI workflow is configured for this isolated prototype.

No production page, navigation, analytics, privacy/legal content, hosting, DNS or deploy configuration is changed.
