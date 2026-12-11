# Landing page — THE CORE / FROM IDEA TO SYSTEM

**Repository:** iFabbro/marco-fabroni-site  
**Work branch:** feature/landing-page-core-cinematic  
**Base:** main — 24a3647a8d246578d7a5c382bc7e1ec23ba8e99a  
**Status:** FACES-ONLY OPENING APPROVED — STUDY 06 FLOATING IDLE APPROVED (0.16 RAD/S); SPEED VARIANT 0.20 RAD/S UNDER REVIEW  
**Production:** unchanged; no deployment authorized.

## 1. Obiettivo

Progettare una landing page d'ingresso per marcofabroni.com che dimostri progettazione e sviluppo web attraverso un'esperienza digitale premium. Deve comunicare metodo, controllo tecnico e capacità di trasformare un'idea in un sistema funzionante, senza sembrare un template o una demo ludica.

Posizionamento: **AI-Assisted Software Development & Applied AI**.

## 2. Direzione creativa approvata

Combinazione A + C: THE CORE, oggetto architettonico tridimensionale, e FROM IDEA TO SYSTEM, narrazione dall'idea alla struttura e all'integrazione.

**Direzione selezionata e approvata dall'utente: Board 03 — THE CORE ASSEMBLY**, con la sintesi formale e la sobrietà del Monolith.

Vincoli della forma:
- Massimo tre layer strutturali principali, un core interno compatto e poche connessioni.
- Telaio graphite, piani smoked-glass, connettori metallici satinati.
- Accento lime #c7ef76 concentrato nel nucleo.
- Oggetto scultoreo e asimmetrico, non infografica tecnica.
- Movimenti intenzionali, sequenziali e deterministici.

Storyboard ufficiale aggiornato:
1. PRESENCE / SYSTEM: il visitatore arriva davanti al cubo già completamente assemblato, stabile e leggibile.
2. IDLE / INTERNAL ENERGY: luce lime contenuta filtra dalle giunzioni; il nucleo è vivo ma il movimento resta quasi impercettibile.
3. ACTIVATION / RELEASE: click, touch o tastiera sul nucleo avvia lo sblocco e l'apertura meccanica controllata del cubo.
4. ENTRY / HANDOFF: l'apertura genera lo spazio e la transizione che conducono alla homepage. Nessun redirect prima dell'attivazione.

Copy provvisorio: “Le idee diventano sistemi.” / “AI-Assisted Software Development & Applied AI” / “Design · Engineering · AI”. La versione inglese manterrà la stessa gerarchia e lo stesso significato.

## 3. Vincoli di prodotto

- Homepage, case study, CV e navigazione devono restare raggiungibili.
- Non dichiarare esperienza, clienti, risultati o competenze non dimostrati.
- Il nucleo è l'unico controllo primario visibile; l'accesso non parte senza attivazione esplicita. Fallback no-script accessibile.
- Identità e messaggio restano HTML semantico, indipendenti dalla scena.
- Nessuna modifica a dominio, hosting, DNS, analytics, pagine legali o contatti.
- Nessun deploy o merge senza autorizzazione esplicita.
- Conservare la parità IT/EN e non compromettere SEO, accessibilità o condivisione.

## 4. Baseline e scelta tecnica

Il repository è un sito statico multipagina, bilingue, basato su HTML, CSS condiviso e JavaScript vanilla. La homepage italiana è index.html; la versione inglese è sotto en/. Il sito include già un'esperienza Three.js nella sezione carriera.

Il prototipo resta isolato in lab/the-core-assembly/ e non modifica homepage, route pubbliche o asset condivisi. La prima prova usa SVG inline e CSS, senza dipendenze esterne. Three.js sarà valutato solo se una prova dimostra un vantaggio concreto.

## 5. Fasi e gate

### Fase 0 — Baseline
- [x] Ricognizione tecnica e inventario asset.
- [ ] Verifica hosting/DNS e baseline Lighthouse/Core Web Vitals prima del rilascio.

### Fase 1 — Art direction
- [x] Tre tavole definite.
- [x] THE CORE ASSEMBLY approvato dall'utente.
- [x] Storyboard e vincoli responsive registrati.

