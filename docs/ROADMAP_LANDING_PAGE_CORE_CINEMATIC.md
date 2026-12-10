# Landing page — THE CORE / FROM IDEA TO SYSTEM

**Repository:** iFabbro/marco-fabroni-site  
**Work branch:** feature/landing-page-core-cinematic  
**Base:** main (repository default branch at branch creation)  
**Objective created:** 10 December 2026  
**Status:** ART DIRECTION PROPOSALS READY — USER SELECTION PENDING  
**Production:** unchanged; no deployment authorized.

## 1. Obiettivo

Progettare una nuova landing page d'ingresso per marcofabroni.com, capace di dimostrare competenze di progettazione e sviluppo web attraverso un'esperienza digitale di fascia alta.

La landing deve rafforzare il posizionamento:

**AI-Assisted Software Development & Applied AI**

Non deve sembrare un template, una demo ludica o una vetrina di effetti fini a sé stessi. Deve comunicare metodo, controllo tecnico, cura visiva e capacità di trasformare un'idea in un sistema funzionante.

## 2. Direzione creativa approvata

Combinazione delle proposte:

- **A — THE CORE:** un elemento tridimensionale centrale, originale e riconoscibile, con materiali, luce, profondità e comportamento curati.
- **C — FROM IDEA TO SYSTEM:** una sequenza narrativa cinematografica che accompagna il visitatore dall'idea alla realizzazione di un sistema.

Intensità scelta: **Premium**.

### Principi visivi

- Linguaggio visivo contemporaneo, essenziale, sofisticato e coerente con il sito esistente.
- Un solo elemento 3D protagonista, non un mondo da esplorare.
- Tipografia forte e gerarchia editoriale chiara.
- Movimento intenzionale, fluido e misurato; niente animazioni decorative continue.
- Contrasto, luce, materiali e composizione devono avere una funzione narrativa.
- Il risultato deve sembrare progettato come un'identità digitale, non assemblato da effetti preconfezionati.

### Narrazione preliminare

1. **Presence:** comparsa del nucleo digitale in uno spazio scuro e controllato.
2. **Response:** il nucleo reagisce con discrezione al puntatore o all'input touch.
3. **Transformation:** geometria, luce e tipografia raccontano il passaggio dall'idea alla struttura.
4. **Transition:** la scena si apre o si dissolve in modo controllato.
5. **Entry:** accesso alla homepage e ai contenuti professionali esistenti.

Copy di lavoro, non definitivo:

- Ideas become systems.
- AI-Assisted Software Development & Applied AI
- Design · Engineering · AI

Il testo definitivo dovrà essere coerente in italiano e inglese.

## 3. Vincoli di prodotto

- L'esperienza deve comunicare competenza, progettazione e capacità di realizzazione, non abilità ludiche.
- La homepage attuale, i suoi contenuti, i case study, il CV e la navigazione devono restare raggiungibili.
- Non introdurre affermazioni professionali, clienti, risultati o competenze non dimostrati.
- Nessun blocco obbligatorio: deve essere sempre possibile saltare l'introduzione o proseguire direttamente.
- L'utente deve capire immediatamente chi è Marco Fabroni e cosa troverà nel sito.
- Nessuna modifica a dominio, hosting, DNS, analytics, pagine legali o meccanismi di contatto.
- Nessun deploy e nessun merge senza autorizzazione esplicita.
- Conservare la parità IT/EN.
- La landing non deve compromettere SEO, indicizzazione, accessibilità o condivisione dei contenuti.

## 4. Baseline tecnica nota

Il repository è un sito statico multipagina, bilingue, basato su HTML, CSS condiviso e JavaScript vanilla. Non è presente un framework frontend obbligatorio né un build step necessario.

La homepage italiana è index.html; la versione inglese è sotto en/. Il sito include già esperienze WebGL/Three.js nella sezione carriera e un prototipo Caronno Volley con ingresso interattivo SVG/JavaScript.

La regola predefinita è mantenere l'architettura esistente. Three.js, WebGL, GLSL/TSL, GSAP o altre librerie potranno essere introdotti solo se una prova tecnica dimostra un vantaggio concreto e se costi, compatibilità, accessibilità, sicurezza, manutenzione e fallback sono valutati.

Non aggiungere dipendenze solo per esibire uno stack tecnologico.

## 5. Workstream e fasi

### Fase 0 — Baseline e ricognizione

- Rileggere la struttura attuale del repository e gli asset condivisi.
- Verificare CSS, JavaScript, caricamento font, immagini, metadati, percorsi IT/EN e workflow CI.
- Verificare i vincoli effettivi di hosting e pubblicazione senza modificarli.
- Individuare il punto d'ingresso più sicuro per la landing, mantenendo un accesso diretto e indicizzabile ai contenuti.
- Definire le prestazioni di riferimento prima di introdurre il rendering 3D.

**Gate:** rapporto tecnico e proposta d'integrazione prima di intervenire sulla homepage.

### Fase 1 — Art direction e storyboard

- Definire composizione, palette, tipografia, forma e comportamento del THE CORE.
- Definire storyboard, ritmo, durata indicativa e transizione alla homepage.
- Produrre una specifica responsive desktop/mobile.
- Definire copy IT/EN e gerarchia dei messaggi.
- Stabilire cosa è interattivo e cosa è animazione narrativa.

**Gate:** approvazione visiva prima dell'implementazione.

### Fase 2 — Prototipo isolato

- Realizzare una demo su percorso o pagina isolata, senza sostituire la homepage.
- Implementare il nucleo 3D e la sequenza narrativa.
- Provare almeno una soluzione desktop e una mobile.
- Verificare fallback senza WebGL e modalità movimento ridotto.
- Misurare caricamento, frame rate e peso degli asset sui dispositivi di riferimento.

