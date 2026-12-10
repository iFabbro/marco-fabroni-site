# Baseline tecnica — Landing page THE CORE / FROM IDEA TO SYSTEM

**Data:** 10 dicembre 2026  
**Repository:** `iFabbro/marco-fabroni-site`  
**Branch ispezionato:** `feature/landing-page-core-cinematic`  
**Commit ispezionato:** `464fa75f3135e7736cd0621d4f9ba41cd6837d72`  
**Confronto con main:** branch ahead di 2 commit, behind 0; base comune `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a`.  
**Ambito:** sola ricognizione read-only del repository, markup, CSS, JavaScript, workflow e inventario degli asset. Nessun codice applicativo modificato, nessun deploy.

## 1. Esito sintetico

La base attuale è adatta a sviluppare una landing premium senza riscrivere il sito:

- sito statico multipagina, italiano/inglese;
- HTML semantico, un foglio CSS condiviso e JavaScript vanilla;
- nessun framework obbligatorio e nessun build step;
- contenuti, SEO e navigazione già presenti in entrambe le lingue;
- una precedente esperienza Three.js/WebGL è già implementata nella pagina della carriera pallavolistica;
- non risultano modelli 3D riutilizzabili (.glb/.gltf/.obj/.fbx) né asset 3D dedicati alla landing.

**Raccomandazione tecnica:** mantenere l'architettura statica e isolare la nuova scena in una pagina/prototipo dedicato. Preferire un modulo JavaScript separato e un CSS dedicato, evitando di caricare Three.js nella homepage prima dell'ingresso o quando l'utente salta l'introduzione. La tecnologia 3D definitiva resta da scegliere dopo art direction e prova tecnica.

## 2. Struttura e architettura esistente

| Area | Stato verificato |
|---|---|
| Homepage IT | `index.html` |
| Homepage EN | `en/index.html` |
| CSS condiviso | `styles.css` (45.663 caratteri) |
| JavaScript condiviso | `script.js` (34.058 caratteri) |
| Asset condivisi | `assets/` |
| Esperienza 3D esistente | `carriera-pallavolistica/index.html` |
| Dati carriera | `career-route.json`, `italy-natural-earth-10m.json` |
| CI | `.github/workflows/site-checks.yml` |
| Build frontend | Non presente / non necessario |

La homepage carica `styles.css?v=20261209-workflow-fix` e `script.js` con `defer`. Il JavaScript condiviso gestisce contenuti bilingui, workflow simulator dimostrativo, reveal delle sezioni e navigazione attiva. Non importa Three.js e non contiene il renderer 3D della carriera.

La homepage attuale usa `.v2-hero` con testo e due percorsi di navigazione (portfolio tecnico e competenze). Non contiene un canvas o una scena 3D. Nel CSS sono ancora presenti regole `.hero-art`, `.core`, `.core-label` e `.core-caption` appartenenti a una precedente composizione grafica: non costituiscono un componente 3D attivo né una base visiva sufficiente per THE CORE.

## 3. Identità visiva e sistema grafico

Token CSS principali:

- sfondo: `#101416`;
- pannelli: `#171d1f` e `#1d2526`;
- testo: `#eef1eb`;
- testo secondario: `#a0aaa4`;
- accento: `#c7ef76`;
- bordo: `rgba(230,239,229,.13)`;
- stack tipografico dichiarato: Manrope e DM Mono, con Georgia per alcuni accenti editoriali.

Il linguaggio attuale è scuro, tecnico-editoriale, con accento verde lime, bordi sottili, tipografia ampia e micro-label monospaziate. La nuova landing dovrà apparire come un'evoluzione coerente, non come un microsito estraneo.

**Rilievo da verificare/correggere in fase di implementazione:** le homepage dichiarano Manrope e DM Mono nel CSS, ma non caricano esplicitamente i file font né dichiarano `@font-face` o `@import` nel foglio condiviso. La pagina carriera invece include Google Fonts. In assenza di un caricamento esterno non rilevato, la homepage usa i fallback generici. Prima di fissare la direzione tipografica bisogna decidere se uniformare il caricamento dei font e valutarne peso, privacy, cache e fallback.

