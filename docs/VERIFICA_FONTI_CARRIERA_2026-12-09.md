# Verifica documentale della carriera — matrice riconciliata

- **Data aggiornamento:** 9 dicembre 2026
- **Repository:** `iFabbro/marco-fabroni-site`
- **Branch:** `prototype/volleyball-laminar-city-flow`
- **Uso:** base documentale provvisoria per `prototypes/volleyball-light-study/career-route.json`
- **Stato complessivo:** cronologia ricostruita fino a Sarroch 2023–24; alcune categorie e l'affiliazione 2024–25 restano aperte.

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
| 1997–98 | Lube Macerata | Macerata | Serie C secondo il riepilogo biografico | Percorso a Macerata confermato; categoria da verificare |
| 1998–99 | Lube Macerata | Macerata | Conflitto: riepilogo biografico indica B1; scheda LegaVolley riporta Lube Banca Marche Treia in A1 | **Discrepanza aperta**; non attribuire una categoria definitiva |
| 1999–2001 | Libertas / Volley Osimo | Osimo | B1 | Scheda LegaVolley 2010 |
| 2001–03 | Pet Company Perugia | Perugia | 2001–02 A2; 2002–03 A1; promozione dopo 2001–02 | Scheda LegaVolley 2010 e fonte stampa 2018 |
| 2003–05 | Terra Sarda Cagliari | Cagliari | A2; promozione al termine del 2004–05 | Scheda LegaVolley e fonte stampa 2018 |
| 2005–06 | AS Capurso Gioia del Colle | Gioia del Colle | A2 | Scheda LegaVolley |
| 2006–07 | Materdomini Volley | Castellana Grotte | A2 | Scheda LegaVolley |
| 2007–09 | Framasil / Pallavolo Pineto | Pineto | 2007–08 A2; 2008–09 A1 | Scheda LegaVolley; distinguere le due categorie |
| 2009–10 | Andreoli / Top Volley Latina | Latina | A1 | Scheda LegaVolley |
| 2010–11 | Modena Volley | Modena | Non riportata in questa matrice | Comunicato LegaVolley 13 luglio 2010 |
| 2011–12 | Volley Segrate | Segrate | Non riportata | Riepilogo storico secondario |
| 2012–14 | Corigliano Volley | Corigliano Calabro | Non riportata | Riepilogo storico secondario |
| 2014–16 | Argos Volley | Sora | Promozione al termine del 2015–16 | Profilo storico e fonte stampa 2018 |
| 2016–18 | Emma Villas Siena | Siena | Coppa Italia A2 2016–17; promozione in Superlega 2017–18 | Fonti di settore, stampa e LegaVolley |
| 2018–19 | Volley Tricolore | Reggio Emilia | A2 | Annuncio contemporaneo 10 giugno 2018 |
| 2019–20 | BCC / New Mater Castellana Grotte | Castellana Grotte | A2 | Annuncio contemporaneo 27 maggio 2019 |
| 2020–21 (prima parte) | Rinascita Lagonegro | Lagonegro | A2 | Annuncio 20 giugno 2020 |
| 2020–21 (da dicembre) | Emma Villas Siena | Siena | A2 | Scambio Siena–Lagonegro riportato il 15 dicembre 2020 |
| 2021–22 | Delta Volley Porto Viro | Porto Viro | A2 | Annuncio 7 giugno 2021 |
| 2022–23 | Saturnia / Farmitalia Catania | Aci Castello | A3; promozione in A2 | Annuncio 15 giugno 2022 e cronaca promozione 21 maggio 2023 |
| 2023–24 | Sarlux Sarroch | Sarroch | A3 | Annuncio 21 giugno 2023 e roster/tabellino LegaVolley |
| 2024–25 | Pallavolo Azzurra Alessano (candidato) | Alessano (candidato) | Non verificata | Wikipedia indica Alessano dal 2024; Volleybox indica Aurispa Lecce nel roster 2024–25. **Esclusa dalla traccia attiva** |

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
15. [Volleybox — roster Aurispa Lecce 2024–25](https://volleybox.net/aurispa-libellula-lecce-t2380?season_id=125) — fonte secondaria che entra in conflitto con l'indicazione Alessano.
16. [LegaVolley — pagina statistiche atleta](https://www.legavolley.it/statistiche/?TipoStat=2.3&Serie=2&AnnoInizio=2000&Fase=100&AnnoFine=2026&Atleta=FAB-MAR-81&Atleta=FAB-MAR-81) — URL fornito dall'atleta; il contenuto non è stato leggibile durante questa verifica. Non vengono quindi riportati numeri statistici ricavati da questa pagina.

## 4. Decisioni di riconciliazione

- **Lube 1997–99:** mantenere due stagioni distinte, ma segnare entrambe le categorie come non risolte/conflittuali. Il dato anomalo A1 del 1998–99 nella scheda LegaVolley non viene corretto per supposizione.
- **Perugia:** 2001–02 A2 e 2002–03 A1.
- **Pineto:** 2007–08 A2 e 2008–09 A1.
- **2020–21:** due route stop nella stessa stagione: prima Lagonegro, poi ritorno a Siena a dicembre. Siena ricompare come tappa geografica perché il trasferimento è reale.
- **Catania / Aci Castello:** club denominato anche Farmitalia Catania, ma il luogo della tappa è modellato come Aci Castello, non come centro di Catania.
- **Alessano / Lecce 2024–25:** Azzurra Alessano è mantenuta come candidato indicato dal riepilogo Wikipedia e dalla cronologia fornita dall'atleta; il roster Volleybox per Aurispa Lecce crea una discrepanza. La tappa resta fuori dalla traccia attiva fino a conferma primaria o documentale personale.
- **Categorie non esplicitamente verificate:** restano `null`; non sono inferite dal nome del club o dalla stagione.

## 5. Limiti ancora aperti

- Le coordinate sono approssimate e non sono ancora verificate rispetto alle sedi effettive dei club.
- Il dettaglio delle categorie Lube 1997–99 richiede una fonte primaria più granulare o il CV originale.
- Per Segrate e Corigliano il riepilogo disponibile è secondario; serve una conferma primaria se si vogliono pubblicare categorie o risultati.
- La stagione 2024–25 richiede conferma dell'affiliazione effettiva e dell'eventuale trasferimento tra club.
- Le promozioni e i risultati non vanno generalizzati: la promozione di Pineto, ad esempio, non va descritta automaticamente come promozione sportiva se la fonte biografica la definisce ripescaggio.

**Regola di pubblicazione:** la traccia attiva arriva a Sarroch 2023–24. La tappa candidata 2024–25 non viene renderizzata. La sequenza resta provvisoria fino alla validazione finale dell'atleta e delle coordinate.