**Gate:** revisione visiva e tecnica del prototipo.

### Fase 3 — Integrazione

- Integrare la landing con il sito esistente solo dopo l'approvazione del prototipo.
- Preservare navigazione, accesso ai contenuti, canonical, hreflang, metadata e analytics esistenti.
- Mantenere una via diretta alla homepage e ai contenuti principali.
- Verificare lingua, tastiera, touch, focus, contrasto e screen reader.
- Evitare duplicazione o occultamento dei contenuti indicizzabili.

**Gate:** revisione completa IT/EN e responsive.

### Fase 4 — QA e proposta di rilascio

- Eseguire CI e controlli statici.
- Verificare browser desktop e mobile disponibili.
- Testare WebGL non disponibile, caricamento lento, errori degli asset e movimento ridotto.
- Misurare Core Web Vitals e impatto prestazionale quando l'ambiente lo consente.
- Controllare SEO, accessibilità e regressioni.
- Preparare PR con screenshot/video, risultati, limiti noti e istruzioni di verifica.

**Gate:** approvazione dell'utente; merge e deploy richiedono autorizzazioni separate.

## 6. Requisiti non negoziabili

### Esperienza e accessibilità

- Skip link o comando evidente per saltare l'introduzione.
- Supporto completo a tastiera e focus visibile.
- Supporto a prefers-reduced-motion; in tale modalità niente animazioni cinematiche non essenziali.
- Nessuna informazione essenziale affidata esclusivamente al canvas/WebGL.
- Contenuto testuale semantico e accessibile.
- Fallback statico elegante se WebGL/3D non è disponibile o fallisce.
- Mobile progettato come esperienza dedicata, non come desktop semplicemente ridotto.
- Nessuna interazione dipendente esclusivamente da hover.

### Prestazioni e robustezza

- Caricamento progressivo: prima contenuto e struttura essenziali, poi scena 3D.
- Nessun blocco della navigazione in attesa di asset o animazioni.
- Limitare geometrie, texture, shader e draw calls in base ai dispositivi.
- Gestire resize, orientamento, perdita del contesto WebGL e cleanup delle risorse.
- Evitare audio automatico.
- Evitare loop GPU inutili quando la scena è inattiva o fuori viewport.
- Nessuna regressione significativa rispetto alla baseline prestazionale del sito.
- Nessun asset remoto critico senza fallback.

### SEO e contenuti

- Titolo, description, canonical, Open Graph e hreflang coerenti.
- Contenuto principale disponibile nel DOM senza dipendere dal rendering 3D.
- Link diretti alla homepage, portfolio tecnico, competenze e contatti.
- Nessun contenuto duplicato o nascosto ai crawler per effetto della transizione.

## 7. Criteri di accettazione

La landing sarà accettabile solo se:

1. L'identità professionale e il posizionamento sono comprensibili immediatamente.
2. La qualità grafica è coerente con il sito e non appare come un esperimento scollegato.
3. Il nucleo 3D è originale o sufficientemente personalizzato e non un modello stock senza direzione artistica.
4. La sequenza comunica il passaggio dall'idea alla realizzazione.
5. L'interazione è significativa ma non ludica.
6. L'esperienza è usabile su desktop e mobile.
7. È possibile saltare l'introduzione in ogni momento.
8. Il sito resta accessibile senza WebGL e con movimento ridotto.
9. Le pagine e i contenuti esistenti restano raggiungibili e indicizzabili.
10. CI e controlli pertinenti sono superati; le verifiche manuali sono documentate.
11. Nessun deploy o merge è eseguito senza autorizzazione esplicita.

## 8. Fuori ambito

- Rifacimento completo della homepage o del sito.
- Esperienza videoludica, navigazione con avatar o mondo 3D esplorabile.
- Audio o musica automatica.
- Framework rewrite.
- Backend, login, CMS, checkout o servizi commerciali.
- Modifiche a dominio, hosting, DNS, analytics, privacy o contatti.
- Pubblicazione in produzione prima di una revisione e autorizzazione separate.

## 9. Stato aggiornato — 10 dicembre 2026

- [x] Direzione A + C approvata.
- [x] Intensità Premium approvata.
- [x] Branch dedicato creato da main: feature/landing-page-core-cinematic.
- [x] Obiettivo e criteri iniziali registrati in questo documento.
- [x] Ricognizione tecnica del repository e inventario degli asset completati.
- [ ] Configurazione effettiva hosting/DNS e baseline Lighthouse/Core Web Vitals (non bloccanti per la direzione artistica; da verificare prima del rilascio).
- [x] Tre tavole di art direction definite: Monolith, Interlock, Core Assembly.
- [x] Raccomandazione preliminare: Core Assembly con la sintesi visiva del Monolith.
- [ ] Selezione/approvazione della direzione visiva da parte dell'utente.
- [ ] Prototipo isolato.
- [ ] Revisione e approvazione del prototipo.
- [ ] Integrazione IT/EN.
- [ ] QA, PR e decisione di rilascio.

**Art direction:** [Tre tavole e storyboard](ART_DIRECTION_THE_CORE_2026-12-10.md).  
**Ricognizione tecnica:** [Ricognizione tecnica](AUDIT_TECNICO_LANDING_2026-12-10.md).

**Stato:** ricognizione tecnica e proposte visive completate. Nessun codice della landing è stato implementato. main e la produzione non sono stati modificati. Il prossimo gate è la selezione/approvazione della direzione visiva.
