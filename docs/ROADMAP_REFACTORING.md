# Roadmap unificata di refactoring — marcofabroni.com

**Repository:** `iFabbro/marco-fabroni-site`  
**Data checkpoint:** 9 dicembre 2026  
**Branch documentale:** `docs/unified-refactoring-roadmap`  
**Baseline `main` verificata:** `095225bef5eba8ffd0dd4595b5af8bc6dfd9b1b3` (PR #46)  
**Stato:** checkpoint operativo creato; nessuna modifica al codice del sito o alla produzione.

## 1. Decisione di progetto

Il lavoro riparte dal sito pubblicato e dalla sua architettura esistente. L'obiettivo è rendere più chiari posizionamento, contenuti, progetti, metodo e contatto, poi introdurre interazioni dimostrative che rendano comprensibile il lavoro su AI, automazione, software e dati.

Non è un mandato per rifare indiscriminatamente il sito. Ogni modifica deve avere uno scopo verificabile, restare coerente con l'identità attuale e passare da una fase approvata.

### Regole operative

- Nessuna modifica diretta a `main`: branch dedicato e PR.
- Lavoro per fasi: si completa una fase, si presenta il risultato e si attende conferma esplicita prima di iniziare la successiva.
- Nessun merge senza autorizzazione esplicita dell'utente, anche con CI verde.
- Conservare l'architettura statica HTML/CSS/JavaScript vanilla come default, senza imporla come divieto assoluto.
- Dipendenze esterne ammesse quando utili e motivate. Prima di introdurle valutare valore concreto, alternative native, peso, sicurezza, privacy, accessibilità, licenza, manutenzione, compatibilità e fallback. Non aggiungere dipendenze per moda o comodità marginale.
- Plausible e gli altri servizi già presenti non vanno rimossi o modificati implicitamente. Ogni cambiamento ad analytics, privacy, cookie o risorse di terze parti va valutato nel suo contesto e approvato quando comporta variazioni di comportamento o trattamento dati.
- Preservare la parità IT/EN, i link validi, SEO tecnico, navigazione responsive, semantica, tastiera e supporto a `prefers-reduced-motion`.
- Nessuna affermazione inventata su clienti, incarichi, risultati, metriche, qualifiche, anni di carriera o disponibilità commerciale.
- Nessuna modifica a dominio, DNS, GitHub Pages, segreti, analytics, pagine legali o meccanismo di contatto senza autorizzazione specifica.
- Non introdurre checkout, pagamenti, prenotazioni, account, backend o invio email server-side.
- Il sito resta un portfolio e strumento di presentazione. Non deve suggerire che esistano offerte commerciali attive o una struttura fiscale/aziendale non confermata.

## 2. Baseline e stato del repository

### Baseline verificata

- Ultimo `main` osservato: `095225bef5eba8ffd0dd4595b5af8bc6dfd9b1b3`, commit della documentazione dei controlli manuali di accessibilità/responsive (PR #46).
- Nessuna PR aperta rilevata al momento del checkpoint.
- Architettura statica multipagina, bilingue, HTML/CSS condiviso/JavaScript vanilla, GitHub Pages.
- Il repository non aveva un `README.md` nella root: questa PR documentale lo introduce.
- La roadmap post-lancio precedente manteneva il sito senza redesign e si concentrava su manutenzione misurata. La nuova decisione riapre un lavoro mirato su posizionamento, contenuti e interazione, senza autorizzare un redesign totale.

### Workflow simulator già esistente

È presente il branch `feature/workflow-simulator-preview`, separato da `main`.

- Confronto con `main` al checkpoint: 3 commit avanti, 0 indietro.
- Il confronto segnala un solo file aggiunto: `workflow-simulator-preview.html`.
- Head osservato: `7908fca09ce6cb75c890d8c5c2eea3cda427d32d`.
- L'utente riferisce che il codice del Documento 2 è già stato caricato e provato nel branch dedicato.
- Il prototipo va conservato come lavoro esistente: non ricrearlo da zero, non copiarlo in produzione e non unirlo automaticamente. Prima dell'integrazione occorre recuperare la specifica/codice originale del Documento 2, confrontarlo con la preview presente e ripetere una verifica tecnica/browser documentata.
- La preview si dichiara dimostrativa: i log e i risultati sono predefiniti e non eseguono realmente Python, modelli AI, ETL, query o backtest. Il testo e la UI devono continuare a rendere inequivocabile questa distinzione.

Il branch è un prototipo isolato, non una release approvata. Il fatto che sia stato provato dall'utente è registrato come tale e non sostituisce una verifica di regressione prima dell'eventuale integrazione.

## 3. Obiettivi e backlog unificato

Tutte le proposte emerse dall'audit tecnico, dall'analisi dei contenuti e dal confronto con Gemini restano nel backlog. La priorità indica l'ordine suggerito, non una cancellazione delle attività meno urgenti.

### P1 — Posizionamento e chiarezza della homepage

**1. Ridurre e organizzare l'offerta in tre pilastri**

Raggruppare le aree attuali in una struttura più leggibile:
- **AI Workflows & Automazione dei processi:** analisi dei processi, progettazione di workflow, prompt strutturati e integrazioni API/Python quando effettivamente presenti e dimostrabili.
- **Software & Data Tools su misura:** prototipi Python, strumenti software, API, database e pipeline dati; citare stack e capacità solo quando supportati da progetti verificabili.
- **Consulenza & Formazione operativa:** analisi tecnica, discovery, audit di processo e trasferimento di competenze, senza presentare servizi come già acquistabili o formalmente attivi se non lo sono.

Criterio: un visitatore deve comprendere in modo rapido le tre aree e il tipo di problemi affrontati, senza perdere le informazioni utili già presenti.

**2. Ridurre il rumore editoriale e le note difensive**

Semplificare la homepage e rimuovere ripetizioni o disclaimer che interrompono la lettura. Le informazioni normative devono rimanere nelle pagine corrette: spostare una frase nei Termini non sostituisce gli obblighi dell'informativa Privacy o Cookie. Il footer può contenere una sola nota sintetica, ma la formulazione va approvata e non deve implicare disponibilità commerciale non confermata.

**3. Rafforzare la narrazione del background sportivo**

Collegare l'esperienza nella pallavolo al metodo di lavoro: lettura del contesto, distribuzione, coordinamento, precisione, decisioni sotto vincolo e responsabilità. Evitare affermazioni come “25 anni da professionista” o partecipazioni a categorie A1/A2/A3 finché non siano documentate e confermate. La biografia deve distinguere fatti verificati, interpretazione personale e metafora.

### P1 — Progetti, prove e contenuti

**4. Riorganizzare la gerarchia dei progetti**

- Evitare che il sito personale/iFabbroDEV venga presentato come un progetto cliente o case study indipendente nella griglia principale: può essere descritto come architettura e realizzazione del sito stesso, ad esempio in una nota tecnica o nel footer.
- Valutare Caronno Volley come progetto Lab/concept indipendente, mantenendo visibile che non è stato commissionato né approvato dal club.
- Conservare STMAA con stato, limiti e prove aggiornati; non riutilizzare metriche obsolete senza nuova verifica.
- Non eliminare progetti solo per preferenza estetica: la gerarchia e la collocazione vanno definite in base alla loro funzione narrativa.

**5. Aggiungere un case study reale su automazione documentale/dati**

Prima di scriverlo, individuare un progetto o un prototipo effettivamente realizzato e verificabile. Il case study dovrà descrivere:
- problema e contesto, senza divulgare dati riservati;
- input e output reali o chiaramente marcati come dimostrativi;
- architettura e flusso;
- stack realmente utilizzato;
- controlli, limiti e gestione degli errori;
- risultato verificabile, senza numeri inventati.

Se non esiste ancora un caso reale sufficiente, presentarlo come laboratorio/prototipo e non come lavoro commissionato o risultato operativo.

**6. Riorganizzare pubblicazioni e prodotti editoriali**

Separare libri e pubblicazioni in categorie comprensibili, ad esempio AI e lavoro, finanza personale, trading e gestione del rischio. Distinguere i libri da eventuali micro-tool, template o kit. Non introdurre prodotti, prezzi, checkout o promesse di vendita senza una decisione separata.

### P2 — Metodo e contatto

**7. Rendere esplicito il metodo di lavoro**

Valutare una sezione “Come lavoro” articolata in tre passaggi:
1. analisi del problema e del collo di bottiglia;
2. prototipo circoscritto con criteri di verifica;
3. documentazione, consegna e trasferimento operativo.

La promessa di misurabilità deve essere proporzionata al progetto: non dichiarare risultati prima di averli misurati.

**8. Migliorare l'esperienza di contatto**

Valutare:
- pulsante “Copia email” con conferma accessibile e temporanea;
- scorciatoie tematiche (Automazione / AI, Software / Dati, Consulenza) che preparino l'oggetto e, se utile, un testo iniziale del messaggio;
- mantenimento del contatto email diretto, senza introdurre un backend o un form.

Le scorciatoie non devono far credere che esistano processi di intake, prenotazione o offerte già attivi. Verificare funzionamento da tastiera, mobile e browser senza client email configurato.

### P2 — Interazione e movimento

**9. Integrare il Workflow Automation Simulator esistente**

Riutilizzare il lavoro nel branch `feature/workflow-simulator-preview` e il codice SVG del Documento 2 già fornito/provato, senza ripartire da una nuova implementazione.

Obiettivi possibili:
- rendere visibile un flusso da input a processo a output;
- consentire la selezione di scenari coerenti con le competenze documentate;
- sincronizzare IT/EN;
- mostrare controlli e risultati dimostrativi distinguendoli da esecuzioni reali;
- collocare la visualizzazione in homepage o nella sezione servizi solo dopo aver verificato che migliori la comprensione senza appesantire la pagina.

Gate obbligatori: recuperare e confrontare il Documento 2; verificare il branch esistente; testare interazioni, tastiera, touch, responsive, errori console e reduced motion; misurare impatto su caricamento e accessibilità. Nessun dato simulato deve essere presentato come risultato reale. Nessuna integrazione in `main` senza approvazione.

**10. Micro-interazioni e motion**

Valutare reveal progressivi di sezioni/card e indicazione della sezione attiva nella navigazione solo se migliorano orientamento e leggibilità. L'idea di riferimento prevede opacity/translateY e transizioni brevi, ma non è una specifica rigida: preferire CSS nativo e IntersectionObserver se adeguati; una libreria esterna è ammessa solo se porta un vantaggio concreto.

Tutti i movimenti devono:
- rispettare `prefers-reduced-motion`;
- non nascondere contenuti quando JavaScript è disabilitato o fallisce;
- non compromettere focus, navigazione da tastiera, scroll o prestazioni;
- avere un comportamento sensato su touch e dispositivi meno potenti.

### P3 — Consolidamento tecnico

**11. CSS e JavaScript**

- Razionalizzare i breakpoint e le regole responsive solo dopo aver individuato duplicazioni o conflitti reali.
- Verificare gli script condivisi, selettori obsoleti, listener, errori console e codice duplicato.
- Non riscrivere file interi per una pulizia estetica; preferire refactor piccoli e testabili.
- Separare codice della preview da codice di produzione fino all'approvazione dell'integrazione.

**12. Accessibilità e responsive**

- Usare le verifiche manuali già registrate nella documentazione come baseline riferita dal proprietario, non come certificazione formale.
- Ripetere i controlli quando cambiano navigazione, componenti interattivi, motion o layout.
- Verificare tastiera, focus, nomi/ruoli/stati, contrasto, zoom/reflow, touch target, screen reader e reduced motion in modo proporzionato alle modifiche.
- Non dichiarare conformità WCAG senza audit adeguato.

**13. Prestazioni e asset**

- Misurare prima di ottimizzare.
- Valutare immagini, formati, dimensioni, lazy loading, font e risorse remote sulla base del costo effettivo.
- Non convertire in massa le immagini né aggiungere strumenti di animazione senza evidenza.
- Registrare metriche e condizioni del test quando si riportano risultati Lighthouse o Web Vitals.

**14. SEO e coerenza IT/EN**

- Verificare title, description, canonical, hreflang, sitemap, robots, link interni e destinazioni solo quando si interviene sulle pagine o emerge un'anomalia.
- Mantenere equivalenza sostanziale delle pagine italiane e inglesi.
- Evitare modifiche SEO speculative e non alterare URL pubbliche senza piano di redirect e approvazione.

**15. Privacy, cookie e aspetti legali**

- Rivedere coerenza tra strumenti effettivamente caricati, analytics, cookie, pagine Privacy/Cookie/Termini e comportamento reale.
- L'informativa Privacy non è definitiva finché dati identificativi, basi giuridiche e tempi di conservazione non sono verificati con il titolare e, ove necessario, consulenza competente.
- I Termini non sostituiscono le informative Privacy e Cookie.
- Non inventare dati del titolare, basi giuridiche, retention o dichiarazioni di conformità.
- Modifiche alle pagine legali richiedono approvazione separata.

**16. CI e controlli automatici**

Valutare progressivamente controlli automatici proporzionati allo stack statico: validazione HTML, link interni, parità IT/EN, controlli JavaScript, accessibilità automatizzabile e smoke test browser. Introdurre nuovi strumenti solo dopo averne valutato manutenzione e costo. Non ampliare la CI senza un problema o un beneficio concreto.

## 4. Sequenza di esecuzione e gate di approvazione

Le fasi seguenti sono sequenziali. Il completamento di una fase non autorizza automaticamente la successiva.

| Fase | Contenuto | Stato |
|---|---|---|
| 0 | Checkpoint operativo, README e roadmap unificata | IN CORSO — documentazione su branch dedicato |
| 1 | Posizionamento, gerarchia homepage e copy | NON INIZIATA |
| 2 | Progetti, case study, pubblicazioni e prove | NON INIZIATA |
| 3 | Metodo di lavoro e contatto | NON INIZIATA |
| 4 | Workflow Simulator esistente, SVG e micro-interazioni | NON INIZIATA — prototipo separato già presente |
| 5 | Consolidamento CSS/JS, accessibilità, performance, SEO, privacy e CI | NON INIZIATA |

Per ogni fase:
1. verificare il punto di partenza e i file coinvolti;
2. definire scope, contenuti e criteri di accettazione;
3. chiedere conferma prima di iniziare;
4. implementare in branch isolato con PR circoscritta;
5. eseguire controlli pertinenti e riportare risultati/limiti;
6. presentare il risultato e chiedere conferma prima della fase successiva;
7. chiedere autorizzazione esplicita separata per il merge.

## 5. Criteri generali di accettazione

- Posizionamento comprensibile e coerente in IT/EN.
- Nessuna affermazione non dimostrata su esperienza, risultati, clienti o disponibilità.
- Gerarchia dei progetti chiara e corretta rispetto a concept, prototipo e lavoro effettivo.
- Interazioni comprensibili, accessibili e chiaramente etichettate come demo quando non eseguono processi reali.
- Nessuna regressione su navigazione, link, responsive, tastiera, reduced motion o SEO tecnico.
- Dipendenze nuove giustificate e con costi/benefici espliciti.
- CI richiesta superata; verifica browser eseguita per le modifiche che la richiedono.
- Nessun cambiamento di produzione senza PR approvata e merge autorizzato.

## 6. Fuori scope salvo nuova decisione

- Rebranding o redesign totale del sito.
- Migrazione automatica a framework, CMS o backend.
- Pagamenti, checkout, prenotazioni, account o moduli server-side.
- Modifiche a dominio, DNS, GitHub Pages, segreti o configurazioni di produzione.
- Rimozione o modifica implicita di Plausible o altri servizi esterni.
- Pubblicazione di risultati, clienti, testimonianze o metriche non verificabili.
- Integrazione automatica del simulatore nella homepage o nel sito pubblicato.

## 7. Checkpoint operativo — 9 dicembre 2026

**Stato corrente**
- [x] Confermata la possibilità di usare dipendenze esterne quando motivate; non esiste un divieto assoluto.
- [x] Identificato il branch del simulatore: `feature/workflow-simulator-preview`.
- [x] Identificato il file di preview: `workflow-simulator-preview.html`.
- [x] Registrato che il proprietario riferisce di aver già caricato e provato il codice SVG del Documento 2 nel branch dedicato.
- [x] Creato questo branch documentale da `main`: `docs/unified-refactoring-roadmap`.
- [ ] Completare e revisionare questa PR documentale; nessun merge ancora autorizzato.
- [ ] Avviare la Fase 1 solo dopo conferma esplicita dell'utente.

**Primo task dopo il checkpoint:** Fase 1 — audit mirato della homepage IT/EN, inventario delle aree/servizi e proposta concreta di nuova gerarchia e copy. In questa fase non modificare ancora il codice: presentare prima la proposta per approvazione.

**Produzione:** nessuna modifica, nessun deploy, nessun cambiamento di analytics, DNS, GitHub Pages o pagine legali derivante da questo checkpoint.
