# THE CORE — inventario dei branch

**Data:** 2026-12-11  
**Repository:** `iFabbro/marco-fabroni-site`  
**Scopo:** registrare lo stato dei branch THE CORE prima di qualsiasi operazione di pulizia o ripresa dello sviluppo.

## Regole di sicurezza

- Nessun branch incluso nell'inventario viene eliminato o riscritto da questo documento.
- `main`, il sito pubblicato e i checkpoint storici non vengono modificati da questa attività.
- Il checkpoint ufficiale è un riferimento immutabile: gli sviluppi futuri devono partire da esso su un nuovo branch.
- I nomi contenenti `approved` non costituiscono, da soli, prova di approvazione visiva.
- Le classificazioni sono operative: prima di eliminare branch divergenti o storici occorre verificare eventuali contenuti unici e ottenere autorizzazione.

## Baseline ufficiale

**Branch:** `checkpoint/the-core-neutral-transition-approved-2026-12-11`  
**Commit:** `2b32adfc0ae82272eb408ab7cc0df57b119d8802`  
**File principale:** `lab/the-core-opening/index.html`  
**Blob SHA:** `ef7bbdcfc202df97bc71b3c90ee1d76196555d8d`

Contenuto riconosciuto della baseline:

- cubo già assemblato all'avvio e movimento idle;
- tensione strutturale indipendente sui quattro angoli delle facciate (Study 08);
- apertura meccanica;
- avvicinamento della telecamera al nucleo (Study 09);
- transizione graphite neutra, senza flash verde;
- supporto per `prefers-reduced-motion`.

Questa è la versione di riferimento per la ripresa del lavoro. Non usare come sostituto i checkpoint v1 o i branch restore descritti più avanti.

**Main al momento dell'inventario:** `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a`. Il confronto GitHub ha mostrato una storia separata tra main e checkpoint (107 commit di differenza nel confronto effettuato). Nessun merge verso main è stato eseguito.

## Inventario dei branch

Sono stati individuati 40 branch con ricerca GitHub per `the-core`. La tabella riporta il riferimento e la classificazione; le distanze sono relative al checkpoint ufficiale e derivano dai confronti GitHub effettuati durante l'inventario. Nei rami divergenti, il numero di commit esclusivi non implica che siano stati integrati nella baseline.

### Checkpoint storici (11)

| Branch | Commit iniziale (abbreviato) | Classificazione |
|---|---:|---|
| `checkpoint/the-core-approved-2026-12-11` | `9cda1d3` | Storico, precedente alla baseline |
| `checkpoint/the-core-camera-ingress-approved-2026-12-11` | `826ca26` | Storico, precedente alla baseline |
| `checkpoint/the-core-critical-instability-approved-2026-12-11` | `5efce6e` | Storico, precedente alla baseline |
| `checkpoint/the-core-cube-assembly-2026-12-10` | `ec937e2` | Storico, molto precedente |
| `checkpoint/the-core-four-corner-tension-approved-2026-12-11` | `826ca26` | Storico, precedente alla baseline |
| `checkpoint/the-core-neutral-transition-approved-2026-12-11` | `2b32adf` | **Baseline ufficiale — proteggere** |
| `checkpoint/the-core-opening-faces-only-approved-2026-12-11` | `5c4176f` | Storico, precedente |
| `checkpoint/the-core-opening-locks-first-approved-2026-12-11` | `b563834` | Storico, precedente |
| `checkpoint/the-core-opening-no-edge-rods-approved-2026-12-11` | `2df4608` | Storico, precedente |
| `checkpoint/the-core-opening-v1-approved-2026-12-11` | `ff0ea99` | Vecchia baseline v1 |
| `checkpoint/the-core-study-06-floating-idle-approved-2026-12-11` | `27c0ea2` | Storico, precedente |

### Feature (24)

| Branch | Commit iniziale (abbreviato) | Classificazione |
|---|---:|---|
| `feature/the-core-mechanical-opening-v1-restored` | `ff0ea99` | Vecchia v1; non usare come baseline |
| `feature/the-core-mechanical-opening-v2` | `30fcf27` | Divergente; conservare e verificare |
| `feature/the-core-opening-animation-focus` | `2df4608` | Storico |
| `feature/the-core-opening-faces-only` | `5c4176f` | Storico/duplicato di checkpoint |
| `feature/the-core-opening-locks-first` | `b563834` | Storico/duplicato di checkpoint |
| `feature/the-core-opening-v1-edge-light` | `c23a83a` | Esperimento divergente; conservare |
| `feature/the-core-opening-v1-expansion-speed` | `5bb75b5` | Esperimento storico |
| `feature/the-core-opening-v1-expansion-speed-restored` | `5bb75b5` | Stesso commit del branch expansion-speed |
| `feature/the-core-opening-v1-no-edge-rods` | `3581434` | Esperimento divergente; conservare |
| `feature/the-core-opening-v1-seam-light` | `de0bf62` | Esperimento divergente; conservare |
| `feature/the-core-study-06-floating-idle` | `27c0ea2` | Storico/duplicato di checkpoint |
| `feature/the-core-study-06-hover-rotation` | `360ee5d` | Esperimento storico |
| `feature/the-core-study-06-idle-no-hover` | `170b224` | Esperimento storico |
| `feature/the-core-study-06-rotation-speed` | `9046b29` | Esperimento storico |
| `feature/the-core-study-07-critical-instability` | `4ad8c3b` | Storico |
| `feature/the-core-study-07-extreme-face-tension` | `cb67e10` | Esperimento storico |
| `feature/the-core-study-07-faster-hinge-motion` | `cc4f0dd` | Esperimento storico |
| `feature/the-core-study-07-mechanical-tension` | `18fa5da` | Esperimento storico |
| `feature/the-core-study-07-visible-hinge-tension` | `712e97e` | Esperimento storico |
| `feature/the-core-study-08-four-corner-tension` | `f0cedf1` | Integrato nel percorso della baseline |
| `feature/the-core-study-09-camera-ingress` | `105f4c8` | Storico, antecedente alla transizione neutra |
| `feature/the-core-study-09-camera-ingress-restored` | `2b32adf` | Stesso commit della baseline |
| `feature/the-core-study-09-neutral-transition` | `c449535` | Versione immediatamente precedente alla baseline |
| `feature/the-core-study-10-core-luminosity` | `8a11103` | Divergente; esperimento non approvato |

