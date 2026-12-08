# Roadmap post-lancio — marcofabroni.com

**Repository:** iFabbro/marco-fabroni-site  
**Aggiornata:** 8 dicembre 2026  
**Baseline:** main dopo PR #20  
**Stato:** portfolio statico bilingue pubblicato tramite GitHub Pages; contatto esclusivamente email.

## 1. Obiettivo e regole

Mantenere il sito accurato, accessibile, veloce e facile da manutenere, senza introdurre modifiche non necessarie.

- La manutenzione ordinaria resta limitata a difetti riproducibili, accessibilità, contenuti e verifiche esterne.
- Il precedente redesign `feature/visual-redesign` è superato e non va ripreso: è 70 commit indietro rispetto a `main`.
- Il nuovo redesign è gestito esclusivamente da `docs/ROADMAP_VISUAL_REDESIGN.md`; questa roadmap post-lancio non ne duplica le fasi.
- Nessuna modifica diretta a main: ogni intervento passa da branch dedicato e Pull Request.
- Non riattivare pagamenti, checkout, prenotazioni, offerte commerciali, moduli o backend di invio email.
- Il contatto del sito è un collegamento mailto diretto a fabronimarco@gmail.com.
- Non inventare dati personali, basi giuridiche, tempi di conservazione, risultati, metriche o dichiarazioni di conformità.
- Ogni PR deve avere scope limitato, verifiche proporzionate e criteri di uscita espliciti.

## 2. Cronologia delle PR integrate

Le PR #1–#20 risultano integrate su GitHub.

| PR | Intervento | Stato e note |
|---|---|---|
| #1–#13 | Evoluzione iniziale del portfolio, case study, versione inglese, analytics, SEO, hosting e documentazione. | Integrate; non riproporre funzionalità successivamente rimosse o attività già completate. |
| #14 | Rimozione del modulo contatti e passaggio al collegamento email diretto; semplificazione dell'architettura statica. | Merge commit 4b3e42d; nessun invio email server-side nel sito. |
| #15 | Aggiornamento Plausible e informativa privacy con dati del titolare e descrizione dei trattamenti. | Integrata; tracker configurato per marcofabroni.com secondo conferma dell'utente. |
| #16 | Canonical e sitemap aggiornati per il dominio personalizzato. | Integrata; sitemap con 11 URL e robots.txt pubblicato. |
| #17 | File di verifica Google Search Console. | Integrata; file verificato e proprietà accettata da Search Console secondo conferma dell'utente. |
| #18 | Favicon SVG brandizzata sulle pagine HTML. | Integrata; CI PASS. |
| #19 | Correzione del contrasto del testo secondario e dei nomi accessibili dei link in homepage. | Integrata; CI PASS. Lighthouse post-deploy: mobile Performance 98, Accessibility 100, Best Practices 100, SEO 100; desktop 100 in tutte le categorie. |
| #20 | Dichiarazione lang="en" sulle sezioni inglesi di privacy, cookie e terms. | Integrata; merge commit c89f224; CI Static site checks PASS. |

I punteggi Lighthouse sono risultati di test automatici eseguiti il 6 dicembre 2026 sull'homepage pubblicata. Non costituiscono certificazione WCAG né prova di accessibilità manuale completa.

## 3. Stato verificato e questioni aperte

### Architettura e contatto
- Il sito è un portfolio statico bilingue.
- Il contatto è esclusivamente mailto; il sito non raccoglie né invia richieste tramite form.
- Non sono autorizzate modifiche a DNS, segreti o configurazioni di produzione nell'ambito delle attività editoriali.

### Accessibilità e prestazioni
- PR #19 ha corretto i due problemi Lighthouse rilevati: contrasto del testo secondario e mismatch tra nome accessibile e testo visibile dei link.
- PR #20 ha marcato programmaticamente le sezioni inglesi delle tre pagine legali.
- Lighthouse homepage: mobile 98/100 performance e 100/100 nelle altre categorie; desktop 100/100 in tutte le categorie.
- Restano da verificare manualmente: navigazione completa da tastiera, visibilità e ordine del focus, comportamento con screen reader, zoom/reflow al 200% e 400%, navigazione su viewport stretti e comportamento responsive dei menu.
- La precedente ispezione statica aveva sollevato un dubbio sulla navigazione mobile: non è ancora classificato come difetto WCAG confermato. Verificarlo prima di proporre modifiche.

