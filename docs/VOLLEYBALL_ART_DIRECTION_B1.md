# Volleyball Career — B1 Art Direction

- **Repository:** `iFabbro/marco-fabroni-site`
- **Date:** 9 December 2026
- **Phase:** B1 — Direzione artistica
- **Status:** direzione artistica approvata dall'utente il 9 dicembre 2026; nessuna integrazione nel sito pubblico.

## 1. Obiettivo

Definire il linguaggio visivo della futura esperienza prima di costruire il modello 3D e la simulazione fisica. La scena deve sembrare un oggetto digitale editoriale e tecnico, non una mappa turistica, una dashboard GIS o un videogioco.

La gerarchia è netta: **la pallina blu/gialla è il soggetto; l'Italia è il supporto geografico tridimensionale; luce e dettagli topografici rendono leggibile il contatto.**

## 2. Direzione scelta: topographic instrument / graphite studio

Un modello geografico sospeso, osservato in prospettiva obliqua, come un rilievo fisico costruito per uno studio tecnico.

- Fondo antracite profondo, superfici scure e linee sottili.
- Italia riconoscibile dal profilo costiero, con volume laterale visibile e rilievi selettivi.
- Superficie minerale opaca, non verde uniforme e non texture satellitare.
- Curve di livello incise o appena rilevate, con densità variabile e contrasto controllato.
- Illuminazione statica e controllata per rendere leggibili coste e rilievi, senza ombre proiettate.
- Composizione essenziale, con spazio negativo sufficiente a isolare la pallina.

La topografia deve aiutare a leggere la tridimensionalità, non diventare un pattern decorativo che copre la forma dell'Italia.

## 3. Palette e materiali

I valori del sito sono ricavati dai token effettivi in `styles.css`. I colori specifici del modello sono proposte B1 e andranno calibrati sulla scena.

| Ruolo | Valore di riferimento | Uso |
|---|---|---|
| Background | `#101416` | Fondo principale |
| Panel | `#171d1f` | Pannelli e superfici secondarie |
| Panel raised | `#1d2526` | Piani in ombra e livelli di profondità |
| Text | `#eef1eb` | Etichette essenziali |
| Muted | `#a0aaa4` | Informazioni secondarie |
| Acid green | `#c7ef76` | Accento tecnico, contour selettivi e segnali |
| Volleyball blue/yellow | `#0757a6` + `#f4d21f` (proposta) | Pallina, protagonista cromatico dominante |

**Materiale mappa**
- Base graphite/minerale con roughness alta e riflessi ampi, non plastica lucida.
- Pareti laterali più scure della superficie superiore, per rendere evidente lo spessore.
- Rilievo altimetrico moderato: la sagoma geografica resta leggibile da una vista d'insieme.
- Curve topografiche sottili, in toni desaturati; verde acido riservato a pochi dettagli e agli eventi d'impatto.
- Nessun effetto neon permanente, glow diffuso o texture fotografica.

**Materiale pallina**
- Riferimento visivo: livrea classica bianca bianco, in particolare la grafica curva dei pannelli, le giunzioni e la superficie double-dimple.
- Guscio prevalentemente giallo attraversato da cuciture grigio chiaro e asimmetriche; evitare bande generiche equidistanti o un semplice schema cromatico.
- Micro-texture discreta e finitura satinata, senza riflessi metallici o effetto plastica lucida.
- Modello geometrico originale, senza logo, nome Mikasa, scritte o marchi; non dichiararlo replica esatta o certificata.

## 4. Pallina e gerarchia visiva

La pallina non è un marker né un cursore. È il protagonista narrativo persistente.

- Dimensione sufficiente a leggere la grafica dei pannelli senza coprire la geografia.
- Blu e giallo sono i colori dominanti del pallone; nessun altro elemento deve competere per saturazione.
- Nessuna ombra proiettata o di contatto.
- Nessun testo o badge ancorato permanentemente alla sfera.
- B2 mantiene il pallone immobile. In B3 il pallone sarà l'unico elemento in movimento: niente rotazione a vuoto, oscillazioni decorative o animazioni di sfondo. L'eventuale rotazione sarà solo conseguenza del moto fisico.

## 5. Camera e composizione

**Inquadratura principale**
- Vista assonometrica/obliqua, non prospettiva estrema.
- Italia intera visibile con coste riconoscibili; isole principali comprese nella composizione.
- Camera leggermente dall'alto, con rotazione sufficiente a mostrare spessore e rilievo.
- Mappa collocata al centro o leggermente decentrata, con spazio libero per la pallina e per le informazioni di tappa nella futura fase C/D.
- Nessun globo, mappa piatta, planisfero o vista satellitare.

**Profondità**
- Spessore laterale sobrio ma leggibile.
- Separazione dal fondo tramite contrasto materico e illuminazione statica, senza ombre.
- Nessun piedistallo massiccio: l'Italia deve sembrare sospesa, non un oggetto espositivo pesante.

