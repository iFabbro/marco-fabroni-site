# Volleyball Career — Luminous Light Study

Standalone visual experiment for the volleyball-career concept. This branch is based on `prototype/volleyball-b2-model` and is not part of the production site.

## Preview

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/prototypes/volleyball-light-study/`.

Three.js 0.169.0 is loaded as an ES module from jsDelivr. No build step is required; internet access and WebGL are needed.

## Study goals

- Preserve the graphite studio and suspended 3D Italy terrain from B2.
- Replace the volleyball with a luminous three-dimensional trace.
- Combine a narrow bright core, a restrained volumetric halo and a moving intensity pulse.
- Animate a closed Catmull–Rom path continuously without camera or map motion.
- Keep the path abstract: no named cities, real career stops, labels or biographical data.
- Respect `prefers-reduced-motion` by showing a static light trace.

## Important limits

This is a visual motion study, not a physical laser/optics simulation. The path is authored graphically and does not model reflection, refraction, scattering or interaction with the terrain. The route points are demonstrative only and must not be interpreted as real locations or career chronology.

Natural Earth 1:50m is generalized cartography; terrain elevation is procedural, not measured. Performance has not been benchmarked on the target iMac or mobile devices. No frame-rate guarantee is made.

No production page, navigation, analytics, legal content, hosting, DNS or deploy configuration is changed.