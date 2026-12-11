# THE CORE — Prototype V3

**Status:** approved visual prototype; consolidated from the user-approved PR #115.  
**Date:** 11 December 2026  
**Source revision:** `feature/the-core-earlier-home-transition`  
**Source commit:** `83c5e54bf671ca3a3387901e5b47de732a39a225`  
**Source file blob:** `0cbc56856ba63cfe2f063d842a8dd9c14c8b966f`

## Published prototype

Open `/lab/the-core-opening/` on the deployed site. The activation sequence now hands off directly to the real site homepage at `/`; it does not depend on the temporary `home-preview.html` snapshot.

## Approved V3 timing

- Camera approach duration: 3450 ms, starting 520 ms after activation.
- Camera endpoint: `-0.16`.
- Transition begins at 3300 ms.
- Graphite fade duration: 400 ms.
- Homepage navigation: 3850 ms.
- The homepage handoff therefore follows the fade completion by 150 ms.

## Preserved design constraints

- Cube geometry and opening choreography unchanged from the approved source.
- MF monogram geometry and orientation unchanged.
- Lighting unchanged; no additional lights or green effects.
- Camera direction and field of view behavior unchanged from the approved source.
- Reduced-motion and WebGL fallback paths retained.
- Three.js is loaded from the pinned jsDelivr URL `three@0.169.0`; a static fallback remains if WebGL or the module cannot initialize.

## Consolidation notes

The original PR #115 was stacked on a chain of feature branches and was not safe to merge directly into `main`. V3 is therefore copied selectively onto a clean branch based on `main`. The three former redirects to `/home-preview.html` now target `/`, avoiding a duplicate homepage snapshot and its contradictory robots directives.

This document records the approved prototype state; it does not claim that a live deployment has completed. Deployment is subject to the repository's normal PR checks and merge process.
