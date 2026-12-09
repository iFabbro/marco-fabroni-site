# Prototipo carriera pallavolistica — stato e checkpoint

- **Data:** 9 dicembre 2026
- **Repository:** `iFabbro/marco-fabroni-site`
- **Branch di lavoro:** `prototype/volleyball-laminar-city-flow`
- **Pull request:** [#64](https://github.com/iFabbro/marco-fabroni-site/pull/64)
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

## 3. Riconciliazione dei dati carriera — schema v2

`prototypes/volleyball-light-study/career-route.json` è stato aggiornato allo schema versione 2. Le entità sono separate:

- `clubs`: società e alias storici;
- `locations`: città canoniche e coordinate approssimate;
- `seasons`: stagioni individuali, categoria e stato probatorio;
- `route_stops`: permanenze cronologiche collegate a club, città e stagioni;
- `candidate_stops`: tappe candidate non ancora ammesse nel percorso attivo.

Il campo `cities` resta come proiezione ordinata di compatibilità con il renderer attuale: un vertice per route stop, con ripetizioni quando la carriera torna nella stessa città. Non è il catalogo canonico delle città; quello è `locations`.

**Percorso attivo:** Lube Macerata → Osimo → Perugia → Cagliari → Gioia del Colle → Castellana Grotte → Pineto → Latina → Modena → Segrate → Corigliano Calabro → Sora → Siena → Reggio Emilia → Castellana Grotte → Lagonegro → Siena → Porto Viro → Aci Castello → Sarroch → Tricase (Aurispa Alessano, 2024–25).

La stagione 2020–21 è modellata con due tappe distinte: Lagonegro nella prima parte e ritorno a Siena a dicembre 2020. Siena compare quindi due volte nella sequenza, correttamente.

La tappa 2024–25 è attiva in `route_stops`: l'atleta conferma di aver giocato per Aurispa Alessano e di aver disputato le partite casalinghe a Tricase. Il modello conserva `Aurispa Links per la Vita Lecce` come alias documentale delle fonti di gara, ma distingue la denominazione del club dalla sede geografica della tappa. `locations` include Tricase; `cities` aggiunge il ventunesimo vertice. Le coordinate sono approssimate al centro urbano, non al palazzetto.

Per Lube 1997–99 l'affiliazione giovanile è confermata dall'archivio ufficiale Lube, che include Fabroni nella formazione Juniores 1998. Le categorie restano irrisolte: le fonti oscillano tra C, B1 e B2 con denominazioni di squadra diverse. Il roster CEV 1998–99 lo elenca, ma il roster ufficiale della prima squadra Lube non lo include; nessuna di queste evidenze prova una partecipazione effettiva in A1. Non attribuire categorie o presenze senza il CV sportivo originale o documentazione federale.

La matrice aggiornata è [VERIFICA_FONTI_CARRIERA_2026-12-09.md](VERIFICA_FONTI_CARRIERA_2026-12-09.md). Le categorie non verificate restano nulle o esplicitamente marcate come conflittuali. Le coordinate sono ancora approssimate e non certificate rispetto alle sedi effettive dei club.

## 4. Direzione precedente superata

Le specifiche storiche B1/B2/B3 che descrivono pallone bianco, rilievi topografici, fisica, collisioni e onde d'impatto appartengono a una direzione precedente. Non sono requisiti attivi del prototipo approvato.

La direzione attuale è una visualizzazione geografica essenziale con flusso luminoso. Non reintrodurre pallone, DEM, rilievi procedurali, montagne, curve di livello o segnali d'impatto senza una nuova decisione esplicita.

## 5. Verifiche e limiti

**Confermato dall'utente**
- rendering locale aggiornato;
- nessuna traccia visibile davanti alla punta;
- approvazione della composizione attuale.

**Verificato staticamente sui dati**
- JSON parsabile;
- 20 località canoniche, 20 club, 28 record stagione;
- 21 route stop attivi e nessuna tappa candidata;
- tutti i riferimenti club/città/stagione dei route stop risolvono;
- i 20 vertici di compatibilità sono allineati con la sequenza e le coordinate delle tappe attive.

**Non ancora verificato**
- rendering locale con il nuovo ordine geografico;
- viewport mobile;
- comportamento effettivo con `prefers-reduced-motion` su dispositivo reale;
- performance sul target iMac e su dispositivi mobili;
- fallback senza WebGL o senza accesso alla CDN;
- accessibilità della futura interfaccia informativa;
- test browser automatizzati e console.

Non presentare i controlli non eseguiti come superati. Il controllo statico dei riferimenti non equivale a una verifica visiva nel browser.

## 6. Prossimi passaggi

1. Aprire il prototipo localmente e controllare il nuovo tracciato, in particolare la doppia tappa Siena 2020–21 e la sede Aci Castello.
2. La conferma dell'atleta per Aurispa Alessano 2024–25 e Tricase è acquisita; restano da affinare le coordinate dell'impianto, se si vorrà usare il punto del palazzetto anziché il centro urbano.
3. Verificare le categorie Lube 1997–99 con CV sportivo originale o documenti federali; non inferire presenze in A1 dal roster CEV.
4. Verificare coordinate puntuali rispetto agli impianti effettivi di ogni club e stagione.
5. Solo dopo l'approvazione dei dati, progettare l'associazione informativa club/stagioni/categorie senza introdurre clutter visivo.
6. Tenere separata l'eventuale integrazione nel sito pubblico: richiederà approvazione esplicita.

## 7. Regole operative

- Lavorare su `prototype/volleyball-laminar-city-flow` e sulla PR #64.
- Non effettuare commit diretti su `main`.
- Non fare merge o deploy senza autorizzazione esplicita.
- Conservare il comportamento visivo approvato come baseline di regressione.
- Aggiornare questo checkpoint e il README del prototipo quando cambiano decisioni, dati o verifiche.


## Aggiornamento conferma 2024–25

Conferma diretta acquisita: Aurispa Alessano, gare casalinghe a Tricase. La tappa è stata promossa da candidata ad attiva. Il modello distingue la sede societaria (Alessano) dalla località delle gare casalinghe (Tricase). Coordinate Tricase approssimate al centro urbano `[18.35421, 39.93018]`; non sono coordinate certificate dell'impianto.


## 8. Livello informativo sincronizzato — implementazione iniziale

È stato aggiunto sotto la mappa un pannello compatto che mostra la tappa attiva: società, stagione/i, località e categoria. Il pannello non introduce marker, pallini o etichette sulla cartina.

La progressione informativa usa le posizioni delle tappe proiettate sulla curva tramite campionamento monotono in arc-length, coerente con il parametro usato da `TubeGeometry`. In questo modo il cambio tappa segue la posizione geografica della punta e non una divisione temporale uniforme. Le città ripetute vengono gestite rispettando l'ordine della sequenza.

Le categorie con `category_discrepancy` sono mostrate come "Categoria da verificare"; i livelli nulli come "Categoria non disponibile". Il dato non viene completato per inferenza. In modalità `prefers-reduced-motion` la traccia resta statica e il pannello mostra la prima tappa.

**Verifiche ancora necessarie:** controllo visivo nel browser per tutte le transizioni, in particolare Siena 2016–18 / ritorno 2020–21, Tricase 2024–25 e il ciclo finale; verifica mobile, tastiera/lettori di schermo e comportamento reale della modalità movimento ridotto. La geometria, la camera, l'orientamento e il fragment shader approvati non sono stati modificati.
