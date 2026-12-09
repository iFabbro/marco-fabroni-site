# Verifica documentale della carriera — matrice riconciliata

- **Data aggiornamento:** 9 dicembre 2026
- **Repository:** `iFabbro/marco-fabroni-site`
- **Branch:** `prototype/volleyball-laminar-city-flow`
- **Uso:** base documentale provvisoria per `prototypes/volleyball-light-study/career-route.json`
- **Stato complessivo:** cronologia ricostruita fino al 2024–25; categorie valorizzate per tutte le stagioni. Restano controverse le categorie del periodo Lube 1997–99 e da verificare le coordinate puntuali degli impianti.

## 1. Modello dei dati

Il file dati separa esplicitamente:

- **`clubs`**: società, denominazione canonica e alias storici;
- **`locations`**: città/sedi geografiche con coordinate approssimate;
- **`seasons`**: singole stagioni, con categoria e stato della verifica;
- **`route_stops`**: periodi di permanenza presso un club, ordinati cronologicamente e collegati a club, città e stagioni;
- **`candidate_stops`**: tappe candidate non ancora ammesse nel percorso attivo.

Il campo `cities` resta temporaneamente come proiezione ordinata compatibile con il renderer attuale. Non è il catalogo canonico delle città: contiene un vertice per ogni tappa, quindi può ripetere una città quando il percorso vi ritorna. Il catalogo canonico è `locations`.

## 2. Cronologia riconciliata

