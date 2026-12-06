# Roadmap post-lancio — marcofabroni.com

**Repository:** `iFabbro/marco-fabroni-site`  
**Aggiornata:** 6 dicembre 2026  
**Baseline:** branch `main`, dopo PR #13 (`f815e51b3d36fd7709dbb13f1e10185f08d60ca7`)  
**Stato:** piano operativo proposto; PR #13 merged; PR #14 in corso e in attesa delle verifiche live.

## 1. Obiettivo e regole

Il sito è online e deve evolvere senza introdurre cambiamenti non necessari. La priorità è mantenere affidabilità, chiarezza dei contenuti e correttezza delle informazioni.

Regole operative:

- Conservare l'attuale identità grafica e l'architettura statica HTML/CSS/JavaScript.
- Il redesign grafico è in pausa. Il branch `feature/visual-redesign` è separato e non fa parte di questa roadmap.
- Nessuna modifica diretta a `main`: ogni intervento passa da branch dedicato e Pull Request.
- Una PR deve risolvere un problema verificato o consegnare un miglioramento già approvato; evitare PR speculative.
- Non riattivare pagamenti, checkout, prenotazioni o offerte commerciali.
- Non dichiarare verificato l'invio email reale finché non è stato testato sul servizio distribuito.
- Non inventare dati personali, basi giuridiche, tempi di conservazione, risultati di progetto o dichiarazioni di conformità.
- Ogni PR deve avere scope limitato, controlli proporzionati e verifica del deploy preview prima del merge.

## 2. Cronologia delle PR già integrate

Le PR #1–#12 risultano **merged** su GitHub al 6 dicembre 2026. Questa tabella evita di riproporre attività già implementate.

| PR | Intervento integrato | Conseguenza per la roadmap |
|---|---|---|
| #1 | Miglioramenti ai testi introduttivi IT/EN (v2.5). | Non riproporre come attività nuova; rispettare la successiva decisione di mantenere rimossi gli intro di sezione non desiderati. |
| #2 | v2.6: pagine commerciali iniziali, SEO e case study STMAA; heading dei Servizi senza ripristinare i paragrafi introduttivi. | Le pagine commerciali sono state successivamente dismesse dalla PR #6. |
| #3 | FAQ bilingue e miglioramenti UX/accessibilità del form: minimo descrizione, helper, stato accessibile, focus e link privacy. | Non ricreare FAQ o validazione già presenti; verificare solo eventuali regressioni concrete. |
| #4 | URL inglesi dedicati, alternanze hreflang, canonical e sitemap localizzata. | Non riproporre la creazione della versione inglese o la prima configurazione hreflang. |
| #5 | Plausible Analytics e tracciamento eventi, con evento contatto solo dopo conferma backend e senza dati personali del modulo. | Analytics è già integrato; non aggiungere un secondo sistema o duplicare eventi. |
| #6 | Modalità portfolio-only: rimozione prezzi/checkout/link commerciali, disattivazione pagamenti, redirect delle vecchie offerte e aggiornamento delle informative. | Il sito resta portfolio; pagamenti e prenotazioni non rientrano nel piano. |
| #7 | Case study Caronno Pertusella Volley IT/EN, galleria e schermate. | Non ricreare la scheda o la galleria. |
| #8 | Case study iFabbroDEV Personal Website IT/EN, immagini e collegamento al sito. | Non ricreare la scheda o le immagini già integrate. |
| #9 | Riscrittura del case study STMAA con ruolo, processo, prove e limiti espliciti; allineamento delle schede progetto. | La narrazione STMAA è già stata aggiornata; ulteriori modifiche richiedono nuove evidenze. |
| #10 | Quattro screenshot della dashboard STMAA aggiunti al case study IT/EN. | Le immagini della dashboard sono già presenti; il rendering browser non risultava verificato nella descrizione della PR. |
| #11 | SEO per `marcofabroni.com`: canonical, hreflang, Open Graph, Person JSON-LD, robots e sitemap con 8 URL. | Non riproporre una migrazione SEO o la creazione della sitemap. Correggere solo difetti riscontrati. |
| #12 | Hosting diviso: frontend GitHub Pages, funzione contatti Netlify, CORS/preflight e redirect statici delle vecchie pagine commerciali. | Non riprogettare l'hosting né duplicare il routing del form. L'invio email reale resta non testato secondo la descrizione della PR. |

