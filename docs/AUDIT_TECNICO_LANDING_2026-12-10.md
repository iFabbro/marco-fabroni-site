# Ricognizione tecnica — landing THE CORE / FROM IDEA TO SYSTEM

**Data:** 10 dicembre 2026  
**Repository:** `iFabbro/marco-fabroni-site`  
**Branch ispezionato:** `feature/landing-page-core-cinematic`  
**Commit ispezionato:** `464fa75f3135e7736cd0621d4f9ba41cd6837d72`  
**Base di confronto:** `main` — `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a`  
**Modalità:** sola lettura; nessun file applicativo modificato.

## 1. Stato Git verificato

- Il branch esiste ed è aggiornato rispetto a `main`.
- Il confronto GitHub restituisce `ahead_by: 2`, `behind_by: 0`.
- I due commit aggiungono la roadmap e aggiornano il README.
- I soli file diversi da `main` sono:
  - `README.md`
  - `docs/ROADMAP_LANDING_PAGE_CORE_CINEMATIC.md`
- Nessun codice della landing è stato implementato.
- `main` non è stato modificato; nessuna PR o pubblicazione è stata eseguita.

## 2. Architettura attuale

### Sito principale

- Sito statico multipagina, senza framework frontend obbligatorio e senza build step.
- HTML semantico, CSS condiviso in `styles.css` e JavaScript vanilla in `script.js`.
- Homepage italiana: `index.html`; homepage inglese: `en/index.html`.
- Le due homepage caricano lo stesso CSS e lo stesso script, con percorsi relativi diversi.
- Le homepage mantengono markup, copy e metadati distinti per lingua.
- `script.js` contiene logiche di traduzione, workflow simulator, progressive reveal e navigazione attiva; non importa Three.js e non contiene un renderer 3D.
- Dimensioni rilevate: `styles.css` circa 45,7 KB; `script.js` circa 34,1 KB; homepage IT circa 33,2 KB; homepage EN circa 30,8 KB.

### Hero attuale

L'hero è una sezione HTML/CSS a due colonne:
- headline e descrizione del posizionamento;
- metadati di localizzazione/lingua;
- due percorsi d'ingresso verso portfolio tecnico e aree di competenza.

Non contiene canvas, WebGL, modelli 3D o immagini decorative. Il suo contenuto testuale è già nel DOM e costituisce un buon punto di partenza per un'esperienza progressivamente arricchita.

### Stile e identità visiva

La palette effettiva definita in `styles.css` è:
- background `#101416`;
- pannelli `#171d1f` e `#1d2526`;
- testo `#eef1eb`;
- testo secondario `#a0aaa4`;
- accento `#c7ef76`;
- linee con bianco/verde a bassa opacità.

Le famiglie dichiarate sono Manrope, DM Mono e Georgia per gli accenti editoriali. **Rilievo:** nelle homepage IT/EN non risultano link a Google Fonts, `@import` o `@font-face` nel CSS. La dichiarazione delle famiglie non garantisce quindi che Manrope e DM Mono siano effettivamente caricate: il browser può usare i fallback. La pagina carriera, invece, include esplicitamente Manrope e DM Mono da Google Fonts.

Il CSS contiene regole `prefers-reduced-motion` per parti del sito e del workflow simulator. Il supporto va verificato anche per ogni nuova animazione della landing, non dato per acquisito.

## 3. Esperienze e asset riutilizzabili

### Three.js già presente

La pagina `carriera-pallavolistica/index.html` contiene un renderer Three.js autonomo:
- import ES module da jsDelivr, versione fissata a Three.js `0.169.0`;
- scena e geometrie costruite via codice;
- materiali MeshStandard e shader GLSL personalizzato;
- renderer WebGL con pixel ratio limitato a `1.35`;
- `ResizeObserver` per il ridimensionamento;
- percorso e dati caricati da JSON locali;
- gestione di `prefers-reduced-motion`, che evita il loop animato e renderizza una scena statica.

