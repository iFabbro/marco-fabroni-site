# THE CORE — Mechanical Opening Study v2

**Branch:** `feature/the-core-mechanical-opening-v2`  
**Baseline:** `checkpoint/the-core-opening-v1-approved-2026-12-11`  
**Prototype:** `lab/the-core-opening/index.html`  
**Status:** implementation study v2; visual review and device validation still required.  
**Production:** unchanged.

## Objective

Evolve the visually approved v1 opening into a more intentional mechanical action while preserving its approved closed-state silhouette, materials, nucleus, camera language and overall sequence. Version 1 remains immutable on its checkpoint branch.

## Mechanical rig

- Each of the six face assemblies now has a fixed pivot placed on one vertical edge.
- The panel geometry is offset relative to that pivot, so the face rotates around its hinge axis rather than rotating around its centre and drifting outward.
- Three satin hinge knuckles and a slim pin make the hinge axis visible in the model.
- Face swing is deterministic and staggered; each pivot remains seated while the panel rotates.
- The twelve edge rails use a much smaller controlled release displacement and only a small fraction of their previous rotation.
- The eight corner locks retract later and by a shorter distance, making them read as release hardware rather than loose fragments.
- The release order remains faces → edge rails → corner locks.

## Lighting and camera

- The nucleus remains the causal source of the action.
- Its emission and local glow rise progressively during the opening rather than holding a single constant intensity.
- The camera begins a restrained push-in during the opening phase, preserving the existing framing language and avoiding a sudden camera handoff.
- The radial handoff keeps the core as its visual origin and uses a more graduated light-to-graphite falloff.

## Interaction and fallback

- The initial state remains fully assembled and closed.
- The nucleus remains the primary pointer/touch/keyboard control.
- Reset restores the closed transforms and idle state.
- Reduced-motion, responsive resize, pixel-ratio cap, hidden-tab pause and static WebGL fallback are retained.
- The transition remains demonstrative: it does not navigate to the homepage.

## Known limitations

- The face pivots are a procedural hinge approximation, not a fully constrained CAD-style joint system.
- Edge rails and corner locks use deterministic release paths; their exact attachment topology is not yet physically simulated.
- The transition is still a visual handoff proof and has no real route navigation.
- Three.js remains loaded from the pinned jsDelivr module.
- No browser execution, collision review, FPS measurement, console inspection or physical-device validation has been performed by the implementation agent. These remain mandatory before considering this study approved.

## Review gates

1. Confirm that the six faces visibly rotate around their fixed hinge edges and do not appear to translate away from the cube.
2. Confirm that hinge hardware is readable but not visually dominant.
3. Check that the edge rails and corner locks release in a causally understandable order without collisions.
4. Review the nucleus light build-up and final radial handoff for clipping, harsh clipping or excessive green.
5. Test keyboard, touch, reduced-motion, reset, resize, WebGL failure and hidden-tab behavior.
6. Measure loading and frame pacing on the reference Intel iMac and a modern mobile device.
7. Only after user visual approval may a further refinement or integration be considered.

**Scope:** no homepage, production route, shared asset, `main`, PR, merge, hosting or deployment changes.
