# THE CORE — Animation Study 06: Floating Idle

**Date:** 11 December 2026  
**Branch:** `feature/the-core-study-06-hover-rotation`  
**Baseline:** `checkpoint/the-core-opening-faces-only-approved-2026-12-11`  
**Scope:** isolated motion study; no homepage or production integration.

## Objective

Give the already assembled six-face cube a restrained sense of suspended presence before activation, without changing its approved geometry, materials, lighting, nucleus, camera framing, or opening choreography.

## Implemented

- Slightly faster continuous rotation around the vertical axis (0.24 rad/s), increased by 50% from the visually approved Study 06 baseline (0.16 rad/s).
- Very small vertical float (0.045 scene units, sinusoidal).
- Minimal pitch and roll drift, deliberately lower in amplitude than the yaw.
- On desktop devices with a fine hover pointer, entering the scene accelerates the yaw smoothly up to 0.44 rad/s and the pointer adds a restrained pitch/yaw offset. Leaving the scene eases the effect back to the idle motion.
- Hover tracking is disabled on touch-first devices and for reduced-motion preferences.
- Motion is deterministic and frame-time based; it does not depend on frame count.
- On nucleus activation, all idle offsets ease to the neutral handoff pose over 780 ms. The existing activation and face-opening sequence is otherwise unchanged.
- `prefers-reduced-motion` disables the idle movement and preserves the existing reduced-motion interaction path.
- Existing hidden-tab animation pause is retained.

## Explicitly unchanged

- Six face assemblies and their perimeter frames.
- Face opening order, stagger, travel distances and duration.
- Core geometry, materials, lighting and camera configuration.
- Activation control, reset, transition overlay and fallback.
- No particles, new lights, post-processing, sound or homepage navigation.

## Validation status

- [x] Change isolated on a branch based on the approved faces-only checkpoint.
- [x] Source-level anchor and replacement checked.
- [x] User visual review of the 0.16 rad/s baseline: approved and saved as an immutable checkpoint.
- [ ] Visual review of the 0.24 rad/s idle / hover-responsive variant.
- [ ] Performance check on the reference Intel iMac and a mobile device.

This branch is a hover-responsive variation based on the 0.20 rad/s speed study. The approved 0.16 rad/s version and the 0.20 rad/s speed-only study remain preserved separately. This is a prototype for visual review, not a production-ready release. No PR, merge, main-branch change or deployment has been performed.
