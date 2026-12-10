# THE CUBE ASSEMBLY — Three.js geometry study

**Branch:** `feature/landing-page-core-cinematic`  
**Path:** `lab/the-cube-assembly/index.html`  
**Status:** isolated geometry/interaction experiment; awaiting browser and user review.  
**Production:** unchanged.

## Design intent

Build a recognisable, incomplete cube whose structural components occupy distinct positions in real 3D space. The material direction is now **technological graphite, dark smoked glass and discreet metal details**, with the restrained lime nucleus retained.

## Constructed geometry

- Six independent face groups, each built from bevelled extruded structural geometry, an inset translucent plate, four machined perimeter rails and corner fasteners.
- Face groups are oriented from a local +Z plane onto the six cube normals using quaternions.
- Twelve edge rails bridge the eight cube vertices.
- Eight independent corner-lock blocks with contact pins.
- A central metal cage, emissive polyhedral nucleus, inner light element and restrained glow volume.
- Perspective camera and studio key, fill, rim and hemispheric lighting; a soft shadow receiver and real shadow-map support for contact/depth cues.

The face frames have real thickness and visible edge treatment. The assembly includes separate face, edge and corner groups rather than six monolithic cubes.

## Material direction refinement

- Structural face frames and backings use dark, low-metalness graphite with a ceramic/matte response; bevels remain readable through soft light rather than bright metallic highlights.
- The inset faces use darker smoked glass, lower transmission and a softer clearcoat to avoid a glossy, mirror-like appearance.
- Edge rails and corner locks use subdued dark anodised/satin graphite. Metal remains a secondary structural cue, not the dominant surface.
- Lime is restricted to the nucleus and small contact details.
- Studio illumination and exposure are reduced slightly to control specular peaks while preserving enough directional contrast to read the cube's volume.

## Interaction choreography

1. **Fragmented:** all six faces, twelve edge rails and eight corner locks are offset and rotated away from their final mating positions; the nucleus remains visible.
2. **Ignition:** activating the central semantic button raises the nucleus emission.
3. **Assembly:** component groups translate and rotate toward their designed final positions using deterministic easing and staggered face timing.
4. **Lock:** the edge and corner geometry settles; the nucleus becomes the internal light source.
5. **Transition:** a restrained radial light wipe fills the scene. This study stops at completion; homepage navigation is intentionally not wired yet.

Reset returns the experiment to the fragmented state. Keyboard activation uses the native button behavior; pointer and touch use the same control.

## Animation Study 01 — Camera & Motion

The first animation refinement follows the **hybrid** direction: mechanical mass with coordinated, system-like timing. Geometry, materials, nucleus interaction and the existing state sequence remain unchanged.

- The camera has a restrained idle parallax rather than a fully static viewpoint.
- During assembly it performs a subtle orbit and a controlled push-in; the completed structure holds its final framing.
- Face assemblies move first, edge rails follow, and corner locks close last. The groups use distinct stagger windows and durations.
- Component paths include a small lateral arc in addition to the main translation, avoiding a purely linear slide.
- Rotation eases into the final mating orientation. The motion is intentionally restrained; no bounce, shake, particles or extra lighting effects were added.
- Reduced-motion mode suppresses camera drift and retains the existing shortened interaction path.

The camera and component choreography are deterministic and driven by the existing animation loop. The sequence timing has not been extended.

## Animation Study 02 — Mechanical Detail

The second refinement focuses on the mechanics of engagement, not on decorative effects. It preserves the approved geometry, materials, camera choreography and overall state sequence.

- Component travel is divided into a main approach and a short final seating window.
- Near the end of travel, each group receives a very small positional seating movement along its incoming direction.
- A restrained rotational engagement cue briefly appears during the seating window, then settles to the exact final orientation.
- The existing stagger remains: face assemblies approach first, edge rails follow, and corner locks close last.
- No additional meshes, particles, camera shake, bounce or lighting effects were introduced.
- Final transforms remain deterministic; reset returns every group to its original fragmented pose.

The intended read is a deliberate mechanical fit: approach, alignment, engagement and stable seating. The effect must remain subtle enough that the structure feels engineered rather than animated for spectacle.

## Technical constraints

- Three.js pinned to 0.169.0 via jsDelivr dynamic import; network required.
- Procedural geometry only; no external model, texture, HDRI or post-processing.
- Pixel ratio capped at 1.25; ResizeObserver updates camera and renderer.
- Animation loop pauses when document is hidden.
- Reduced-motion path skips the long assembly sequence.
- WebGL/import failure exposes a static CSS cube fallback and keeps a simplified activation path.
- This is a prototype, not an integrated route; no production files are touched.

