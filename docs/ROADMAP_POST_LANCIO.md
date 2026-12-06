# Roadmap post-lancio — marcofabroni.com

**Repository:** `iFabbro/marco-fabroni-site`  
**Aggiornata:** 6 dicembre 2026  
**Baseline di riferimento:** `main` dopo PR #13  
**Stato:** PR #14 in corso sulla branch `fix/post-launch-integrity`.

## 1. Obiettivo e regole

Mantenere il sito come portfolio statico bilingue, con contenuti accurati e collegamenti funzionanti.

- Conservare l'identità grafica e l'architettura HTML/CSS/JavaScript.
- Il redesign grafico resta in pausa; `feature/visual-redesign` è separato.
- Nessuna modifica diretta a `main`: ogni intervento passa da branch e Pull Request.
- Non riattivare pagamenti, checkout, prenotazioni o offerte commerciali.
- Il contatto del sito è esclusivamente un collegamento diretto `mailto:fabronimarco@gmail.com`. Non esistono modulo, API di contatto o invio email server-side.
- Non inventare dati personali, basi giuridiche, tempi di conservazione, risultati o dichiarazioni di conformità.
- Ogni PR deve avere scope limitato e verifiche proporzionate.

## 2. Cronologia delle PR integrate

Le PR #1–#13 risultano integrate secondo lo storico GitHub disponibile.

| PR | Intervento | Stato/nota |
|---|---|---|
| #1 | Miglioramenti ai testi introduttivi IT/EN. | Integrata; non riproporre contenuti già rimossi per scelta editoriale. |
| #2 | Pagine commerciali iniziali, SEO e case study STMAA. | Le pagine commerciali sono state successivamente dismesse. |
| #3 | FAQ bilingue e miglioramenti UX/accessibilità del precedente modulo contatti. | Il modulo è stato rimosso nella PR #14. |
| #4 | URL inglesi, hreflang, canonical e sitemap localizzata. | Integrata. |
| #5 | Plausible Analytics e tracciamento eventi. | Analytics resta da descrivere in base alla configurazione effettiva. |
| #6 | Modalità portfolio-only: rimozione prezzi, checkout e collegamenti commerciali. | Il sito resta portfolio; niente pagamenti o prenotazioni. |
| #7 | Case study Caronno Pertusella Volley IT/EN, galleria e schermate. | Integrata. |
| #8 | Case study iFabbroDEV IT/EN, immagini e collegamento al sito. | Integrata; descrizione hosting aggiornata nella PR #14. |
| #9 | Riscrittura del case study STMAA con ruolo, processo, prove e limiti. | Integrata. |
| #10 | Screenshot dashboard STMAA nel case study IT/EN. | Integrata. |
| #11 | SEO per `marcofabroni.com`: canonical, hreflang, Open Graph, Person JSON-LD, robots e sitemap. | Integrata. |
| #12 | Configurazione storica con frontend statico, funzione contatti e routing legacy. | Componenti server-side e configurazione precedente rimossi nella PR #14. |
| #13 | Aggiornamenti documentali precedenti. | Integrata secondo lo stato PR registrato. |

## 3. PR #14 — Integrità post-lancio e semplificazione contatti

**Priorità:** alta  
**Stato:** aperta in Draft; implementazione completata, controlli statici mirati 12/12 PASS; verifica live post-pubblicazione pendente.

Interventi inclusi:
- Rimozione del modulo contatti da homepage italiana e inglese.
- Sostituzione con il solo collegamento `mailto:fabronimarco@gmail.com`.
- Rimozione del codice JavaScript di invio, dell'endpoint e delle funzioni server-side non più utilizzate.
- Rimozione dei file di configurazione specifici della piattaforma di hosting precedente.
- Aggiornamento di README, audit e case study affinché descrivano il sito statico pubblicato tramite GitHub Pages.
- Verifica di link interni, anchor, asset, canonical, hreflang, sitemap e robots.