### Search Console
- Il file di verifica è stato accettato.
- La sitemap pubblicata contiene 11 URL e la vista di dettaglio di Search Console mostrava 11 URL rilevati.
- Era ancora presente uno stato di fetch non conclusivo/errore e Last read vuoto. Attendere il successivo tentativo di Google e ricontrollare; non modificare sitemap o robots senza un errore riproducibile.

### Case study
- Le tre schede STMAA, Caronno Pertusella Volley e iFabbroDEV sono disponibili in italiano e inglese.
- La revisione editoriale del 6 dicembre 2026 non ha individuato correzioni concrete sostenibili senza nuove prove.
- I dati quantitativi STMAA riportati sono esplicitamente riferiti alla baseline del 5 dicembre 2026; non aggiornarli senza verificare le nuove evidenze nel repository STMAA.
- Il prototipo Caronno Volley è correttamente presentato come concept indipendente, non commissionato né approvato dal club.
- La scheda iFabbroDEV non dichiara conversioni, clienti acquisiti o risultati economici non misurati.
- Aggiungere risultati, metriche, ruoli o nuove affermazioni solo quando supportati da prove verificabili.

## 4. Prossime attività

### A. Verifica manuale accessibilità — backlog manutentivo
**Priorità:** media  
**Stato:** da eseguire; nessuna modifica al codice autorizzata in assenza di finding.

Verificare sulle pagine principali e sui tre case study:
- completabilità dei flussi con sola tastiera;
- ordine logico e indicazione visibile del focus;
- nomi, ruoli, stati e annunci essenziali con screen reader;
- zoom al 200% e 400% e assenza di perdita di contenuto/funzioni;
- navigazione e contenuti sui viewport mobili, incluso il menu.

Registrare pagina, passaggio, risultato atteso, risultato osservato e severità. Aprire una PR solo per difetti riproducibili.

### B. Ricontrollo Google Search Console
**Priorità:** bassa, in attesa del nuovo fetch Google.  
Ricontrollare stato, Last read e URL scoperti. Nessuna modifica tecnica se Google ha soltanto bisogno di tempo per ripetere il fetch.

### C. Qualità editoriale e prove dei case study
**Priorità:** media, backlog condizionato da nuove evidenze.  
Migliorare le schede solo quando sono disponibili nuovi contenuti o prove. Mantenere equivalenza IT/EN e dichiarare limiti e stato reale dei progetti.

### D. Documentazione e manutenzione
**Priorità:** bassa.  
Mantenere README e documentazione coerenti con GitHub Pages, contatto mailto, deploy e controlli minimi. Evitare duplicazioni e riferimenti a servizi rimossi.

## 5. Fuori piano

Il redesign grafico non è più escluso: è stato separato in `docs/ROADMAP_VISUAL_REDESIGN.md` e deve seguire quella roadmap. Non riprendere il vecchio branch.

Non riaprire senza regressione dimostrata:
- SEO di base, canonical, hreflang, Open Graph, JSON-LD, sitemap e robots;
- analytics Plausible già configurato;
- favicon e case study/gallerie già integrate.

Fuori scope:
- migrazione framework o redesign non conforme alla roadmap visuale approvata;
- pagamenti, checkout, prenotazioni, offerte o nuovi servizi commerciali;
- reintroduzione di form o backend email;
- metriche commerciali o risultati non misurati;
- nuove dipendenze o refactor generali non richiesti.

## 6. Regola di esecuzione

Per ogni attività:
1. partire da main aggiornato;
2. verificare il problema o la nuova evidenza;
3. creare un branch dedicato e una PR circoscritta;
4. eseguire il controllo minimo pertinente e attendere CI;
5. verificare il deploy quando la modifica incide sul sito pubblicato;
6. aggiornare questa roadmap dopo il merge con numero PR, commit, verifiche e rischi residui.

La produzione resta su main e nessuna PR viene integrata senza autorizzazione esplicita dell'utente.


## 7. Checkpoint 8 dicembre 2026

La roadmap V2.0 è stata chiusa dopo il merge della PR #39 in `main` (merge commit `baa1c491`). Il successivo cambio di direzione grafica è un nuovo workstream, free-first, documentato in `docs/ROADMAP_VISUAL_REDESIGN.md`. La roadmap post-lancio resta valida per manutenzione e verifiche ordinarie non assorbite dal redesign.
