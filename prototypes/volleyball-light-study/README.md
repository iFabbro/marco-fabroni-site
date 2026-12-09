# Volleyball Career — Laminar City Flow Study

Standalone visual experiment for the volleyball-career concept. This branch extends the isolated light study and remains outside the production site.

## Preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/prototypes/volleyball-light-study/`.

Three.js 0.169.0 is loaded as an ES module from jsDelivr. No build step is required; internet access and WebGL are needed.

## Study goals

- Preserve the graphite studio and suspended 3D Italy terrain.
- Use one slim luminous laser-like beam with a compact moving light trail.
- Route the flow through approximate real coordinates of the clubs' cities, in provisional chronological order.
- Do not render separate city markers or luminous dots in this stage.
- Close the final-to-first segment so the animation loops continuously.
- Keep the camera and terrain static, with north at the top of the frame.
- Respect `prefers-reduced-motion` by showing a static trace.

## Coordinate and chronology caveat

The route uses approximate city coordinates for Macerata, Osimo, Perugia, Cagliari, Gioia del Colle, Castellana Grotte, Pineto, Latina, Modena, Segrate, Corigliano, Sora, Siena, Reggio Emilia, Lagonegro, Porto Viro, Catania, Sarroch and Alessano. This is a visual prototype, not an authoritative career timeline. The city sequence and club-season mapping must be reconciled against the user's definitive career record before any production integration. City names are kept out of the rendered scene.

The closed last-to-first segment is a visual continuity device, not a claim about a real-world journey.

## Important limits

This is a visual composition, not a fluid-dynamics or optical simulation. The filaments are parallel tube meshes; no Navier–Stokes flow, physical diffusion, reflection, refraction or terrain interaction is modelled. Natural Earth 1:50M is generalized cartography; terrain elevation is procedural, not measured. Performance has not been benchmarked on the target iMac or mobile devices. No frame-rate guarantee is made.

No production page, navigation, analytics, legal content, hosting, DNS or deploy configuration is changed.

## Cartografia

La sagoma dell'Italia è ricavata dalla geometria GeoJSON **Natural Earth 1:50m, Admin 0 Countries** (`italy-natural-earth-50m.json`), estratta dal feature `Italy` del dataset Natural Earth. La stessa proiezione geografica alimenta costa estrusa, terreno e traiettoria. Natural Earth è distribuito come dato cartografico di pubblico dominio. La geometria è generalizzata a scala 1:50m e non è adatta a misure catastali o navigazione.
