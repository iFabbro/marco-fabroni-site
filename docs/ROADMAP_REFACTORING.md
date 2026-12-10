# Roadmap principale — marcofabroni.com

**Repository:** `iFabbro/marco-fabroni-site`  
**Checkpoint:** 10 dicembre 2026  
**Baseline `main`:** `8e1e5ce8defa0184fc7bae2304cab60dbb88e909` (merge PR #83)  
**Stato:** Fase 1 — Verifica e allineamento IN CORSO.

## Regole operative

- Nessuna modifica diretta a `main`: lavorare su branch dedicati e tramite PR.
- Le fasi sono sequenziali. Completare e revisionare una fase prima di iniziare la successiva.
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
- [x] Integrata la roadmap tramite PR #83.
- [x] Confermata la baseline `main` `8e1e5ce8defa0184fc7bae2304cab60dbb88e909`.
- [x] Avviata la Fase 1 con audit in sola lettura del repository.
- [x] Inventariati gli otto collegamenti Amazon e i quattro collegamenti Gumroad presenti in IT/EN.
- [x] Identificata la versione del CV attualmente collegata al sito e la sua divergenza dal CV 2026 creato successivamente.
- [ ] Verificare DNS, configurazione effettiva GitHub Pages, HTTPS e risposta live da una rete esterna verificabile.
- [ ] Verificare le destinazioni effettive degli otto link Amazon e dei quattro link Gumroad.
- [ ] Confermare la funzione editoriale della sezione Servizi e della sezione Pubblicazioni.
- [ ] Integrare il CV 2026 dopo aver recuperato il PDF effettivo e verificato il contenuto.

**Stato Fase 1:** IN CORSO. La baseline tecnica aggiornata e le evidenze dell'audit sono registrate nel documento `docs/BASELINE_TECNICA_SITO_2026-12-10.md`. Restano aperte le verifiche esterne non eseguibili dagli strumenti disponibili e le decisioni editoriali del proprietario.

**Produzione:** nessuna modifica al codice del sito, alle configurazioni, ai servizi esterni o alla pubblicazione è inclusa in questa fase.
