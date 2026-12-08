# Roadmap post-lancio — marcofabroni.com

**Repository:** iFabbro/marco-fabroni-site  
**Aggiornata:** 8 dicembre 2026  
**Baseline sorgenti:** `main` dopo PR #44 — `ee3fef79de0372b312bdaac62621141718c0cd07`  
**Baseline tecnica documentata:** PR #42 — `376af15422b9cca6524f4346c3dd8cebd511f3f3`  
**Stato:** sito statico bilingue pubblicato tramite GitHub Pages; grafica attuale confermata e mantenuta.

## 1. Decisione e obiettivo

La decisione corrente è mantenere il sito già pubblicato su **marcofabroni.com**, senza avviare un redesign grafico.

L'obiettivo è migliorare progressivamente il sito esistente in termini di:
- correttezza e qualità dei contenuti;
- accessibilità e usabilità da tastiera, mobile e screen reader;
- prestazioni misurate e stabilità;
- SEO tecnico e indicizzazione, solo in presenza di evidenze;
- manutenzione, affidabilità dei link e coerenza della documentazione.

La grafica, la struttura generale e l'identità visiva pubblicate restano il riferimento. Non sono approvati nuovi concept, prototipi grafici, animazioni cinematiche, scroll storytelling, effetti 3D o sostituzioni della UI.

### Regole permanenti

- Nessuna modifica diretta a `main`: ogni intervento passa da branch dedicato e PR.
- Una PR deve correggere un problema dimostrato o implementare un miglioramento già approvato, con scope minimo e criteri di uscita espliciti.
- Nessuna PR viene integrata senza autorizzazione esplicita dell'utente.
- Non modificare DNS, dominio, configurazione GitHub Pages, segreti, analytics, pagine legali o comportamento del contatto senza autorizzazione separata.
- Non reintrodurre pagamenti, checkout, prenotazioni, offerte, moduli, account o backend email.
- Il contatto resta un collegamento `mailto:` diretto a fabronimarco@gmail.com.
- Non inventare dati personali, basi giuridiche, tempi di conservazione, risultati, metriche o dichiarazioni di conformità.
- Non introdurre framework, librerie di animazione, dipendenze o refactor generali senza una necessità dimostrata.

## 2. Baseline e cronologia

### Baseline tecnica documentata

La PR #42 ha aggiunto `docs/BASELINE_TECNICA_SITO_2026-12-08.md`, riferita al commit `376af15422b9cca6524f4346c3dd8cebd511f3f3`. È una fotografia tecnica datata e resta utile come riferimento; non descrive gli interventi successivi.

La baseline documenta:
- sito statico multipagina italiano/inglese;
- HTML, CSS condiviso e JavaScript vanilla; nessun framework o processo di build;
- homepage, case study bilingui, servizi, pubblicazioni, pagine legali, CV e pagine legacy;
- hosting GitHub Pages, Plausible e contatto esclusivamente mailto;
- breakpoint CSS esistenti, landmark semantici, skip link, focus visibile e supporto `prefers-reduced-motion`;
- limiti della CI attuale: controllo del tracker Plausible, senza test browser, HTML, accessibilità o budget prestazionali dedicati.

La baseline è un'ispezione del repository: non equivale a una verifica completa del rendering live, WCAG o prestazioni su tutti i dispositivi.

### Interventi successivi e stato corrente

- PR #43: ha riportato il progetto alla roadmap di manutenzione e ottimizzazione del sito pubblicato, senza proseguire il redesign.
- PR #44: ha corretto le destinazioni dei sei redirect legacy delle offerte. Le tre route italiane puntano a `/#servizi`; le tre route inglesi a `/en/#services`.
- PR #44: CI completata con esito positivo; deployment GitHub Pages completato sul commit `ee3fef79de0372b312bdaac62621141718c0cd07`.
- Verifica manuale del proprietario: tutte e sei le URL pubbliche legacy controllate e funzionanti (6/6).