### Fase 2 — Prototipo isolato
- [x] Percorso separato dalla homepage: lab/the-core-assembly/.
- [x] Prima implementazione visuale e sequenza animata SVG/CSS completate.
- [x] Prima implementazione di skip diretto, controllo lingua, reduced motion e fallback statico.
- [ ] Test responsive e prestazionali sui dispositivi di riferimento.
- [ ] Revisione visiva dell'utente.

### Fase 3 — Integrazione
- [ ] Definizione route finale e punto d'ingresso dopo verifica hosting.
- [ ] Preservare navigazione, contenuti, canonical, hreflang, metadata e analytics.
- [ ] Verifica completa IT/EN, tastiera, touch, focus, contrasto e screen reader.

### Fase 4 — QA e rilascio
- [ ] CI, controlli statici, test browser e responsive.
- [ ] Verifica reduced motion, fallback, caricamento lento ed errori asset.
- [ ] Misurazione Core Web Vitals e regressioni.
- [ ] PR con evidenze, risultati, limiti e istruzioni di verifica.
- [ ] Decisione separata su merge e deploy.

## 6. Requisiti non negoziabili

- Attivazione del nucleo come unico ingresso visibile; fallback no-script convenzionale.
- Supporto tastiera e focus visibile.
- prefers-reduced-motion rispettato.
- Nessuna informazione essenziale affidata esclusivamente alla scena.
- Fallback statico elegante.
- Mobile progettato come esperienza dedicata.
- Nessuna interazione dipendente esclusivamente da hover.
- Nessun audio automatico, asset remoto critico o loop GPU non necessario.
- Contenuto principale disponibile nel DOM e accessibile senza WebGL.

## 7. Criteri di accettazione

1. Identità e posizionamento comprensibili immediatamente.
2. Qualità grafica coerente con il sito, non simile a un template.
3. Oggetto originale e leggibile, non modello stock.
4. Sequenza capace di comunicare il passaggio dall'idea alla realizzazione.
5. Interazione significativa ma non ludica.
6. Usabilità desktop e mobile.
7. Il nucleo è il controllo primario; la navigazione segue l'attivazione e la transizione.
8. Usabilità con movimento ridotto e senza WebGL.
9. Nessuna regressione ai contenuti e alle route esistenti.
10. CI e controlli pertinenti superati; verifiche manuali documentate.
11. Nessun merge o deploy senza autorizzazione esplicita.

## 8. Fuori ambito

Nessun rifacimento completo del sito, esperienza videoludica, audio automatico, framework rewrite, backend, login, CMS, checkout, modifiche a dominio/hosting/DNS/analytics/privacy/contatti o pubblicazione prima di revisione e autorizzazione separate.

## 9. Stato aggiornato — 10 dicembre 2026

- [x] Direzione A + C e intensità Premium approvate.
- [x] Branch dedicato creato da main.
- [x] Ricognizione tecnica e inventario asset completati.
- [x] THE CORE ASSEMBLY selezionato e approvato.
- [x] Prototipo isolato pianificato in lab/the-core-assembly/.
- [ ] Prototipo completato e revisionato.
- [ ] Integrazione IT/EN e decisione sulla route.
- [ ] QA, PR e decisione di rilascio.

**Art direction:** ART_DIRECTION_THE_CORE_2026-12-10.md.  
**Ricognizione tecnica:** AUDIT_TECNICO_LANDING_2026-12-10.md.

**Stato:** prototipo isolato implementato in HTML/CSS/JS vanilla con SVG inline. Non è ancora stato sottoposto a verifica visiva cross-device né a misurazioni prestazionali; questi controlli restano il prossimo gate. main, homepage e produzione restano invariati.


## 10. Interaction design update — 10 December 2026

The user confirmed that the central nucleus must be the primary interaction and that the visible “Entra nel sito / Enter site” button must be removed from the scripted experience. The visitor activates the nucleus; the completed assembly leads into the homepage.

Detailed behavior and transition contract: [INTERACTION_TRANSITION_THE_CORE_2026-12-10.md](INTERACTION_TRANSITION_THE_CORE_2026-12-10.md).