| Periodo | Club (denominazione normalizzata) | Città | Categoria / risultato | Evidenza e stato |
|---|---|---|---|---|
| 1997–98 | Lube Macerata / settore giovanile | Macerata | Serie C riportata da LegaVolley 2010; categoria giovanile da confrontare con il CV | Archivio ufficiale Lube documenta Fabroni nella formazione Juniores 1998; affiliazione giovanile confermata, categoria del campionato non ancora chiusa |
| 1998–99 | Lube Macerata / settore giovanile | Macerata | Conflitto tra B1 (profilo ViviCastellana), B2 con L'Oro della Terra Macerata (scheda LegaVolley 2010) e A1 come etichetta della squadra Lube (altre schede) | Archivio Lube Juniores e roster CEV attestano il contesto Lube; il roster ufficiale Lube 1998–99 non elenca Fabroni tra i giocatori della prima squadra. Non attribuire partecipazione effettiva in A1 né una categoria giovanile definitiva |
| 1999–2001 | Libertas / Volley Osimo | Osimo | B1 | Scheda LegaVolley 2010 |
| 2001–03 | Pet Company Perugia | Perugia | 2001–02 A2; 2002–03 A1; promozione dopo 2001–02 | Scheda LegaVolley 2010 e fonte stampa 2018 |
| 2003–05 | Terra Sarda Cagliari | Cagliari | A2; promozione al termine del 2004–05 | Scheda LegaVolley e fonte stampa 2018 |
| 2005–06 | AS Capurso Gioia del Colle | Gioia del Colle | A2 | Scheda LegaVolley |
| 2006–07 | Materdomini Volley | Castellana Grotte | A2 | Scheda LegaVolley |
| 2007–09 | Framasil / Pallavolo Pineto | Pineto | 2007–08 A2; 2008–09 A1 | Scheda LegaVolley; distinguere le due categorie |
| 2009–10 | Andreoli / Top Volley Latina | Latina | A1 | Scheda LegaVolley |
| 2010–11 | Modena Volley | Modena | A1 | LegaVolley: inserimento nella rosa 2010–11 di Serie A1; statistiche stagionali riportano 29 presenze |
| 2011–12 | Volley Segrate | Segrate | A2 | Ingaggio contemporaneo e tabellini di campionato con Fabroni; Segrate disputa la Serie A2 |
| 2012–14 | Corigliano Volley | Corigliano Calabro | A2 in entrambe le stagioni | Calendari e tabellini LegaVolley 2012–13; riepiloghi di stagione e tabellini 2013–14 |
| 2014–16 | Argos Volley | Sora | A2 in entrambe le stagioni; promozione in SuperLega al termine del 2015–16 | Storico ufficiale Argos: sette stagioni in A2 prima della promozione; roster 2014–15 e 2015–16 |
| 2016–18 | Emma Villas Siena | Siena | Coppa Italia A2 2016–17; promozione in Superlega 2017–18 | Fonti di settore, stampa e LegaVolley |
| 2018–19 | Volley Tricolore | Reggio Emilia | A2 | Annuncio contemporaneo 10 giugno 2018 |
| 2019–20 | BCC / New Mater Castellana Grotte | Castellana Grotte | A2 | Annuncio contemporaneo 27 maggio 2019 |
| 2020–21 (prima parte) | Rinascita Lagonegro | Lagonegro | A2 | Annuncio 20 giugno 2020 |
| 2020–21 (da dicembre) | Emma Villas Siena | Siena | A2 | Scambio Siena–Lagonegro riportato il 15 dicembre 2020 |
| 2021–22 | Delta Volley Porto Viro | Porto Viro | A2 | Annuncio 7 giugno 2021 |
| 2022–23 | Saturnia / Farmitalia Catania | Aci Castello | A3; promozione in A2 | Annuncio 15 giugno 2022 e cronaca promozione 21 maggio 2023 |
| 2023–24 | Sarlux Sarroch | Sarroch | A3 | Annuncio 21 giugno 2023 e roster/tabellino LegaVolley |
| 2024–25 | Aurispa Alessano (conferma diretta dell'atleta; nelle fonti compare anche Aurispa Links per la Vita Lecce) | Tricase, sede delle gare casalinghe confermata dall'atleta | A3 | Roster 2024–25 e resoconti contemporanei di gara indicano Fabroni in rosa/in campo; la categoria A3 è riportata dal roster stagionale e dai risultati del campionato. Tappa attiva nel percorso; coordinate approssimate del centro urbano di Tricase |

## 3. Fonti e peso probatorio

1. [LegaVolley — L'alzatore Marco Fabroni è gialloblù! (13 luglio 2010)](https://ww2.legavolley.it/NewsLeggi.asp?ID=29958&tipo=3) — fonte primaria di lega per la carriera fino al 2009–10, con stagioni e categorie. La scheda riporta per il 1998–99 Lube Banca Marche Treia A1: dato da non fondere con il riepilogo biografico sulle categorie giovanili.
2. [ViviCastellanaGrotte — profilo e scheda carriera](https://www.vivicastellanagrotte.it/index.php/53-sport/new-mater-volley/11440-new-mater-volley-arriva-il-palleggiatore-marco-fabroni) — profilo storico e riepilogo dei club fino al 2018–19.
3. [Corriere dello Sport — Fabroni a Reggio Emilia (10 giugno 2018)](https://www.corrieredellosport.it/news/volley/a2-maschile/2018/06/10-43983355/volley_a2_maschile_marco_fabroni_e_il_regista_di_reggio_emilia) — annuncio e promozioni in Superlega con Perugia, Cagliari, Sora e Siena.
4. [Volley News — Fabroni al Volley Tricolore (10 giugno 2018)](https://www.volleynews.it/marco-fabroni-alzera-volley-tricolore/) — fonte contemporanea e risultati con Siena.
5. [LegaVolley — comunicato Modena (13 luglio 2010)](https://ww2.legavolley.it/NewsLeggi.asp?ID=29958&tipo=3) — conferma il passaggio a Modena e riepiloga le stagioni precedenti.
6. [Volley News — Fabroni a Castellana Grotte (27 maggio 2019)](https://www.volleynews.it/marco-fabroni-segue-mastrangelo-a-castellana-grotte/) — annuncio BCC Castellana Grotte.
7. [Volley News — Fabroni a Lagonegro (20 giugno 2020)](https://www.volleynews.it/marco-fabroni-e-il-nuovo-palleggiatore-di-lagonegro/) — annuncio di ingaggio.
8. [Il Cittadino Online — scambio Salsi–Fabroni tra Siena e Lagonegro (15 dicembre 2020)](https://www.ilcittadinoonline.it/sport/altri-sport-sport/volley-scambio-salsi-fabroni-tra-siena-e-lagonegro/) — documenta il ritorno a Siena durante la stagione 2020–21.
9. [La Nazione — Fabroni a Porto Viro (7 giugno 2021)](https://www.lanazione.it/siena/sport/il-nemico-fabroni-con-porto-viro-sfidera-la-emma-7bf14e11) — annuncio del passaggio a Porto Viro.
10. [Dallarivolley — Fabroni a Saturnia (15 giugno 2022)](https://www.dallarivolley.com/it-it/marco-fabroni-a-saturnia.aspx) — annuncio del passaggio al club di Aci Castello.
11. [Volley News — Farmitalia Catania promossa in A2 (21 maggio 2023)](https://www.volleynews.it/la-farmitalia-catania-e-in-a2-casarano-cede-anche-in-gara-2/) — conferma la promozione A3→A2 con Fabroni in squadra.
12. [Volley News — Fabroni a Sarroch (21 giugno 2023)](https://www.volleynews.it/colpo-sarroch-marco-fabroni-e-il-nuovo-palleggiatore/) — annuncio di ingaggio.
13. [LegaVolley — tabellino Sarlux Sarroch](https://ww2.legavolley.it/tabellini_online/gara_37480.html) — riscontro di presenza di Fabroni nel roster/gara 2023–24.
14. [Wikipedia — Marco Fabroni](https://it.wikipedia.org/wiki/Marco_Fabroni) — indice cronologico utile per orientare la ricostruzione, ma fonte collaborativa. La pagina consultata dichiara un aggiornamento statistico fermo al 12 ottobre 2022; non è prova sufficiente per la stagione 2024–25.
15. [Lube Volley — archivio settore giovanile](https://www.lubevolley.it/giovanili/archivio-settore-giovanile/) — fonte ufficiale: l'elenco della formazione Juniores 1998 include Marco Fabroni. Conferma la presenza nel percorso giovanile Lube, non la categoria del campionato disputato.
16. [CEV — roster Lube Banca Marche Macerata](https://www-old.prod.cev.eu/TeamDetails.aspx?TeamID=2235) — roster europeo che include Fabroni. È un riscontro di registrazione/associazione al roster, non una prova di presenze effettive in Serie A1.
17. [Lube Volley — stagione 1998–99](https://www.lubevolley.it/club/storia/stagione-1998-1999/) — roster ufficiale della prima squadra A1; Fabroni non compare nell'elenco pubblicato. Questo non smentisce il percorso giovanile, ma impedisce di usare la scheda come prova di partecipazione in A1.
18. [Corriere Salentino — Aurispa Links per la Vita a Ortona (3 febbraio 2025)](https://www.corrieresalentino.it/2025/02/aurispa-links-per-la-vita-vince-3-1-a-ortona-e-avvicina-i-playoff/) — resoconto contemporaneo che inserisce Fabroni nello starting six di Aurispa.
19. [Volleybox — roster Aurispa Lecce 2024–25](https://volleybox.net/aurispa-libellula-lecce-t2380?season_id=125) — roster della stagione con Fabroni; fonte secondaria, corroborata da resoconti di gara.
20. [Volleybox — Aurispa Lecce–BCC Castellana Grotte (22 dicembre 2024)](https://volleybox.net/aurispa-libellula-lecce-new-mater-volley-c258772) — scheda partita con Fabroni in rosa e Palazzetto dello Sport, Tricase, come impianto.
21. [FIPAV — impianti di gioco, Tricase](https://finalinazionali.federvolley.it/pagina-resp.aspx?PId=33427) — riscontro istituzionale dell'indirizzo del Palazzetto dello Sport di Tricase (Strada Provinciale Lucugnano). Non sostituisce la verifica di coordinate puntuali.
22. [LegaVolley — pagina statistiche atleta](https://www.legavolley.it/statistiche/?TipoStat=2.3&Serie=2&AnnoInizio=2000&Fase=100&AnnoFine=2026&Atleta=FAB-MAR-81&Atleta=FAB-MAR-81) — URL fornito dall'atleta; il contenuto non è stato leggibile durante questa verifica. Non vengono quindi riportati numeri statistici ricavati da questa pagina.

## 4. Decisioni di riconciliazione

- **Lube 1997–99:** mantenere l'affiliazione al settore giovanile Lube come confermata dall'archivio ufficiale Juniores 1998. Le categorie delle singole stagioni restano aperte: le fonti riportano C, B1 e B2 con denominazioni di squadra differenti; l'etichetta A1 nella scheda LegaVolley/CEV non prova che Fabroni abbia disputato gare di A1. Il roster ufficiale della prima squadra 1998–99 non lo elenca. Non assegnare una categoria definitiva senza CV sportivo o distinta federale.
- **Perugia:** 2001–02 A2 e 2002–03 A1.
- **Pineto:** 2007–08 A2 e 2008–09 A1.
- **2020–21:** due route stop nella stessa stagione: prima Lagonegro, poi ritorno a Siena a dicembre. Siena ricompare come tappa geografica perché il trasferimento è reale.
- **Catania / Aci Castello:** club denominato anche Farmitalia Catania, ma il luogo della tappa è modellato come Aci Castello, non come centro di Catania.
- **2024–25:** le fonti di gara consultate convergono su Aurispa Links per la Vita Lecce: Fabroni è indicato nello starting six del 3 febbraio 2025 e nel roster della stagione. Le schede delle gare casalinghe individuano Tricase come impianto. L'indicazione Azzurra Alessano presente su Wikipedia non è corroborata dalle fonti di gara. La conferma diretta dell'atleta attiva la tappa; il modello usa coordinate approssimate del centro urbano di Tricase, non del palazzetto.
- **Categorie non esplicitamente verificate:** non vengono inferite dal nome del club o dalla stagione. Le stagioni Lube 1997–98 e 1998–99 restano marcate come discrepanza documentale; per le altre stagioni il livello è stato valorizzato con le evidenze elencate.

## 5. Limiti ancora aperti

- Le coordinate sono approssimate e non sono ancora verificate rispetto alle sedi effettive dei club.
- Il dettaglio delle categorie Lube 1997–99 richiede il CV sportivo originale o documenti federali/di squadra per distinguere C, B1 e B2; la presenza nell'archivio Juniores non determina da sola la categoria.
- Per Segrate e Corigliano le categorie A2 sono state riconciliate con tabellini e calendari di lega; per una pubblicazione archivistica rigorosa è comunque preferibile conservare i riferimenti alle singole stagioni.
- La stagione 2024–25 è documentata come Serie A3 da roster e resoconti di gara; l'atleta ha confermato direttamente Aurispa Alessano e Tricase come sede delle gare casalinghe.
- Le promozioni e i risultati non vanno generalizzati: la promozione di Pineto, ad esempio, non va descritta automaticamente come promozione sportiva se la fonte biografica la definisce ripescaggio.

**Regola di pubblicazione:** la traccia attiva arriva ora ad Aurispa Alessano 2024–25, con Tricase come sede delle gare casalinghe confermata dall'atleta. Le coordinate sono approssimate al centro urbano, non certificate per il palazzetto.


## 6. Conferma diretta dell'atleta — aggiornamento 9 dicembre 2026

L'atleta conferma di aver giocato nella stagione 2024–25 per **Aurispa Alessano** e di aver disputato le partite casalinghe a **Tricase**. Il modello mantiene `Aurispa Links per la Vita Lecce` come alias documentale presente nelle fonti di gara, senza confondere la denominazione della squadra con la sede geografica della tappa. La società resta associata ad Alessano; `route_stops` usa Tricase come località della tappa perché identifica la sede delle gare casalinghe. Le coordinate `[18.35421, 39.93018]` sono un riferimento approssimato al centro urbano di Tricase, non coordinate puntuali del Palazzetto dello Sport. Il Comune di Tricase descrive il palazzetto presso la S.P. 75 e ne documenta l'uso per le partite casalinghe della Pallavolo Azzurra Aurispa Alessano; FIPAV riporta l'indirizzo Strada Provinciale Lucugnano–Tricase. Fonti: [Comune di Tricase](https://comunetricase.tuttogare.it/gare/dettaglio.php?codice=6), [FIPAV](https://finalinazionali.federvolley.it/pagina-resp.aspx?PId=33427), [coordinate del centro urbano](https://www.geonames.org/2522857/tricase.html).


## 7. Integrazione categorie — 9 dicembre 2026

La verifica successiva ha completato i livelli che nel modello erano `null`:

- **2010–11 Modena:** Serie A1. La LegaVolley pubblica la rosa 2010–11 tra le squadre del 66° Campionato di Serie A1; le statistiche stagionali riportano Fabroni con 29 presenze.
- **2011–12 Segrate:** Serie A2. Confermata dai tabellini di campionato con Fabroni in campo.
- **2012–13 e 2013–14 Corigliano:** Serie A2 in entrambe le stagioni; riscontri nei calendari/tabellini LegaVolley e nei riepiloghi stagionali.
- **2014–15 e 2015–16 Sora:** Serie A2 in entrambe le stagioni; la società documenta la promozione in SuperLega al termine del 2015–16.
- **2024–25 Aurispa Alessano:** Serie A3, confermata dal roster stagionale e dai resoconti contemporanei del campionato.

Fonti integrative: [LegaVolley — rosa Modena 2010–11](https://ww2.legavolley.it/NewsLeggi.asp?ID=29982&tipo=3), [LegaVolley — carriera Fabroni](https://ww2.legavolley.it/NewsLeggi.asp?ID=29958&tipo=3), [Dallarivolley — Fabroni a Segrate](https://www.dallarivolley.com/it-it/fabroni-a-segrate.aspx), [Dallarivolley — tabellini Segrate 2011–12](https://www.dallarivolley.com/it-it/volley-maschile-campionato-italiano-campionato-italiano-serie-a2-2011-2012.aspx), [LegaVolley — tabellino Corigliano 2012–13](https://ww2.legavolley.it/NewsLeggif.asp?id=44714), [Argos Volley — storia della società](https://www.argosvolley.it/storia/), [Volleybox — roster Aurispa 2024–25](https://volleybox.net/it/aurispa-libellula-lecce-t2380).