Le PR #1–#20 sono riepilogate nella cronologia precedente e restano integrate. Tra gli interventi rilevanti:
- PR #14: rimozione del form e passaggio al contatto mailto;
- PR #15–#18: privacy/analytics, SEO tecnico e favicon;
- PR #19: correzioni di contrasto e nomi accessibili dei link;
- PR #20: dichiarazione della lingua inglese nelle sezioni delle pagine legali.

La verifica Lighthouse del 6 dicembre 2026 riportata nella documentazione precedente indicava homepage mobile Performance 98 e 100 nelle altre categorie; desktop 100 in tutte le categorie. Sono risultati storici di test automatici, non certificazione WCAG né garanzia delle prestazioni attuali.

Per il dettaglio delle altre PR usare la cronologia GitHub e i rispettivi report; non ricostruire interventi o risultati non documentati. La baseline tecnica della PR #42 non va confusa con l'ultimo commit sorgente, che dopo la PR #44 è `ee3fef79de0372b312bdaac62621141718c0cd07`.

## 3. Stato e gap aperti

### Accessibilità e comportamento responsive
**Stato: verifica manuale completata; nessun difetto segnalato.**

Il proprietario ha riferito il superamento di tutte le verifiche manuali:
- navigazione da tastiera, incluso TAB: PASS; nessun problema segnalato;
- ordine logico e visibilità del focus: PASS, secondo il controllo riferito;
- menu e contenuti sui viewport mobili: PASS, secondo il controllo riferito;
- zoom/reflow al 200% e 400%: PASS, secondo il controllo riferito;
- struttura, nomi e stati essenziali con screen reader: PASS, secondo il controllo riferito.

Questi esiti sono **riportati dal proprietario** e non costituiscono una verifica indipendente dell'assistente tramite browser o tecnologie assistive. Non sono stati segnalati difetti riproducibili; non è quindi proposta alcuna modifica al codice. Non interpretarli come certificazione formale WCAG.

### Google Search Console
**Stato: ricontrollo pendente al successivo fetch Google della sitemap.**

La documentazione precedente riportava file di verifica accettato e sitemap con 11 URL rilevati, ma anche un fetch non conclusivo/errore e campo Last read vuoto. Ricontrollare dopo il successivo tentativo di Google. Non modificare sitemap o robots.txt se non emerge un errore riproducibile.

### Prestazioni
**Stato: nessun problema prestazionale bloccante dimostrato dalla baseline.**

La baseline segnala circa 3,9 MB di screenshot PNG nelle gallerie dei case study. Questo dato, da solo, non giustifica una conversione massiva o una modifica. Prima misurare il peso effettivamente scaricato, il comportamento di caricamento e l'impatto percepito; intervenire solo su un collo di bottiglia dimostrato.

### Contenuti e case study
**Stato: manutenzione condizionata da nuove prove.**

- I case study STMAA, Caronno Pertusella Volley e iFabbroDEV sono disponibili in italiano e inglese.
- I dati quantitativi STMAA sono riferiti alla baseline del 5 dicembre 2026: non aggiornarli senza verificare nuove evidenze nel repository STMAA.
- Caronno Volley resta presentato come concept indipendente, non commissionato né approvato dal club.
- iFabbroDEV non deve dichiarare conversioni, clienti acquisiti o risultati economici non misurati.
- Aggiungere ruoli, risultati, metriche o affermazioni solo se supportati da prove verificabili.

## 4. Prossimo lavoro approvato

L'ordine è intenzionalmente ristretto. Non aprire attività parallele.

### 1 — Ricontrollo Google Search Console
**Priorità: media — prossimo task, al successivo fetch Google della sitemap.**

Controllare:
- stato sitemap;
- campo Last read;
- numero e stato degli URL scoperti.

Non modificare sitemap.xml o robots.txt se non è identificato un errore tecnico riproducibile. Registrare data del controllo, stato osservato e ogni eventuale anomalia. Il controllo non è ancora stato eseguito in questo checkpoint.