Design decisions:
- [x] Core is the single primary visible entry control.
- [x] No automatic redirect before explicit activation.
- [x] Core response precedes layer movement.
- [x] Assembly order: rear plane → middle plane → outer frame → connection lock.
- [x] Core-originating light transition precedes homepage navigation.
- [x] Mouse, touch and keyboard activation specified.
- [x] Reduced-motion, no-WebGL and no-script behavior specified.
- [x] Duplicate activation and navigation guards specified.
- [ ] User review of the interaction/transition specification.
- [ ] Renderer proof: compare enhanced SVG with Three.js against the same behavior contract.
- [ ] Implement only after design review; keep the existing v0.1 visual prototype intact as reference.

**Important:** this is a design/documentation update only. The HTML, CSS and JavaScript prototype remain unchanged. No production route, main branch, PR, merge or deployment has been changed or authorized.


## 11. Renderer comparison proof — 10 December 2026

Isolated technical comparison created at `lab/core-interaction-proof/index.html`.

- [x] SVG evolved renderer, self-contained and local.
- [x] Three.js renderer, generated geometry/materials and WebGL, imported on demand from pinned Three.js 0.169.0 CDN module.
- [x] Same semantic core button and hit area.
- [x] Same state machine and timing: idle → activating (0.55 s) → assembling (1.80 s) → locking (0.80 s) → transitioning (1.05 s) → complete.
- [x] Same interaction inputs: pointer/touch and native keyboard button activation.
- [x] Same transition overlay and reduced-motion short path.
- [x] Renderer switch and reset to repeat the comparison.
- [x] No production homepage navigation: the proof stops at `complete` so the user can inspect the transition and reset/switch renderer without leaving the test.
- [ ] Browser validation on the reference Intel iMac and a modern mobile device.
- [ ] Visual parity review and performance measurements.
- [ ] Decide whether Three.js provides a meaningful quality improvement over SVG.

**Limitations:** Three.js is loaded from jsDelivr and therefore requires network access. The SVG renderer does not. This is a technical proof, not the final landing implementation; the transition is visualized but navigation is intentionally withheld in this harness. No existing prototype files were replaced. No production routes, main branch, PR, merge or deployment were changed.


## 12. Renderer decision after user visual review — 10 December 2026

The user reviewed the isolated SVG vs Three.js comparison and confirmed that **Three.js produces a perceptible improvement in core quality and depth**.

**Decision:** proceed with Three.js as the primary renderer for the final THE CORE object. This is a qualitative visual decision based on the user's direct inspection of the proof, not a claim of measured performance superiority.

Implementation constraints:
- Preserve the existing `lab/the-core-assembly/` SVG/CSS prototype as the visual baseline and fallback reference; do not discard or overwrite it.
- Keep an SVG/static fallback for WebGL unavailable, initialization failure and reduced-motion paths.
- Keep the interaction state machine and transition orchestration independent from the renderer.
- Do not carry over the proof's rough geometry as final art direction without refinement; the production-quality Three.js object must retain the approved Core Assembly / Monolith visual language.
- Avoid unnecessary post-processing and continuously animated effects; optimize for the reference Intel iMac and mobile.
- Keep Three.js pinned and loaded in a controlled way; CDN dependency and offline behavior must be evaluated before release.
- The current proof is a renderer-selection aid, not production-ready code.

Next gate:
- [ ] Build a refined Three.js core scene inside a separate implementation experiment, preserving the existing SVG baseline.
- [ ] Match the approved assembly proportions and refine bevels, glass, graphite materials, controlled lime emission and soft contact shadows.
- [ ] Connect the shared state machine to real layer transforms and core lighting, not CSS-only placeholder timing.
- [ ] Verify keyboard/touch activation, reduced motion, WebGL failure and no-script fallback.
- [ ] Test actual rendering on the reference Intel iMac and modern mobile; record FPS, load behavior and visual issues.
- [ ] Only after user review, decide whether to integrate the renderer into the landing prototype.

**Scope unchanged:** no production routes, homepage, main branch, PR, merge, hosting or deployment changes are authorized by this decision.


## 13. Refined Three.js scene study — 10 December 2026

A new experiment has been created at `lab/the-core-threejs-refined/index.html`.

This is separate from both:
- `lab/the-core-assembly/`: original approved SVG/CSS visual reference, preserved unchanged.
- `lab/core-interaction-proof/`: first SVG vs Three.js comparison, preserved unchanged.

