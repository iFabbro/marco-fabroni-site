# Landing page — THE CORE / FROM IDEA TO SYSTEM

**Repository:** iFabbro/marco-fabroni-site  
**Work branch:** feature/landing-page-core-cinematic  
**Base:** main — 24a3647a8d246578d7a5c382bc7e1ec23ba8e99a  
**Status:** CORE ASSEMBLY APPROVED — ISOLATED PROTOTYPE IN PROGRESS  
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

Storyboard:
1. PRESENCE / IDEA: struttura incompleta, livelli separati.
2. ORDER / STRUCTURE: livelli in allineamento; connessioni rese visibili.
3. INTEGRATION / SYSTEM: core attivo e assemblaggio stabile.
4. ENTRY: accesso diretto al sito sempre disponibile; nessun redirect automatico obbligatorio.

Copy provvisorio: “Le idee diventano sistemi.” / “AI-Assisted Software Development & Applied AI” / “Design · Engineering · AI”. La versione inglese manterrà la stessa gerarchia e lo stesso significato.

## 3. Vincoli di prodotto

- Homepage, case study, CV e navigazione devono restare raggiungibili.
- Non dichiarare esperienza, clienti, risultati o competenze non dimostrati.
- Accesso al sito sempre disponibile e non dipendente dall'animazione.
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

- Comando per entrare nel sito sempre disponibile.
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
7. Accesso diretto al sito sempre disponibile.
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
