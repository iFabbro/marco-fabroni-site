# THE CORE — Art direction boards

**Project:** FROM IDEA TO SYSTEM  
**Branch:** `feature/landing-page-core-cinematic`  
**Status:** Board 03 — THE CORE ASSEMBLY approved by the user; isolated prototype in progress  
**Scope:** visual direction only. No prototype code, production changes, merge or deployment.

## Creative brief

THE CORE is an architectural object: asymmetric, layered, precise and physically credible. It must suggest a designed system rather than a sci-fi prop. The visual language combines the existing site's graphite palette, restrained lime accent, translucent internal planes and deliberate editorial typography.

The object is the visual metaphor for the work: an idea is decomposed, structured, connected and made coherent. The experience should feel premium and controlled, never playful, noisy or game-like.

### Shared visual system

- **Canvas:** deep charcoal `#101416`; secondary surfaces `#171d1f` and `#1d2526`.
- **Primary material:** satin graphite / dark anodised metal; broad, soft reflections rather than mirror chrome.
- **Secondary material:** smoked translucent glass, used sparingly to reveal internal layers.
- **Core light:** muted lime `#c7ef76`, concentrated in the inner mechanism; no broad neon bloom.
- **Typography:** restrained editorial sans for the main statement; DM Mono-style micro-labels for technical annotations. Confirm actual font loading before final implementation.
- **Lighting:** one large soft key, a weak cool fill and a narrow rim. Avoid multiple colored lights.
- **Composition:** generous negative space; object is dominant but must not obstruct the name, proposition or entry control.
- **Motion:** components move on deliberate paths with easing and clear start/end states. No idle particle fields, random jitter or continuous spin.

## Board 01 — THE MONOLITH

![THE MONOLITH](core-monolith.svg)

**Idea:** one compact architectural mass conceals a precise inner mechanism. The visitor first reads a single object; its internal structure becomes visible only as it transforms.

- **Silhouette:** tall, compact, slightly offset rectangular volume; asymmetrical cut planes and one recessed central chamber.
- **Materials:** satin graphite outer shell; one smoked-glass inset; small lime-lit core.
- **Lighting:** restrained top-left softbox, narrow edge highlight, controlled dark contact shadow.
- **Composition:** object centered slightly right; copy anchored left. Large negative-space field.
- **Narrative movement:** a few shell plates separate by millimetres, exposing the core; plates settle into alignment and lock.
- **Strength:** most iconic and legible at a glance; strongest premium-object feeling.
- **Risk:** can read as a product render or abstract sculpture unless the transformation clearly expresses assembly and the copy explains the idea-to-system relationship.
- **Best use:** if the priority is immediate visual impact and a recognisable signature object.

## Board 02 — THE INTERLOCK

![THE INTERLOCK](core-interlock.svg)

**Idea:** independent components become a coherent whole through alignment and connection. The assembly process itself is the story.

- **Silhouette:** three to four offset volumes/planes with different depths; a smaller luminous core acts as the alignment reference.
- **Materials:** graphite metal for structural blocks, translucent glass for one intermediate plane, lime only at the connection point.
- **Lighting:** soft directional light that separates each plane; low-intensity rim highlights to preserve depth.
- **Composition:** wider horizontal footprint; elements occupy a controlled diagonal axis. Copy remains fixed and calm.
- **Narrative movement:** parts begin slightly misregistered, move along precise linear/arc paths, then interlock with a final measured settle.
- **Strength:** communicates process, modularity, architecture and engineering more directly than the other options.
- **Risk:** too many moving pieces could become a mechanical puzzle or look like a generic exploded-view animation. Keep the count low and the motion slow enough to read.
- **Best use:** if the priority is making the transformation from idea to system immediately understandable.

## Board 03 — THE CORE ASSEMBLY

![THE CORE ASSEMBLY](core-assembly.svg)

**Idea:** a complete system is revealed as a set of nested layers, interfaces and connections organised around a central logic.

