# THE CORE — Mechanical Opening Study

**Branch:** feature/landing-page-core-cinematic  
**Path:** lab/the-core-opening/index.html  
**Status:** first isolated opening proof; awaiting user visual review.  
**Reference:** lab/the-cube-assembly/index.html (preserved unchanged).  
**Production:** unchanged.

## Concept

The visitor arrives in front of a fully assembled, stable cube. The restrained lime nucleus is visible through the structural seams. Activating the nucleus releases the structure and opens the cube; the opening ends in a demonstrative radial handoff. No homepage navigation is wired in this study.

## Reused approved system

- Six independent structural face groups with graphite frames, smoked-glass inset planes, machined rails and fasteners.
- Twelve edge rails and eight corner-lock groups.
- Central metal cage, emissive polyhedron, inner light element and glow volume.
- Approved graphite, smoked-glass and subdued satin-metal material palette; restrained lime emission.
- Existing perspective camera, studio lights, shadow treatment and restrained idle camera language.
- Three.js 0.169.0, procedural geometry, responsive resize and pixel-ratio cap.

The original assembly experiment is not modified. This study is a separate file so the approved assembly state remains available as a reference.

## Interaction sequence

1. **Assembled idle:** all structural groups begin at their final closed transforms. No fragments assemble on arrival. The core retains a subtle idle pulse.
2. **Unlock:** activating the central semantic button raises the nucleus emission.
3. **Opening:** face groups begin moving first, followed by edge rails and corner locks. Each group uses a restrained outward displacement and rotational release, with staggered timing.
4. **Handoff:** a radial lime/graphite wipe fills the scene. The proof stops here; it does not navigate away.
5. **Reset:** returns every group to its exact closed transform and restores the idle state.

Pointer, touch and native keyboard button activation share the same control. Reduced-motion mode skips the extended movement while preserving explicit activation and the handoff.

## Known limitation / next mechanical refinement

This first proof uses coordinated group translation and rotation. Face panels are not yet mounted on explicit hinge pivots; rotation currently occurs around each group's local origin, with a controlled outward displacement. It is therefore a motion-direction proof, not a final mechanical rig. The visual review must determine whether the result reads as a deliberate opening or as components drifting apart. If needed, the next iteration should introduce explicit hinge pivots for the six faces and corresponding release constraints for the edge and corner elements.

## Technical behavior

- Three.js 0.169.0 is dynamically imported from jsDelivr; network access is required.
- Pixel ratio capped at 1.25; ResizeObserver updates camera and renderer.
- Animation pauses while the document is hidden.
- Reduced-motion path avoids the extended opening animation.
- WebGL/import failure exposes the static CSS fallback and a simplified activation path.
- No production routes, shared assets or homepage files are changed.

## Validation still required

- User visual inspection on desktop and mobile.
- Confirm closed-state silhouette, seam illumination, opening order, panel trajectories and final readability.
- Verify no component collisions, unintended clipping or visual impression of an uncontrolled explosion.
- Browser console, resize, keyboard focus, touch target, reduced-motion and fallback checks.
- Reference Intel iMac and modern mobile performance, including initialization time, FPS and memory behavior.

**No homepage integration, main-branch change, PR, merge, hosting or deployment.**


## Seam-light refinement — v1.1

**Branch:** `feature/the-core-opening-v1-seam-light`  
**Baseline:** approved expansion/speed variant `5bb75b552e7d267b6c5ce6a5730a6ef87bfbae5b`.

The closed cube now has four narrow lime light channels on the inner perimeter of each face. The channels sit just inside the existing graphite rails, in front of the smoked-glass inset, and are deliberately low-intensity in the idle state. Their opacity rises during unlock and opening, making the internal nucleus appear to illuminate the joints.

Structural geometry is unchanged:
- all six complete face assemblies remain;
- all twelve edge rails remain;
- all eight corner locks remain;
- no frame, panel, rod, connector or support has been removed or repositioned;
- the previously approved opening distances and timings remain unchanged.

The channels are visual light guides, not physical gaps or load-bearing components. This iteration tests the perception of light escaping through the seams while preserving the original closed silhouette. Visual approval is still required; no production integration or deployment.
