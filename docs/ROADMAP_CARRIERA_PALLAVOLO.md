# Roadmap — sezione carriera pallavolistica

> **Aggiornamento stato — 9 dicembre 2026**
>
> La direzione visiva iniziale descritta nelle sezioni seguenti (pallone bianco, rilievi topografici, fisica e impulsi d'impatto) è una specifica storica e non rappresenta più il concept attivo. È stata sostituita da un prototipo geografico essenziale con mappa italiana piatta graphite e un unico flusso luminoso verde acido. L'utente ha verificato e approvato visivamente la versione corrente, inclusa l'assenza di qualsiasi traccia davanti alla punta luminosa.
>
> La baseline approvata, le verifiche effettivamente svolte, i limiti e il prossimo gate sono registrati in [PROTOTYPE_CARRIERA_STATO_2026-12-09.md](PROTOTYPE_CARRIERA_STATO_2026-12-09.md). Il prototipo resta isolato nel branch `prototype/volleyball-laminar-city-flow` e nella [PR #64](https://github.com/iFabbro/marco-fabroni-site/pull/64): nessun merge, modifica a `main` o deploy è autorizzato.
>
> **Prossimo passaggio attivo:** riconciliare il CV completo, le città, le stagioni e le coordinate. Le specifiche precedenti restano nel documento per tracciabilità storica, ma non devono guidare nuove implementazioni estetiche o fisiche senza una nuova approvazione.


- **Repository:** `iFabbro/marco-fabroni-site`
- **Data documento:** 9 dicembre 2026
- **Baseline:** `main` — `d353e4902a744e02802ecd3f13d48ee7e96400dc` (post PR #55)
- **Stato:** pianificazione e raccolta informazioni; nessun codice del sito modificato.

## 1. Obiettivo e direzione narrativa

Realizzare una sezione autonoma dedicata alla carriera pallavolistica di Marco Fabroni, dando al percorso sportivo un rilievo proporzionato alla sua durata e al suo valore biografico.

La carriera deve essere raccontata come un percorso reale attraverso squadre, stagioni, categorie e città italiane. La visualizzazione non deve ridursi a una lista statica né a un cursore che scorre su una linea: l'elemento narrativo centrale è una pallina da pallavolo che attraversa la mappa e collega i luoghi nel tempo.

La sezione dovrà essere coerente con il sito personale, ma avere una propria identità visiva e una qualità d'interazione elevata. Il contenuto dovrà rimanere comprensibile, consultabile e accessibile anche senza animazione.

## 2. Concept interattivo approvato

### Mappa e pallina

- Sagoma geografica dell'Italia, resa con profondità/prospettiva tridimensionale stilizzata.
- Una pallina da pallavolo blu/gialla è il filo conduttore dell'intera carriera.
- La pallina si muove in un ciclo continuo e fluido, visitando i punti geografici delle città in cui si è giocato.
- La sequenza segue la cronologia delle stagioni, dal periodo più antico al più recente.
- Ogni rimbalzo deve corrispondere al punto geografico della città rappresentata, non a una posizione decorativa arbitraria.
- Il movimento deve risultare continuo anche tra città molto distanti; il loop finale deve ricongiungersi all'inizio senza un salto visivo evidente.
- Durante il passaggio in una città, la sezione mostra le informazioni associate: squadra, stagione e categoria, quando confermate.

### Qualità del movimento

La pallina deve suggerire un comportamento fisico credibile:
- accelerazione durante la caduta;
- impatto leggibile sul piano geografico;
- rimbalzo con gravità e perdita progressiva di energia;
- squash/stretch molto contenuti, senza effetto caricaturale;
- traiettorie e transizioni fluide, senza scatti o pause artificiali;
- continuità del moto e loop senza stacco percepibile.

La fisica può essere stilizzata, ma deve essere coerente e stabile su dimensioni schermo e dispositivi diversi. Non è richiesto un motore fisico realistico: la soluzione tecnica va scelta dopo il prototipo.

## 3. Fasi di lavoro e gate

Le fasi sono sequenziali. Il superamento di una fase non autorizza automaticamente la successiva.

### Fase A — Consolidamento delle informazioni

**Scopo:** costruire un archivio attendibile della carriera prima di trasformarlo in contenuto pubblico.

Attività:
1. recuperare il CV pallavolistico completo fornito in precedenza e confrontarlo con l'inventario qui riportato;
2. costruire una riga per ogni esperienza con club, città, stagione iniziale/finale, categoria, ruolo e fonte;
3. distinguere campionati disputati, promozioni sportive, ripescaggi, coppe e convocazioni;
4. verificare le denominazioni ufficiali dei club e le città effettive di attività;
5. registrare le lacune e le divergenze, senza colmarle per supposizione;
6. ottenere conferma dell'utente sui dati personali che non sono verificabili con fonti pubbliche.

**Gate:** nessuna timeline completa viene pubblicata finché le esperienze e le stagioni non sono state riconciliate con il CV e le fonti disponibili.

### Fase B — Direzione artistica e prototipo 3D/fisico

La Fase B è suddivisa in cinque passaggi sequenziali. Ogni passaggio ha un obiettivo e un gate di revisione autonomo. Il prototipo resta isolato: nessuna integrazione nella homepage o nel sito pubblicato e nessun dato reale della carriera finché l'esperienza visiva e fisica non è stata approvata.

| Passaggio | Obiettivo |
|---|---|
| **B1 — Direzione artistica** | Definire mappa, materiali, luci, pallina e composizione coerenti con il sito. |
| **B2 — Modello 3D** | Realizzare una cartina italiana tridimensionale e una vera pallina da pallavolo. |
| **B3 — Fisica** | Implementare esclusivamente il movimento fisico del pallone: gravità, collisioni, rimbalzi e deformazione controllata. Italia e camera restano fisse. |
| **B4 — Segnale d'impatto** | Realizzare l'impulso luminoso topografico. |
| **B5 — Verifica** | Valutare qualità visiva, fluidità, performance e comportamento su desktop e mobile. |

#### B1 — Direzione artistica

**Stato: approvata dall'utente il 9 dicembre 2026.**

Direzione: **topographic instrument / graphite studio**. Italia sospesa in prospettiva obliqua, coste riconoscibili, rilievi selettivi, materiale graphite/minerale, luce radente e accento verde acido limitato ai dettagli tecnici.

Il pallone è **bianco**, tridimensionale, con pannelli sferici, cuciture grigio chiaro e superficie leggermente materica. Non deve contenere logo, scritte o marchi. La scelta del bianco sostituisce la precedente proposta blu/gialla.

#### B2 — Modello 3D

- usare geometrie geografiche documentate per il profilo italiano, includendo penisola, Sicilia e Sardegna; registrare fonte, scala e limiti cartografici;
- costruire volume estruso, pareti laterali, superficie topografica e curve di livello con resa credibile;
- distinguere i dati geografici reali dal rilievo procedurale o artistico: non presentare una stilizzazione come altimetria misurata;
- modellare un pallone classico bianco: guscio avorio, pannelli sferici, cuciture grigio chiaro e micro-texture; nessun logo, scritta o marchio;
- non riprodurre un prodotto o un marchio specifico;
- mantenere Italia e camera fisse; il pallone è anch'esso immobile in B2;
- eliminare ombre, rotazioni a vuoto, oscillazioni decorative, controlli orbit/zoom e ogni animazione ambientale;
- mantenere la scena isolata dal sito pubblico e predisporre un fallback statico;
- documentare dipendenze, licenze, peso, compatibilità e performance sul target hardware.

**Gate:** B2 fornisce la geometria italiana e il pallone bianco statico; la verifica visiva locale resta necessaria per approvare la resa prima dell'integrazione.

#### B3 — Fisica

B3 riguarda esclusivamente la fisica del pallone. La geografia e la camera restano immobili e non ricevono animazioni.

- implementare gravità e integrazione temporale stabile sul solo pallone;
- rilevare le collisioni tra pallone e superficie della mappa;
- calcolare rimbalzi con restituzione e dissipazione dell'energia;
- collegare l'eventuale rotazione alla velocità e alle collisioni: nessuno spin autonomo o decorativo;
- applicare una deformazione visiva controllata in prossimità dell'impatto, distinguendola dalla simulazione del corpo rigido;
- governare i trasferimenti tra punti geograficamente distanti con impulsi direzionali controllati, senza fingere che la sola gravità produca lo spostamento;
- non introdurre ombre, animazioni della mappa, movimenti di camera o altri elementi in movimento.

**Gate:** moto credibile, stabile e continuo, senza scatti o teletrasporti evidenti.

#### B4 — Segnale d'impatto

- generare a ogni contatto un impulso luminoso topografico;
- propagare l'onda sulla superficie in modo coerente con la geometria della mappa;
- lasciare un punto di traccia discreto dopo il passaggio;
- evitare effetti eccessivi che competano con la pallina o riducano la leggibilità.

**Gate:** effetto riconoscibile, sincronizzato con il contatto e visivamente subordinato alla pallina.

#### B5 — Verifica

- valutare qualità visiva complessiva e coerenza con il sito;
- controllare fluidità, stabilità temporale e continuità del loop;
- misurare prestazioni e consumo di risorse su desktop e mobile;
- verificare comportamento su dispositivi meno recenti, responsive e fallback;
- rispettare `prefers-reduced-motion` e mantenere una modalità statica consultabile;
- verificare tastiera, focus, contrasto e leggibilità delle informazioni;
- documentare limiti, dipendenze, licenze e risultati dei test.

**Gate finale:** l'utente approva esplicitamente il prototipo prima di passare alla Fase C e prima di integrare dati reali della carriera.

### Fase C — Modello dati e timeline completa

Dopo l'approvazione del prototipo:
- definire un modello dati strutturato per stagione, club, città, coordinate, categoria e note;
- collegare le tappe geografiche alla cronologia reale;
- gestire stagioni consecutive nello stesso club e più esperienze nella stessa città senza duplicazioni ambigue;
- distinguere i dati confermati da quelli mancanti;
- sincronizzare il passaggio della pallina con squadra, stagione e categoria;
- consentire la consultazione manuale delle tappe, indipendentemente dal movimento automatico.

Non dedurre coordinate o città dal solo nome abbreviato del club quando esistono omonimie o denominazioni storiche.

### Fase D — Sezione completa e integrazione nel sito

- definire struttura editoriale e gerarchia della sezione;
- realizzare versione italiana e inglese con contenuto equivalente;
- integrare la sezione nel sito solo dopo approvazione separata;
- preservare navigazione, SEO, responsive e identità del sito;
- non alterare analytics, privacy, cookie, contatti, hosting, DNS o configurazione di pubblicazione.

### Fase E — Accessibilità, fallback e verifica

- offrire una timeline testuale o elenco cronologico equivalente;
- rendere le tappe navigabili da tastiera e comprensibili agli screen reader;
- valutare controlli di pausa/ripresa o consultazione manuale solo dopo aver verificato che non compromettano la gerarchia visiva;
- rispettare `prefers-reduced-motion`, sostituendo il moto continuo con una rappresentazione statica o una navigazione non animata;
- garantire che le informazioni non siano comunicate soltanto tramite colore o movimento;
- verificare desktop, mobile, tastiera, focus, contrasto, responsive, errori console e prestazioni;
- non dichiarare conformità formale a standard di accessibilità senza audit adeguato.

## 4. Informazioni raccolte finora

Questa sezione è un inventario di lavoro, non una biografia già validata. Le fonti pubbliche non concordano completamente sulla lista delle esperienze e alcune informazioni sono state fornite direttamente dall'utente.

### 4.1 Dati biografici di base

- Nome: Marco Fabroni.
- Nato a Castellanza il 4 agosto 1981.
- Ruolo: palleggiatore.
- Altezza riportata nei profili pubblici: 190 cm.

I dati biografici sono presenti in profili pubblici, ma prima della pubblicazione definitiva vanno confrontati con il CV personale.

### 4.2 Percorso iniziale noto

| Periodo | Società / percorso | Nota |
|---|---|---|
| 1997–1999 | Lube Macerata | Settore giovanile |
| 1999–2001 | Osimo / Libertas Osimo | Esperienza successiva al settore giovanile |
| 2001–2003 | Perugia | Promozione in Serie A1 riferita dall'utente; la stagione 2001/02 è indicata dalle fonti come passaggio/promozione |

Questa parte è coerente con le informazioni biografiche già raccolte, ma le stagioni e le denominazioni ufficiali vanno verificate sul CV.

### 4.3 Elenco preliminare di club riportato da fonti pubbliche

La lista seguente è una traccia di ricerca ricavata da profili pubblici, in particolare dalla pagina biografica consultata. Non è una cronologia definitiva e non deve essere copiata automaticamente nel sito.

| Periodo riportato | Club / denominazione riportata | Città da verificare |
|---|---|---|
| 1997–1999 | Lube | Macerata |
| 1999–2001 | Libertas Osimo | Osimo |
| 2001–2003 | Perugia | Perugia |
| 2003–2005 | Cagliari | Cagliari |
| 2005–2006 | Capurso Gioia | Gioia del Colle / denominazione da verificare |
| 2006–2007 | Materdomini | Castellana Grotte / denominazione da verificare |
| 2007–2009 | Pallavolo Pineto | Pineto |
| 2009–2010 | Top Volley Latina | Latina |
| 2010–2011 | Modena | Modena |
| 2011–2012 | Segrate | Segrate |
| 2012–2014 | Corigliano Volley | Corigliano Calabro |
| 2014–2016 | Argos | Sora |
| 2016–2018 | Emma Villas | Siena |
| 2018–2019 | Tricolore | Reggio Emilia / denominazione da verificare |
| 2019–2020 | New Mater | Castellana Grotte |
| 2020–2021 | Rinascita Lagonegro | Lagonegro / sede sportiva da verificare |
| 2021–2022 | Porto Viro | Porto Viro |
| 2022–2023 | Saturnia Acicastello | Catania / Aci Castello da verificare |
| 2023–2024 | Sarroch | Sarroch |
| 2024– | Pallavolo Azzurra Alessano | Alessano |

**Avvertenza:** esistono discrepanze tra questo elenco, altre biografie consultate e il CV personale ricordato nelle conversazioni precedenti. In particolare, sono emersi riferimenti a Sora 2015–16, alla nazionale U21 nel 2001 e a un'esperienza ad Aurispa Links per la Vita Lecce nel 2024–25. Non sostituire o aggiungere righe sulla base di una singola fonte: recuperare il CV completo e riconciliare ogni stagione.

### 4.4 Risultati sportivi — dichiarazione esplicita dell'utente

La seguente distinzione è stata chiarita direttamente dall'utente e deve essere rispettata in ogni testo:

| Società | Risultato | Classificazione corretta |
|---|---|---|
| Perugia | Accesso alla Serie A1 | Promozione sportiva |
| Cagliari | Accesso alla Serie A1 | Promozione sportiva |
| Pineto | Accesso alla Serie A1 | Ripescaggio, non promozione sportiva |
| Sora | Accesso alla Serie A1 | Promozione sportiva |
| Siena | Accesso alla Serie A1 | Promozione sportiva |
| Catania | Accesso alla Serie A2 dalla Serie A3 | Promozione A3 → A2 |

Formula sintetica corretta: **quattro promozioni sportive in Serie A1 e un ripescaggio in Serie A1**, oltre alla promozione dalla Serie A3 alla Serie A2 con Catania.

Non scrivere “cinque promozioni in A1”. Non confondere la promozione A3→A2 con una promozione in A1.

Fonti giornalistiche consultate confermano pubblicamente alcune promozioni con Perugia, Cagliari, Sora e Siena; la classificazione del ripescaggio di Pineto e i dettagli di ogni stagione devono essere documentati separatamente.

### 4.5 Altri risultati e convocazioni da verificare

- Siena: Coppa Italia Serie A2 2016–17, riportata da fonti giornalistiche.
- Siena: promozione in SuperLega al termine della stagione 2017–18, riportata da fonti giornalistiche.
- Catania/Saturnia: promozione dalla Serie A3 alla Serie A2 nel 2022–23, riportata da fonti di settore.
- Italia U21 nel 2001: informazione emersa da un profilo/CV precedente; non ancora verificata con una fonte primaria.
- Altri eventuali titoli, premi, convocazioni e piazzamenti: non aggiungere finché non confermati.

### 4.6 Statistiche Lega Pallavolo — snapshot consultato

La pagina statistiche individuali Lega Pallavolo consultata il 9 dicembre 2026 riporta:

| Categoria | Partite | Set | Punti |
|---|---:|---:|---:|
| Serie A1 | 105 | 261 | 82 |
| Serie A2 | 435 | 1.570 | 1.362 |
| Serie A3 | 65 | 243 | 141 |

La pagina specifica che i dati sono controllati e omologati dalla Lega Pallavolo dal giorno successivo all'ultima gara.

**Limiti:** si tratta delle statistiche presenti nella pagina e nelle categorie mostrate, non di una certificazione dell'intera carriera. Non sommare o pubblicare un totale complessivo come dato definitivo senza verificare copertura, stagioni mancanti e coerenza delle colonne. Questi numeri non descrivono le esperienze fuori dalle categorie statistiche elencate.

### 4.7 Durata della carriera

L'utente descrive il percorso come una carriera di circa 25 anni. Le liste pubbliche consultate coprono un arco che parte dal 1997 e arrivano almeno alle stagioni 2024–25, ma non è ancora stabilito se la durata dichiarata includa settore giovanile, attività professionistica, categorie nazionali o l'ultima stagione effettivamente disputata.

Non pubblicare formule come “25 anni da professionista” finché il perimetro non è chiarito. Una formulazione più ampia sulla durata complessiva potrà essere valutata dopo il confronto con il CV.

## 5. Fonti raccolte

Le fonti seguenti sono punti di partenza e hanno peso diverso. Le informazioni dichiarate direttamente dall'utente restano distinte dalle verifiche pubbliche.

1. **Lega Pallavolo — statistiche individuali:** [LegaVolley](https://www.legavolley.it/) — pagina consultata il 9 dicembre 2026; riporta statistiche A1, A2 e A3 e la nota sui dati omologati. Verificare che il profilo e il collegamento restino corretti prima della pubblicazione.
2. **Volley News — annuncio Sarroch, 21 giugno 2023:** [Volley News](https://www.volleynews.it/) — riporta il percorso recente, le stagioni di categoria dichiarate dal club e il riferimento alla promozione A3 con Catania. Recuperare l'articolo esatto prima di citare pubblicamente i dettagli.
3. **Corriere dello Sport — promozione Siena, 10 giugno 2018:** [Corriere dello Sport](https://www.corrieredellosport.it/) — articolo consultato durante la ricerca, con riferimenti alle promozioni in SuperLega con Perugia, Cagliari, Sora e Siena. Recuperare il permalink esatto prima di pubblicarlo.
4. **Volley News — promozione Siena, 10 giugno 2018:** [Volley News](https://www.volleynews.it/) — fonte di settore consultata per la promozione Siena e il percorso A1/A2. Recuperare il permalink esatto.
5. **Il Cittadino Online — 15 dicembre 2020:** [Il Cittadino Online](https://www.ilcittadinoonline.it/) — riferimento alla Coppa Italia A2 2016–17 e al campionato A2 2017–18 di Siena. Recuperare il permalink esatto.
6. **ViviCastellanaGrotte:** [ViviCastellanaGrotte](https://www.vivicastellanagrotte.it/) — profilo biografico con lista club fino al 2018–19; fonte secondaria.
7. **Wikipedia:** [profilo biografico](https://it.wikipedia.org/wiki/Marco_Fabroni) — utile per orientare la ricerca, non sufficiente come fonte unica o definitiva.

**Nota di integrità delle fonti:** in questa fase alcuni risultati di ricerca sono stati conservati con testata e data ma non con permalink individuale. Non inventare URL di articoli. Recuperare gli URL esatti prima di usare le fonti in una pagina pubblica.

## 6. Questioni aperte da risolvere

- Recuperare e confrontare il CV pallavolistico completo.
- Stabilire la lista completa e ordinata di club e stagioni, inclusi eventuali periodi non presenti nei profili pubblici.
- Risolvere il conflitto tra Pallavolo Azzurra Alessano e Aurispa Links per la Vita Lecce per la stagione 2024–25 e l'eventuale attività successiva.
- Verificare l'esperienza Sora 2015–16 e la sua esatta collocazione temporale.
- Verificare denominazioni ufficiali e sedi/città per Capurso Gioia, Materdomini, Tricolore, Saturnia Acicastello e altri club con nomi non coincidenti con il comune.
- Verificare la convocazione Italia U21 nel 2001.
- Chiarire il perimetro dei “25 anni”.
- Associare a ogni tappa coordinate geografiche verificate, non stimate dal nome del club.
- Recuperare permalink esatti delle fonti giornalistiche.
- Verificare l'ambito e la copertura delle statistiche prima di presentare totali o record.

## 7. Regole editoriali

- Racconto in prima persona, coerente con la voce del sito.
- Distinguere fatti documentati, dichiarazioni personali e riflessioni sul metodo appreso nello sport.
- Non inventare club, città, stagioni, categorie, risultati, convocazioni o statistiche.
- Non confondere promozioni sportive e ripescaggi.
- Non trasformare il background sportivo in credenziali tecniche o professionali non pertinenti.
- La carriera deve essere valorizzata come esperienza di disciplina, responsabilità, adattamento, lettura del gioco e lavoro di squadra, senza formule autocelebrative o risultati non verificati.
- Mantenere parità editoriale IT/EN.

## 8. Vincoli tecnici e di processo

- Nessuna modifica diretta a `main`: branch dedicato e PR.
- Una fase alla volta; scope e criteri approvati prima dell'implementazione.
- Nessun merge senza autorizzazione esplicita dell'utente.
- Prima del merge: fornire comandi copiabili per test locali, attendere output e conferma esplicita.
- Non integrare la visualizzazione nel sito live durante la fase di prototipo.
- Preferire una soluzione leggera e mantenibile; valutare SVG/CSS/JavaScript nativo prima di dipendenze o librerie 3D.
- Non introdurre librerie 3D, WebGL o motori fisici senza un confronto concreto su qualità visiva, peso, compatibilità, accessibilità e manutenzione.
- Rispettare `prefers-reduced-motion` e offrire una rappresentazione alternativa.
- Nessuna modifica a hosting, DNS, analytics, privacy, cookie, contatti o pagine legali senza autorizzazione specifica.

## 9. Prossima attività autorizzata

B1 è approvata. B2 è in revisione visiva con un modello originale ispirato alla grafica livrea classica bianca e una scena completamente statica. Dopo l'approvazione esplicita dell'utente, B3 potrà iniziare e dovrà concentrarsi esclusivamente sulla fisica del pallone in movimento, mantenendo Italia e camera fisse.

I dati della carriera reale saranno integrati solo dopo l'approvazione dell'intero prototipo e il completamento della riconciliazione documentale.
