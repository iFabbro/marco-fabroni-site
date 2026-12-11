# THE CORE — Animation Study 07: Pre-opening Mechanical Tension

Date: 11 December 2026  
Branch: `feature/the-core-study-07-mechanical-tension`  
Base: `feature/the-core-study-06-idle-no-hover`  
Scope: isolated visual experiment; no homepage or production integration.

## Intent

The assembled cube remains closed and continues the approved idle yaw/floating motion. Its six face assemblies now show a restrained, independent micro-motion around edge-aligned pivots. The movement should suggest stored mechanical tension before activation, not an opening animation or loose vibration.

## Implementation

- Each face assembly is nested under a dedicated pivot group.
- The pivot is placed on one vertical edge of the face; the visual assembly is offset locally so its closed world-space position is preserved.
- Alternating faces use opposite local X edges as their hinge location.
- Idle tension is a deterministic sum of two low-frequency sine components with a per-face phase offset.
- Maximum angular movement is approximately 1.60 degrees at peak (0.020 rad primary + 0.008 rad secondary), increased from the first trial's approximately 0.42 degrees after the user's report that the motion was imperceptible.
- A small vertical displacement of up to 0.004 scene units adds a restrained sense of mechanical compliance.
- The motion is applied only in `idle` and `activating`; it fades to neutral over the existing 780 ms activation handoff.
- The existing opening choreography, face release order, distances, durations, nucleus behavior, camera motion, materials and lighting are otherwise unchanged.
- Reduced-motion mode disables the added motion.
- Pointer/hover interaction remains removed.

## Validation status

Static source edits and anchor checks were performed. No browser runtime, visual, console, mobile, reduced-motion or FPS test has been performed by the assistant. The user must inspect the closed cube from multiple angles and then test activation/reset.

## Known limitation

This is an art-directed procedural hinge micro-motion, not a physical simulation. The face pivot axis is an edge-aligned local Y axis; the six faces alternate hinge sides. It does not model contact forces or mechanically constrained neighboring panels.

## Decision gate

The first amplitude trial was not perceptible to the user. This revision increases hinge motion while retaining the same pivots and timing. The revised branch remains experimental and is not approved until the user visually reviews it. Do not merge, deploy, integrate into the homepage or modify the approved checkpoints.


## Revision — Natural hinge response

Following the user's visual confirmation that the motion is finally legible, this revision changes only its temporal character:

- Replaces the two regular sine cycles with three slower, phase-shifted components at 0.92, 1.47 and 0.41 rad/s.
- Adds a small phase offset to the secondary component, producing a less symmetrical return and avoiding a metronomic rhythm.
- Keeps the combined theoretical angular envelope at 0.028 rad (approximately 1.60°); no amplitude increase.
- Couples the vertical compliance to the slow and primary components, retaining the same 0.004 scene-unit maximum.
- Keeps per-face phase offsets, pivot axes, activation fade (780 ms), reduced-motion behavior and opening choreography unchanged.
- No geometry, materials, lighting, camera, idle cube rotation or interaction changes.

**Validation:** source anchors and scoped diff are checked. Browser/runtime, visual, console, mobile and FPS checks remain pending user review; no physical simulation is claimed.
