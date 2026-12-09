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
- Una luce principale radente evidenzia coste e rilievi; una luce di riempimento molto debole separa il volume dallo sfondo.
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
- Sfera tridimensionale blu/gialla con pannelli e cuciture riconoscibili.
- Superficie composita leggermente satinata, micro-texture molto discreta e riflessi controllati.
- Cuciture leggibili da una distanza di presentazione, senza linee sovradimensionate.
- Highlight speculare localizzato, non una superficie cromata.
- La sfera deve conservare volume e identità anche in movimento; la deformazione sarà definita nella fase B3.

## 4. Pallina e gerarchia visiva

La pallina non è un marker né un cursore. È il protagonista narrativo persistente.

- Dimensione apparente sufficiente a leggere pannelli e rotazione, ma non tanto grande da coprire la geografia.
- Blu e giallo come colori del pallone; il pallone è l'unico elemento cromatico ad alta saturazione.
- Illuminazione dedicata molto morbida per separarla dal fondo e dalla mappa.
- Ombra di contatto morbida e aderente alla superficie, utile a comunicare altezza e distanza.
- Nessun testo o badge ancorato permanentemente alla sfera.
- La traiettoria non deve diventare una linea luminosa dominante: il movimento si capisce dal corpo in moto e dai contatti.

## 5. Camera e composizione

**Inquadratura principale**
- Vista assonometrica/obliqua, non prospettiva estrema.
- Italia intera visibile con coste riconoscibili; isole principali comprese nella composizione.
- Camera leggermente dall'alto, con rotazione sufficiente a mostrare spessore e rilievo.
- Mappa collocata al centro o leggermente decentrata, con spazio libero per la pallina e per le informazioni di tappa nella futura fase C/D.
- Nessun globo, mappa piatta, planisfero o vista satellitare.

**Profondità**
- Spessore laterale sobrio ma leggibile.
- Separazione dal fondo tramite ombra ambientale e luce radente.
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
- La pallina rimane visivamente dominante durante l'evento.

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
- Una pallina rappresentata da un cerchio blu/giallo o da una sfera priva di pannelli.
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

## 10. Decisioni da approvare prima di B2

1. Confermare la direzione **topographic instrument / graphite studio**.
2. Confermare la mappa come modello topografico sospeso, con coste riconoscibili e rilievi selettivi.
3. Confermare la pallina blu/gialla tridimensionale come protagonista cromatico dominante.
4. Confermare il verde acido per dettagli tecnici e impulso d'impatto, non come colore di riempimento della mappa.
5. Confermare l'inquadratura assonometrica obliqua e la gerarchia pallina > geografia > interfaccia.

**Gate B1 — SUPERATO:** l'utente ha approvato la direzione topographic instrument / graphite studio e ha aggiornato la scelta cromatica del pallone a blu/giallo. B2 può procedere; il modello e la sua resa restano soggetti a revisione prima di B3.

## 11. Vincoli tecnici da mantenere nelle fasi successive

- La qualità visiva deve essere bilanciata con il target hardware noto: iMac Intel 2015, macOS 12.7.6, 8 GB RAM.
- Non promettere 60 FPS prima di un benchmark reale.
- Prevedere qualità adattiva, limite al pixel ratio, ombre contenute e fallback quando WebGL non è disponibile.
- Valutare Three.js e Rapier solo in B2/B3, con test di compatibilità e costo reale; B1 non li rende dipendenze obbligatorie.
- Rispettare `prefers-reduced-motion`; la scena deve avere una presentazione statica comprensibile.
- Il prototipo B1/B2 carica Three.js da CDN e richiede una connessione; non effettua altre chiamate di rete e non integra analytics o servizi remoti.
- Nessuna modifica alle pagine pubbliche, alla navigazione, al deploy, a DNS, analytics o contenuti legali.