Il CSS contiene breakpoint multipli (tra cui 900px, 760px, 650px e 520px), regole `prefers-reduced-motion`, transizioni e reveal progressivi. Non è stato eseguito un test browser completo in questa ricognizione.

## 4. Esperienza 3D già presente: pagina carriera

La pagina `carriera-pallavolistica/index.html` contiene un modulo JavaScript inline di circa 20,8 KB e importa:

```js
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";
```

Elementi tecnici verificati:

- Three.js 0.169.0 caricato da jsDelivr;
- WebGLRenderer con antialias, alpha e `powerPreference: "high-performance"`;
- pixel ratio limitato a 1.35;
- camera ortografica, illuminazione, geometrie e shader/materiali custom;
- ResizeObserver per ridimensionare scena e camera;
- supporto a `prefers-reduced-motion`: la scena viene renderizzata una volta senza loop animato;
- animazione continua con requestAnimationFrame quando il movimento è consentito;
- gestione di errori con try/catch e indicatore `data-renderer-error`;
- cleanup del renderer e del ResizeObserver su pagehide.

La scena usa inoltre dati geografici locali e carica tile di elevazione Terrarium da AWS S3 con fetch concorrenti. Questi servizi e dati sono specifici della mappa e non sono necessari per THE CORE.

**Limiti osservati nel codice:** non è presente una gestione esplicita di `webglcontextlost`; il loop requestAnimationFrame non è sospeso su `visibilitychange`; il cleanup viene eseguito su `pagehide`. La pagina è un precedente utile per le tecniche, non un componente da copiare senza revisione. Il nuovo prototipo dovrà avere lifecycle, fallback e gestione delle risorse progettati in modo esplicito.

## 5. Inventario degli asset

Inventario ottenuto dalla Git tree ricorsiva del commit ispezionato.

| Asset | Dimensione | Possibile utilità |
|---|---:|---|
| `assets/images/favicon.svg` | 524 B | Identità esistente |
| `assets/images/social-preview.png` | 7.335 B | Preview social |
| `assets/images/social-preview.svg` | 1.585 B | Sorgente vettoriale preview |
| `assets/images/projects/personal-website/homepage-desktop.png` | 244.181 B | Riferimento UI attuale |
| `assets/images/projects/personal-website/projects-desktop.png` | 136.495 B | Riferimento UI attuale |
| `assets/images/projects/personal-website/services-desktop.png` | 235.149 B | Riferimento UI attuale |
| `assets/images/projects/caronno-volley/lamp-intro.png` | 1.166.961 B | Case study ingresso interattivo |
| `assets/images/projects/caronno-volley/homepage-desktop.png` | 804.126 B | Case study |
| `assets/images/projects/caronno-volley/teams-desktop.png` | 377.388 B | Case study |
| `assets/images/projects/stmaa/overview.png` | 217.026 B | Case study |
| `assets/images/projects/stmaa/system.png` | 299.477 B | Case study |
| `assets/images/projects/stmaa/portfolio.png` | 171.687 B | Case study |
| `assets/images/projects/stmaa/orders-executions.png` | 237.476 B | Case study |
| `assets/CV-Marco-Fabroni.pdf` | 73.466 B | Documento CV |

Altri asset dati:

- `carriera-pallavolistica/career-route.json`: 19.967 B;
- `carriera-pallavolistica/italy-natural-earth-10m.json`: 111.465 B;
- `assets/js/gallery-lightbox.js`: 2.617 B.

Non risultano file di modelli 3D dedicati, texture PBR, HDRI, environment map, font locali o file sorgente Blender nel sottoalbero `assets/`. La scena THE CORE dovrà quindi essere creata da zero con geometrie/shader procedurali o con asset originali da progettare; non c'è un modello pronto da riutilizzare.

## 6. SEO, lingua e integrazione

Le homepage IT/EN hanno già:

- title e meta description;
- canonical distinti;
- hreflang IT/EN e x-default;
- Open Graph e Twitter Card;
- dati strutturati Person;
- link alla versione linguistica alternativa;
- contenuti semantici nel DOM.

