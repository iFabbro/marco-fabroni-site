# THE CORE — Interaction & transition specification

**Project:** FROM IDEA TO SYSTEM  
**Branch:** `feature/landing-page-core-cinematic`  
**Status:** Interaction design proposal — implementation not started  
**Visual baseline:** `lab/the-core-assembly/` prototype v0.1  
**Scope:** behavior, motion, interaction, accessibility and navigation transition. No production route or code changes.

## 1. Product decision

The central core is the only primary entry interaction.

- Remove the visible “Entra nel sito / Enter site” link and the separate skip-intro link from the intended experience.
- The visitor activates the luminous central nucleus by click, tap, or keyboard.
- Activation starts one deterministic sequence: core response → structural assembly → connection lock → light transition → homepage navigation.
- Do not redirect automatically on page load. The visitor decides when to activate the experience.
- Do not add a second CTA, progress button, “continue” control or unrelated interaction.
- Language switching remains available and does not activate the scene.

The core must look interactive without looking like a conventional button. Its affordance comes from a restrained breathing light, a precise hover/focus response and a short instruction near the object, not from a pill or boxed control.

## 2. Experience states

Use an explicit finite-state model. State changes must be deterministic and guarded against repeated input.

| State | Visual condition | Input / next state |
|---|---|---|
| `idle` | Structure incomplete; core dimly active; subtle light pulse | Activate core → `activating` |
| `activating` | Core responds with a contained pulse and short compression | Animation completes → `assembling` |
| `assembling` | Rear plane, inner plane and outer frame align in sequence | All layers aligned → `locking` |
| `locking` | A small number of connectors illuminate in sequence; core stabilizes | Connections locked → `transitioning` |
| `transitioning` | Core light expands into a controlled full-screen wipe | Wipe covers viewport → navigate |
| `navigating` | Input disabled; navigation requested once | Browser loads homepage |
| `fallback` | Static composition; no WebGL dependency | Activate core → reduced-motion entry path |

Terminal states: `navigating`. The sequence must never return to `idle` after activation.

## 3. Initial composition and affordance

Preserve the current prototype's visual identity and layout:
- deep graphite canvas, existing typography, lime accent and editorial labels;
- current asymmetric layered assembly and camera/composition proportions;
- left-side headline and supporting copy;
- existing bilingual content hierarchy.

Change only the interaction cues:
- The core has a slow, low-amplitude luminance breath while idle. No scale bounce, jitter, rotation or particle effect.
- A thin internal highlight can travel once across the top face at long intervals; it must not resemble a loading spinner.
- On pointer hover, the core brightens slightly and its nearest connection points respond. No pointer-follow camera movement.
- On keyboard focus, show a clear, restrained lime focus ring around the core hit area. The ring must meet visible-focus contrast requirements.
- Add a concise instruction close to the object, for example “Attiva il nucleo” / “Activate the core”. Keep it visually subordinate to the headline.
- The entire core hit area must be generous enough for touch. Do not require pixel-perfect tapping on the small luminous top face.

The object remains sculptural. Do not add more layers, labels, connection lines or decorative controls to explain the interaction.

## 4. Activation behavior

Supported inputs:
1. Mouse click on the central core.
2. Touch / pointer activation on the same target.
3. Keyboard Enter or Space when the core control has focus.

The interactive target must be a semantic button in the DOM, visually integrated with the SVG/3D object. The SVG itself must not be the only accessible control. It needs an accessible name, such as “Attiva THE CORE ed entra nel sito” / “Activate THE CORE and enter the site”.

On activation:
- synchronously lock further activation;
- move focus handling into a non-disruptive state and announce the start through a polite live region;
- stop the idle pulse;
- begin the activation pulse from the current visual state (no jump);
- do not depend on hover, pointer position, audio or a device orientation sensor.

Repeated clicks/taps during the sequence must be ignored. Do not restart, accelerate or skip the sequence.

## 5. Motion choreography

Target duration on a capable device: approximately 3.8–4.6 seconds from activation to navigation. This is a design target, not a measured performance result.

### Beat A — Core response (0.0–0.55 s)
- The core's lime top surface brightens and contracts optically.
- A restrained light pulse travels down into the central housing.
- The surrounding structure remains still for a brief moment, making the core the unmistakable source of the action.
- No flash or full-screen bloom.

### Beat B — Structural alignment (0.55–2.35 s)
- Rear layer moves first into its final depth and axis.
- Middle plane follows, with a small, controlled settle.
- Outer frame closes last and establishes the final silhouette.
- Paths are short, linear/arc-like and mechanically plausible. Use one consistent easing family; avoid elastic or spring-heavy motion.
- Keep the existing asymmetry and spatial separation legible during movement.
- Do not spin the complete object or move the camera dramatically.

### Beat C — Connection lock (2.35–3.15 s)
- Only after the layers reach their final positions, illuminate the few existing connection points from core outward.
- Each connection lights once; no repeated blinking.
- The core reaches its stable final intensity.
- A subtle, short mechanical settle confirms completion. No exaggerated bounce or sound.

### Beat D — Core-to-screen transition (3.15–4.35 s)
- The core emits a controlled radial/expanding light field.
- The expansion begins at the nucleus and grows across the object, then the viewport.
- The object and copy are progressively absorbed by the light; avoid a generic white flash.
- Transition color starts from the existing lime-white core highlight, passes through a muted pale lime, then resolves to the destination site's dark background.
- Once the viewport is fully covered, request navigation to the homepage.
- The destination should appear already stable; avoid showing a blank frame between pages.

