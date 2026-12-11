# Matrice decisionale generale dei branch

**Repository:** `iFabbro/marco-fabroni-site`  
**Data snapshot:** 2026-12-11  
**Baseline main:** `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a`  
**Branch censiti:** 131

## Scopo e semantica delle decisioni

Questa matrice separa tre decisioni che non devono essere confuse:

- **MANTENERE:** riferimento attivo, baseline o materiale che deve restare facilmente reperibile.
- **ARCHIVIARE:** classificazione storica/logica. Il branch resta presente su GitHub e non viene cancellato. In questa fase non implica tag, spostamenti, rename o altre operazioni Git.
- **CANDIDATO ELIMINAZIONE:** duplicato senza contenuto esclusivo individuato nell'inventario. È soltanto una proposta: la cancellazione effettiva richiede un'autorizzazione esplicita separata e un preflight aggiornato.

**INTEGRARE:** nessun branch è classificato come pronto per integrazione automatica in main. I contenuti riutilizzabili vanno portati con PR mirate, dopo verifica e aggiornamento.

## Riepilogo

| Categoria | Quantità |
|---|---:|
| Mantenere | 8 |
| Archiviare (senza cancellare) | 121 |
| Candidati eliminazione (non autorizzati) | 2 |
| Integrare direttamente | 0 |
| **Totale** | **131** |

## Eccezione Portfolio Aegis

`portfolio/portfolio-aegis-case-study` passa da ARCHIVIARE a **MANTENERE**.

Motivo: contiene pagine dedicate in italiano e inglese non presenti in main. Non è pronto per il merge: le descrizioni devono essere riallineate allo stato effettivo del progetto, in particolare all'onboarding manuale e al catalogo ETF, evitando riferimenti a flussi di importazione superati. Il branch va preservato come sorgente del futuro case study.

## Branch candidati all'eliminazione

1. `feature/landing-page-core-cinematic` — SHA `ff0ea9947b92f1572a241735597f60029eaf7d75`, duplicato del checkpoint storico `checkpoint/the-core-opening-v1-approved-2026-12-11`.
2. `phase-4/image-optimization` — SHA `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a`, identico a main.

Questi due branch **non sono stati eliminati**. La loro classificazione non costituisce autorizzazione operativa.

## PR aperte: gestione separata dai branch

Le PR non vengono chiuse automaticamente quando il branch viene classificato come archivio. La decisione sullo stato delle PR è indipendente.

| PR | Branch head | Base | Decisione |
|---:|---|---|---|
| #56 | `prototype/volleyball-italy-motion` | `main` | Lasciare aperta per verifica funzionale/visiva; non integrare senza review aggiornata. |
| #57 | `docs/volleyball-roadmap-b1-b5` | `prototype/volleyball-integration` | Lasciare aperta in sospeso; catena storica da valutare separatamente. |
| #58 | `design/volleyball-art-direction-b1` | `docs/volleyball-roadmap-b1-b5` | Lasciare aperta in sospeso. |
| #60 | `prototype/volleyball-b2-model` | `design/volleyball-art-direction-b1` | Lasciare aperta in sospeso. |
| #62 | `prototype/volleyball-b3-physics-review` | `prototype/volleyball-b2-model` | Lasciare aperta in sospeso. |
| #63 | `prototype/volleyball-light-study` | `prototype/volleyball-b2-model` | Lasciare aperta in sospeso. |
| #65 | `prototype/italy-map-visual-refinement` | `prototype/volleyball-b2-model` | Lasciare aperta in sospeso. |
| #70 | `fix/career-categories-city-arrival-beat` | `prototype/volleyball-light-study` | Lasciare aperta in sospeso; conflitto segnalato. |
| #73 | `layout/career-intro-70-30` | `prototype/volleyball-light-study` | Lasciare aperta in sospeso. |
| #76 | `design/career-map-graphite-surface` | `layout/career-intro-70-30` | Lasciare aperta in sospeso. |
| #77 | `design/career-map-muted-colors` | `design/career-map-graphite-surface` | Lasciare aperta in sospeso; conflitto segnalato. |
| #79 | `design/career-city-arrival-signal` | `design/career-map-graphite-surface` | Lasciare aperta in sospeso. |

