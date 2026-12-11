# THE CORE — progettazione della transizione MF → homepage

**Data:** 11 dicembre 2026  
**Stato:** specifica di progettazione, non implementazione  
**Baseline:** THE CORE Prototype V3 su `main`, commit `fd1a4485ee1d24296aca6974046569bb141f9350`

## 1. Obiettivo

La transizione deve chiudere l'esperienza THE CORE e introdurre la homepage come un unico gesto visivo. Non deve sembrare un'animazione seguita da un normale caricamento pagina.

La V3 resta invariata durante questa fase. Nessuna modifica a cubo, geometria, materiali, luci, FOV, traiettoria o timing già approvati.

## 2. Lettura dello stato attuale

Il prototipo vive in `/lab/the-core-opening/` e la homepage in `/`. La sequenza attuale termina con un fade graphite di 400 ms e un redirect a 3850 ms. Il passaggio perde continuità perché il documento viene sostituito senza una relazione visiva tra il monogramma 3D e il marchio `.brand-mark` dell'header.

La homepage ha già una gerarchia utile per l'atterraggio:
- marchio MF e navigazione nella `.topbar`;
- titolo principale nella `.hero-copy`;
- due ingressi distinti: `#progetti` e `#servizi`.

Questi elementi vanno mantenuti. La transizione deve introdurre la struttura esistente, non ridisegnare la homepage.

## 3. Direzione scelta: MF come elemento-ponte

Il monogramma MF è l'unico elemento che attraversa entrambe le esperienze. La proposta è un **match cut tipografico**: il MF 3D termina il proprio movimento, diventa per un istante un segno bidimensionale centrato, quindi si riduce e si ricolloca nella posizione del marchio MF nella topbar.

Non si aggiungono portali, particelle, flare, nuove luci o colori. Il linguaggio resta graphite, metallo e superfici scure.

### Sequenza narrativa

| Fase | Azione visiva | Vincolo |
|---|---|---|
| A — Approccio | La V3 esegue esattamente l'avvicinamento già approvato. | Nessun cambiamento al cubo. |
| B — Estrazione del segno | Negli ultimi istanti, un livello DOM/SVG bidimensionale riprende il profilo MF e si sovrappone al monogramma 3D. | Sovrapposizione breve e senza flash. |
| C — Match cut | Il segno MF resta nitido, perde profondità e si scala verso la posizione del marchio nell'header. | Deve sembrare lo stesso elemento, non un logo che svanisce e un altro che appare. |
| D — Atterraggio | La topbar si stabilizza; titolo e testo hero diventano leggibili; i due percorsi entrano con un ritardo minimo e sfalsato. | Nessun movimento simultaneo eccessivo. |
| E — Stato finale | Homepage completamente visibile e interattiva. | Nessun overlay residuo o blocco input. |

## 4. Architettura tecnica proposta

### 4.1 Transizione tra documenti

Valutare la **Cross-document View Transition API** come progressive enhancement, tramite regola CSS `@view-transition { navigation: auto; }` nei due documenti e un nome condiviso per il solo elemento MF.

- Nel prototipo: un elemento HTML/SVG di handoff, creato solo nella fase finale e allineato al monogramma.
- Nella homepage: il target è l'attuale `.brand-mark` dentro `.topbar`.
- Entrambi usano lo stesso `view-transition-name` univoco.
- Il root transition gestisce soltanto la continuità dello sfondo graphite; non deve coprire il movimento del marchio.
- Le animazioni di entrata di hero e audience paths devono essere CSS leggere e non dipendere da JavaScript pesante.

La API è un miglioramento progressivo, non una dipendenza funzionale. Va verificata nei browser effettivamente supportati dal sito. Se la transizione tra documenti non è disponibile o fallisce, il sito deve navigare normalmente e mostrare subito la homepage senza schermate vuote.

### 4.2 Identità del marchio

Il marchio di destinazione è l'attuale `.brand-mark` testuale “MF”. Il livello di handoff deve usare la stessa forma tipografica, peso, proporzioni e colore del target, evitando di inventare una seconda versione del logo.