### Restore (2)

| Branch | Commit iniziale (abbreviato) | Classificazione |
|---|---:|---|
| `restore/the-core-approved-prototype-2026-12-11` | `9cda1d3` | Ramo creato per errore; punta al vecchio checkpoint |
| `restore/the-core-working-prototype-2026-12-11` | `ff0ea99` | Ramo creato per errore; punta alla vecchia v1 |

Questi due branch non sono la versione corretta da ripristinare. Sono ancora presenti e non sono stati eliminati.

### Studi grafici (3)

| Branch | Commit iniziale (abbreviato) | Contenuto e stato |
|---|---:|---|
| `study/the-core-five-cube-comparison` | `05c8624` | Confronto di cinque trattamenti grafici; conservare |
| `study/the-core-soft-computational-geometry` | `c098a98` | Studio delle cinque famiglie grafiche; conservare |
| `study/the-core-soft-voronoi` | `7828506` | Prototipo Three.js/Voronoi con fallback SVG; conservare come esperimento |

Gli studi grafici sono indipendenti dal checkpoint meccanico e non vanno cancellati durante la pulizia dei duplicati. In particolare, Soft Voronoi non è una baseline approvata: il renderer Three.js non è stato validato visivamente e in precedenza è stato mostrato il fallback SVG.

## Riferimenti duplicati o coincidenti

I confronti hanno individuato questi gruppi con lo stesso commit:

| Commit (abbreviato) | Branch |
|---|---|
| `9cda1d3` | `checkpoint/the-core-approved-2026-12-11`; `restore/the-core-approved-prototype-2026-12-11` |
| `ff0ea99` | `checkpoint/the-core-opening-v1-approved-2026-12-11`; `feature/the-core-mechanical-opening-v1-restored`; `restore/the-core-working-prototype-2026-12-11` |
| `826ca26` | `checkpoint/the-core-camera-ingress-approved-2026-12-11`; `checkpoint/the-core-four-corner-tension-approved-2026-12-11` |
| `5c4176f` | `checkpoint/the-core-opening-faces-only-approved-2026-12-11`; `feature/the-core-opening-faces-only` |
| `b563834` | `checkpoint/the-core-opening-locks-first-approved-2026-12-11`; `feature/the-core-opening-locks-first` |
| `2df4608` | `checkpoint/the-core-opening-no-edge-rods-approved-2026-12-11`; `feature/the-core-opening-animation-focus` |
| `27c0ea2` | `checkpoint/the-core-study-06-floating-idle-approved-2026-12-11`; `feature/the-core-study-06-floating-idle` |
| `5bb75b5` | `feature/the-core-opening-v1-expansion-speed`; `feature/the-core-opening-v1-expansion-speed-restored` |
| `2b32adf` | `checkpoint/the-core-neutral-transition-approved-2026-12-11`; `feature/the-core-study-09-camera-ingress-restored` |

La coincidenza del commit rende i branch duplicati come stato Git in quel momento, ma non autorizza automaticamente a eliminarli: prima della pulizia andrà verificato che non siano usati come riferimenti esterni o da PR aperte.

## PR del ciclo meccanico recente

| PR | Oggetto | Stato verificato |
|---|---|---|
| [#91](https://github.com/iFabbro/marco-fabroni-site/pull/91) | Mechanical Tension V2 | Merged |
| [#92](https://github.com/iFabbro/marco-fabroni-site/pull/92) | Four-Corner Tension | Merged |
| [#93](https://github.com/iFabbro/marco-fabroni-site/pull/93) | Camera Ingress | Merged |
| [#94](https://github.com/iFabbro/marco-fabroni-site/pull/94) | Core Luminosity | Closed, non merged |
| [#95](https://github.com/iFabbro/marco-fabroni-site/pull/95) | Neutral Transition | Merged |

La PR #94 non va considerata parte della baseline ufficiale.

## Decisioni operative per la fase successiva

1. Proteggere `checkpoint/the-core-neutral-transition-approved-2026-12-11`: nessun commit, reset, merge o eliminazione.
2. Conservare tutti e tre i branch `study/` come archivio degli studi grafici.
3. Conservare i branch divergenti finché non è stato verificato se contengano modifiche uniche da recuperare.
4. Sottoporre a conferma esplicita la rimozione dei due branch `restore/` e dei duplicati storici.
5. Dopo la pulizia approvata, creare un solo branch operativo dal checkpoint ufficiale.
6. Ogni esperimento successivo deve partire dal branch operativo o da un branch studio esplicitamente separato; non creare checkpoint con nomi ambigui.

## Limiti dell'inventario

- L'inventario fotografa lo stato osservato il 2026-12-11.
- I nomi e gli SHA abbreviati sono riportati per identificazione; il checkpoint ufficiale include SHA completi.
- Non è stato eseguito un test browser, un benchmark FPS o un nuovo test visivo dei prototipi durante questa ricognizione.
- Non sono stati eliminati o modificati branch, non sono state modificate PR, non è stato eseguito alcun merge verso `main` e non è stato avviato alcun deploy.