## 3. Roadmap delle prossime PR

I numeri sono identificativi pianificati, non PR già aperte. L'ordine può cambiare solo se emerge un blocker concreto.

### PR #14 — Affidabilità post-lancio e integrità dei collegamenti

**Priorità:** alta  
**Stato:** in corso — PR #14 aperta in Draft. I controlli statici sul repository sono completati; la verifica live è bloccata dall'indisponibilità DNS dell'ambiente di audit.

Esito preliminare (dettagli in `docs/POST_LAUNCH_INTEGRITY_AUDIT_2026-12-06.md`):
- 18 pagine HTML esaminate; zero riferimenti locali mancanti e zero anchor non risolti.
- Homepage IT/EN, sei case study IT/EN, asset locali, canonical/hreflang, sitemap, robots e redirect coerenti a livello sorgente.
- Simulazioni offline del preflight CORS e del POST con provider email mock superate; nessuna email reale inviata.
- HTTP live, redirect Netlify distribuiti, link esterni e OPTIONS in produzione ancora da verificare. Nessuna correzione di codice applicata perché non è emerso un difetto riproducibile.

Perimetro:
- Verificare le URL pubbliche IT/EN e i tre case study, inclusi i percorsi profondi.
- Controllare link interni, anchor, immagini/asset, redirect legacy, canonical, sitemap e robots rispetto alle pagine realmente pubblicate.
- Controllare i collegamenti esterni essenziali e registrare separatamente i link non verificabili automaticamente.
- Verificare il comportamento frontend del modulo, la configurazione dell'endpoint e il preflight CORS senza inviare email reali.
- Correggere esclusivamente problemi riproducibili emersi dai controlli.

Esclusioni:
- Nessun redesign o refactor generale.
- Nessun invio di messaggi reali a scopo di test senza autorizzazione esplicita.
- Nessuna modifica a DNS, segreti o variabili di produzione.

Criteri di uscita:
- Tutte le pagine pubbliche previste rispondono correttamente.
- Nessun link interno rotto o asset mancante nel perimetro verificato.
- Redirect, sitemap e versione inglese coerenti.
- Eventuali limiti dei controlli esterni e del test email documentati.

### PR #15 — Completamento informativa privacy e trasparenza dei trattamenti

**Priorità:** alta  
**Stato:** bloccata dai dati e dalle verifiche fattuali mancanti; non iniziare a inventare o compilare valori.

Prima di implementare servono:
- Dati identificativi del titolare e recapiti professionali da pubblicare; partita IVA solo se applicabile.
- Decisione documentata sulla base giuridica dei trattamenti del modulo e di Plausible.
- Tempi effettivi di conservazione delle richieste e dei log, distinti per sistema.
- Verifica dei ruoli dei fornitori coinvolti (hosting/GitHub Pages, Netlify, Resend, Plausible), delle localizzazioni e degli eventuali trasferimenti.
- Verifica delle impostazioni effettive di Netlify e Resend, inclusi log e retention.

Perimetro:
- Aggiornare le informative IT/EN in modo coerente con i servizi effettivamente utilizzati.
- Allineare informativa privacy, cookie/tracking e descrizione del modulo.
- Non dichiarare conformità legale sulla sola base della modifica dei testi.

Criteri di uscita:
- Ogni informazione pubblicata è supportata da dati del titolare o documentazione del fornitore.
- Le versioni italiana e inglese sono coerenti.
- Le questioni non risolte sono esplicitamente indicate e sottoposte a revisione competente.

