# Prototipo carriera pallavolistica — stato e checkpoint

- **Data:** 9 dicembre 2026
- **Repository:** `iFabbro/marco-fabroni-site`
- **Branch di lavoro:** `prototype/volleyball-laminar-city-flow`
- **Pull request:** [#64](https://github.com/iFabbro/marco-fabroni-site/pull/64)
- **Commit di riferimento del prototipo:** `520bfa2181a3db8fe4e79c66466c474fadd809b2`
- **Stato PR:** aperta, non mergeata
- **Stato produzione:** nessuna modifica a `main`, nessun merge e nessun deploy

## 1. Decisione visiva approvata

Il 9 dicembre 2026 l'utente ha verificato nel browser locale l'ultima versione e ha confermato che il risultato è corretto: **non è più visibile alcuna traccia davanti alla punta luminosa**. La mappa e il flusso, nella configurazione corrente, sono approvati.

La baseline da preservare comprende:

- sagoma italiana riconoscibile, con continente, Sicilia e Sardegna;
- superficie piatta graphite con bordo estruso sottile;
- inquadratura frontale, Nord in alto e Sud in primo piano;
- inclinazione all'indietro sul solo asse orizzontale;
- camera ortografica e trasformazione geografica fisse;
- un solo filamento verde acido;
- punta luminosa compatta che guida una scia morbida e direzionale;
- clipping shader netto davanti alla punta;
- nessun marker, pallino, etichetta, particella o secondo filamento.

Non modificare camera, orientamento, inclinazione, forma della mappa, velocità o comportamento del clipping senza una richiesta esplicita dell'utente.

## 2. Implementazione tecnica consolidata

File principale: `prototypes/volleyball-light-study/index.html`.

La geometria geografica proviene da Natural Earth 1:10m ed è una rappresentazione cartografica generalizzata, non un rilievo altimetrico.

La traccia viene generata da `career-route.json`, trasformata in una curva `THREE.CatmullRomCurve3` chiusa e renderizzata come un unico `THREE.TubeGeometry`.

Il fragment shader calcola la distanza ciclica già percorsa dalla punta:

```glsl
float phase=fract(uTime);
float behind=mod(phase-vUv.x+1.0,1.0);
if(behind>0.22)discard;
```

Il `discard` elimina i frammenti oltre il limite della scia: non si tratta di una semplice trasparenza ridotta. Il wrapping mantiene continua l'animazione sul tratto di chiusura del loop. La scia è quindi visibile soltanto dietro la punta.

Al commit di riferimento sono state verificate staticamente la presenza del clipping, l'assenza della vecchia logica anticipatoria e la conservazione dell'orientamento approvato. La successiva verifica visiva è stata effettuata dall'utente sul browser locale.

## 3. Dati ancora provvisori

`career-route.json` contiene 19 città e coordinate approssimate. L'ordine e l'appartenenza delle città non costituiscono una cronologia biografica verificata.

Prima di associare contenuti pubblici al percorso occorre:

1. recuperare e riconciliare il CV pallavolistico completo;
2. verificare club, denominazioni ufficiali, città e stagioni;
3. verificare le sedi effettive quando il nome del club è ambiguo;
4. associare coordinate geografiche documentate;
5. distinguere promozioni sportive e ripescaggi, senza alterare i risultati dichiarati;
6. registrare per ogni informazione fonte e livello di certezza.

Non pubblicare la sequenza attuale come timeline definitiva e non aggiungere risultati o stagioni per supposizione.

## 4. Direzione precedente superata

Le specifiche storiche B1/B2/B3 che descrivono pallone bianco, rilievi topografici, fisica, collisioni e onde d'impatto appartengono a una direzione precedente. Non sono requisiti attivi del prototipo approvato.

La direzione attuale è una visualizzazione geografica essenziale con flusso luminoso. Non reintrodurre pallone, DEM, rilievi procedurali, montagne, curve di livello o segnali d'impatto senza una nuova decisione esplicita.

## 5. Verifiche e limiti

**Confermato dall'utente**
- rendering locale aggiornato;
- nessuna traccia visibile davanti alla punta;
- approvazione della composizione attuale.

**Verificato staticamente nel codice**
- shader con clipping tramite `discard`;
- vecchia logica `ahead` rimossa;
- orientamento e geometria del percorso preservati nel commit di correzione.

**Ancora da verificare**
- viewport mobile;
- comportamento effettivo con `prefers-reduced-motion`;
- performance sul target iMac e su dispositivi mobili;
- fallback senza WebGL o senza accesso alla CDN;
- accessibilità della futura interfaccia informativa;
- test browser automatizzati e console.

Non presentare i controlli non eseguiti come superati.

## 6. Prossimo sviluppo

Il prossimo passaggio è la **validazione dei dati della carriera e del percorso geografico**, non un'ulteriore modifica estetica alla mappa.

Dopo la validazione dei dati, progettare l'associazione tra tappe, club, stagioni e categorie mantenendo la mappa visivamente pulita. L'eventuale integrazione nel sito pubblico richiederà un gate separato e un'approvazione esplicita.

## 7. Ricerca documentale avviata

La prima matrice delle fonti è disponibile in [VERIFICA_FONTI_CARRIERA_2026-12-09.md](VERIFICA_FONTI_CARRIERA_2026-12-09.md). La ricerca conferma le tappe principali fino a Sarroch 2023–24, ma lascia aperta l'affiliazione 2024–25 e non sostituisce il CV personale completo.

## 8. Regole operative

- Lavorare su `prototype/volleyball-laminar-city-flow` e sulla PR #64.
- Non effettuare commit diretti su `main`.
- Non fare merge o deploy senza autorizzazione esplicita.
- Conservare il comportamento approvato come baseline di regressione visiva.
- Aggiornare questo documento e il README del prototipo quando cambiano decisioni, dati o verifiche.