Il codice 3D è incorporato nella pagina carriera, non è un modulo condiviso o una libreria interna riutilizzabile. Il fallback in caso di errore imposta un attributo diagnostico e scrive in console; non costituisce da solo un fallback visivo completo. Il modulo contiene inoltre il caricamento concorrente di tile altimetriche Terrarium da AWS S3: questa dipendenza remota appartiene alla mappa e non va trasferita nel nuovo progetto.

**Conclusione:** esiste esperienza concreta con Three.js/WebGL e shader, ma il renderer della carriera non va copiato integralmente: mappa, dati, geometria e animazione sono specifici di quel progetto.

### Caronno Volley

Nel repository del sito personale è presente:
- `assets/images/projects/caronno-volley/lamp-intro.png` (circa 1,17 MB);
- screenshot della homepage e della pagina squadre.

La sorgente SVG/JavaScript dell'interazione lampada-cordicella non è presente in questo repository: qui è disponibile la documentazione visiva del case study, non un componente riutilizzabile direttamente.

### Inventario degli asset visivi

- Favicon SVG: circa 524 byte.
- Social preview PNG: circa 7,3 KB; variante SVG: circa 1,6 KB.
- Caronno Volley: screenshot homepage (circa 804 KB), lamp intro (circa 1,17 MB), squadre (circa 377 KB).
- Sito personale: tre screenshot (circa 136–244 KB ciascuno).
- STMAA: quattro screenshot (circa 171–299 KB ciascuno).
- Non risultano nel percorso `assets` modelli 3D, texture, environment map, HDRI o font locali.
- Inventario dimensionale verificato sulla Git tree del commit: favicon SVG 524 B; social preview PNG 7.335 B e SVG 1.585 B; screenshot personal website 136–244 KB; screenshot Caronno 377–804 KB; immagine lamp intro Caronno 1.166.961 B; screenshot STMAA 171–299 KB; CV PDF 73.466 B.
- Dati carriera: `career-route.json` 19.967 B e `italy-natural-earth-10m.json` 111.465 B.
- In `assets/js` è presente soltanto `gallery-lightbox.js` (2.617 B); il renderer Three.js della carriera è inline.

## 4. CI, SEO e vincoli d'integrazione

Il workflow `.github/workflows/site-checks.yml`:
- parte su pull request verso `main` e push a `main`;
- verifica Plausible sulle pagine previste;
- controlla le destinazioni delle vecchie route offerte;
- controlla elementi del workflow simulator;
- verifica pagina 404, metadati, canonical, H1, LinkedIn e sitemap.

Non è un test browser, visual regression, audit automatico completo di accessibilità o test prestazionale. La CI da sola non può certificare l'esperienza WebGL.

Le homepage hanno già canonical, hreflang IT/EN, Open Graph, Twitter card e dati strutturati Person. L'integrazione dovrà preservare questi elementi e il contenuto testuale indicizzabile. Non è stata verificata in questa ricognizione la configurazione live di GitHub Pages/DNS/HTTPS; resta valida la limitazione documentata nella baseline tecnica del 10 dicembre.

## 5. Valutazione e raccomandazioni

### Decisione architetturale consigliata

Non creare una schermata-splash separata che obblighi il visitatore ad attendere o che nasconda la homepage. Realizzare THE CORE come **hero d'ingresso progressivamente arricchito all'interno della homepage esistente**:
- il titolo, il posizionamento e i link restano immediatamente disponibili nel DOM;
- il rendering 3D è un enhancement, non un prerequisito;
- il visitatore può saltare la sequenza o proseguire senza attesa;
- il contenuto principale e i percorsi tecnici restano accessibili anche senza WebGL.

Questa scelta mantiene la homepage canonica, riduce il rischio SEO e limita l'impatto sull'architettura statica.

### Direzione visiva da portare in art direction

