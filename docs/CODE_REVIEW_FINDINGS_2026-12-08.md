# Code review e finding post-lancio — 8 dicembre 2026

**Repository:** `iFabbro/marco-fabroni-site`  
**Baseline:** `main` — `8e5794417e7bc5f6385ce80dc01a5851841b5236`  
**Branch di correzione:** `fix/legacy-offer-redirect-targets`  
**Ambito:** sorgenti statici HTML/CSS/JavaScript, pagine IT/EN, route legacy, asset referenziati, SEO, workflow CI e documentazione operativa.

## Esito

È stato confermato un difetto funzionale nei sei endpoint legacy delle offerte. La correzione è circoscritta alle destinazioni dei redirect; non modifica homepage, grafica, servizi attivi, contatti, dominio o configurazione di pubblicazione.

## Finding confermato

**[P2 — funzionale / navigazione] Le route legacy delle offerte redirigono verso fragment inesistenti.**

- Pagine italiane: `offerte/ai-digital-clarity.html`, `offerte/ai-workflow-sprint.html`, `offerte/workflow-assessment.html`.
- Pagine inglesi: `en/offers/ai-digital-clarity.html`, `en/offers/ai-workflow-sprint.html`, `en/offers/workflow-assessment.html`.
- Le tre pagine italiane usavano `/#offerte`; la homepage italiana non contiene un elemento con `id="offerte"`.
- Le tre pagine inglesi usavano `/en/#offers`; la homepage inglese non contiene un elemento con `id="offers"`.
- Il fallback link, il meta refresh, lo script di redirect e il canonical puntavano tutti alla destinazione errata.

**Correzione proposta nel branch:** destinazioni aggiornate alle sezioni esistenti `/#servizi` e `/en/#services`; fallback link, meta refresh, redirect JavaScript e canonical allineati. Aggiunto un controllo CI mirato per impedire la regressione.

## Osservazioni non classificate come bug

- `script.js` contiene un ramo legacy che cerca `#langSwitch`, mentre la navigazione attuale usa link `.lang-switch` con URL espliciti. Il ramo non viene attivato e il cambio lingua è gestito dai link HTML: non è stata dimostrata una regressione, quindi non viene modificato.
- `script.js` aggiorna `#year` senza guardia; le pagine attualmente caricano lo script e includono l'elemento nel footer. Non è stato dimostrato un errore runtime nel percorso attuale.
- Le pagine legacy di offerte e pagamento sono intenzionalmente noindex e non riattivano checkout, prenotazioni o invio email.
- La CI precedente verificava soltanto Plausible. Il nuovo controllo copre esclusivamente il finding identificato; non viene presentato come suite generale di test.

## Verifiche e limiti

- Inventario Git della `main` non troncato: `git tree` restituisce `truncated=false`.
- Ispezionati i file centrali HTML, `styles.css`, `script.js`, il lightbox, pagine servizi, case study, pagine legali, sitemap, robots e workflow CI.
- Il controllo dei redirect è deterministico e viene eseguito in CI sulla presenza dei fragment di destinazione e sulla coerenza di canonical, fallback, meta refresh e JavaScript.
- Non sono stati eseguiti test manuali con tastiera, screen reader, zoom 200/400%, browser mobile o misure prestazionali live.
- Non è stata modificata né pubblicata la produzione. L'esito CI della PR deve essere controllato prima di proporre il merge.

## Decisione

Correggere il solo difetto riproducibile e mantenere invariato il resto. Nessun refactor, redesign, dipendenza o modifica alla configurazione del sito è giustificato dalle evidenze raccolte in questa revisione.