The refined study implements:
- [x] Three structural layers with beveled graphite frame, smoked glass planes and central socket.
- [x] Compact lime core with restrained emissive material and point light.
- [x] Procedural Three.js geometry; no external 3D model or texture dependency.
- [x] Perspective camera and controlled studio lighting.
- [x] Central semantic button as the only primary visible interaction.
- [x] Deterministic layer assembly, lock and core-originating radial transition.
- [x] Reset, responsive resize, pixel-ratio cap and pause while document is hidden.
- [x] Reduced-motion short path and static fallback on WebGL initialization failure.
- [x] Dedicated technical note: `docs/THREEJS_REFINED_STUDY_2026-12-10.md`.
- [ ] User visual review.
- [ ] Validate geometry and hit-target alignment across desktop/mobile.
- [ ] Test on reference Intel iMac and modern mobile; measure initialization and frame rate.
- [ ] Test WebGL failure/context loss and inspect console for errors.
- [ ] Refine based on review, then decide on integration.

The previous renderer decision remains: Three.js is the intended primary renderer; SVG remains the original visual baseline and fallback reference. The refined scene is still an experiment, not production-ready.

**Scope unchanged:** no production routes, homepage, shared assets, main branch, PR, merge, hosting or deployment changes.


## 14. THE CUBE ASSEMBLY — nuova direzione geometrica — 10 dicembre 2026

A seguito della revisione visiva dell'utente, la scena a tre superfici è stata giudicata non coerente con l'idea originale. La direzione geometrica viene quindi sostituita, senza modificare palette, linguaggio materico o scelta Three.js.

Nuova prova isolata: `lab/the-cube-assembly/index.html`.

- [x] Sei pannelli indipendenti, ciascuno con spessore, telaio perimetrale, vetro fumé e dettagli di fissaggio.
- [x] Orientamento tridimensionale delle facce sui sei normali del cubo.
- [x] Dodici aste strutturali sugli spigoli.
- [x] Otto blocchi di giunzione angolare.
- [x] Nucleo centrale visibile, con emissione lime contenuta.
- [x] Camera prospettica, luci direzionali e materiali metallici/traslucidi.
- [x] Bordi smussati tramite geometrie estruse con bevel reale, non soli contorni disegnati.
- [x] Shadow mapping direzionale e piano ricevente per ombre morbide; pixel ratio limitato per contenere il carico.
- [x] Stato iniziale frammentato con componenti separati nello spazio e orientati diversamente.
- [x] Attivazione semantica da tastiera/puntatore/touch e sequenza deterministica di assemblaggio.
- [x] Reset, responsive resize, pixel-ratio cap, pausa quando la pagina è nascosta e fallback statico se WebGL/Three.js non inizializza.
- [ ] Verifica esecuzione reale in browser; nessun test visivo o FPS è stato eseguito dal connettore.
- [ ] Revisione dell'utente: riconoscibilità del cubo, qualità dei giunti, credibilità delle traiettorie e gerarchia del nucleo.
- [ ] Test su iMac Intel di riferimento e dispositivo mobile; misurare caricamento, FPS e memoria.
- [ ] Verificare console, perdita del contesto WebGL, reduced-motion e comportamento del fallback.

**Limiti attuali:** studio di geometria, non landing pronta. Three.js 0.169.0 è caricato da jsDelivr; serve rete. Il fallback è una rappresentazione CSS semplificata. La transizione è dimostrativa e non naviga ancora alla homepage. Le traiettorie sono deterministicamente interpolate, ma devono essere valutate visivamente e regolate dopo il test reale.

**Scope:** i prototipi precedenti, homepage, route pubbliche, asset condivisi, `main`, hosting e produzione restano invariati. Nessuna PR, merge o deploy autorizzato.


## 15. Animation Study 03 — Core Interaction — 10 December 2026

- [x] Central nucleus now responds as the initiating mechanism, not a static lamp.
- [x] Core emission and scale pulse build during ignition.
- [x] Inner polyhedron, metal cage and core rotate with restrained, differentiated motion during assembly.
- [x] Core activity settles as the corner locks complete the structure.
- [x] Idle state remains restrained; reset restores neutral transforms and lighting.
- [x] Reduced-motion mode suppresses idle and activation motion while retaining the short interaction path.
- [x] No new geometry, particles, audio, post-processing or camera shake.
- [ ] User visual review, especially whether the core feels causally connected to the assembly rather than decorative.
- [ ] Browser, Intel iMac and mobile performance/compatibility validation.