## Validation still required

- Browser run and visual inspection; verify object reads as a cube before activation.
- Confirm faces meet without visible gaps/intersections and corner locks align with edge rails.
- Assess camera movement, the stagger between faces/rails/locks, trajectory arcs, the final seating cue and rotational engagement; confirm the motion reads as precise mechanical assembly rather than arbitrary drifting.
- Test on the reference Intel iMac and a modern mobile device; record load time, FPS and memory behavior.
- Inspect console, resize, context loss, keyboard focus, touch hit area and reduced-motion behavior.
- Review fallback fidelity and offline/CDN failure behavior.
- User approval before any integration work.

**No homepage, shared assets, main branch, PR, merge, hosting or deployment changes.**


## Animation Study 03 — Core Interaction

The third refinement makes the central nucleus an active part of the assembly choreography rather than a static illuminated object.

- On activation, the core winds up with a short, controlled emissive response and a restrained pulse.
- During assembly, the inner polyhedron, metal cage and nucleus rotate at distinct low speeds; the glow volume expands slightly as the structural groups approach their final positions.
- As the corner locks seat, the nucleus progressively reduces its activity and settles into a stable internal light source.
- The idle state retains only minimal breathing; reset restores the exact neutral transforms and original light levels.
- Reduced-motion mode suppresses idle drift, rotation and pulsing while preserving the explicit activation and short assembly path.
- No particles, audio, post-processing, extra geometry or camera shake were added. Existing geometry, materials, component trajectories and transition timing remain unchanged.

The visual intent is causal: the nucleus responds first, drives the assembly, then stabilizes when the structure is mechanically closed. The animation remains deterministic apart from the restrained idle breathing.

**Validation:** JavaScript edits reviewed at source level. Browser rendering, FPS, WebGL failure/context-loss and device testing remain unverified and require the user's visual check on the target devices.


## Animation Study 04 — Motion Continuity & Camera Handoff

The fourth refinement removes a small discontinuity at the exact moment the nucleus is activated.

**Observed issue:** the idle camera parallax was enabled only while the state was `idle`. The click immediately changed the state to `activating`, forcing the parallax offset to zero in the next animation frame. This produced a subtle camera snap that could be perceived as the fragments briefly retreating before assembly.

**Correction:**
- The existing idle parallax now remains continuous through the ignition phase.
- Its amplitude eases smoothly to zero over the existing 520 ms ignition window.
- The camera then enters the existing assembly orbit/push-in without a discontinuous reset.
- No fragment geometry, initial positions, rotations, trajectories, materials, lighting or overall sequence timing were changed.
- Reduced-motion behavior remains unchanged; no idle parallax is introduced when reduced motion is requested.

**Validation status:** source-level change applied to the isolated prototype. The user must repeat the visual check to confirm the perceived retreat is gone. No browser automation, device FPS test or Intel iMac/mobile performance test has been performed by the assistant.


## Animation Study 05 — Frame-rate-independent core motion

The fifth refinement makes the nucleus' internal rotational motion time-based rather than frame-based.

- Core, cage and inner polyhedron angular velocities are now expressed per second and multiplied by the measured frame delta.
- At 60 FPS, the angular rates preserve the previously approved visual pace; on slower or faster devices, the motion no longer speeds up or slows down with the frame rate.
- Frame delta is capped to avoid a large rotational jump after a delayed frame or tab suspension.
- Reset clears the frame-time reference so the next animation starts without carrying stale timing data.
- Geometry, materials, component trajectories, camera choreography, activation timings, total sequence duration and reduced-motion behavior are unchanged.

**Validation status:** source-level change only. Browser inspection, console checks, FPS measurements and device testing remain pending user verification on the reference Intel iMac and a mobile device.


## Concept update — 11 December 2026

The approved fragmented-to-assembled interaction is retained as a historical geometry and assembly study, but it is no longer the intended visitor entry sequence. The official concept is now **assembled idle → mechanical opening → homepage handoff**.

The next experiment must begin with the existing cube fully assembled and stable. It must reuse the approved six face groups, twelve edge rails, eight corner connectors, graphite/smoked-glass/satin-metal materials, restrained lime nucleus, lighting and camera language. The interaction should unlock and open the structure through deliberate, mechanically plausible pivots and releases; it must not scatter or explode the components. The final homepage handoff remains demonstrative until the user approves the opening study.

Do not overwrite this assembly prototype. Create the opening experiment in a separate path so the approved geometry/material/assembly reference remains reproducible. No production integration, homepage navigation, main-branch change, PR, merge or deployment is authorized by this concept decision.
