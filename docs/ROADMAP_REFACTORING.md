# Roadmap principale — marcofabroni.com

**Repository:** `iFabbro/marco-fabroni-site`  
**Checkpoint:** 10 dicembre 2026  
**Baseline `main`:** `09913e4a57e82beb2f356bb889b674b2f029c13f` (PR #82)  
**Stato:** roadmap aggiornata proposta tramite PR; nessuna modifica al sito o alla produzione.

## Regole operative

- Nessuna modifica diretta a `main`: lavorare su branch dedicati e tramite PR.
- Le fasi sono sequenziali. Completare e revisionare una fase prima di iniziare la successiva.
- L'avvio della Fase 1 è subordinato al merge di questa PR e a una conferma esplicita dell'utente.
- Nessun merge di PR e nessun deploy senza autorizzazione esplicita.
- Il sito resta un portfolio e uno strumento di presentazione: non suggerire offerte commerciali attive o una struttura fiscale/aziendale non confermata.
- Non inventare clienti, incarichi, risultati, metriche, qualifiche, seniority o disponibilità commerciale.
- Distinguere sempre fatti verificati, prototipi, sistemi sperimentali e risultati dimostrati.
- Preservare la parità IT/EN, accessibilità, navigazione responsive, SEO tecnico e supporto a `prefers-reduced-motion`.
- Non modificare dominio, DNS, GitHub Pages, analytics, pagine legali o meccanismi di contatto senza autorizzazione specifica.
- Nessun checkout, pagamento, prenotazione, account o backend salvo decisione separata.

## Roadmap

### Fase 1 — Verifica e allineamento

**Priorità alta**

- Verificare dominio, hosting e stato live.
- Aggiornare la baseline tecnica.
- Controllare i collegamenti Amazon e Gumroad.
- Decidere la funzione della sezione servizi e pubblicazioni.
- Verificare che il CV PDF corrisponda al posizionamento attuale.

### Fase 2 — Posizionamento professionale

**Priorità alta**

- Rendere più netta l'identità Software Engineering / Applied AI.
- Ridurre le sovrapposizioni tra servizi, competenze e pubblicazioni.
- Rivedere headline, presentazione e percorso tecnico della homepage.
- Valutare una pagina CV HTML in italiano e inglese.
- Verificare coerenza con LinkedIn.

### Fase 3 — Case study e prove

**Priorità alta**

- Migliorare la qualità narrativa e tecnica dei case study esistenti.
- Rendere chiari contributo personale, architettura, difficoltà e decisioni.
- Distinguere sempre sistemi sperimentali, prototipi e risultati verificati.
- Ottimizzare le immagini mantenendo leggibilità.
- Evitare di aggiungere progetti non sufficientemente maturi.

### Fase 4 — Consolidamento tecnico

**Priorità media**

- Aggiungere `404.html`.
- Migliorare caricamento e dimensionamento delle immagini.
- Verificare metadati, heading, canonical, hreflang e sitemap.
- Ampliare gradualmente i controlli CI.
- Eseguire verifiche responsive, accessibilità e browser.

### Fase 5 — Revisione finale

**Priorità successiva**

- Verificare le pagine legali rispetto alla configurazione effettiva.
- Controllare i dati strutturati e i link esterni.
- Eseguire un audit SEO e prestazionale conclusivo.
- Verificare il comportamento pubblicato dopo un eventuale deploy autorizzato.

## Modalità di esecuzione e gate

Per ogni fase:

1. Verificare lo stato reale e i file coinvolti, senza assumere che le informazioni storiche siano ancora attuali.
2. Definire perimetro, attività e criteri di accettazione.
3. Presentare eventuali decisioni editoriali o di prodotto che richiedono approvazione.
4. Implementare le modifiche autorizzate in un branch dedicato e in PR circoscritta.
5. Eseguire i controlli pertinenti e riportare esiti, limiti e verifiche non eseguibili.
6. Presentare il risultato e attendere conferma prima di passare alla fase successiva.
7. Richiedere un'autorizzazione separata per il merge. Il deploy non è automatico e richiede autorizzazione esplicita.

## Criteri generali di accettazione

- Ogni fase ha un perimetro verificabile e non anticipa attività appartenenti alle fasi successive.
- Nessuna affermazione professionale o tecnica priva di riscontro.
- Coerenza tra portfolio, servizi, competenze, pubblicazioni e posizionamento.
- Distinzione esplicita tra demo, prototipi, sistemi sperimentali e funzionalità operative.
- Nessuna regressione su IT/EN, responsive, navigazione, accessibilità o SEO tecnico.
- CI richiesta superata; verifica browser eseguita quando pertinente.
- Nessuna modifica alla produzione senza PR approvata, merge autorizzato ed eventuale deploy autorizzato.

## Workstream separati

Le PR aperte relative agli esperimenti grafici della cartina della carriera pallavolistica (incluse le PR #76, #77 e #79 al momento del checkpoint) restano workstream indipendenti. Non sono attività implicite di questa roadmap e non ne modificano la sequenza.

## Checkpoint operativo — 10 dicembre 2026

- [x] Definita la nuova roadmap principale in cinque fasi.
- [x] Confermato `main` alla baseline `09913e4a57e82beb2f356bb889b674b2f029c13f`.
- [x] Identificato `docs/ROADMAP_REFACTORING.md` come documento principale da aggiornare.
- [ ] Revisionare e integrare questa modifica tramite PR.
- [ ] Solo dopo il merge e una nuova conferma esplicita, avviare la Fase 1 — Verifica e allineamento.

**Prossima attività autorizzata:** completare la revisione di questa PR documentale. La Fase 1 non è ancora iniziata.

**Produzione:** nessuna modifica al codice del sito, alle configurazioni, ai servizi esterni o alla pubblicazione è inclusa in questo checkpoint.