The approved geometry, materials, component paths and existing transition timing are unchanged. The study remains isolated in lab/the-cube-assembly/index.html; no homepage integration, PR, merge or deployment has been performed.


## 16. Animation Study 04 — Motion Continuity & Camera Handoff — 11 December 2026

Following the user's visual review of Animation Study 03, a subtle backward-feeling movement was reported immediately after core activation.

**Cause identified in source:** idle camera parallax was active only in the `idle` state. The click changed the state to `activating` immediately, dropping the parallax offset to zero on the next animation frame. The camera therefore made a small discontinuous correction at ignition, which could read as the fragments briefly moving away.

**Correction implemented:**
- Keep the existing idle camera parallax continuous during ignition.
- Ease its amplitude to zero over the existing 520 ms activation phase.
- Hand off to the existing assembly camera orbit and push-in without a snap.
- Preserve the approved fragment choreography, geometry, materials, lighting and total sequence timing.
- Preserve reduced-motion behavior.

**Status:**
- [x] Source correction committed on `feature/landing-page-core-cinematic`.
- [x] Study documentation updated.
- [ ] User visual review of the click-to-ignition handoff.
- [ ] Browser, Intel iMac and mobile performance/compatibility validation remain outstanding.

The work remains isolated in `lab/the-cube-assembly/index.html`. No changes to `main`, public routes, homepage, production, PRs, merge or deployment.


## 17. Animation Study 05 — Frame-rate-independent core motion — 11 December 2026

- [x] Core, cage and inner polyhedron rotation now use elapsed frame time rather than per-frame increments.
- [x] Angular rates preserve the approved 60 FPS pace while remaining consistent across different frame rates.
- [x] Frame delta is capped and reset clears the previous-frame reference.
- [x] Geometry, materials, camera, component paths, sequence timing and reduced-motion behavior are unchanged.
- [ ] User visual review on the reference Intel iMac and mobile.
- [ ] Inspect browser console and compare perceived motion at available frame rates; record FPS and initialization behavior.

The change remains isolated in `lab/the-cube-assembly/index.html`. No changes to `main`, public routes, homepage, production, PRs, merge or deployment.


## 18. Concept ufficiale — Assembled Idle → Mechanical Opening → Homepage — 11 dicembre 2026

La direzione precedente, basata sull'arrivo davanti a un cubo frammentato che si assembla, è sostituita come esperienza d'ingresso. Il concept ufficiale diventa **cubo già assemblato → apertura meccanica → homepage**. La revisione riguarda la narrazione e il comportamento d'ingresso, non la qualità della geometria già approvata.

### Esperienza

1. **Assembled idle:** il cubo appare già chiuso, completo e stabile. Le sei facce, dodici aste e otto connettori sono nelle rispettive posizioni definitive. Il nucleo interno emette una luce lime contenuta, visibile attraverso le giunzioni e le fessure. L'attesa non deve sembrare una scena congelata: è ammesso solo un respiro luminoso e un movimento interno quasi impercettibile.
2. **Activation:** il nucleo è l'unico controllo primario visibile. Click, touch e tastiera attivano lo stesso comportamento. Il feedback del nucleo precede lo sblocco strutturale.
3. **Mechanical opening:** il cubo si apre con movimenti precisi e coordinati. Le facce si separano/ruotano secondo cerniere e assi coerenti; aste e connettori reagiscono solo dove necessario per rendere credibile il rilascio. Evitare esplosioni di frammenti, dispersione casuale, effetto puzzle o movimenti decorativi.
4. **Homepage handoff:** l'apertura conduce a una transizione visiva continua e quindi alla homepage. La navigazione reale sarà implementata solo dopo l'approvazione dello studio e la verifica del comportamento su desktop/mobile.

### Riutilizzo tecnico vincolante

- Riutilizzare le geometrie approvate del cubo: sei gruppi faccia, dodici aste e otto connettori, mantenendo proporzioni, bevel, spessori e relazioni spaziali.
- Riutilizzare i materiali approvati: graphite tecnologico, vetro fumé e metallo satinato discreto; lime confinato al nucleo e ai dettagli di emissione.
- Riutilizzare il nucleo centrale, la sua gerarchia visiva e il sistema di illuminazione già approvati.
- Riutilizzare la camera e il linguaggio di movimento dello Study 01–05, adattandoli solo se necessario all'apertura; evitare cambi di framing bruschi.
- Conservare lab/the-cube-assembly/index.html e la relativa documentazione come studio storico approvato di geometria, materiali e assemblaggio. Non sovrascriverli per costruire l'apertura.
- Realizzare lo studio dedicato in un nuovo percorso isolato, separato dal prototipo approvato.