Il monogramma 3D e il segno DOM non sono la stessa geometria: la sovrapposizione deve essere breve e controllata. Non simulare una deformazione 3D complessa se il risultato non è stabile. Un match cut pulito è preferibile a un morph impreciso.

### 4.3 Entrata della homepage

Ordine consigliato:
1. topbar e MF si stabilizzano;
2. eyebrow e titolo hero entrano con opacità e traslazione verticale molto contenuta;
3. testo descrittivo e metadati seguono;
4. le due audience card entrano per ultime, con uno sfalsamento breve.

Le animazioni non devono modificare layout, dimensioni finali o ordine di lettura. Evitare scale vistose, blur pesanti e animazioni lunghe.

### 4.4 Navigazione e stato

- Il redirect resta verso `/`, mai verso una homepage duplicata o preview.
- Non introdurre dipendenze da query string, cookie o session storage per rendere raggiungibile la homepage.
- Il link diretto alla homepage deve funzionare sempre senza animazione d'ingresso obbligatoria.
- Il pulsante indietro del browser non deve creare un ciclo automatico di apertura del cubo.
- Evitare di riprodurre la sequenza se la pagina viene ricaricata o raggiunta da un link interno.

## 5. Accessibilità e fallback

- Con `prefers-reduced-motion: reduce`: niente morph, scaling o entrate sfalsate; passaggio immediato o dissolvenza minima.
- Se JavaScript, WebGL o la View Transition API non sono disponibili: navigazione e homepage restano pienamente funzionanti.
- Nessun contenuto essenziale deve essere nascosto in attesa dell'animazione.
- Il focus e la navigazione da tastiera devono rimanere utilizzabili.
- Non bloccare lo scroll o l'interazione della homepage oltre la durata strettamente necessaria della transizione.

## 6. Budget temporale e ritmo

La V3 mantiene i suoi tempi. La nuova fase di handoff non deve allungare sensibilmente l'attesa totale.

Target iniziale da prototipare e misurare:
- sovrapposizione 3D → segno 2D: 100–180 ms;
- ricollocazione MF verso la topbar: 350–550 ms;
- ingresso hero: 180–280 ms;
- ingresso audience paths: 180–250 ms, con sfalsamento contenuto.

Questi sono intervalli di progetto, non valori già validati. La percezione va valutata su desktop e mobile reali.

## 7. Criteri di accettazione

1. Il cubo V3 è identico alla baseline approvata.
2. Il MF è leggibile durante il match cut e termina nella posizione corretta della topbar.
3. Il passaggio non mostra flash, doppio logo evidente, salto di layout o schermata vuota.
4. La homepage finale coincide con il layout attuale: nessuna modifica involontaria a contenuti, navigazione o destinazioni.
5. Il percorso diretto a `/` funziona senza dipendere dal prototipo.
6. Il fallback senza View Transition API è pulito e immediato.
7. Reduced motion evita le animazioni non essenziali.
8. Test su Chrome desktop, Safari macOS/iOS e Firefox; registrare separatamente supporto API e fallback.
9. Nessun peggioramento rilevante di LCP, INP o CLS sulla homepage.
10. Verifica visiva su almeno un desktop e un dispositivo mobile, con screenshot prima/durante/dopo.

## 8. Piano di implementazione successivo

La fase successiva dovrà essere una PR isolata, basata su `main`, limitata alla transizione e ai suoi hook minimi nei due documenti. Non deve toccare la scena Three.js né i parametri del cubo.

Ordine:
1. costruire una demo minima della transizione MF con forme e dimensioni reali;
2. validare il match cut e il fallback nei browser;
3. integrare l'handoff nel prototipo e nella topbar;
4. aggiungere l'entrata sequenziale del contenuto hero;
5. eseguire controlli accessibilità, performance e regressione.

La PR dovrà essere mostrata per verifica visiva prima di qualsiasi merge.

## 9. Fuori ambito

- Nuova modellazione o animazione del cubo.
- Modifica di luci, materiali, geometria MF 3D, FOV o traiettoria camera.
- Restyling della homepage.
- Nuovi effetti particellari, neon, flare o portali.
- Nuova pagina preview o redirect intermedi.
- Autoplay o ripetizione automatica dell'esperienza dopo il caricamento della homepage.
