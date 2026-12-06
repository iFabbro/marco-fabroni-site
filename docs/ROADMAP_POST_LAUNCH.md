# Roadmap post-lancio — marcofabroni.com

**Repository:** `iFabbro/marco-fabroni-site`  
**Baseline verificata:** `main` — `cde18829ef871dfcfe995d7e25a50445fdd5ddea` (merge PR #12)  
**Ultimo aggiornamento:** 6 dicembre 2026  
**Stato:** roadmap operativa proposta; ogni modifica al sito passa da branch e Pull Request.

## 1. Direzione approvata

Il sito è online e resta un portfolio personale bilingue. Lo sviluppo prosegue usando la grafica attuale.

Decisioni da preservare:
- Nessun redesign grafico, cambio palette, migrazione framework o rifacimento strutturale.
- I paragrafi introduttivi rimossi in italiano e inglese non devono essere ripristinati.
- Nessun checkout, pagamento, prenotazione o vendita online: il sito resta portfolio-only.
- Nessun ripristino dei vecchi link commerciali Amazon/Gumroad o del tracking commerciale rimosso.
- Contenuti e case study devono descrivere attività, risultati e limiti dimostrabili; niente metriche o incarichi inventati.
- Nessun intervento su `main` direttamente. Ogni modifica passa da branch dedicato, PR e verifica della preview.

## 2. Storico delle PR già merged

| PR | Contenuto | Stato nella roadmap |
|---|---|---|
| [#1](https://github.com/iFabbro/marco-fabroni-site/pull/1) | Modifiche ai testi introduttivi e alle sezioni | Merged, ma le introduzioni sono state successivamente rimosse su decisione dell'utente: non ripristinarle. |
| [#2](https://github.com/iFabbro/marco-fabroni-site/pull/2) | Landing commerciali, SEO iniziale e case study STMAA | Merged; parte commerciale superata dalla PR #6. |
| [#3](https://github.com/iFabbro/marco-fabroni-site/pull/3) | FAQ bilingue e miglioramenti al modulo contatti | Merged; mantenere FAQ e validazioni esistenti. |
| [#4](https://github.com/iFabbro/marco-fabroni-site/pull/4) | URL inglesi dedicati e hreflang | Merged; mantenere struttura IT/EN. |
| [#5](https://github.com/iFabbro/marco-fabroni-site/pull/5) | Plausible e conversion tracking | Merged; la PR #6 ha rimosso il tracking commerciale. Plausible risulta ancora presente nella homepage. |
| [#6](https://github.com/iFabbro/marco-fabroni-site/pull/6) | Passaggio a portfolio-only e disattivazione pagamenti | Merged; decisione di prodotto corrente. |
| [#7](https://github.com/iFabbro/marco-fabroni-site/pull/7) | Case study Caronno Pertusella Volley IT/EN | Merged. |
| [#8](https://github.com/iFabbro/marco-fabroni-site/pull/8) | Case study del sito personale iFabbroDEV IT/EN | Merged. |
| [#9](https://github.com/iFabbro/marco-fabroni-site/pull/9) | Revisione del case study STMAA e delle schede progetto | Merged. |
| [#10](https://github.com/iFabbro/marco-fabroni-site/pull/10) | Quattro screenshot della dashboard STMAA | Merged; la validazione browser non risultava eseguita nella descrizione della PR. |
| [#11](https://github.com/iFabbro/marco-fabroni-site/pull/11) | Canonical, hreflang, Open Graph, JSON-LD, sitemap e robots per marcofabroni.com | Merged. |
| [#12](https://github.com/iFabbro/marco-fabroni-site/pull/12) | Hosting frontend GitHub Pages + Netlify Function contatti, CORS e redirect legacy | Merged; la consegna email reale non risulta testata nella descrizione della PR. |

Al controllo GitHub del 6 dicembre 2026, le PR #1–#12 risultano merged e non risultano PR aperte. La PR di redesign grafico non fa parte delle PR aperte né della roadmap.

## 3. Punto di attenzione già riscontrato — informativa privacy

La versione attuale di `privacy.html` dichiara esplicitamente di essere una bozza da completare prima della pubblicazione. Nel testo mancano ancora:
- dati identificativi completi del titolare, incluso l'indirizzo professionale e la partita IVA se applicabile;
- un termine operativo concreto di conservazione delle richieste;
- verifica documentata di ruoli, localizzazioni e trasferimenti dei fornitori effettivamente attivi;
- valutazione finale della base giuridica per le statistiche Plausible sulla configurazione reale.

Non inventare questi dati e non trasformare la bozza in una dichiarazione di conformità. La chiusura richiede dati forniti dal titolare e, per la valutazione normativa, un controllo competente. Questa attività precede qualsiasi futura riattivazione commerciale o ampliamento del trattamento dati.

## 4. Roadmap futura

### PR #13 — Test di regressione offline del modulo contatti
**Priorità: alta — prossima PR proposta**

Motivazione: la PR #12 ha modificato routing frontend/backend e CORS; la descrizione della PR non attesta una consegna email reale verificata. Prima di ulteriori modifiche è utile fissare il comportamento del backend con test ripetibili senza inviare email reali.

Perimetro:
- testare preflight OPTIONS e CORS per origini autorizzate e non autorizzate;
- testare validazione dei campi obbligatori, email, consenso e honeypot;
- simulare Resend con mock, includendo successo ed errore;
- verificare che risposte ed eventi non espongano contenuti personali non necessari;
- nessuna modifica alle credenziali, alle variabili Netlify o al provider Resend;
- nessun invio reale durante i test automatici.

Criteri di uscita: test mirati verdi; nessuna modifica al comportamento valido non necessaria; preview Netlify verificata. Un eventuale test end-to-end di consegna reale sarà separato e controllato.

### PR #14 — Controlli automatici di integrità del sito statico
**Priorità: media**

Aggiungere controlli leggeri e senza dipendenze non necessarie per:
- link interni e destinazioni locali mancanti;
- corrispondenza tra pagine italiane e inglesi;
- canonical e hreflang reciproci;
- coerenza tra URL pubblici e sitemap;
- presenza delle pagine legali collegate dal footer e dal modulo.

I controlli devono essere locali/CI e non devono eseguire crawling aggressivo del sito o modificare contenuti.

### PR #15 — Verifica dell'indicizzazione SEO
**Priorità: media — prima fase read-only**

Controllare indicizzazione effettiva, sitemap, canonical selezionati e copertura delle pagine IT/EN tramite strumenti ufficiali disponibili. Modificare codice solo in presenza di un problema dimostrato. Non duplicare il lavoro già completato dalla PR #11.

### PR #16 — Accessibilità e usabilità mirate
**Priorità: media-bassa**

Correggere solo problemi riproducibili: navigazione da tastiera, focus, etichette dei form, contrasto, alt text e layout sui viewport supportati. Nessun redesign e nessuna modifica estetica generalizzata.

### PR #17 — Evoluzione dei case study
**Priorità: media-bassa — guidata da nuovi risultati reali**

Aggiornare i casi STMAA, Caronno Volley e iFabbroDEV solo quando esistono nuove evidenze, screenshot o risultati verificabili. Non aggiungere progetti dimostrativi come se fossero incarichi commissionati.

### PR #18 — Documentazione di manutenzione e deploy
**Priorità: bassa**

Documentare in modo conciso hosting GitHub Pages/Netlify, funzione contatti, variabili richieste, procedura di deploy e controlli pre/post pubblicazione. Non duplicare informazioni già corrette nel README.

## 5. Attività escluse o sospese

- Redesign grafico, nuova palette, nuovo hero o migrazione React/Tailwind.
- Ripristino dei testi introduttivi rimossi.
- Riapertura di pagine commerciali, checkout, Stripe, pagamenti o prenotazioni.
- Nuovo tracking commerciale o raccolta di dati personali in analytics.
- Riscrittura generale dei contenuti senza un difetto o obiettivo concreto.
- Modifiche alla privacy basate su dati presunti.

## 6. Regole per aggiornare questa roadmap

1. Prima di ogni nuova PR, verificare lo stato GitHub e le PR già merged per evitare duplicazioni.
2. Lavorare su un branch dedicato partendo da `main`; mai commit diretti su `main`.
3. Una PR deve avere scope limitato, criteri di accettazione e verifiche proporzionate.
4. Non dichiarare verifiche live, consegne email, CI o deploy senza evidenza.
5. Dopo ogni merge, aggiornare questa roadmap con numero PR, contenuto, esito e prossimo passo.
6. La roadmap orienta il lavoro ma non autorizza automaticamente attività che richiedono dati, credenziali o azioni dell'utente.

---
**Prossimo passo pianificato:** PR #13 — test di regressione offline del modulo contatti.