### PR #16 — Accessibilità e prestazioni: correzioni mirate

**Priorità:** media  
**Stato:** pianificata, dopo il completamento della PR #14.

Perimetro:
- Rilevare problemi concreti di navigazione da tastiera, focus, contrasto, struttura dei titoli, alternative testuali e comportamento responsive.
- Rilevare regressioni prestazionali misurabili sulle pagine principali e sui case study.
- Correggere solo problemi confermati, mantenendo l'attuale design e senza introdurre dipendenze non necessarie.

Criteri di uscita:
- Problemi rilevati, pagine e impatto documentati.
- Test mirati ripetuti sulle sole aree modificate.
- Nessun cambiamento grafico generalizzato.

### PR #17 — Qualità editoriale e prove dei case study

**Priorità:** media  
**Stato:** backlog, da attivare quando esistono contenuti o prove nuove.

Perimetro:
- Migliorare progressivamente i case study STMAA, Caronno Volley e iFabbroDEV.
- Rendere più chiari problema, contributo personale, decisioni tecniche, strumenti, verifiche e limiti.
- Aggiungere risultati, metriche, screenshot o link solo quando disponibili e verificabili.
- Mantenere coerenza tra italiano e inglese.

Criteri di uscita:
- Nessun risultato o ruolo attribuito senza evidenza.
- Collegamenti e immagini funzionanti.
- Contenuti IT/EN equivalenti e accurati.

### PR #18 — Documentazione e manutenzione

**Priorità:** bassa  
**Stato:** backlog, subordinato alla verifica della documentazione già presente.

Perimetro:
- Verificare che le istruzioni documentino correttamente il modello GitHub Pages + Netlify.
- Documentare le variabili Netlify richieste usando i soli nomi, mai i valori segreti.
- Documentare deploy, preview, redirect e controlli minimi di manutenzione.
- Aggiornare o correggere la documentazione esistente senza duplicarla.

Criteri di uscita:
- Istruzioni coerenti con la configurazione effettiva.
- Nessun segreto o dato operativo sensibile nel repository.
- Procedura di aggiornamento comprensibile e ripetibile.

## 4. Attività già completate o fuori piano

Non riaprire come nuove PR, salvo regressione dimostrata:
- SEO di base, canonical, hreflang, Open Graph, JSON-LD, sitemap e robots (#4, #11).
- FAQ, validazione di base e UX del form (#3).
- Analytics Plausible e evento di invio contatto (#5, successiva riduzione degli eventi in #6).
- Hosting split, CORS e routing contatti (#12).
- Case study e gallerie già integrate (#7–#10).

Fuori scope:
- Nuova veste grafica, migrazione framework o redesign del layout.
- Riattivazione di Stripe, checkout, pagamenti, offerte o prenotazioni.
- Nuovi servizi commerciali non richiesti.
- Modifiche speculative a privacy, backend o hosting senza dati o difetti verificati.

## 5. Stato operativo e prossima azione

- Baseline di lavoro: `main` dopo PR #12.
- PR #13 — documentazione della roadmap: ancora aperta; PR #14 è basata sul suo head e include la roadmap fino al merge della #13.
- PR #14 — audit integrità: aperta in Draft; controlli statici superati, verifiche live ancora pendenti per indisponibilità DNS dell'ambiente.
- Il branch `feature/visual-redesign` esiste ma resta separato, non è parte del lavoro attivo e non deve essere integrato automaticamente.
- Dopo il merge della PR #13, ripetere i controlli live della PR #14 da una rete raggiungibile; correggere solo eventuali difetti riproducibili.
- La produzione resta sul branch `main` fino a un merge esplicitamente approvato.

---

**Regola di aggiornamento:** dopo ogni PR merged, aggiornare questa roadmap con numero, titolo, commit, contenuto effettivo, verifiche e residui. Non segnare una voce come completata sulla base di una PR aperta o di un deploy preview soltanto.