### 2 — Ottimizzazione prestazioni basata su misure
**Priorità: condizionata — non avviare un audit generale.**

Se le misure o l'esperienza d'uso mostrano un problema, intervenire sul singolo collo di bottiglia (ad esempio immagini delle gallerie o caricamento degli asset). Conservare qualità visiva e grafica esistente; evitare ottimizzazioni speculative.

### 3 — Contenuti, SEO e manutenzione
**Priorità: continua, su evidenza.**

Correggere link rotti, errori editoriali o dati non aggiornati solo quando individuati. Verificare SEO/analytics soltanto in risposta a un problema o a nuovi dati esterni. Mantenere equivalenza italiana/inglese e coerenza delle pagine legali con i servizi effettivamente attivi.

## 5. Workstream grafico annullato

La roadmap `docs/ROADMAP_VISUAL_REDESIGN.md` è archiviata e annullata per decisione dell'utente dell'8 dicembre 2026. Non costituisce più una specifica attiva.

Le tre preview autonome (Cinematic Signal, Editorial Field, Engineering Lab) restano esperimenti locali di confronto. La preferenza temporanea per Engineering Lab non costituisce approvazione a implementarlo. Nessun loro file deve essere copiato nel sito o pubblicato.

Non riprendere:
- ricerca di ulteriori riferimenti grafici;
- nuove direzioni o prototipi HTML/CSS/JS;
- animazioni cinematiche, scroll storytelling, particelle o 3D;
- migrazioni framework o librerie per finalità estetiche;
- branch/PR del redesign precedente.

## 6. Fuori scope e protezioni di produzione

Fuori scope salvo nuova autorizzazione esplicita:
- redesign, rebranding o sostituzione della grafica attuale;
- migrazione framework, backend o nuove dipendenze;
- pagamenti, checkout, prenotazioni, offerte, account, form o invio email server-side;
- modifiche a dominio, DNS, GitHub Pages, segreti, analytics o comportamento legale;
- affermazioni commerciali o metriche non dimostrate.

Il sito pubblicato resta intatto durante verifiche e sviluppo. Le modifiche avvengono su branch isolato. Il merge e la conseguente pubblicazione richiedono approvazione esplicita.

## 7. Protocollo per ogni intervento

1. Partire dall'ultimo `main` e verificare la baseline.
2. Identificare un difetto riproducibile o una nuova evidenza.
3. Definire il cambiamento minimo e i criteri di uscita.
4. Creare un branch dedicato e una PR circoscritta.
5. Eseguire il controllo pertinente più piccolo e attendere la CI richiesta.
6. Verificare il risultato nel browser quando cambia il comportamento del sito.
7. Ottenere l'autorizzazione prima del merge.
8. Dopo il merge, registrare PR, commit, test, deploy e rischi residui.

Non ripetere controlli già validi senza modifiche pertinenti, regressioni o nuove evidenze.

## 8. Checkpoint corrente

- PR #42 merged; baseline tecnica documentata in `docs/BASELINE_TECNICA_SITO_2026-12-08.md`, riferita al commit `376af15422b9cca6524f4346c3dd8cebd511f3f3`.
- PR #43 e PR #44 merged; ultimo `main` prima di questa PR documentale: `ee3fef79de0372b312bdaac62621141718c0cd07`.
- PR #44: sei redirect legacy corretti; CI e deployment GitHub Pages completati con successo; verifica manuale del proprietario 6/6.
- Verifiche manuali accessibilità/responsive: PASS secondo quanto riferito dal proprietario; TAB senza problemi. Nessun difetto riproducibile segnalato e nessuna modifica al codice richiesta.
- Prossimo controllo: Google Search Console al successivo fetch della sitemap; non ancora eseguito.
- Grafica del sito pubblicato: **CONFERMATA; nessun redesign in corso**.
- Produzione: invariata da questa attività documentale; nessun deploy o cambio di configurazione richiesto.