**Responsive**
- Desktop: mantenere la mappa intera e la relazione pallina-superficie.
- Mobile: ridurre gli elementi accessori e privilegiare il profilo italiano; non tagliare le coste per riempire il viewport.
- La composizione deve degradare in modo controllato, non limitarsi a scalare la scena desktop.

## 6. Linguaggio del segnale d'impatto (specifica visiva per B4)

B1 definisce il linguaggio, non implementa l'effetto.

- Al contatto, un impulso sottile verde acido si propaga sulla superficie seguendo la topografia.
- L'onda è breve, precisa e concentrica rispetto al punto di contatto sulla mappa.
- Dopo il passaggio resta un punto di tappa discreto, non una scia persistente.
- L'impulso non deve sembrare un'esplosione, un radar circolare piatto o un effetto magico.
- La pallina rimane visivamente dominante durante l'evento. L'impulso B4 non deve introdurre animazioni indipendenti della mappa.

## 7. Tipografia e interfaccia

- Riutilizzare il linguaggio del sito: Manrope per il testo, DM Mono per metadati e micro-label.
- Testi brevi, mai sovrapposti alle coste o ai rilievi più importanti.
- Colori testuali esistenti: `#eef1eb`, `#a0aaa4`, `#8f9b94`.
- Linee divisorie sottili come `rgba(230,239,229,.13)`.
- L'interfaccia deve restare secondaria rispetto alla scena 3D.

## 8. Cosa evitare

- La precedente interpretazione SVG piatta/estrusa: non è il livello di profondità richiesto.
- Una sagoma italiana generica che non si riconosca immediatamente.
- Una superficie verde uniforme o un effetto prato.
- Una mappa satellitare o una cartografia stradale piena di etichette.
- Una pallina rappresentata da un cerchio bianco o da una sfera priva di pannelli.
- Glow e particelle usati come scorciatoia per simulare qualità 3D.
- Animazioni di camera continue che competono con il moto della pallina.
- Dettagli ad alta frequenza, post-processing e ombre costose senza un vantaggio visivo dimostrabile.

## 9. Riferimenti visivi e tecnici

I riferimenti servono a studiare tecniche e linguaggi, non a copiare composizioni o asset.

1. [MONOLITH — interactive 3D topographic map](https://github.com/kaolti/monolith-terrain): utile per curve di livello, materiale, illuminazione radente, controllo camera e gerarchia tra terreno e overlay. È un progetto Three.js con licenza MIT; non implica l'adozione automatica del suo stack o dei suoi asset.
2. [Topographic — Yahya Bedirhan Pak](https://yahyapak.dev/projects/topographic): riferimento per la resa scultorea del rilievo e per l'uso delle linee topografiche come linguaggio visivo.
3. [From map to 3D terrain — Dylan J. Harris](https://www.dylanjharris.com/Mike): utile per il passaggio percettivo da mappa bidimensionale a superficie tridimensionale e per la leggibilità della forma.
4. [Three.js MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html): riferimento tecnico per materiali PBR metallic-roughness e risposta alla luce.

Nessun asset esterno viene incorporato in B1. Licenze, provenienza e compatibilità di eventuali modelli o texture dovranno essere controllate prima dell'uso.

## 10. Decisioni approvate e aggiornamenti B2

1. Direzione **topographic instrument / graphite studio** approvata.
2. Mappa topografica sospesa, con coste riconoscibili e rilievi selettivi.
3. pallone bianco ispirato alla grafica livrea classica bianca, senza marchio.
4. Verde acido riservato ai dettagli tecnici e all'impulso d'impatto B4.
5. Inquadratura assonometrica fissa e gerarchia pallone > geografia > interfaccia.
6. Scena statica in B2: Italia, camera e pallone immobili; nessuna ombra, rotazione o controllo orbitale.
7. B3 dedicata esclusivamente alla fisica del pallone in movimento; Italia e camera restano ferme.

**Gate B1 — SUPERATO:** l'utente ha approvato la direzione topographic instrument / graphite studio e ha aggiornato la scelta cromatica del pallone a bianco. B2 può procedere; il modello e la sua resa restano soggetti a revisione prima di B3.

## 11. Vincoli tecnici da mantenere nelle fasi successive

- La qualità visiva deve essere bilanciata con il target hardware noto: iMac Intel 2015, macOS 12.7.6, 8 GB RAM.
- Non promettere 60 FPS prima di un benchmark reale.
- Prevedere qualità adattiva, limite al pixel ratio e fallback quando WebGL non è disponibile. Non usare ombre.
- Three.js è utilizzato nel prototipo isolato B2; l'eventuale motore fisico per B3 va valutato separatamente in base a compatibilità e costo reale.
- Rispettare `prefers-reduced-motion`; la scena deve avere una presentazione statica comprensibile.
- Il prototipo B1/B2 carica Three.js da CDN e richiede una connessione; non effettua altre chiamate di rete e non integra analytics o servizi remoti.
- Nessuna modifica alle pagine pubbliche, alla navigazione, al deploy, a DNS, analytics o contenuti legali.