- **Silhouette:** layered asymmetric enclosure with an outer structural frame, two internal planes and a compact central core.
- **Materials:** graphite frame, smoked glass internal planes, satin metal connectors and a contained lime light source.
- **Lighting:** architectural studio lighting with visible separation between front, middle and rear layers; no glowing outlines around every edge.
- **Composition:** object occupies the central-right area; fine connection lines and micro-labels can sit at the perimeter without becoming a dashboard.
- **Narrative movement:** layers arrive in sequence, align on a shared axis, connections illuminate briefly, then the object resolves into a stable whole.
- **Strength:** strongest metaphor for software architecture and applied AI: layers, interfaces, dependencies and a central operating logic.
- **Risk:** visual density and annotation can make it look like a technical infographic. The object must remain sculptural, not become a diagram.
- **Best use:** if the priority is communicating engineering depth and system design.

## Comparative assessment

| Criterion | Monolith | Interlock | Core Assembly |
|---|---:|---:|---:|
| Immediate visual impact | High | Medium–high | High |
| Idea-to-system narrative | Medium | High | High |
| Engineering / architecture signal | Medium | High | Very high |
| Visual simplicity | Very high | Medium | Medium |
| Risk of looking like a generic 3D object | Medium | Low–medium | Low |
| Risk of visual clutter | Low | Medium | Medium–high |

Scores are qualitative design judgments, not test results.

## Recommended direction

**Use Board 03 — THE CORE ASSEMBLY as the primary direction, borrowing the compact silhouette and restraint of Board 01.**

Reasoning:
1. The portfolio positioning is about designing and coordinating software systems, not merely producing a striking visual.
2. Nested layers and explicit connections provide a stronger metaphor for architecture and integration.
3. The Monolith's restraint prevents the assembly from becoming an over-detailed technical diagram.
4. The Interlock's alignment sequence can inform the motion, without making the object appear like a puzzle.

The resulting object should have no more than three main structural layers, one inner core and a small number of visible connections. Its final state must be calm, stable and readable.

## Storyboard proposal

1. **PRESENCE — IDEA:** the central structure appears incomplete. Three main components are separated slightly along depth and vertical axes. Text: “An idea is only the beginning.”
2. **ORDER — STRUCTURE:** the components move into alignment. Fine connection paths become visible; the lime core activates only after the structure is coherent.
3. **INTEGRATION — SYSTEM:** the assembly settles into a single stable object. Main statement: **“Ideas become systems.”** Supporting line: **“AI-Assisted Software Development & Applied AI.”**
4. **ENTRY:** a controlled transition reveals the site entry. The primary action “Enter site” remains available throughout; automatic progression is optional and must never block access.

Copy is provisional and requires Italian/English review. The professional identity must remain available as semantic HTML independently of the 3D scene.

## Responsive composition

- **Desktop:** object on the right half, copy on the left; object height approximately 52–62% of viewport height, with generous top/bottom breathing room.
- **Tablet:** object and copy may move toward a vertical composition; retain the full object silhouette and avoid placing labels over the object.
- **Mobile:** simplify to one compact object view above or behind the copy; reduce the number of visible layers and disable pointer-follow behavior. The entry action must remain visible without scrolling.
- **Reduced motion / no WebGL:** show a carefully composed static final-state object or a static fallback illustration; preserve all copy and navigation.

## Technical implications for the prototype

- Prototype only Board 03's simplified geometry, with Board 01's restraint.
- Compare a lightweight CSS/SVG construction against Three.js before choosing the renderer. The art direction does not mandate WebGL.
- No high-resolution texture maps, HDRI dependency or post-processing bloom in the first prototype.
- Use deterministic animation states: initial, assembling, final, skipped.
- Keep the 3D scene decorative; identity, message and controls remain semantic DOM content.
- Establish a frame-time and asset budget before visual polish. Test on the project's known older Intel iMac as well as a modern mobile device.
- Include keyboard, touch, reduced-motion, no-WebGL, slow-load and context-loss behavior in the prototype acceptance criteria.

## Decision

The user approved **Board 03 — THE CORE ASSEMBLY** on 10 December 2026. The prototype will use its layered architecture with the compact silhouette and restraint of the Monolith. The first implementation is isolated under lab/the-core-assembly/ and uses inline SVG/CSS without external runtime dependencies. The prototype is not a production route and does not change the homepage, hosting, DNS, main branch or live deployment.