Le verifiche statiche precedenti avevano registrato 18 pagine HTML senza link locali mancanti o anchor non risolti. Sono evidenze storiche: devono essere riconfermate sul nuovo head dopo le modifiche.

Criteri di uscita:
- Nessun riferimento operativo al servizio di hosting precedente, al modulo o al backend contatti nel repository.
- L'integrazione esterna che continua a pubblicare un deploy-preview deve essere scollegata separatamente dalle impostazioni del servizio e da GitHub; il suo status non equivale a CI GitHub Actions.
- Il contatto IT/EN è un collegamento email diretto e coerente.
- Nessun link interno rotto o asset mancante nel perimetro verificato.
- Sitemap, canonical e hreflang coerenti.
- Limiti dei redirect legacy e delle verifiche live dichiarati senza supposizioni.

## 4. PR #15 — Informativa privacy e trasparenza

**Priorità:** alta  
**Stato:** da pianificare dopo la PR #14; non inventare valori o dichiarazioni.

Prima di implementare servono:
- Dati identificativi del titolare e recapiti da pubblicare; partita IVA solo se applicabile.
- Verifica dei trattamenti effettivamente svolti dal sito statico e da Plausible.
- Descrizione corretta del collegamento mailto: il sito apre il client email dell'utente e non raccoglie né trasmette richieste tramite un modulo.
- Verifica dei fornitori effettivamente utilizzati, delle localizzazioni e degli eventuali trasferimenti.
- Tempi di conservazione solo per sistemi che trattano realmente dati.

Criteri di uscita:
- Ogni informazione pubblicata è supportata da dati del titolare o documentazione del fornitore.
- Le versioni italiana e inglese sono coerenti.
- Le questioni non risolte sono esplicitamente indicate e sottoposte a revisione competente.

## 5. PR successive

### PR #16 — Accessibilità e prestazioni
**Priorità:** media; dopo la PR #14.  
Rilevare problemi concreti di tastiera, focus, contrasto, struttura dei titoli, alternative testuali, responsive e prestazioni. Correggere solo problemi confermati.

### PR #17 — Qualità editoriale e prove dei case study
**Priorità:** media; backlog.  
Migliorare le schede STMAA, Caronno Volley e iFabbroDEV solo quando esistono contenuti o prove nuove. Nessun risultato o ruolo senza evidenza.

### PR #18 — Documentazione e manutenzione
**Priorità:** bassa; backlog.  
Documentare il sito statico pubblicato tramite GitHub Pages, la procedura di aggiornamento e i limiti dei redirect statici. Non documentare servizi o funzioni non più utilizzati.

## 6. Attività fuori piano

Non riaprire senza regressione dimostrata:
- SEO di base, canonical, hreflang, Open Graph, JSON-LD, sitemap e robots.
- Case study e gallerie già integrate.
- Analytics già configurato, salvo difetti o nuove esigenze documentate.

Fuori scope:
- Nuova veste grafica, migrazione framework o redesign.
- Riattivazione di pagamenti, checkout, offerte o prenotazioni.
- Reintroduzione di un modulo contatti o di un backend di invio email.
- Nuovi servizi commerciali non richiesti.

## 7. Stato operativo e prossima azione

- PR #14: branch `fix/post-launch-integrity`, aperta in Draft.
- Il branch `feature/visual-redesign` resta separato e non deve essere integrato automaticamente.
- Dopo le modifiche, eseguire controlli statici mirati sul nuovo head e verificare i controlli CI disponibili.
- Scollegare l'integrazione esterna che continua a generare deploy-preview; non considerare il relativo status come CI del sito.
- La produzione resta su `main` fino a un merge esplicitamente approvato.

---

**Regola di aggiornamento:** dopo ogni PR merged, aggiornare questa roadmap con numero, titolo, commit, contenuto effettivo, verifiche e rischi residui. Non segnare un'attività come completata sulla base di una PR aperta o di una preview soltanto.