### Gate dello studio di apertura

- [ ] Definire assi/fulcri di apertura e ordine di sblocco per ogni componente.
- [ ] Costruire uno studio isolato che parta dal cubo già assemblato.
- [ ] Implementare idle luminoso contenuto e attivazione del nucleo.
- [ ] Implementare apertura meccanica con trasformazioni deterministiche e reset.
- [ ] Definire transizione di handoff dimostrativa, senza navigazione reale finché non approvata.
- [ ] Verificare tastiera, touch, reduced motion, fallback e comportamento responsive.
- [ ] Far eseguire all'utente la revisione visiva prima di qualsiasi integrazione.

**Decisione di scope:** nessuna modifica a homepage, route pubbliche, asset condivisi, main, PR, merge, hosting o deploy. Questo aggiornamento rende ufficiale il concept e autorizza lo studio isolato, non l'integrazione in produzione.


## 19. Mechanical Opening Study — 11 dicembre 2026

Nuovo prototipo isolato: lab/the-core-opening/index.html. È derivato dallo studio approvato del cubo e parte con la struttura già completamente chiusa e assemblata.

- [x] Riutilizzo delle sei facce, dodici aste, otto connettori e nucleo centrale.
- [x] Riutilizzo di geometrie, proporzioni, bevel, materiali graphite/smoked glass/satin metal, palette lime, illuminazione e camera dello studio precedente.
- [x] Stato iniziale assembled idle; nessun assemblaggio in ingresso.
- [x] Attivazione del nucleo come controllo primario.
- [x] Rilascio sequenziale: facce, aste, connettori.
- [x] Traslazione e rotazione coordinate dei gruppi per una prima prova di apertura.
- [x] Reset, responsive resize, pixel-ratio cap, pausa su scheda nascosta, reduced-motion e fallback statico.
- [x] Transizione radiale dimostrativa al termine dell'apertura; nessuna navigazione reale.
- [ ] Revisione visiva dell'utente su desktop e mobile.
- [ ] Verificare che l'apertura sia percepita come meccanica e non come dispersione dei componenti.
- [ ] Se necessario, definire fulcri/assi di cerniera più espliciti e correggere le traiettorie in base alla revisione.
- [ ] Test browser, console, WebGL failure/context loss, reduced motion e prestazioni su iMac Intel e mobile.

**Limite noto della prima iterazione:** i gruppi vengono traslati e ruotati in modo coordinato, ma le facce non sono ancora vincolate a cerniere fisiche con fulcri dedicati. Questo è intenzionale come primo proof of motion; la credibilità meccanica va giudicata visivamente prima di raffinare gli assi.

Lo studio di assemblaggio originale resta intatto in lab/the-cube-assembly/index.html. Nessuna integrazione in homepage, route pubblica, modifica a main, PR, merge o deploy.


## 20. Animation Study 06 — Floating Idle — 11 dicembre 2026

Nuovo studio isolato sul branch `feature/the-core-study-06-floating-idle`, derivato dal checkpoint approvato faces-only.

- [x] Cubo completo già assemblato: nessuna modifica alle sei facciate o ai telai.
- [x] Rotazione lenta e continua sull'asse verticale (0,16 rad/s), verificata visivamente e approvata dall'utente.
- [x] Checkpoint immutabile salvato: `checkpoint/the-core-study-06-floating-idle-approved-2026-12-11`.
- [ ] Variante separata con rotazione aumentata a 0,20 rad/s (+25%), in attesa di revisione visiva.
- [x] Fluttuazione verticale contenuta (ampiezza 0,045 unità scena).
- [x] Minima variazione di pitch e roll, subordinata alla rotazione principale.
- [x] Movimento deterministico basato sul tempo, non sul numero di frame.
- [x] Al click sul nucleo, gli offset idle si attenuano verso la posa neutra in 780 ms, evitando uno stop brusco.
- [x] `prefers-reduced-motion` disabilita il movimento idle.
- [x] Sequenza di apertura, geometria, materiali, nucleo, luci e camera non modificati.
- [x] Nota tecnica: `docs/THE_CORE_ANIMATION_STUDY_06_FLOATING_IDLE_2026-12-11.md`.
- [x] Revisione visiva dell'utente sulla baseline 0,16 rad/s.
- [ ] Revisione visiva della variante 0,20 rad/s.
- [ ] Test runtime e prestazioni su iMac Intel di riferimento e mobile.

