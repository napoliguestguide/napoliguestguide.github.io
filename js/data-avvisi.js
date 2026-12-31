// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── Soul Art Hotel – AVVISI IN CIMA ALLA GUIDA ──────────────────────────────
// Un avviso compare come riquadro scuro in alto sulla mappa (es. sciopero, funicolare chiusa).
// Per aggiungerne uno: copiare l'esempio qui sotto, togliere le // e cambiare id, date e testo.
//   id     — un nome unico (se l'ospite chiude l'avviso, non lo rivede più)
//   dal/al — date "AAAA-MM-GG", comprese; senza "al" resta finché non lo si cancella da qui
//   testo  — nelle 4 lingue (se ne manca una si usa l'inglese)
//   tipo   — facoltativo: "meteo" per un'allerta meteo (icona temporale e titolo "Allerta meteo")
//   livello — solo per le allerte meteo: "gialla", "arancione" o "rossa" (colore del bordo e titolo)
//   titolo, icona, link + linkTesto — facoltativi (vedi Capodanno 2026-27); \n nel testo va a capo
// Senza avvisi la lista resta vuota e non compare nulla.
// Sito con le allerte meteo ufficiali: link nella scheda del meteo e sotto ogni allerta meteo
// (un'allerta può avere un suo link con  link:"https://..." )
const ALLERTE_URL = "https://www.comune.napoli.it/";

const AVVISI = [
    // Capodanno 2026-27: fonte ufficiale ANM (link); Linea 2 da comunicato Trenitalia
    { id:"trasporti-2026-12-31", icona:"🚇", dal:"2026-12-31", al:"2026-12-31",
      link:"https://www.anm.it/s/notizia-home/a0gR200000KXftiIAD/festivita-2026-2027-il-piano-dei-servizi-anm-31-dicembre-e-1-gennaio?language=it", linkTesto:"anm.it",
      titolo:{ it:"Oggi 31 dicembre", en:"Today, 31 December", fr:"Aujourd'hui 31 décembre", es:"Hoy, 31 de diciembre", de:"Heute, 31. Dezember" },
      testo:{
        it:"Metro 1 e funicolari Centrale, Chiaia e Mergellina: tutta la notte.\nMetro 6: tutta la notte (dalle 19:00 solo Municipio–Augusto).\nMetro 2: fino alle 3:00 circa.",
        en:"Metro 1 and Centrale, Chiaia and Mergellina funiculars: all night.\nMetro 6: all night (from 19:00 only Municipio–Augusto).\nMetro 2: until about 3:00.",
        fr:"Métro 1 et funiculaires Centrale, Chiaia et Mergellina : toute la nuit.\nMétro 6 : toute la nuit (dès 19h00, seulement Municipio–Augusto).\nMétro 2 : jusqu'à 3h00 environ.",
        es:"Metro 1 y funiculares Centrale, Chiaia y Mergellina: toda la noche.\nMetro 6: toda la noche (desde las 19:00 solo Municipio–Augusto).\nMetro 2: hasta las 3:00 aprox.",
        de:"Metro 1 und Standseilbahnen Centrale, Chiaia und Mergellina: die ganze Nacht.\nMetro 6: die ganze Nacht (ab 19:00 nur Municipio–Augusto).\nMetro 2: bis etwa 3:00." } },
    { id:"trasporti-2027-01-01", icona:"🚇", dal:"2026-12-31", al:"2027-01-01",
      link:"https://www.anm.it/s/notizia-home/a0gR200000KXftiIAD/festivita-2026-2027-il-piano-dei-servizi-anm-31-dicembre-e-1-gennaio?language=it", linkTesto:"anm.it",
      titolo:{ it:"1° gennaio: pausa pomeridiana", en:"1 January: afternoon break", fr:"1er janvier : pause l'après-midi", es:"1 de enero: pausa por la tarde", de:"1. Januar: Pause am Nachmittag" },
      testo:{
        it:"Metro 1: ultime corse 12:30 da Piscinola, 13:03 da Centro Direzionale. Riprende 17:03 / 17:28, fino all'1:20 / 1:32.\nFunicolari Centrale, Chiaia, Mergellina: ferme 12:40–16:30, poi fino alle 2:00.\nMetro 6: ferma 13:10–16:50, poi fino alle 21:10 (dalle 19:00 solo Municipio–Augusto).",
        en:"Metro 1: last trains 12:30 from Piscinola, 13:03 from Centro Direzionale. Resumes 17:03 / 17:28, until 1:20 / 1:32 at night.\nCentrale, Chiaia, Mergellina funiculars: closed 12:40–16:30, then until 2:00 at night.\nMetro 6: closed 13:10–16:50, then until 21:10 (from 19:00 only Municipio–Augusto).",
        fr:"Métro 1 : derniers trains 12h30 de Piscinola, 13h03 de Centro Direzionale. Reprise 17h03 / 17h28, jusqu'à 1h20 / 1h32.\nFuniculaires Centrale, Chiaia, Mergellina : arrêt 12h40–16h30, puis jusqu'à 2h00.\nMétro 6 : arrêt 13h10–16h50, puis jusqu'à 21h10 (dès 19h00, seulement Municipio–Augusto).",
        es:"Metro 1: últimos trenes 12:30 desde Piscinola, 13:03 desde Centro Direzionale. Reanuda 17:03 / 17:28, hasta la 1:20 / 1:32.\nFuniculares Centrale, Chiaia, Mergellina: parados 12:40–16:30, luego hasta las 2:00.\nMetro 6: parado 13:10–16:50, luego hasta las 21:10 (desde las 19:00 solo Municipio–Augusto).",
        de:"Metro 1: letzte Züge 12:30 ab Piscinola, 13:03 ab Centro Direzionale. Wieder ab 17:03 / 17:28, bis 1:20 / 1:32 nachts.\nStandseilbahnen Centrale, Chiaia, Mergellina: Pause 12:40–16:30, dann bis 2:00 nachts.\nMetro 6: Pause 13:10–16:50, dann bis 21:10 (ab 19:00 nur Municipio–Augusto)." } },
    // { id:"sciopero-2027-01-10", dal:"2027-01-10", al:"2027-01-10",
    //   testo:{ it:"Oggi sciopero dei trasporti: metro e funicolari possono fermarsi.",
    //           en:"Transport strike today: metro and funiculars may stop.",
    //           fr:"Grève des transports aujourd'hui : métro et funiculaires peuvent s'arrêter.",
    //           es:"Huelga de transporte hoy: el metro y los funiculares pueden detenerse.", de:"Heute Streik im Nahverkehr: Metro und Standseilbahnen können ausfallen." } },
    // { id:"allerta-2027-01-12", tipo:"meteo", livello:"arancione", dal:"2027-01-12", al:"2027-01-13",
    //   testo:{ it:"Temporali forti e vento: evita il lungomare e i parchi; traghetti e aliscafi possono essere sospesi.",
    //           en:"Strong storms and wind: avoid the seafront and parks; ferries and hydrofoils may be cancelled.",
    //           fr:"Orages violents et vent : évitez le front de mer et les parcs ; ferries et hydroglisseurs peuvent être annulés.",
    //           es:"Tormentas fuertes y viento: evita el paseo marítimo y los parques; ferris y aliscafos pueden suspenderse.", de:"Starke Gewitter und Wind: Uferpromenade und Parks meiden; Fähren und Tragflügelboote können ausfallen." } },
];
