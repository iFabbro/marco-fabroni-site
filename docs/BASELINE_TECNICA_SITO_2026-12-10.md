# Baseline tecnica — 10 dicembre 2026

**Repository:** `iFabbro/marco-fabroni-site`  
**Branch:** `main`  
**Commit verificato:** `8e1e5ce8defa0184fc7bae2304cab60dbb88e909`  
**Merge più recente:** PR #83 — aggiornamento della roadmap principale.  
**Ambito:** ispezione del repository e dei riferimenti pubblici disponibili. Nessuna modifica al codice del sito, alla configurazione di hosting, al DNS o alla produzione.

## 1. Stato Git e CI

- La PR #83 (`docs: establish five-phase portfolio roadmap checkpoint`) risulta merged.
- Il merge commit è `8e1e5ce8defa0184fc7bae2304cab60dbb88e909`; modifica soltanto `docs/ROADMAP_REFACTORING.md`.
- La CI `Static site checks` è terminata con successo sia sul commit PR (run #89) sia sul commit di merge su `main` (run #90).
- Il branch predefinito verificato è `main`.
- Le PR #76, #77 e #79 del workstream cartografico restano indipendenti da questa roadmap.

## 2. Architettura e contenuti

- Sito statico multipagina, bilingue italiano/inglese, basato su HTML, CSS condiviso e JavaScript vanilla; non è emersa una necessità di framework o build step.
- Homepage IT: `index.html`; homepage EN: `en/index.html`.
- Pagine servizi: `services.html` e `en/services.html`.
- Case study: STMAA, Caronno Pertusella Volley, sito personale e Interactive Volleyball Career, con contenuti IT/EN.
- La pagina della carriera pallavolistica è stata aggiunta dopo la baseline dell'8 dicembre: include una visualizzazione interattiva Three.js e una cronologia di 21 tappe.
- La homepage presenta un workflow simulator dimostrativo. La UI e i risultati sono predefiniti; non costituiscono esecuzioni reali di processi Python, modelli AI, ETL o backtest.
- Il contatto del sito è basato su collegamenti email diretti; non risulta un backend di contatto, checkout o sistema di prenotazione.

La precedente `docs/BASELINE_TECNICA_SITO_2026-12-08.md` è una fotografia storica precedente alle PR #80–#83. Le sue descrizioni della homepage e delle interazioni non devono essere usate come stato corrente senza confronto.

## 3. Hosting, dominio e pubblicazione

**Fatti verificati nel repository**
- `README.md` dichiara GitHub Pages come hosting.
- Il file `CNAME` contiene `marcofabroni.com`.
- Il workflow ispezionato è `.github/workflows/site-checks.yml`: esegue controlli statici e non effettua deploy.
- Non è stato individuato un workflow di deploy nel perimetro dei file di workflow esaminati.

**Non verificato**
- Configurazione effettiva in GitHub Settings → Pages (sorgente di pubblicazione e stato del custom domain).
- Record DNS A/AAAA/CNAME e loro propagazione.
- Stato HTTPS e certificato.
- Risposta HTTP effettiva di `https://marcofabroni.com/`, `https://www.marcofabroni.com/` e dell'eventuale URL GitHub Pages.

I tentativi di accesso effettuati durante l'audit non hanno restituito contenuto tramite la fonte web disponibile; anche l'ambiente di esecuzione locale non ha potuto risolvere i domini esterni. Questi limiti **non dimostrano** che il sito sia offline o che il DNS sia errato. La verifica live resta aperta e deve essere ripetuta da una rete funzionante e dalle impostazioni GitHub Pages.

## 4. Workflow e controlli automatici

Il workflow `.github/workflows/site-checks.yml` viene eseguito su pull request verso `main` e sui push a `main`. Tra i controlli verificati nel file:
- installazione e inizializzazione del tracker Plausible sulle pagine previste;
- destinazioni delle vecchie route delle offerte;
- presenza/versione degli asset del workflow simulator e dei relativi elementi accessibili.

La CI non equivale a una verifica completa del sito: non sostituisce test browser, validazione HTML generale, audit accessibilità o test delle destinazioni esterne. Non è un workflow di pubblicazione.

## 5. Servizi: stato e disallineamento editoriale

La homepage espone un percorso professionale verso la sezione Servizi; la pagina dedicata descrive cinque aree:
1. AI & Workflow Automation;
2. Web Design & Development;
3. Custom Software & Python;
4. Data Analysis & Financial Tools;
5. Digital Consulting & AI Training.

La pagina include problemi affrontati, possibili deliverable, metodo e invito a contattare via email per definire perimetro e condizioni. Questo linguaggio può essere letto come catalogo di servizi professionali.

La pagina `terms.html`, invece, dichiara che il sito è un portfolio, non presenta offerte commerciali attive e non accetta ordini o pagamenti. Non è una contraddizione tecnica (i contatti sono email e i pagamenti non passano dal sito), ma esiste una tensione di posizionamento tra il percorso “Servizi”, le descrizioni operative e la dichiarazione di assenza di offerte attive.

**Decisione editoriale proposta, non ancora approvata:** trasformare “Servizi” in “Aree di competenza” o “Ambiti di applicazione”, mantenendo esempi e competenze dimostrabili ma rimuovendo il linguaggio che suggerisce un'offerta già attiva.

## 6. Pubblicazioni e collegamenti esterni

Nel markup IT e EN sono presenti gli stessi otto collegamenti Amazon:

| Pubblicazione indicata nel sito | ASIN |
|---|---|
| AI Operativa: Workflow pratici per freelance e microimprese | `B0HLY6VYFV` |
| Email e Comunicazione con l'AI | `B0HMZK1JHK` |
| Riunioni Produttive con l'AI | `B0HNH69Q37` |
| Documenti Professionali con l'AI | `B0HNJXTXFN` |
| Pianificazione Finanziaria Personale | `B0HK81HXGF` |
| L'Arte dell'Investimento Consapevole | `B0HK8CWD7K` |
| Il Portafoglio Che Lavora Per Te | `B0HK8K6ZHB` |
| L'Arte della Libertà Finanziaria | `B0HK7XXX1D` |

Sono inoltre presenti quattro collegamenti Gumroad:
- anteprima gratuita “Costruisci software con l'AI”;
- guida “Costruire software con l'AI senza essere programmatore”;
- “Starter Kit Python per investitori”;
- bundle “Guida + Starter Kit”.

I collegamenti sono presenti nel codice, ma le pagine esterne non sono state raggiunte in modo affidabile durante questo audit. Non è quindi possibile dichiarare verificati disponibilità, titolo effettivo, prezzo, correttezza dell'ASIN o comportamento della pagina di destinazione.

Le CTA Gumroad includono “Scarica su Gumroad” e “Acquista su Gumroad”. Questo rende opportuno distinguere le pubblicazioni editoriali dai prodotti digitali e decidere se i link commerciali debbano restare visibili nel portfolio.

**Decisione editoriale proposta, non ancora approvata:** mantenere le opere effettivamente pubblicate in una sezione “Pubblicazioni”, separata dal portfolio tecnico; mantenere i link Gumroad solo se si desidera continuare a presentare e distribuire attivamente quei prodotti. In caso contrario, rimuoverli dalla navigazione pubblica o archiviarli.

## 7. CV collegato al sito

- La homepage IT e EN punta a `assets/CV-Marco-Fabroni.pdf`.
- Il blob GitHub di questo asset ha SHA `8d8039250317ab1e2c01f62b77ef000192775987`, identico all'hash Git dell'archivio `CV_Marco_Fabroni_foto(1).pdf` (67.115 byte, una pagina, versione del 5 dicembre 2026).
- Il contenuto di quella versione include progetti e competenze che non corrispondono più alla selezione concordata: include Portfolio Aegis e altri progetti poi esclusi, mentre non presenta il sito personale e l'esperienza Interactive Volleyball Career come selezione aggiornata.
- La versione CV 2026 di due pagine, creata successivamente con posizionamento `AI-Assisted Software Development | Applied AI & Automation`, non è presente nel branch `main` con il nome `CV_Marco_Fabroni_2026.pdf`. Il suo file effettivo non era disponibile nel workspace di questo audit, quindi il confronto puntuale del testo non è ancora possibile.

**Conclusione:** il PDF attualmente collegato al sito è una versione precedente e va sostituito soltanto dopo aver recuperato e ricontrollato il PDF 2026 definitivo.

## 8. Stato della Fase 1

| Attività | Esito |
|---|---|
| Merge roadmap e baseline Git | VERIFICATO |
| Aggiornamento baseline tecnica | DOCUMENTATO |
| Dominio, hosting, DNS, HTTPS e stato live | NON VERIFICATI |
| Inventario link Amazon/Gumroad | COMPLETATO |
| Destinazioni e disponibilità dei prodotti | NON VERIFICATE |
| Funzione della sezione Servizi | PROPOSTA IN ATTESA DI APPROVAZIONE |
| Funzione della sezione Pubblicazioni e link Gumroad | PROPOSTA IN ATTESA DI APPROVAZIONE |
| Coerenza del CV | VERSIONE COLLEGATA OBSOLETA; PDF 2026 DA RECUPERARE |

Nessuna modifica al codice del sito, ai link, al CV, a DNS, hosting, analytics o pagine legali è stata eseguita durante questo audit. La Fase 1 resta aperta fino alla verifica delle dipendenze esterne e alla decisione editoriale del proprietario.