**Stato:** baseline 0,16 rad/s approvata e salvata; variante 0,20 rad/s isolata per confronto. Non è stato eseguito un test browser/runtime né un controllo FPS. Nessuna PR, merge, modifica a main, homepage o deploy.


## 21. Animation Study 07 — Pre-opening Mechanical Tension — 11 dicembre 2026

Nuovo esperimento isolato sul branch `feature/the-core-study-07-mechanical-tension`, basato sulla variante Study 06 senza hover.

- [x] Inseriti sei pivot cinematici sui bordi verticali delle facciate, con lati alternati.
- [x] Conservata la posa chiusa iniziale tramite offset locale dei gruppi visuali.
- [x] Aggiunta micro-rotazione indipendente per facciata, con due frequenze lente e sfasamento deterministico.
- [x] Aggiunto un micro-spostamento secondario, di entità molto contenuta.
- [x] Vibrazione attiva solo in idle e in dissolvenza durante l'attivazione; non interferisce con la sequenza di apertura.
- [x] Reduced motion disabilita il movimento aggiunto; hover resta disabilitato.
- [ ] Revisione visiva dell'utente: naturalezza, ampiezza e leggibilità da più angolazioni.
- [ ] Verifica browser/runtime, console, mobile e prestazioni su iMac Intel.

**Stato:** prototipo sperimentale non ancora approvato. La vibrazione è una micro-cinematica procedurale, non una simulazione fisica. Nessuna PR, merge, homepage, main o deploy.


## 22. Animation Study 07 revision — Visible Hinge Tension — 11 December 2026

La prima prova di tensione meccanica non risultava percepibile durante la revisione dell'utente: l'ampiezza massima era circa 0,42°. È stata quindi preparata una variante separata sul branch `feature/the-core-study-07-visible-hinge-tension`, derivata dalla Fase 07 non approvata.

- [x] Conservati i sei pivot sui bordi delle facciate e la posa chiusa.
- [x] Aumentata la componente angolare da 0,0052 + 0,0021 rad a 0,020 + 0,008 rad (massimo teorico combinato circa 1,60°).
- [x] Aumentato il micro-spostamento verticale da 0,0018 a 0,004 unità scena.
- [x] Conservati sfasamento indipendente per faccia, frequenze lente, attenuazione all'attivazione e guard reduced-motion.
- [x] Nessuna modifica alla geometria, ai materiali, alla rotazione idle del cubo, alla sequenza di apertura o alla transizione.
- [ ] Revisione visiva dell'utente: la tensione deve risultare chiaramente visibile ma vincolata, senza effetto di vibrazione libera.
- [ ] Verifica browser/runtime, console, mobile e prestazioni su iMac Intel.

**Stato:** variante sperimentale in attesa di controllo visivo. Nessuna PR, merge, homepage, main o deploy.


## 23. Animation Study 07 revision — Natural Hinge Response — 11 December 2026

Following the user's confirmation that the face motion is now legible, the next isolated revision tunes its naturalness without changing geometry.

- [x] Replace the metronomic two-wave pattern with three slower, phase-shifted components and a slight secondary phase offset.
- [x] Preserve the maximum angular envelope (0.028 rad, approximately 1.60°); no further amplitude increase.
- [x] Keep vertical compliance within the existing 0.004 scene-unit envelope and couple it to the hinge motion.
- [x] Preserve all six pivots, face offsets, idle cube rotation, materials, lighting, activation fade, reduced-motion guard and opening choreography.
- [ ] User visual review for naturalness from multiple angles and after reset.
- [ ] Browser/runtime, console, mobile and Intel iMac performance validation.

**Status:** isolated motion-only revision. No geometry changes, checkpoint, PR, merge, homepage integration, main-branch change or deployment has been made.