Nessuna PR è stata chiusa, ri-targettata o modificata nell'ambito di questo aggiornamento. Prima di chiudere una PR va verificato se il suo contenuto è già confluito in main o se conserva modifiche uniche.

## Matrice completa dei 131 branch

| Branch | SHA corrente | Decisione | Motivazione |
|---|---|---|---|
| `a11y/wcag-contrast-accessible-names` | `3261c7f45e20efab3241203e483de142fb135cf6` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `a11y/wcag-language-of-parts` | `d55817ebfd6321ba5cd822c25b3387b6ce749d4d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `case-study/ifabbrodev-technical-detail` | `c2dcbd8a80890c84c016c3f4ebe3167ce107623c` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `case-study/volleyball-career-experience` | `a061f723cfb342fc46a28732303f84c480eb756b` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-approved-2026-12-11` | `9cda1d3c256576f598d14f437149f5b23bce7eb1` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-camera-ingress-approved-2026-12-11` | `826ca2602b294742c6e9e8e3f8d2913a7faa81c2` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-critical-instability-approved-2026-12-11` | `5efce6e3202f7fadc3f06365cdfa1ec2cd4e9acb` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-cube-assembly-2026-12-10` | `ec937e2ee9818e226a02fb8d1b8e23b70d87731c` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-four-corner-tension-approved-2026-12-11` | `826ca2602b294742c6e9e8e3f8d2913a7faa81c2` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-neutral-transition-approved-2026-12-11` | `2b32adfc0ae82272eb408ab7cc0df57b119d8802` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `checkpoint/the-core-opening-faces-only-approved-2026-12-11` | `5c4176f5eb21031c1add35232676ce3aee812b05` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-opening-locks-first-approved-2026-12-11` | `b56383413fd37713058eedef68bfba8eea898229` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-opening-no-edge-rods-approved-2026-12-11` | `2df4608d9ee868c576922194e45d493327f588f0` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-opening-v1-approved-2026-12-11` | `ff0ea9947b92f1572a241735597f60029eaf7d75` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `checkpoint/the-core-study-06-floating-idle-approved-2026-12-11` | `27c0ea2fd5e7b483fd70964f46be4290121583cf` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `chore/portfolio-only-mode` | `af7a1f0a511e959b593ac25c9785e30a34b02cfe` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `content/competence-areas-hide-gumroad-2026-12-10` | `02d54766b2e13b6e139feadd19dab490587cc536` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `content/replace-cv-2026` | `f21f771d42b7b8c424132f9eceff9ae6559043cc` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `copy-intros-v2-5` | `c7dc3a38011899fd2f8b1be19e5cea07cf32f852` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `cv/italian-html-with-optional-pdf` | `0e5d599ced9324c62d22ff441f7ff33de5ddafe8` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `design/career-city-arrival-signal` | `e3c02423d997c0c6ebd0010ad9aa17b0430a1be5` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `design/career-map-final-polish` | `0f8da78e774e07bd7125eed497f215d2da7b40ac` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `design/career-map-graphite-surface` | `c5994b8b40e068da1abe9a0ed376819170b405b0` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `design/career-map-italian-natural-terrain` | `326dbdda5ea5dd074231db5c462ee28bdb1e4296` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `design/career-map-muted-colors` | `2bcfce690d7ba0bb0d23c4d06ae62ef480c03d50` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `design/volleyball-art-direction-b1` | `52d019091529569e269b2c9a36654ecc3a363e2d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/live-site-optimization-roadmap` | `880eca325625c92db5a432d318de42ee4a9c9860` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/phase-1-baseline-2026-12-10` | `912e0d5229420bb6abade0d03754807c8d32820f` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/phase1-technical-baseline` | `ccce58c0ca4caf3cfe4b47ff70fdad8fc7394299` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/portfolio-roadmap-checkpoint-2026-12-10` | `35f98bea0a9c1683d5a8c4647241f65ae33f6dd2` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/post-launch-roadmap` | `5b356f4a2619cf160661df893ec81ef43ca95b52` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/record-accessibility-responsive-checks` | `6208353d52785dbcd7903210820512c7bd953757` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/roadmap-post-pr20` | `f90be32bc103c7d219c8e0156b6251572648b5ce` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/the-core-branch-inventory-2026-12-11` | `be755770f6bd7e5e356f657fa6ad7e3a5c022c00` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `docs/unified-refactoring-roadmap` | `4daf3d1222c31ff25797dd60c21043645b072591` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/update-post-pr44-checkpoint` | `e7cffc3fa69a163c52c4b5a7c9f7cca333ef6922` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/visual-redesign-checkpoint` | `626d925cadfec7e93f3e9ddef69a5de0cba91fac` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/volleyball-career-roadmap` | `3d5f8234a25e1e10732a225a5db359fa99b2db3b` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/volleyball-roadmap-b1-b5` | `3e4d64a367927e6e75249f744bc9660ebf35d707` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `docs/web-motion-redesign-workflow` | `8d6badb45480e74fb79151d66e1b2d9853616f08` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `editorial/first-person-it-en` | `d85c983bb0312e54281df4880f941b17487e2481` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `enhance/gallery-lightbox-interaction` | `a1a6391a6fee0cf6effb0183b729f68c4dc2832a` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/case-study-gallery-lightbox` | `05c385851adc26d944f832f8cd3a70e4bc6501fd` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/gumroad-publications-collection` | `8744844b2e972e3ce017d7b7d2f33b2472d1b22a` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/phase-1-positioning-homepage` | `7b80a14345fd26343f6ed8e9677e0eae921ff7c3` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/phase-2-projects-publications` | `d1a628ed4bb52833456c99b21c393acb0cab9984` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/phase-3-method-contact` | `049b094c9a4f3320590c353a13ffc1d7dccc5f4d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/phase-4-workflow-simulator` | `b62c3a0dd53af461eb914c22755c8d1ea814d306` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/plausible-analytics` | `14192ac61fe9f8c8bcecbb88d81e0c588f5c104a` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/publications-catalogue-bilingual` | `a6aca68662745e71a7b81bae45d309586a2bb89b` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feat/services-structure` | `91270c20a19a371fae5efb6a00779017576e9dd2` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/career-city-arrival-label` | `7cae0e0b2b6f5c1f27d129498555ba59556b71b7` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/finance-investing-profile` | `24c8fcada2c2db15d16b7e46b60dcb1a8a488aba` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/landing-page-core-cinematic` | `ff0ea9947b92f1572a241735597f60029eaf7d75` | CANDIDATO ELIMINAZIONE | Candidato a eliminazione: duplicato esatto del checkpoint storico opening-v1 (ff0ea99). Richiede autorizzazione separata. |
| `feature/pr-33-positioning-information-architecture` | `c29cee8491969388e4345b7cb4eec8f53cb60a15` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/pr-34-homepage-navigation` | `32f0dba628feb1db8af012ce4a3988a7651de94e` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/pr-35-engineering-portfolio` | `8eac40a479e64190d9f3089d46ddc2db36b24ed5` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/pr-36-services-consulting` | `c956cd1db064eadc7286d5070b4c80c05b051338` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/pr-37-technical-authority` | `f761b23bf1f7ca2346c0161ec809825d0cbc9946` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/pr-38-credibility-seo-conversion` | `e64635fe3d87b2668e5b2a9a4d4fa8f927330ff3` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/stmaa-flagship-case-study` | `2a44ec54db96ec342d70b0ae15a6b9cc8e2c8390` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-mechanical-opening-v2` | `30fcf276b1b29942c851f422bc3f270e2204236d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-opening-v1-edge-light` | `c23a83aa838ee9479b2bfb840d587cfc286e435e` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-opening-v1-expansion-speed` | `5bb75b552e7d267b6c5ce6a5730a6ef87bfbae5b` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-opening-v1-no-edge-rods` | `358143480a339b0c44d2a8d40261d3792220d75c` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-opening-v1-seam-light` | `de0bf62bae4cfd9d7fd65204382162c03a968ecc` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-06-hover-rotation` | `360ee5dc27dea3509c9fc73bcb5b2acda38f4e12` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-06-idle-no-hover` | `170b2245ce659f54be18189d169a0232d7f99467` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-06-rotation-speed` | `9046b29e4227dd6b698e70279f06017437b3c27a` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-07-critical-instability` | `4ad8c3b73a39889327f23729786b3a85a2d0380f` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-07-extreme-face-tension` | `cb67e103766cc959bafcf6b0d52f11c03a731fc0` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-07-faster-hinge-motion` | `cc4f0dd154fab80cefb6956a0a69d455f59be044` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-07-mechanical-tension` | `18fa5da732d6a150125538b15d7ed83fe0a021a4` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-07-visible-hinge-tension` | `712e97e80bd1777fba730fdef4dffd8b9deea61f` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-08-four-corner-tension` | `f0cedf18087bd1a7379d95ff662a3677d79ebcb0` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-09-camera-ingress` | `105f4c869668a284c749516434b15c24cd9614ef` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-09-neutral-transition` | `c4495359884736787b018b18cfb463abe45e6dd6` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/the-core-study-10-core-luminosity` | `8a1110333ab8be6c56ecfb6c2c922eff34617aec` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/visual-redesign` | `cde18829ef871dfcfe995d7e25a50445fdd5ddea` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `feature/workflow-simulator-preview` | `7908fca09ce6cb75c890d8c5c2eea3cda427d32d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/career-categories-city-arrival-accent` | `cba6360e83f4c2f8327b81221402945d0a0c4ab3` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/career-categories-city-arrival-beat` | `077344cab9880197d1f7b6e7d75cd85fb0a69973` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/career-stop-arc-length-sync` | `738ae24852cb9242306672ecebb63187f8a6a64a` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/gallery-lightbox-image-render` | `affae2d6a0a456c0ee100622951c697a2a9755c4` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/hosting-contact-form` | `344916c84823b20c92fcdab47cede238e4803e7b` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/legacy-offer-redirect-targets` | `c65a96f5b22a526a0941b36298e9619ce4446875` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/mobile-career-map-first` | `f44a6a4fb51e0843c12c311b3c9933a8aa1946a2` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/phase-5-1-accessibility-lightbox` | `232500681186833499a753bc6d5b4ea7a479ad6e` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/plausible-new-domain-tracker` | `fcc83a5530a87d79413cc01a65a3f6cfce5b2efc` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/post-launch-integrity` | `e5d3ffa2e6ea254b19b30f1b551505eebf2d6a79` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/responsive-navigation-accessibility` | `7cbb1cfc39e348dde878321807a00dcb16093f0f` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/seo-custom-domain` | `7e6ac2c6c8699f15ec23b97d151ef0bcbde72f72` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `fix/workflow-simulator-css-cache` | `b7b2adb8a13f6f9bec4c688619ec4dda941043ab` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `integration/volleyball-career-section` | `4d9b88dca394573894110a386ad6000145d93f4e` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `layout/career-intro-70-30` | `db159265fb7d00ad438cb743b769b411a77cceda` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `layout/career-intro-map-40-60` | `5e09b19cd6ae3eb99feb865608001d34b33230a3` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `main` | `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `phase-2/professional-positioning` | `d2758ae427b83c21cbd243cdfee590bbee28ee53` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `phase-3/case-study-evidence-and-images` | `cc63de53a5c496e6805424cdeaa9020eb7463dcf` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `phase-4/404-and-ci-foundation` | `c79bf382fd4c4d7280ac641e30e8b566ad889e50` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `phase-4/404-and-seo-ci` | `5e3bc54fd0d943249b0858508cb37f70190046c1` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `phase-4/image-optimization` | `24a3647a8d246578d7a5c382bc7e1ec23ba8e99a` | CANDIDATO ELIMINAZIONE | Candidato a eliminazione: SHA identico a main; nessun contenuto esclusivo. Richiede autorizzazione separata. |
| `portfolio/caronno-volley-case-study` | `7106b536657e4f3cae83331ff7e6222270b933cf` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `portfolio/personal-site-case-study` | `cc39eb02ced58526137828c914dcb7d5c086ad38` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `portfolio/portfolio-aegis-case-study` | `03e6327cf0a542472c5c413bdbde50bb3d58a7ce` | MANTENERE | Conservare: case study italiano/inglese non presente in main; da aggiornare prima di un'eventuale integrazione. |
| `portfolio/stmaa-case-study-screenshots` | `7d81553b40459e353286945b1ecc44dbe74280a4` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `portfolio/stmaa-case-study-v2` | `60a18649d19bc16dffa3e8d984032367d33fffef` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/italy-map-visual-refinement` | `5c3b0ee25aa5afa4f90840f0734fed759d7ba428` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-b1-visual-study` | `4f04ea1ac7b6be6b4c1ca4d5f0ef6738c32cd8fa` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-b2-model` | `ca765fafbf7e8e63a64e613aea59150f8af5d1ba` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-b3-physics` | `ac26d9bd89c02f16edbed61313720f9a12bf50a6` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-b3-physics-review` | `c2283f9220c06c27685945f68c9eb7a6945d4d90` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-flat-italy-light-flow` | `0d1cfc9f4b6f145d343e084cc97891877b654d95` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-integration` | `d353e4902a744e02802ecd3f13d48ee7e96400dc` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-italy-motion` | `ae97f5b95618e04dd3b30417e496e097812487e3` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `prototype/volleyball-laminar-city-flow` | `b167015b8cd4e2576ed5e2e0b13403b24e54b46a` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `prototype/volleyball-light-study` | `277135a2aaba240d75cc851bc7e1443e3b193db7` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `reconcile/pr14-mainline` | `e51291678cfcad7356902d8390d83da30e9cecbf` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `release/v2-final-verification` | `56d303bdc35adc8248e7eee6e84a3358033cce9d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `seo/favicon` | `fc28f2a8b740a6709ee7930d5318f5334b62bdc4` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `seo/google-site-verification` | `268124b06b5ba81750b17c8246cbfe51d1be2131` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `seo/sitemap-canonical-indexation` | `8c121d9f9d1a67d973b39dabbd418207d0b40d73` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `site-v2-6-commercial-seo-case-study` | `2f0900b79fc270879593dd042ab84186de67f243` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `site-v2-7-faq-contact-ux` | `03e528c56e58273e1d373e4263d5de16614c1c4d` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `site-v2-8-english-localized-urls` | `3bff710efa1d7fac119c34d8e38ed0c4ef8cc087` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `study/the-core-five-cube-comparison` | `05c8624f27954938989c3de389d7bd7423a3c3ba` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `study/the-core-soft-computational-geometry` | `c098a9815d0f3abf3b752e94c7e809a35c550a09` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `study/the-core-soft-voronoi` | `782850692c45694ec2dee3189f91016290d4a477` | MANTENERE | Riferimento attivo, baseline o materiale di studio/prototipo da preservare. |
| `style/career-map-site-integration` | `d55073481609d47d54baf81e54e7cedf3ea50001` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `ui/career-promotion-gold-medal` | `12f6623f4d6ed99158110a41f435c674fae5496f` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |
| `v2-development` | `9903caf4dc9eac54ee9445f6c3e22ca9c28c1f2e` | ARCHIVIARE | Archiviare logicamente: conservare il branch come storico, senza cancellarlo. Eventuale rimozione richiede verifica/approvazione separata. |