Timing can be tuned after real-device testing, but the order and causal relationship must remain unchanged.

## 6. Navigation and failure handling

- Navigation occurs only after an explicit core activation and after the transition has reached its covered state.
- Destination is the existing homepage route during prototype testing. Do not decide or change the eventual public route in this phase.
- Use a single navigation request; guard against duplicate events.
- If an animation callback fails or the renderer is lost after activation, use a bounded fallback timer and navigate rather than leaving the visitor trapped.
- If the destination cannot load, normal browser navigation/error behavior applies; do not build a fake internal loading page.
- Browser Back should return to the landing experience in its initial state, not to a permanently locked `navigating` state.
- No automatic redirect on initial page load, inactivity timer or forced progression.

## 7. Accessibility and reduced motion

The scene is an enhancement; semantic content and the entry action must remain usable independently of WebGL.

- Use a real button as the core's semantic control, with visible keyboard focus.
- Enter and Space activate it using native button behavior.
- Provide a concise accessible name and a polite live-region announcement when activation starts.
- Maintain readable contrast for the instruction and all essential copy.
- Do not communicate state through lime color alone; provide text/status semantics.
- Respect `prefers-reduced-motion: reduce`: remove the idle pulse and all spatial/expanding animation. Activation still works and navigates after a very short opacity transition, or immediately if even that is undesirable.
- If WebGL is unavailable, use the existing SVG composition as the visual fallback and keep the same core interaction.
- If JavaScript is unavailable, do not leave a fake interactive affordance. The semantic content must remain visible and a conventional accessible link to the homepage must be provided as a no-script fallback. This fallback is an exception to the no-visible-CTA design because a non-script interaction cannot be provided.
- Touch users receive the same activation behavior; no hover-only information.

## 8. Performance and implementation constraints

- Keep the current static HTML/CSS foundation. Do not introduce React solely for this landing.
- Use Three.js only if the next implementation phase confirms that real depth, lighting and material response materially improve the experience over the current SVG. The state machine and interaction contract must not depend on the renderer.
- Keep the current SVG as the fallback and visual reference even if a Three.js scene is introduced.
- No external model, HDRI, font or texture request may be critical to first interaction.
- Avoid post-processing bloom, particle systems, continuous full-scene rotation and expensive real-time shadows in the first 3D pass.
- Cap pixel ratio, pause rendering when the document is hidden, and render only when needed if the final scene permits it.
- Do not start expensive scene work before the page's semantic content is available.
- Measure on the project's reference Intel iMac and a modern mobile device before approving the implementation.

## 9. Responsive behavior

**Desktop**
- Preserve the current two-column composition.
- Core remains the dominant interactive target on the right.
- Pointer hover is an enhancement only; no pointer-follow camera.

**Tablet**
- Preserve a clear relationship between headline and object.
- Keep the core target large enough to activate without precision.
- Avoid overlap between technical labels and the interaction instruction.

**Mobile**
- Recompose rather than merely scale the desktop scene.
- Reduce visible structural detail if needed, but preserve the same core-first sequence.
- Place the core where it can be reached comfortably with one thumb.
- Keep headline and instruction visible without requiring a preliminary scroll.
- Disable hover-specific behavior and all pointer-follow behavior.
- Ensure the final transition covers the viewport without horizontal overflow or layout shift.

## 10. Acceptance criteria

The behavior is ready for implementation review only when all of the following are true:

1. The nucleus is the single primary visible entry control.
2. The visible “Entra nel sito” CTA is absent from the scripted experience.
3. No automatic navigation occurs before user activation.
4. Mouse, touch, Enter and Space all activate the same sequence.
5. The core visibly responds before any structural layer moves.
6. Layers align in the defined order and connections activate only after alignment.
7. The light transition originates at the core and ends in the destination page.
8. Repeated activation cannot restart or duplicate navigation.
9. Reduced-motion and no-WebGL paths remain usable.
10. No-script users retain a conventional accessible route to the homepage.
11. The semantic headline and identity remain available independently of the scene.
12. Desktop, tablet and mobile layouts remain legible and usable.
13. Performance is measured on the reference iMac and a modern mobile device.
14. No production route, homepage, SEO metadata, hosting, DNS or analytics changes occur in this design phase.

## 11. Open decisions for implementation phase

These decisions are intentionally deferred until the interaction design is approved and the renderer is prototyped:

- Renderer selection is resolved: Three.js is the primary renderer, following the user's visual confirmation that it provides a perceptible improvement in core quality and depth. SVG remains the fallback/reference.
- Exact hit-area geometry and how the semantic button overlays the rendered core.
- Final timings and easing curves after device testing.
- Exact route architecture for the public landing and existing homepage.
- Whether the final wipe is implemented in CSS, SVG or a renderer-independent overlay.

## 12. Design status

This document defines the proposed behavior and transition. It does not claim that the interaction has been implemented or tested. The existing v0.1 visual prototype remains unchanged and is the reference for the next implementation phase.


## 13. Renderer selection — 10 December 2026

The user reviewed the side-by-side technical proof and confirmed that Three.js gives a perceptible improvement in the quality of the nucleus and the sense of depth.

The final object will therefore use Three.js as its primary renderer. This selection is based on visual judgment, not on a claim that Three.js is faster or more performant. The existing SVG prototype remains the visual baseline and fallback reference.

The final Three.js scene must be refined beyond the rough comparison geometry and must preserve the approved architectural language. The interaction state machine remains renderer-independent. Performance, reduced-motion behavior, WebGL failure handling and mobile rendering remain mandatory validation gates.