- Un nucleo architettonico originale, composto da pochi elementi geometrici progettati (gusci, piani, anelli o moduli di precisione), non una sfera generica o una scena stock.
- Materiali grafite/satinati e vetro controllato; luce interna usata come segnale narrativo, non come glow permanente.
- Palette esistente come base; l'accento lime va usato in modo selettivo e non deve dominare l'intera scena.
- La sequenza FROM IDEA TO SYSTEM può mostrare elementi inizialmente non allineati che convergono in una struttura leggibile e ordinata.
- Tipografia editoriale forte e pochi messaggi: identità, metodo, accesso al portfolio.
- Movimento limitato, intenzionale e sincronizzato; nessuna navigazione ludica, avatar o mondo esplorabile.

### Scelte tecniche da validare con un prototipo

- WebGL/Three.js è la prima ipotesi ragionevole perché il repository contiene già un'esperienza funzionante con Three.js 0.169.0; non è ancora una decisione definitiva.
- Prima di aggiungere librerie, confrontare un prototipo Three.js con una soluzione CSS/SVG/Canvas più leggera.
- Evitare dipendenze runtime non necessarie; se si mantiene Three.js, fissare la versione e prevedere fallback quando il modulo CDN o WebGL non sono disponibili.
- Non introdurre GSAP automaticamente: usarlo soltanto se la timeline richiesta non è gestibile in modo più semplice e mantenibile.
- Stabilire budget di geometrie, texture, pixel ratio, draw calls, tempo di caricamento e frame rate prima dell'integrazione.
- Testare su desktop e mobile reali. Il computer di sviluppo noto (iMac Late 2015, 8 GB RAM) va incluso nel test di compatibilità, senza assumere che la sua GPU garantisca prestazioni adeguate.
- Caricare prima contenuto e layout; inizializzare la scena solo quando utile. Fermare o ridurre il rendering quando la scena è inattiva o fuori viewport.
- Prevedere fallback statico visivamente curato, tastiera, touch, focus, `prefers-reduced-motion` e gestione di errori/perdita del contesto WebGL.

## 6. Rischi e questioni aperte

1. **Font:** Manrope e DM Mono sono dichiarate ma non caricate sulle homepage; decidere se caricarle o definire una strategia locale prima della direzione tipografica finale.
2. **Asset 3D:** non esistono modelli o texture riutilizzabili; il nucleo va progettato e creato appositamente.
3. **Prestazioni:** il renderer carriera dimostra fattibilità, ma non prova che una scena più complessa sia sostenibile su mobile o sul computer di sviluppo.
4. **Fallback:** il comportamento di errore della pagina carriera non va assunto come modello sufficiente per la landing.
5. **SEO:** evitare un gate intermedio che ritardi o nasconda headline, contenuti e link principali.
6. **Hosting:** la configurazione effettiva di pubblicazione e DNS non è stata verificata in questa attività.

## 7. Esito della ricognizione

- [x] Branch e differenza da main verificati.
- [x] Architettura IT/EN, HTML, CSS e JavaScript ispezionata.
- [x] Hero e design tokens identificati.
- [x] Asset disponibili inventariati.
- [x] Esperienza Three.js della pagina carriera ispezionata.
- [x] Case study Caronno e disponibilità del solo screenshot lampada nel repository verificati.
- [x] Workflow CI e metadati SEO esaminati.
- [x] Raccomandazione d'integrazione formulata.
- [x] Inventario file e dimensioni degli asset verificato.
- [x] Lifecycle Three.js e dipendenze runtime esterne controllati (Three.js via jsDelivr; tile altimetriche via AWS S3; ResizeObserver; reduced motion; cleanup pagehide).
- [ ] Art direction e storyboard da approvare.
- [ ] Prototipo isolato non ancora avviato.

**Conclusione:** la base attuale è adatta a un'esperienza 3D premium senza riscrivere il sito. Il lavoro distintivo sarà la direzione artistica e la qualità del nucleo, non l'aggiunta indiscriminata di librerie. Nessun codice applicativo è stato modificato durante la ricognizione.