## Procedura operativa futura

1. **Archiviazione logica:** nessuna operazione Git necessaria; il branch rimane disponibile e viene trattato come storico.
2. **Conservazione speciale:** mantenere intatti baseline THE CORE, studi THE CORE, prototipo pallavolistico e case study Portfolio Aegis.
3. **Eliminazione effettiva:** eseguire soltanto dopo autorizzazione esplicita, controllo SHA aggiornati, controllo PR aperte e verifica finale che main e checkpoint ufficiale non cambino.
4. **PR:** decidere separatamente se mantenerle, chiuderle o aggiornare la base. Non dedurre la chiusura della PR dall'archiviazione del branch.
5. **Integrazione:** recuperare singole modifiche tramite PR dedicate, non con merge di intere catene storiche.

## Limiti dell'inventario

Le categorie sono decisioni conservative basate sull'inventario, sui confronti differenziali svolti e sul contesto delle PR. ARCHIVIARE non significa che ogni commit sia stato esaminato riga per riga né certifica che non esistano contenuti riutilizzabili. Prima di cancellare un branch classificato ARCHIVIARE serve una verifica del suo diff esclusivo e dei riferimenti che lo utilizzano.

## Integrità

Questo documento viene pubblicato su un branch documentale dedicato derivato dalla baseline di main. Non modifica main, non modifica i branch censiti, non chiude PR e non avvia deploy.