Il nuovo ingresso dovrà mantenere questi elementi coerenti con la lingua. La scena 3D non deve contenere informazioni professionali essenziali che esistono solo nel canvas. Il percorso diretto alla homepage e ai contenuti deve restare accessibile anche senza WebGL.

La homepage italiana e quella inglese hanno markup separato. Non è opportuno presumere che basti tradurre un singolo componente: copy, navigazione, skip action, metadata e destinazioni devono essere verificate in entrambe le versioni.

## 7. CI e controlli

Il workflow `.github/workflows/site-checks.yml` si attiva su pull request verso `main` e push a `main`. È un workflow di controlli statici, non un deploy.

Tra le verifiche presenti:

- installazione e inizializzazione Plausible su pagine specifiche;
- destinazioni delle vecchie route delle offerte;
- presenza/versione degli asset e markup del workflow simulator;
- title, description, canonical e singolo H1 per un elenco di pagine;
- 404, sitemap, URL LinkedIn.

Non sostituisce test visivi cross-browser, test di accessibilità, misure prestazionali o verifiche manuali del comportamento WebGL. Ogni modifica alle homepage dovrà mantenere compatibili le asserzioni CI oppure aggiornarle in modo mirato e motivato.

## 8. Hosting e prestazioni: limiti della ricognizione

Il README documenta GitHub Pages, ma la configurazione effettiva di GitHub Pages, DNS, certificato HTTPS e sorgente di pubblicazione non è stata verificata tramite le impostazioni del repository. Il workflow esaminato non pubblica il sito.

Non sono stati acquisiti nuovi dati Lighthouse o Core Web Vitals in questa sessione. Non sono disponibili misure di frame rate, tempo al primo contenuto, peso della scena o comportamento su dispositivi mobili reali. Questi valori devono essere misurati prima e durante il prototipo; non vanno stimati o dichiarati come risultati.

## 9. Decisioni tecniche preliminari

1. Conservare HTML/CSS/JavaScript vanilla e la struttura multipagina.
2. Non caricare Three.js globalmente nella homepage né introdurre un framework per la sola landing.
3. Isolare renderer, shader e asset in file dedicati, caricati solo quando necessari.
4. Renderizzare prima contenuto semantico e CTA; inizializzare il 3D progressivamente.
5. Prevedere fallback statico, skip immediato, reduced motion e navigazione senza WebGL.
6. Progettare mobile come composizione dedicata, con limiti di pixel ratio, geometrie, texture e aggiornamento GPU.
7. Definire l'oggetto THE CORE solo dopo aver approvato forma, materiali, luce, palette e storyboard.
8. Non riutilizzare il renderer della mappa carriera come base architetturale senza separare e riprogettare lifecycle e gestione errori.
9. Nessuna modifica a hosting, DNS, analytics, pagine legali, contatti o produzione.

## 10. Stato della ricognizione

| Attività | Esito |
|---|---|
| Branch e commit di riferimento | VERIFICATI |
| Architettura HTML/CSS/JS | VERIFICATA |
| Homepage IT/EN e SEO | ISPEZIONATE |
| CSS, breakpoint e reduced motion | ISPEZIONATI |
| JavaScript condiviso | ISPEZIONATO |
| Esperienza Three.js esistente | ISPEZIONATA |
| Inventario asset e dimensioni | COMPLETATO |
| Workflow CI | ISPEZIONATO |
| Configurazione effettiva hosting/DNS | NON VERIFICATA |
| Baseline Lighthouse / Core Web Vitals | NON MISURATA |
| Test browser/accessibilità completo | NON ESEGUITO |

**Conclusione:** la ricognizione del repository e degli asset è completata. Il gate Fase 0 è soddisfatto per iniziare la direzione artistica, con hosting e performance live esplicitamente ancora da verificare. Il prossimo lavoro è esclusivamente art direction e storyboard di THE CORE + FROM IDEA TO SYSTEM: nessun codice della landing va scritto prima dell'approvazione visiva.
