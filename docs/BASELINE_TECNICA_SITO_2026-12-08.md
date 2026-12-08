# Baseline tecnica del sito — 8 dicembre 2026

**Repository:** `iFabbro/marco-fabroni-site`  
**Baseline analizzata:** `821dfaf909aceb20bbb4c6a763c168e08039c0ad` (merge PR #41)  
**Ambito:** sola ispezione del repository; nessuna modifica al sito o alla configurazione di produzione.

## 1. Architettura

- Sito statico multipagina, bilingue italiano/inglese. La documentazione del repository identifica GitHub Pages come hosting.
- Stack attuale: HTML, un foglio CSS condiviso e JavaScript vanilla. Non risultano framework applicativi, package manager, `package.json`, bundler o fase di build.
- File centrali: `index.html` (31,6 KB), `en/index.html` (28,2 KB), `styles.css` (37,1 KB), `script.js` (18,3 KB).
- Case study: STMAA, Caronno Pertusella Volley e sito personale, con pagine italiane e inglesi.
- Altre aree: servizi, pubblicazioni/insights, pagine legali, CV e pagine legacy delle offerte.
- Il sito usa Plausible come script esterno; le pagine di case study caricano anche `assets/js/gallery-lightbox.js` (1,7 KB).

## 2. Homepage e pattern riutilizzabili

La homepage italiana contiene header e navigazione responsive, hero, percorsi verso portfolio e servizi, lista progetti, approccio, processo di lavoro, servizi, pubblicazioni, contenuti finanziari, profilo, FAQ e contatti. La versione inglese segue la stessa impostazione.

Pattern già riutilizzabili:
- navigazione desktop/mobile e switch di lingua tramite link tra le due versioni;
- hero con gerarchia tipografica e due card di percorso;
- righe progetto e schede servizio;
- sezioni editoriali e FAQ native `details/summary`;
- gallerie dei case study con dialog/lightbox accessibile tramite JavaScript.

## 3. Stato attuale di motion e interazione

- Non sono presenti animazioni CSS `@keyframes`, trigger JavaScript basati sullo scroll, canvas, WebGL, Three.js o visualizzazioni 3D.
- La homepage usa due livelli ambientali sfocati statici e transizioni/trasformazioni limitate agli hover di link, card e righe progetto.
- Il CSS abilita lo scorrimento fluido; le media query `prefers-reduced-motion` disattivano lo smooth scroll e le transizioni.
- L'interazione JavaScript della homepage è limitata a localizzazione/testi e tracking dei click Plausible. Il lightbox delle gallerie è un modulo separato.
- Le tre capacità richieste dal redesign (hero cinematico, scroll storytelling, visual interattivi) non sono quindi già implementate: dovranno essere progettate e aggiunte.

## 4. Responsive, accessibilità e asset

- Breakpoint CSS rilevati: 900, 850, 760, 650, 600 e 520 px; le regole sono distribuite in più blocchi nel foglio condiviso.
- Sono presenti landmark semantici, skip link, focus visibile, etichette ARIA in punti pertinenti e supporto reduced-motion.
- La presenza di questi accorgimenti non equivale a una verifica WCAG completa. Navigazione da tastiera, screen reader, zoom/reflow e comportamento touch richiedono test browser dedicati.
- Le tre cartelle dei case study contengono 10 screenshot PNG per circa 3,9 MB complessivi. Sono materiale utile per lo storytelling, ma peso, formati e strategie di caricamento andranno valutati prima di introdurre parallax o sequenze visive.
- Non sono presenti video nella homepage; non sono presenti immagini inline o canvas nella homepage.

## 5. CI e vincoli operativi

- Il workflow `.github/workflows/site-checks.yml` esegue un controllo Python sul caricamento e sull'inizializzazione del tracker Plausible in sei pagine.
- Non risultano in questo workflow build, test JavaScript, validazione HTML, controlli automatici di accessibilità o budget prestazionali.
- La CI della PR #41 e il workflow post-merge sul commit baseline risultano entrambi conclusi con successo.
- Restano invariati hosting statico, dominio, analytics, SEO, pagine legali e contatto esclusivamente `mailto:`. Nessun backend, form, checkout o sistema di prenotazione è previsto.

## 6. Osservazioni tecniche rilevanti

1. **Base favorevole a un redesign incrementale:** HTML/CSS/JS vanilla è sufficiente per prototipi e motion 2D; non emerge una necessità tecnica di migrare framework.
2. **CSS condiviso e stratificato:** il foglio contiene regole responsive e override accumulati. Prima dell'implementazione conviene definire un perimetro di stili isolato, evitando una riscrittura indiscriminata.
3. **JavaScript homepage essenziale:** `script.js` contiene una mappa di traduzioni e tracking. Il codice cerca un elemento `#langSwitch`, mentre la navigazione attuale usa un link `.lang-switch` senza quell'ID; il cambio lingua effettivo avviene tramite navigazione tra URL. Non è un blocker per il redesign, ma è un punto da non replicare nei nuovi componenti.
4. **Budget visivo/performance da proteggere:** gli screenshot esistenti pesano circa 3,9 MB. Effetti 3D o librerie esterne non sono giustificati prima di aver definito il risultato visivo e misurato un prototipo leggero.
5. **Verifica runtime non completata in questa fase:** l'ispezione del codice non sostituisce una prova su browser reale. Il sito pubblico non è stato ispezionabile tramite la fonte web disponibile in questa sessione; rendering, menu mobile e prestazioni live restano da verificare nella fase di browser review.

## 7. Conclusione e passaggio alla Fase 2

La struttura esistente può essere mantenuta. La direzione tecnica raccomandata è costruire tre preview autonome in HTML/CSS/JS, isolando gli effetti per proposta e riutilizzando contenuti e asset verificati. Valutare GSAP o Three.js solo se un prototipo dimostra un limite concreto della soluzione nativa, documentando bundle, accessibilità, fallback touch/reduced-motion e costo di manutenzione.

**Esito Fase 1:** baseline del repository documentata. Nessun file di produzione modificato. La ricerca di riferimenti visivi della Fase 2 può iniziare senza vincoli di migrazione tecnologica.
