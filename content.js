// Contenuti della guida in due lingue — CONTENT.en e CONTENT.it.
// QUI L'INGLESE COMANDA (84% dei partecipanti è straniero, la guida ufficiale
// è EN-only). Ogni modifica ai testi va fatta in TUTTE E DUE le lingue.
//
// REGOLE EDITORIALI (decisioni di Andrea)
// 1. Mai i due punti ":" nella prosa, in nessuna lingua (ok solo negli orari tipo 14:30).
// 2. Qui c'è SOLO quello che è stato comunicato ai partecipanti. Niente
//    informazioni non decise, niente segnaposto visibili.
// 3. La sezione `ui` contiene le scritte dell'interfaccia (bottoni, messaggi,
//    etichette). Le etichette dei servizi POI (`poiSub`) traducono i dati.
//
// I dati marcati ✱ nei commenti sono da confermare/aggiornare per l'edizione X
// (fonte attuale: NC4K Riders Guide 2026 V1.6 — l'app nasce coi dati 2026 e
// si aggiorna quando l'organizzazione chiude le date 2027).
window.CONTENT = {

// ============================================================ ENGLISH
en: {

meta: {
  titolo: "NorthCape4000",
  kicker: "NorthCape4000 2026", // ✱ edizione X 2027 quando annunciata
  sottotitolo: "Rovereto / Berlin → North Cape",
  hub: "North Cape",
  // ✱ tutte le fasi sono date 2026 — aggiornare all'edizione X
  fasi: { prima: "2026-07-01", durante: "2026-07-24", dopo: "2026-08-21" }
},

// Le due partenze — l'app chiede quale sia la tua e mostra date, luoghi,
// meccanico e PIN giusti. ✱ tutte le date/PIN sono edizione 2026
partenze: {
  rovereto: {
    nome: "Rovereto",
    etichetta: "Rovereto (Italy)",
    dettaglio: "NC4K · 4,000 km · Grand Depart 25 July",
    dataPartenza: "2026-07-25T08:00:00",
    luogo: "Progetto Manifattura, Piazza della Manifattura 1, 38068 Rovereto TN",
    maps: "https://maps.google.com/?q=Piazza+della+Manifattura+1+Rovereto",
    vigilia: "Friday 24 July · Event Pack pickup 14:30–16:30 · Riders' meeting 16:30–18:00. Bring your ID and your BIB number.",
    giornoPartenza: "Saturday 25 July · riders gather at 7:30 · group start at 8:00 from Piazza della Manifattura.",
    pinWhip: "ANCR-VAVR", // ✱ PIN 2026
    meccanico: {
      nome: "CheBici",
      testo: "Official mechanic partner in Rovereto. Service point at the meeting area on Friday 14:30–18:30 — small adjustments are free, complex jobs at a special rate (parts excluded). For bigger work after the flight, their shop is 1.5 km from the meeting point.",
      indirizzo: "Località Le Fosse 1/D, 38060 Isera TN",
      tel: "+39 0464 873926",
      url: "https://www.chebici.it"
    },
    stay22: { lat: 45.8896, lng: 11.0440, venue: "Rovereto", checkin: "2026-07-23", checkout: "2026-07-24" } // ✱ date 2026
  },
  berlino: {
    nome: "Berlin",
    etichetta: "Berlin (Germany)",
    dettaglio: "NC3000 · 3,000 km · start 30 July",
    dataPartenza: "2026-07-30T06:30:00",
    luogo: "Airport Tempelhof Feld – Visitor Center, Platz d. Luftbrücke 5, 12101 Berlin",
    maps: "https://maps.google.com/?q=Tempelhof+Feld+Visitor+Center+Platz+der+Luftbr%C3%BCcke+5+Berlin",
    vigilia: "Check your email for pack pickup details — the welcome pack is handed out at the start.",
    giornoPartenza: "Thursday 30 July · mandatory rendez-vous at 6:30 at Tempelhof Feld — welcome pack, briefing and departure.",
    pinWhip: "ANCB-SHUN", // ✱ PIN 2026
    meccanico: {
      nome: "The Gentle Jaunt",
      testo: "Official mechanic partner in Berlin, 6.4 km from the Brandenburg Gate. Special treatment on labour and parts thanks to the Bombtrack partnership, and open on Sunday 27 July for NC riders. Write or call ahead saying you are a NorthCape4000 rider.",
      indirizzo: "Simon-Dach-Straße 20, 10245 Berlin",
      tel: "+49 30 293 666 00",
      url: "https://thegentlejaunt.com/"
    },
    stay22: { lat: 52.4832, lng: 13.3878, venue: "Berlin Tempelhof", checkin: "2026-07-29", checkout: "2026-07-30" } // ✱ date 2026
  }
},

intro: {
  titolo: "More than a ride.",
  testo: "A story to be rewritten every year. The NorthCape4000 is the world's most attended ultradistance cycling adventure — riders from 48+ countries, one road to the top of Europe. It is not a race. This guide stays with you before, during and after the ride, and it updates itself — no new PDF versions to download."
},

avvisi: [
  { testo: "The official tracks live on Ride with GPS. As soon as they are loaded here you will also get maps, elevation and the services list along the route — meanwhile use Join Event on Ride with GPS for navigation." }
],

checklist: [
  { id: "partenza", testo: "1. Confirm your start",
    dettaglio: "Rovereto or Berlin — the app shows you the dates, places, tracking PIN and mechanic of your start. You can change it any time from here.",
    startpick: 1 },
  { id: "documenti", testo: "2. Check documents — visa by 31 March",
    dettaglio: "The whole route is in the EU/Schengen area. EU citizens ride with an ID card; non-EU riders need a passport and possibly a tourist visa. If you need an invitation letter for the visa, request it by 31 March.",
    tab: "info" },
  { id: "certificato", testo: "3. Medical certificate by end of May",
    dettaglio: "A sports medical certificate is mandatory. Get the visit booked early — the deadline is the end of May.",
    tab: "info" },
  { id: "whip", testo: "4. Set up WHIP Live tracking",
    dettaglio: "Mandatory and free. Download the app, join the event and enter the PIN of your start — you find it in the Info section. No tracking, no Finisher validation.",
    tab: "info" },
  { id: "rwgps", testo: "5. Join the event on Ride with GPS",
    dettaglio: "The official tracks live on Ride with GPS, with 4 months of free premium for participants. Press Join Event — that is what unlocks the route collection.",
    tab: "percorso" },
  { id: "traghetto", testo: "6. Book the Świnoujście–Ystad ferry",
    dettaglio: "The only crossing allowed. Book on your own, at least 24 hours before boarding — earlier is better in the event window.",
    tab: "info" },
  { id: "prima-notte", testo: "7. Book your night before the start",
    dettaglio: "Hundreds of riders converge on your start city in the same days. Book early from the map.",
    tab: "dormire" },
  { id: "preparato", testo: "8. Arrive prepared",
    dettaglio: "Legs, bike, lights and arctic layers. Below you find the blocks and the shopping list with the series sponsors.",
    prep: 1 },
  { id: "rientro", testo: "9. Plan your way back",
    dettaglio: "The ride ends at the North Cape, the journey does not. Flights and buses from the far north fill up — read the Getting back home section and plan before you leave.",
    rientro: 1 }
],

preparazione: {
  titolo: "Arrive prepared",
  intro: "Four thousand kilometres are not a race, but they forgive nothing. The riders who enjoy the NorthCape4000 most are the ones who arrive with trained legs, a serviced bike and the right layers for the north. Getting ready is already part of the journey.",
  blocchi: [
    { icona: "route", titolo: "Train for back-to-back days",
      testo: "The engine you need is not speed, it is repeatability — riding loaded, day after day, for three weeks. In the months before the start stretch your rides gradually and put consecutive long days in your legs, ideally with the bike packed as it will be at the start." },
    { icona: "bike", titolo: "A bike ready for 4,000 km",
      testo: "Full service before you leave — drivetrain, brakes, wheels, tyres with real puncture protection. Remember that in the last 600–700 km specialised assistance is nearly nonexistent, so learn the roadside repairs you might need. Your lights are checked before the start, mounted on the bike." },
    { icona: "cloud-sun-rain", titolo: "Dress for the Arctic",
      testo: "You will cross summer heat in the south and single-digit nights beyond the Arctic Circle, where weather changes fast. A real rain layer, warm gloves, and something for the head under the helmet earn their place in the bags. High-visibility vest and front/rear lights are mandatory for the whole event." }
  ],
  acquisti: {
    titolo: "The shopping list",
    testo: "What you might need, item by item. Each one comes with the series sponsor and a discount dedicated to participants — shop links and codes arrive here when the edition opens.",
    voci: [
      { id: "gilet", voce: "High-visibility vest (mandatory)", sponsor: "RH+", url: null, codice: null },
      { id: "luci", voce: "Front and rear lights (mandatory)", sponsor: "Sportler", url: null, codice: null },
      { id: "gomme", voce: "Puncture-resistant tyres", sponsor: "Vittoria", url: null, codice: null }, // ✱ RideArmor consigliata in guida 2026; codice BIKEADVSERIES26 SCADUTO 31/12/2025 — mai hardcodare scadenze nel testo
      { id: "borse", voce: "Bikepacking bags", sponsor: "Miss Grape", url: null, codice: null },
      { id: "sella", voce: "Saddle", sponsor: "Selle Italia", url: null, codice: null },
      { id: "scarpe", voce: "Shoes", sponsor: "Northwave", url: null, codice: null },
      { id: "casco", voce: "Helmet and lock", sponsor: "Abus", url: null, codice: null },
      { id: "nutrizione", voce: "Nutrition", sponsor: "Enervit", url: null, codice: null },
      { id: "abbigliamento", voce: "Arctic and rain layers", sponsor: "RH+", url: null, codice: null },
      { id: "resto", voce: "Power bank and everything else", sponsor: "Sportler", url: null, codice: null }
    ]
  }
},

// Le 9 tracce ufficiali (01–09) + la variante 04 di Berlino. km/D+ per tratta
// non ancora ufficiali (vivono su RwGPS) — mai ricalcolarli dal GPX. `gpx` a
// null = traccia non caricata in app (bottoni e mappe si spengono da soli).
tratte: [
  { id: "01", nome: "Route 01", breve: "01", sub: "From Rovereto", partenza: "rovereto",
    colore: "#b45309", km: null, dplus: null, livello: "Rovereto riders", gpx: null,
    desc: "The first of the three routes reserved for Rovereto starters, out of the Alps and northwards.",
    note: [] },
  { id: "02", nome: "Route 02", breve: "02", sub: "", partenza: "rovereto",
    colore: "#9a6d1f", km: null, dplus: null, livello: "Rovereto riders", gpx: null,
    desc: "Second leg for Rovereto starters.",
    note: [] },
  { id: "03", nome: "Route 03", breve: "03", sub: "To the Brandenburg Gate", partenza: "rovereto",
    colore: "#6a994e", km: null, dplus: null, livello: "Rovereto riders", gpx: null,
    desc: "Third leg for Rovereto starters — it ends under the Brandenburg Gate in Berlin, at Checkpoint 2.",
    note: [] },
  { id: "04r", nome: "Route 04", breve: "04", sub: "Berlin → Świnoujście", partenza: "rovereto",
    colore: "#2d6a4f", km: null, dplus: null, livello: "Rovereto riders", gpx: null,
    desc: "From the Brandenburg Gate to the Polish ferry port of Świnoujście, where the only allowed crossing to Sweden departs.",
    note: ["Book the ferry in advance — departures and operators are in the Info section"] },
  { id: "04b", nome: "Route 04", breve: "04", sub: "Tempelhof → Brandenburg Gate", partenza: "berlino",
    colore: "#2d6a4f", km: null, dplus: null, livello: "Berlin riders", gpx: null,
    desc: "The Berlin starters' opening leg, from Tempelhof Feld to the Brandenburg Gate — from there the road north is the same for everyone.",
    note: [] },
  { id: "05", nome: "Route 05", breve: "05", sub: "Sweden, from Ystad northwards", partenza: "comune",
    colore: "#168aad", km: null, dplus: null, livello: "All riders", gpx: null,
    desc: "Off the ferry in Ystad and into Sweden — from here to the North Cape the route is shared by everyone.",
    note: [] },
  { id: "06", nome: "Route 06", breve: "06", sub: "", partenza: "comune",
    colore: "#1272a0", km: null, dplus: null, livello: "All riders", gpx: null,
    desc: "Northwards through Sweden.",
    note: [] },
  { id: "07", nome: "Route 07", breve: "07", sub: "", partenza: "comune",
    colore: "#00506f", km: null, dplus: null, livello: "All riders", gpx: null,
    desc: "The land stretches out and the services thin — plan water and food ahead.",
    note: [] },
  { id: "08", nome: "Route 08", breve: "08", sub: "Into Lapland", partenza: "comune",
    colore: "#5e60ce", km: null, dplus: null, livello: "All riders", gpx: null,
    desc: "Across the Arctic Circle. Distances between services grow — treat every open market as the chance of the day.",
    note: [] },
  { id: "09", nome: "Route 09", breve: "09", sub: "To the North Cape", partenza: "comune",
    colore: "#7048e8", km: null, dplus: null, livello: "All riders", gpx: null,
    desc: "The final leg to the top of Europe, onto the island of Magerøya — the only properly rugged part of the route, where weather changes without warning.",
    note: [
      "The North Cape Tunnel is open to bikes — 6,875 m long, down to −212 m below sea level, 9% average gradient. Lights on and steady nerves, the climb out is as long as the drop in",
      "About 20 km before Honningsvåg a 3.5 km detour leads to Skarsvåg — three equipped campsites with laundry and restaurants, no supermarkets",
      "In the last 600–700 km the chances of specialised assistance are very low — check the bike before this stretch and carry what you need for roadside fixes"
    ] }
],

// I 4 Gate obbligatori + l'arrivo — il cuore del Carnet de Passage. ✱ orari 2026
gates: [
  { id: "g1", num: "Gate 1", nome: "München", luogo: "Hotel Krone München",
    indirizzo: "Theresienhöhe 8, 80339 München",
    maps: "https://maps.google.com/?q=Hotel+Krone+M%C3%BCnchen+Theresienh%C3%B6he+8",
    orari: "Stamp desk open 7:30–22:00",
    note: "Booking directly on the hotel website? The code CAPE4000 gives riders a discount.",
    solo: "rovereto" },
  { id: "g2", num: "Gate 2", nome: "Berlin", luogo: "Tourist Information at the Brandenburg Gate",
    indirizzo: "Pariser Platz 1, Berlin",
    maps: "https://maps.google.com/?q=Tourist+Information+Pariser+Platz+1+Berlin",
    orari: "Every day 10–18",
    note: "For Berlin starters this is where the ride begins — the stamp marks the way through.",
    solo: null },
  { id: "g3", num: "Gate 3", nome: "Gränna", luogo: "Gränna Museum (Sweden)",
    indirizzo: "Brahegatan 38–40, Gränna",
    maps: "https://maps.google.com/?q=Gr%C3%A4nna+Museum+Brahegatan+38+Gr%C3%A4nna",
    orari: "Tue–Fri 10–16 · Sat–Sun 12–16 · closed on Mondays",
    note: "If the Gate is closed when you pass, your tracking counts as validation — ride on.",
    solo: null },
  { id: "g4", num: "Gate 4", nome: "Rovaniemi", luogo: "Santa Claus Office (Finland)",
    indirizzo: "Joulumaantie 1, 96930 Rovaniemi",
    maps: "https://maps.google.com/?q=Santa+Claus+Office+Joulumaantie+1+Rovaniemi",
    orari: "Every day 9–18 until 17 Aug, then 9–17",
    note: "You can reach Rovaniemi whenever you want, but you cannot leave Gate 4 before 14:00 on 4 August.", // ✱ data 2026
    solo: null },
  { id: "arrivo", num: "Finish", nome: "North Cape", luogo: "Nordkapp Visitor Center",
    indirizzo: "Nordkapp, 71.170909, 25.783756",
    maps: "https://maps.google.com/?q=71.170909,25.783756",
    orari: "NC4K desk 11–23 until 9 Aug · 11–21 from 10 Aug · from 14 Aug arrivals register automatically via the satellite app",
    note: "Arrival is allowed from 11:00 on Thursday 6 August. Entrance to the Cape is paid — give your BIB or surname at the outside desk for the 70% rider discount.", // ✱ date 2026
    solo: null }
],

// Le finestre temporali dell'edizione — il calendario che comanda la fase durante. ✱ 2026
finestre: [
  { id: "g4min", quando: "2026-08-04T14:00:00", icona: "stamp",
    testo: "From 14:00 on 4 August you can leave Gate 4 Rovaniemi and ride the final stretch." },
  { id: "ncmin", quando: "2026-08-06T11:00:00", icona: "flag",
    testo: "From 11:00 on 6 August the North Cape arrival opens." },
  { id: "finisher", quando: "2026-08-13T21:00:00", icona: "medal",
    testo: "Finisher window closes at 21:00 on 13 August." },
  { id: "extra", quando: "2026-08-20T23:59:00", icona: "medal",
    testo: "Extra Time Finisher window closes on 20 August. Arrivals from the 21st are not registered." }
],

// Il traghetto obbligato — ✱ orari 2026 (finestra 27/7–4/8), da rifare a marzo
ferry: {
  titolo: "The ferry — Świnoujście → Ystad",
  testo: "The only crossing allowed, from the Polish port of Świnoujście to Ystad in Sweden. You book it yourself, at least 24 hours before boarding. The crossing takes 6–7 hours.",
  terminal: "Terminal Promowy Świnoujście, ul. Dworcowa 1, 72-606 Świnoujście — next to the port railway station.",
  operatori: [
    { nome: "Unity Line", url: "https://www.unityline.eu/" },
    { nome: "Polferries", url: "https://polferries.com" }
  ],
  corse: [
    { ora: "12:30 → 19:00", nave: "Polferries m/f Varsovia", nota: "check-in 90 min before" },
    { ora: "13:00 → 20:15", nave: "Unity Line m/f Polonia", nota: "check-in 120 min before" },
    { ora: "22:30 → 06:15 (+1)", nave: "Polferries m/f Mazovia", nota: "overnight" },
    { ora: "23:00 → 06:30 (+1)", nave: "Unity Line m/f Skania", nota: "overnight" }
  ],
  corseNota: "Typical daily departures in the 2026 event window — the same pattern repeats day after day. Check the operator sites for the exact day you plan to cross." // ✱
},

// Il capitolo Rientro — il valore aggiunto n.1. Dati bus = guida 2026 ✱;
// corridoi Tromsø/Rovaniemi e taxi = opzioni reali con verifiche esposte onestamente.
rientro: {
  titolo: "Getting back home",
  intro: "Just like a mountaineer on the summit, at the North Cape you are only halfway — you still need to get down. Connections up here are few and they fill up in the arrival weeks, so plan your way back before you even start. The staff cannot arrange returns for every destination — this section gives you the options that work.",
  passi: [
    { id: "vc", icona: "map-pin", titolo: "Step one — back to Honningsvåg",
      testo: "Since 2025 the bus from the Visitor Center to Honningsvåg can be reduced or cancelled, and not everyone finds a seat on arrival day. Most riders simply ride the 34 km back — through the tunnel you already know. Taxis exist in the area and can be an option if you are done pedalling — ask at the Visitor Center desk.",
      righe: [] },
    { id: "alta", icona: "bus", titolo: "Corridor A — bus to Alta (the main road home)",
      testo: "The public bus from Honningsvåg centre (Rådhus stop, 30 m from the harbour) covers the ~200 km to Alta in about 4h20 and stops at Alta airport. Bikes travel without a box — front wheel off, bags off. Tickets on board, no booking. From Alta airport, direct flights to Oslo.",
      righe: [
        "Weekdays 06:50 · 12:15 · 15:05", // ✱ orari agosto 2026 dalla guida
        "Saturday 15:05 · Sunday 09:15 and 15:05",
        "The 15:05 run operates every day"
      ] },
    { id: "tromso", icona: "ship", titolo: "Corridor B — coastal ferry to Tromsø (the scenic one)",
      testo: "The coastal ferry lines (Hurtigruten, Havila) call at Honningsvåg heading south along the fjords — many riders call it the most beautiful way to end the journey. Tromsø has far more flight connections than Alta. Southbound departure times, prices and bike policy change with the season — check and book directly with the operator before counting on it.",
      righe: [] },
    { id: "rovaniemi", icona: "bus", titolo: "Corridor C — south to Rovaniemi (the budget option)",
      testo: "Rovaniemi you already know — it is Gate 4 — and flights from there via Helsinki are often the cheapest way home. Summer bus connections between Honningsvåg and Finnish Lapland have operated in past seasons, but they change year by year — verify routes, dates and bike carriage before relying on this corridor.",
      righe: [] },
    { id: "scatoloni", icona: "package", titolo: "A box for the bike",
      testo: "Flying home means boxing the bike. In Alta ask at supermarkets for large boxes or at the city bike shops for a proper bike box. In Honningsvåg, Intersport has bike boxes. Many riders also found generic boxes in hardware stores. Whatever you choose, call ahead — and always check with your carrier whether the bike travels boxed or unboxed.",
      righe: [
        "Bus to Alta — bike travels unboxed, front wheel off",
        "Coastal ferry — bikes usually welcome, confirm when booking",
        "Plane — box or bike bag required"
      ] }
  ],
  chiusa: "Connections up there can change with little notice — flexibility is part of the adventure."
},

// Scheda-paese essenziale — valuta, emergenze, connettività. (✱ Repubblica Ceca
// da aggiungere SOLO se le tracce definitive la attraversano)
paesi: [
  { id: "it", bandiera: "🇮🇹", nome: "Italy", valuta: "Euro (EUR)", em: "112", sim: "EU roaming" },
  { id: "at", bandiera: "🇦🇹", nome: "Austria", valuta: "Euro (EUR)", em: "112", sim: "EU roaming" },
  { id: "de", bandiera: "🇩🇪", nome: "Germany", valuta: "Euro (EUR)", em: "112", sim: "EU roaming" },
  { id: "pl", bandiera: "🇵🇱", nome: "Poland", valuta: "Złoty (PLN)", em: "112", sim: "EU roaming", market: "Biedronka, Żabka, Lidl" },
  { id: "se", bandiera: "🇸🇪", nome: "Sweden", valuta: "Krona (SEK) — cards everywhere", em: "112", sim: "EU roaming", market: "ICA, Coop, Willys" },
  { id: "fi", bandiera: "🇫🇮", nome: "Finland", valuta: "Euro (EUR)", em: "112", sim: "EU roaming", market: "K-Market, S-Market, Sale" },
  { id: "no", bandiera: "🇳🇴", nome: "Norway", valuta: "Krone (NOK) — cards everywhere", em: "112 · medical 113", sim: "Outside the EU — most EU plans include it, check yours", market: "Rema 1000, Kiwi, Coop, Joker" }
],

/* Live tracking WHIP. Embed identico a quello della home di northcape4000.com
   (iframe verso www.whip.live/event-tracking/<CODICE>, nessun X-Frame-Options).
   Stringa vuota = la finestra non compare per niente.
   ✱ NC4R26 e' il codice dell'edizione 2026: quando WHIP apre l'evento dell'anno
   dell'app va cambiato qui, in tutte e due le lingue. */
whipUrl: "https://www.whip.live/event-tracking/NC4R26",

infoCards: [
  { id: "canali", tema: "Official channels", icona: "📧", titolo: "One email, no DMs",
    corpo: "All official communication runs through info@northcape4000.com — write there and add it to your safe senders. Social DMs get lost and are not answered. Do not unsubscribe from the newsletter, important updates travel that way.",
    cerca: "email official contact info@northcape4000.com dm social newsletter communication" },
  { id: "whatsapp", tema: "Official channels", icona: "📣", titolo: "WhatsApp broadcast + route reports",
    corpo: "During the event an official broadcast WhatsApp group carries the important updates — it is read-only. If you find a problem on the route (a closed road, a dangerous detour), send a TEXT message in English to +39 345 3463624. No voice notes, no questions — the staff relays confirmed reports to everyone.",
    link: { testo: "Save the reports number", url: "tel:+393453463624" },
    cerca: "whatsapp group broadcast updates report road closed problem number text" },
  { id: "documenti", tema: "Before you leave", icona: "🛂", titolo: "Documents and visa",
    corpo: "The whole route stays inside the EU/Schengen area. EU citizens ride with an ID card. Non-EU riders need a passport and possibly a tourist visa — if you need an invitation letter, request it through the form in your registration email by 31 March.", // ✱ data 2026
    cerca: "documents id passport visa schengen invitation letter deadline march" },
  { id: "certificato", tema: "Before you leave", icona: "🩺", titolo: "Medical certificate",
    corpo: "A sports medical certificate is mandatory to ride. Book the visit early and upload it by the end of May — do not leave it to the last weeks.", // ✱ scadenza 2026
    cerca: "medical certificate sports mandatory upload deadline may" },
  { id: "whip", tema: "Before you leave", icona: "🛰️", titolo: "WHIP Live tracking",
    corpo: "Tracking is mandatory, free, and runs on your phone with the WHIP Live app. Download it, register, open the event link, choose your starting point, tap I AM A PARTICIPANT, enter the PIN of your start and your BIB. Your start PIN is shown here once you have confirmed your start in the app. No alternative trackers, no GPX uploads afterwards — and do not switch the phone off while riding (long stops are fine, and you can pause location for nights outdoors).",
    pin: 1,
    link: { testo: "Open the WHIP event page", url: "https://www.whip.live/in/event/NC4R26" }, // ✱ link 2026
    cerca: "whip live tracking pin app setup mandatory finisher validation bib satellite" },
  { id: "tracce", tema: "Before you leave", icona: "🗺️", titolo: "The official tracks",
    corpo: "The route lives on Ride with GPS, split into 9 official routes — 01 to 03 for Rovereto starters, two versions of 04, and 05 to 09 shared to the Cape. Create a free account, press Join Event (that is what unlocks the collection) and send the routes to your device. Participants get 4 months of RwGPS premium — offline maps and voice navigation included.",
    cerca: "tracks route gpx ride with gps join event premium download navigation collection" },
  { id: "meccanico", tema: "Before you leave", icona: "🔧", titolo: "Mechanic at your start",
    corpo: "Both starts have an official mechanic partner with dedicated treatment for riders. Details for your start are shown here once you have confirmed it.",
    meccanico: 1,
    cerca: "mechanic bike service chebici gentle jaunt partner start check" },
  { id: "regole", tema: "The rules", icona: "📖", titolo: "The rules of the ride",
    corpo: "Respect the highway code — roads stay open to traffic. The bike must be road-legal in every country crossed. Front and rear lights and a high-visibility vest are mandatory (vest on the ferry too), helmet always. Follow the official track between the Gates — shortcuts, skipped Gates or public/private transport to skip route sections lead to disqualification based on tracking data. Deviations are allowed only around real dangers or closures.",
    cerca: "rules highway code lights vest helmet mandatory track shortcut transport disqualification" },
  { id: "gates", tema: "The rules", icona: "🎫", titolo: "Gates and the Carnet de Passage",
    corpo: "Four mandatory Gates mark the road north — at each one you stamp the official Carnet de Passage card you receive at the start, and the final stamp waits at the North Cape. If a Gate is closed when you pass, your tracking validates the passage. The Carnet section of this app keeps them all in one place, with addresses, opening hours and your progress.",
    carnet: 1,
    cerca: "gate carnet passage stamp card mandatory munchen berlin granna rovaniemi" },
  { id: "ferry", tema: "On the route", icona: "⛴️", titolo: "The ferry to Sweden",
    ferry: 1,
    corpo: "",
    cerca: "ferry boat crossing swinoujscie ystad unity line polferries book terminal timetable poland sweden" },
  { id: "paesi", tema: "On the route", icona: "🌍", titolo: "Countries, money and SIM",
    corpo: "The route crosses seven countries. 112 is the emergency number everywhere along the way — in Norway, 113 connects you directly to medical emergency. Cards are accepted nearly everywhere in Scandinavia, so you need almost no cash — just remember Poland, Sweden and Norway have their own currencies.",
    paesi: 1,
    cerca: "countries currency money euro krona krone zloty emergency 112 113 sim roaming norway sweden finland poland" },
  { id: "sicurezza", tema: "On the route", icona: "🦺", titolo: "Safety first",
    corpo: "Roads are always open to traffic and the highway code applies in full. Be visible day and night — lights mounted on the bike are checked for every rider before the start. Take special care in the first stretch, when many cyclists share the road. Do not ride when you are too tired, and if a section feels wrong, stop and assess.",
    cerca: "safety traffic visible lights check start tired highway code" },
  { id: "nord", tema: "On the route", icona: "🏔️", titolo: "The far north is different",
    corpo: "In the last 600–700 km specialised assistance is very rare and distances between services grow to dozens of kilometres. Check the bike thoroughly before Lapland, carry roadside repair basics, and treat every open market as the resupply of the day. Above the Arctic Circle in high summer the sun barely sets — but cold, wind and sudden weather changes are real, especially on Magerøya island.",
    cerca: "north lapland assistance services distance arctic circle midnight sun cold magerya" },
  { id: "meteoist", tema: "On the route", icona: "🌦️", titolo: "Weather you can trust",
    corpo: "For the northern half of the route rely on the official meteorological institutes — their forecasts handle Arctic weather far better than generic apps. The Live section of this app shows the forecast along the route and where you are.",
    link: { testo: "Norwegian institute · met.no", url: "https://www.met.no/en" },
    link2: { testo: "Finnish institute · FMI", url: "https://en.ilmatieteenlaitos.fi/" },
    cerca: "weather forecast met.no fmi institute norway finland official" },
  { id: "arrivocape", tema: "The finish", icona: "🏁", titolo: "Arriving at the Cape",
    corpo: "The final stamp on your Carnet waits at the NC4K desk inside the Visitor Center — arrival is allowed from 11:00 on Thursday 6 August, after leaving Rovaniemi no earlier than 4 August 14:00. The Cape entrance is paid, but riders get 70% off — give your BIB or surname at the outside desk. The Visitor Center is open 11–01; outside those hours there is no indoor space, no food and no water. Lock the bike, celebrate with respect, and do not plan to camp at the Center.", // ✱ date 2026
    cerca: "finish arrival north cape visitor center desk stamp discount bib minimum time window" },
  { id: "finisher", tema: "The finish", icona: "🏅", titolo: "Finisher and Extra Time",
    corpo: "Finisher means reaching the Cape by 21:00 on Thursday 13 August. The Extra Time Finisher window — born for those riding around 150 km a day — stays open until Thursday 20 August, with arrivals registered automatically via the satellite app and live map. From 21 August arrivals are no longer registered.", // ✱ date 2026
    cerca: "finisher extra time window deadline registered satellite app arrival" },
  { id: "rientroinfo", tema: "Getting back home", icona: "🧭", titolo: "Plan the way back",
    corpo: "The ride ends at the Cape, the journey does not. Buses, ferries and flights from the far north — with the bike — deserve a plan made before you start.",
    rientro: 1,
    cerca: "back home return bus alta tromso rovaniemi flights box bike plan" },
  { id: "emergenze", tema: "Emergencies", icona: "🆘", titolo: "Emergencies",
    corpo: "For a medical emergency call 112 — it works in every country on the route (in Norway 113 is the direct medical line). The event is self-supported and there is no sweep vehicle. In case of accidents the staff manages communication following the wishes of the rider's family. From the Live section you can share your exact position with one tap.",
    cerca: "emergency 112 113 rescue accident help position share family communication" },
  { id: "dovedormire", tema: "Sleeping", icona: "🛏️", titolo: "Where riders sleep",
    corpo: "Self-supported means you choose — hotels, cabins, campsites or a bivy under the midnight sun. The Sleep section has a map with real prices and availability along the whole corridor, bookable from the app. In the far north book ahead when you can — beds are few and arrival weeks are busy.",
    cerca: "sleep hotel cabin campsite bivy book map night stay" }
],

live: {
  whip: {
    titolo: "Where everyone else is",
    testo: "The official live tracking map. See in real time where the riders are along the route.",
    nota: "",
    apri: "Open full screen"
  },
  gps: {
    titolo: "Where am I?",
    testo: "As soon as you open this screen the guide looks for your position and tells you which kilometre of the route you are at and what lies ahead — water, food, places to sleep — and the weather where you are. The route part lights up when the tracks are loaded into the app."
  }
},

dormire: {
  titolo: "Sleeping along the route",
  intro: "Around 20 nights of freedom — hotels, cabins and campsites from the Alps to the Arctic. Book the night before your start early, and use the map to lock in the northern nights, where beds are few.",
  stay22: {
    titolo: "Book from the map",
    testo: "The map opens on your start city for the night before the ride. Move it along the route to book any other night — what you see is bookable, with real prices. When the tracks are loaded, the route line will appear on the map too.",
    aid: "adventurelabsrl",
    campaign: "nc4kapp2027",
    venue: "Rovereto",
    lat: 45.8896, lng: 11.0440,
    checkin: "2026-07-23", checkout: "2026-07-24" // ✱ sovrascritti dalla partenza scelta
  },
  consigli: []
},

dopo: {
  titolo: "You made it to the top of Europe.",
  testo: "Take your photo at the globe, get your final stamp, breathe. Then one thing remains — getting home. Everything you need is in Getting back home.",
  azioni: [],
  prossimo: null
},

sponsor: { titolo: "", lista: [] },

meteo: {
  localita: [
    { nome: "Rovereto", lat: 45.889, lng: 11.044 },
    { nome: "München", lat: 48.137, lng: 11.575 },
    { nome: "Berlin", lat: 52.520, lng: 13.405 },
    { nome: "Świnoujście", lat: 53.910, lng: 14.247 },
    { nome: "Ystad", lat: 55.430, lng: 13.820 },
    { nome: "Gränna", lat: 58.025, lng: 14.467 },
    { nome: "Umeå", lat: 63.826, lng: 20.263 },
    { nome: "Rovaniemi", lat: 66.503, lng: 25.729 },
    { nome: "Alta", lat: 69.969, lng: 23.272 },
    { nome: "North Cape", lat: 71.171, lng: 25.784 }
  ],
  // ✱ finestra edizione 2026
  giorniEvento: ["2026-07-24","2026-07-25","2026-07-26","2026-07-27","2026-07-28","2026-07-29","2026-07-30","2026-07-31",
    "2026-08-01","2026-08-02","2026-08-03","2026-08-04","2026-08-05","2026-08-06","2026-08-07","2026-08-08","2026-08-09","2026-08-10",
    "2026-08-11","2026-08-12","2026-08-13","2026-08-14","2026-08-15","2026-08-16","2026-08-17","2026-08-18","2026-08-19","2026-08-20"]
},

ui: {
  stay22lang: "en",
  giorniSett: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
  countdown: { giorni: "days", ore: "hours", minuti: "minutes" },
  tabs: { home: "Home", percorso: "Route", info: "Info", dormire: "Sleep", live: "Live" },
  gate: {
    testo: "This guide is for participants only.|Enter the code you received in your confirmation email.",
    placeholder: "CODE", bottone: "Enter",
    errore: "Invalid code. Check your confirmation email."
  },
  startpick: {
    titolo: "Where do you start?",
    testo: "The guide shows dates, places, tracking PIN and mechanic for your start. You can change this any time.",
    cambia: "Change start"
  },
  installa: {
    titolo: "Keep the guide within reach",
    testo: "Save it to your Home screen. It becomes an icon on your phone — one tap and you are in, even with no signal in Lapland.",
    salva: "Save to phone", dopo: "Later",
    iosTitolo: "Save the guide on your iPhone",
    iosPassi: ["Tap the <b>Share</b> button at the bottom of Safari (the square with the arrow pointing up)",
               "Scroll and choose <b>\"Add to Home Screen\"</b>",
               "Tap <b>Add</b> and from then on the guide is an icon on your phone, one tap and you are in"],
    iosFatto: "Done"
  },
  avvisiTitolo: "Good to know right now",
  checklistTitolo: "Things to do, in order",
  checklistSotto: "Follow the order and tick what you complete. The list remembers you.",
  vai: "Go",
  trePercorsi: "The 9 official routes", vaiPercorsi: "Go to the routes",
  durante: {
    liveSotto: "Tap here to see where you are and what lies ahead to eat and sleep",
    emergenze: "Emergency · 112", condividi: "Share position",
    meteo: "Weather along the route", dormire: "Sleep tonight", info: "All the info",
    carnet: "My Carnet", rientro: "Way back home"
  },
  carnet: {
    titolo: "Carnet de Passage",
    sotto: "The four Gates and the finish — your road north, stamp by stamp.",
    apri: "Open the Carnet",
    fatto: "Stamped", dafare: "To stamp",
    prossimo: "Next Gate",
    tuttiFatti: "All stamped — the Cape is yours.",
    maps: "Open in Maps",
    nota: "Tick each Gate when you stamp the card — the app remembers your progress. Opening hours can change, check the Gate links for updates."
  },
  rientroUi: {
    apri: "Plan the way back",
    titolo: "Getting back home"
  },
  finestreTitolo: "The clock of the ride",
  pinTuo: "Your start PIN",
  cercaLabel: "Search",
  cercaTip: "Search everything in here: water, the rules, the Gates, beds, getting back home.",
  cercaGlobale: "Search all the information…",
  cercaNulla: "No results. Try another word.",
  cercaInfo: "Search the information…",
  percorsoScegli: "Your road north",
  percorsoIntro: "You start from |. The tracks live on Ride with GPS — press Join Event to unlock the collection, and study the legs here as they arrive in the app.",
  mappaAltimetria: "Map + elevation", gpx: "↓ GPX",
  inArrivo: {
    dati: "Km and elevation on RwGPS",
    traccia: "Track in app coming soon",
    mappa: "The route map lights up as soon as the tracks are loaded here.",
    live: "Live turns on when the tracks are loaded in the app. Meanwhile you can already check the weather along the route below."
  },
  prep: { apri: "Open the shop", codice: "Code", inArrivo: "Link and discount coming soon" },
  rv: {
    torna: "Routes",
    aiuto: "Drag your finger along the elevation profile and watch the point move on the map. Zoom in on the map to make more points appear.",
    partenza: "Start of the leg", arrivo: "End of the leg",
    mostrati: "| points shown, grouped into | markers — the number on a marker says how many are there",
    quiCiSono: "| points here", eAltri: "and | more", altriQui: "and | more here",
    prossimi: "Next | km", tuttoIlPercorso: "Whole leg",
    seiQui: "You are at km | · elevation | m",
    lontanoKm: "Nearest point of the route at km | · elevation | m",
    nessunPunto: "No points of this kind on this leg.",
    quota: "elevation",
    daQui: "From here to the end of the leg | km and | m of climbing"
  },
  insieme: "The legs and the Gates together",
  partenzaArrivo: "Start / Finish",
  servizi: "Services along the leg",
  serviziIntro: "Water, food and places to sleep near the track. The list says a place exists, not that it is open — for accommodation press <b>Book</b> and see real prices and availability on the map. In the far north, treat every point as precious.",
  filtri: { tutti: "All", a: "Water", m: "Food", d: "Sleep", b: "Bike shop" },
  conteggi: { m: "food", d: "stays", a: "fountains" },
  prenota: "Book",
  buco: "km with no water or food", bucoDettaglio: "from km | to km | — stock up before",
  serviziInArrivo: "The services list for this leg is being prepared, coming soon.",
  mappaTraccia: "The map shows your route line",
  caricamentoAlloggi: "Loading accommodation map…",
  mioPercorso: "My leg",
  attivaGps: "Turn on GPS",
  aggiornaPos: "Refresh my position",
  gpsCerco: "Finding your position…",
  gpsNo: "GPS not available on this device.",
  gpsNegato: "Cannot read your position. Check your phone permissions.",
  gpsLontano: "You are | km from leg |. The nearest point is at km |.",
  gpsPosizione: "You are around km | of | on leg | — | km to the end of the leg. Keep going! 💪",
  gpsQui: "You are here",
  condividiPos: "Share my position",
  condividiTesto: "My position on the NorthCape4000",
  davanti: "Ahead of you", tra: "in", km: "km", fontana: "fountain", fontane: "fountains", posti: "places", alloggi: "stays",
  meteoTitolo: "Weather", meteoDoveSono: "Weather where I am", meteoLocalita: "Along the route",
  meteoNota: "Preview with the coming days — during the event this table shows the event window.",
  meteoAdesso: "where you are now", vento: "wind", pioggia: "rain in the next hours",
  tramontaQui: "🌇 The sun sets here at",
  soleMezzanotte: "☀️ The sun does not set here right now — midnight sun. Watch the night cold anyway.",
  tramonto: "🌇 <b>At the North Cape today the sun sets at |</b>.",
  tramontoPolare: "☀️ <b>At the North Cape the sun does not set right now</b> — midnight sun. The night is bright, the cold is real.",
  tramontoOffline: "🌇 Sun times not available offline.",
  meteoOffline: "Weather unavailable, connection needed.",
  legenda: "NorthCape4000 · Guide in beta — it improves every week",
  searchExtra: {
    dormire: { t: "Sleeping along the route", s: "The accommodation map with prices and availability", k: "sleep book hotel stay night map campsite cabin booking" },
    live: { t: "Where am I / Weather", s: "GPS on the route, weather along the corridor", k: "live gps where am i position weather midnight sun ahead" },
    prep: { t: "Arrive prepared", s: "Training, bike, arctic kit and the shopping list", k: "preparation arrive prepared training discounts sponsors shopping list tyres bags saddle shoes helmet lock nutrition clothing lights vest vittoria miss grape selle italia northwave abus enervit rh sportler power bank" },
    carnet: { t: "Carnet de Passage", s: "The four Gates and the finish, stamp by stamp", k: "carnet gate stamp munchen berlin granna rovaniemi north cape passage card" },
    rientro: { t: "Getting back home", s: "Buses, ferries, flights and bike boxes from the far north", k: "back home return bus alta tromso rovaniemi flight box bike snelandia hurtigruten" }
  },
  poiSub: { ristorante: "restaurant", bar: "bar", "fast food": "fast food", pub: "pub",
            gelateria: "ice cream shop", supermercato: "supermarket", alimentari: "grocery",
            panificio: "bakery", fontana: "fountain", hotel: "hotel", "B&B": "B&B",
            ostello: "hostel", motel: "motel", rifugio: "mountain hut", bivacco: "bivouac hut",
            campeggio: "campsite", chalet: "chalet", appartamenti: "apartments",
            "negozio bici": "bike shop" }
},

}, // fine en

// ============================================================ ITALIANO
it: {

meta: {
  titolo: "NorthCape4000",
  kicker: "NorthCape4000 2026", // ✱ edizione X 2027 quando annunciata
  sottotitolo: "Rovereto / Berlino → Capo Nord",
  hub: "Capo Nord",
  fasi: { prima: "2026-07-01", durante: "2026-07-24", dopo: "2026-08-21" } // ✱
},

partenze: {
  rovereto: {
    nome: "Rovereto",
    etichetta: "Rovereto (Italia)",
    dettaglio: "NC4K · 4.000 km · Grand Depart 25 luglio",
    dataPartenza: "2026-07-25T08:00:00",
    luogo: "Progetto Manifattura, Piazza della Manifattura 1, 38068 Rovereto TN",
    maps: "https://maps.google.com/?q=Piazza+della+Manifattura+1+Rovereto",
    vigilia: "Venerdì 24 luglio · ritiro Event Pack 14:30–16:30 · meeting 16:30–18:00. Porta un documento e il tuo numero BIB.",
    giornoPartenza: "Sabato 25 luglio · ritrovo 7:30 · partenza di gruppo 8:00 da Piazza della Manifattura.",
    pinWhip: "ANCR-VAVR", // ✱ PIN 2026
    meccanico: {
      nome: "CheBici",
      testo: "Meccanico ufficiale della partenza di Rovereto. Postazione al meeting point venerdì 14:30–18:30 — le regolazioni veloci sono gratuite, i lavori complessi a tariffa speciale (ricambi esclusi). Per interventi grossi dopo il volo, il negozio è a 1,5 km dal meeting point.",
      indirizzo: "Località Le Fosse 1/D, 38060 Isera TN",
      tel: "+39 0464 873926",
      url: "https://www.chebici.it"
    },
    stay22: { lat: 45.8896, lng: 11.0440, venue: "Rovereto", checkin: "2026-07-23", checkout: "2026-07-24" } // ✱
  },
  berlino: {
    nome: "Berlino",
    etichetta: "Berlino (Germania)",
    dettaglio: "NC3000 · 3.000 km · partenza 30 luglio",
    dataPartenza: "2026-07-30T06:30:00",
    luogo: "Airport Tempelhof Feld – Visitor Center, Platz d. Luftbrücke 5, 12101 Berlino",
    maps: "https://maps.google.com/?q=Tempelhof+Feld+Visitor+Center+Platz+der+Luftbr%C3%BCcke+5+Berlin",
    vigilia: "Controlla l'email per i dettagli sul ritiro — il welcome pack viene consegnato alla partenza.",
    giornoPartenza: "Giovedì 30 luglio · rendez-vous obbligatorio alle 6:30 a Tempelhof Feld — welcome pack, briefing e via.",
    pinWhip: "ANCB-SHUN", // ✱ PIN 2026
    meccanico: {
      nome: "The Gentle Jaunt",
      testo: "Meccanico ufficiale della partenza di Berlino, a 6,4 km dalla Porta di Brandeburgo. Trattamento speciale su manodopera e ricambi grazie alla partnership Bombtrack, e aperto domenica 27 luglio per i rider NC. Scrivi o chiama in anticipo dicendo che sei un rider NorthCape4000.",
      indirizzo: "Simon-Dach-Straße 20, 10245 Berlino",
      tel: "+49 30 293 666 00",
      url: "https://thegentlejaunt.com/"
    },
    stay22: { lat: 52.4832, lng: 13.3878, venue: "Berlin Tempelhof", checkin: "2026-07-29", checkout: "2026-07-30" } // ✱
  }
},

intro: {
  titolo: "Più di una pedalata.",
  testo: "Una storia che si riscrive ogni anno. La NorthCape4000 è l'avventura ciclistica ultradistance più partecipata del mondo — rider da più di 48 paesi, una sola strada verso il tetto d'Europa. Non è una gara. Questa guida ti accompagna prima, durante e dopo il viaggio, e si aggiorna da sola — niente nuove versioni PDF da scaricare."
},

avvisi: [
  { testo: "Le tracce ufficiali vivono su Ride with GPS. Appena caricate anche qui troverai mappe, altimetrie e la lista dei servizi lungo il percorso — intanto usa Join Event su Ride with GPS per la navigazione." }
],

checklist: [
  { id: "partenza", testo: "1. Conferma la tua partenza",
    dettaglio: "Rovereto o Berlino — l'app ti mostra date, luoghi, PIN del tracking e meccanico della tua partenza. Puoi cambiarla quando vuoi da qui.",
    startpick: 1 },
  { id: "documenti", testo: "2. Controlla i documenti — visto entro il 31 marzo",
    dettaglio: "Tutto il percorso è in area UE/Schengen. Per i cittadini UE basta la carta d'identità; per gli extra-UE servono passaporto ed eventuale visto turistico. Se ti serve la lettera d'invito per il visto, richiedila entro il 31 marzo.",
    tab: "info" },
  { id: "certificato", testo: "3. Certificato medico entro fine maggio",
    dettaglio: "Il certificato medico agonistico è obbligatorio. Prenota la visita per tempo — la scadenza è fine maggio.",
    tab: "info" },
  { id: "whip", testo: "4. Attiva il tracking WHIP Live",
    dettaglio: "Obbligatorio e gratuito. Scarica l'app, entra nell'evento e inserisci il PIN della tua partenza — lo trovi nella sezione Info. Senza tracking niente validazione Finisher.",
    tab: "info" },
  { id: "rwgps", testo: "5. Fai Join Event su Ride with GPS",
    dettaglio: "Le tracce ufficiali vivono su Ride with GPS, con 4 mesi di premium gratis per i partecipanti. Premi Join Event — è quello che sblocca la collection dei percorsi.",
    tab: "percorso" },
  { id: "traghetto", testo: "6. Prenota il traghetto Świnoujście–Ystad",
    dettaglio: "L'unica traversata ammessa. Si prenota in autonomia, almeno 24 ore prima dell'imbarco — nella finestra dell'evento meglio muoversi in anticipo.",
    tab: "info" },
  { id: "prima-notte", testo: "7. Prenota la notte prima della partenza",
    dettaglio: "Centinaia di rider convergono sulla tua città di partenza negli stessi giorni. Prenota presto dalla mappa.",
    tab: "dormire" },
  { id: "preparato", testo: "8. Arriva preparato",
    dettaglio: "Gambe, bici, luci e strati artici. Qui sotto trovi i blocchi e la lista della spesa con gli sponsor del circuito.",
    prep: 1 },
  { id: "rientro", testo: "9. Pianifica il rientro",
    dettaglio: "La pedalata finisce a Capo Nord, il viaggio no. Voli e bus dal grande nord si riempiono — leggi la sezione Il rientro e organizzati prima di partire.",
    rientro: 1 }
],

preparazione: {
  titolo: "Arriva preparato",
  intro: "Quattromila chilometri non sono una gara, ma non perdonano niente. I rider che si godono di più la NorthCape4000 sono quelli che arrivano con gambe allenate, bici revisionata e gli strati giusti per il nord. Prepararsi è già parte del viaggio.",
  blocchi: [
    { icona: "route", titolo: "Allena i giorni consecutivi",
      testo: "Il motore che ti serve non è la velocità, è la ripetibilità — pedalare carico, un giorno dopo l'altro, per tre settimane. Nei mesi prima della partenza allunga gradualmente le uscite e metti nelle gambe giornate lunghe consecutive, possibilmente con la bici carica come sarà al via." },
    { icona: "bike", titolo: "Una bici pronta per 4.000 km",
      testo: "Revisione completa prima di partire — trasmissione, freni, ruote, gomme con vera protezione antiforatura. Ricorda che negli ultimi 600–700 km l'assistenza specializzata quasi non esiste, quindi impara le riparazioni di fortuna che potrebbero servirti. Le luci vengono controllate a tutti prima della partenza, montate sulla bici." },
    { icona: "cloud-sun-rain", titolo: "Vestiti per l'Artico",
      testo: "Attraverserai il caldo estivo del sud e notti sotto i dieci gradi oltre il Circolo Polare, dove il meteo cambia in fretta. Un antipioggia vero, guanti caldi e qualcosa per la testa sotto il casco si guadagnano il posto nelle borse. Gilet alta visibilità e luci anteriore/posteriore sono obbligatori per tutto l'evento." }
  ],
  acquisti: {
    titolo: "La lista della spesa",
    testo: "Quello che potrebbe servirti, voce per voce. Ogni voce ha lo sponsor del circuito con lo sconto dedicato ai partecipanti — link agli shop e codici arrivano qui all'apertura dell'edizione.",
    voci: [
      { id: "gilet", voce: "Gilet alta visibilità (obbligatorio)", sponsor: "RH+", url: null, codice: null },
      { id: "luci", voce: "Luci anteriore e posteriore (obbligatorie)", sponsor: "Sportler", url: null, codice: null },
      { id: "gomme", voce: "Gomme antiforatura", sponsor: "Vittoria", url: null, codice: null },
      { id: "borse", voce: "Borse da bikepacking", sponsor: "Miss Grape", url: null, codice: null },
      { id: "sella", voce: "Sella", sponsor: "Selle Italia", url: null, codice: null },
      { id: "scarpe", voce: "Scarpe", sponsor: "Northwave", url: null, codice: null },
      { id: "casco", voce: "Casco e antifurto", sponsor: "Abus", url: null, codice: null },
      { id: "nutrizione", voce: "Nutrizione", sponsor: "Enervit", url: null, codice: null },
      { id: "abbigliamento", voce: "Strati artici e antipioggia", sponsor: "RH+", url: null, codice: null },
      { id: "resto", voce: "Power bank e tutto il resto", sponsor: "Sportler", url: null, codice: null }
    ]
  }
},

tratte: [
  { id: "01", nome: "Route 01", breve: "01", sub: "Da Rovereto", partenza: "rovereto",
    colore: "#b45309", km: null, dplus: null, livello: "Partenti Rovereto", gpx: null,
    desc: "La prima delle tre tracce riservate ai partenti da Rovereto, fuori dalle Alpi e verso nord.",
    note: [] },
  { id: "02", nome: "Route 02", breve: "02", sub: "", partenza: "rovereto",
    colore: "#9a6d1f", km: null, dplus: null, livello: "Partenti Rovereto", gpx: null,
    desc: "Seconda tratta per i partenti da Rovereto.",
    note: [] },
  { id: "03", nome: "Route 03", breve: "03", sub: "Fino alla Porta di Brandeburgo", partenza: "rovereto",
    colore: "#6a994e", km: null, dplus: null, livello: "Partenti Rovereto", gpx: null,
    desc: "Terza tratta per i partenti da Rovereto — finisce sotto la Porta di Brandeburgo a Berlino, al Checkpoint 2.",
    note: [] },
  { id: "04r", nome: "Route 04", breve: "04", sub: "Berlino → Świnoujście", partenza: "rovereto",
    colore: "#2d6a4f", km: null, dplus: null, livello: "Partenti Rovereto", gpx: null,
    desc: "Dalla Porta di Brandeburgo al porto polacco di Świnoujście, da dove parte l'unica traversata ammessa verso la Svezia.",
    note: ["Prenota il traghetto in anticipo — partenze e operatori sono nella sezione Info"] },
  { id: "04b", nome: "Route 04", breve: "04", sub: "Tempelhof → Porta di Brandeburgo", partenza: "berlino",
    colore: "#2d6a4f", km: null, dplus: null, livello: "Partenti Berlino", gpx: null,
    desc: "La tratta d'apertura dei partenti da Berlino, da Tempelhof Feld alla Porta di Brandeburgo — da lì la strada verso nord è la stessa per tutti.",
    note: [] },
  { id: "05", nome: "Route 05", breve: "05", sub: "Svezia, da Ystad verso nord", partenza: "comune",
    colore: "#168aad", km: null, dplus: null, livello: "Tutti i rider", gpx: null,
    desc: "Giù dal traghetto a Ystad e dentro la Svezia — da qui a Capo Nord il percorso è lo stesso per tutti.",
    note: [] },
  { id: "06", nome: "Route 06", breve: "06", sub: "", partenza: "comune",
    colore: "#1272a0", km: null, dplus: null, livello: "Tutti i rider", gpx: null,
    desc: "Verso nord attraverso la Svezia.",
    note: [] },
  { id: "07", nome: "Route 07", breve: "07", sub: "", partenza: "comune",
    colore: "#00506f", km: null, dplus: null, livello: "Tutti i rider", gpx: null,
    desc: "La terra si allarga e i servizi si diradano — pianifica acqua e cibo in anticipo.",
    note: [] },
  { id: "08", nome: "Route 08", breve: "08", sub: "In Lapponia", partenza: "comune",
    colore: "#5e60ce", km: null, dplus: null, livello: "Tutti i rider", gpx: null,
    desc: "Oltre il Circolo Polare. Le distanze tra i servizi crescono — tratta ogni market aperto come l'occasione della giornata.",
    note: [] },
  { id: "09", nome: "Route 09", breve: "09", sub: "Verso Capo Nord", partenza: "comune",
    colore: "#7048e8", km: null, dplus: null, livello: "Tutti i rider", gpx: null,
    desc: "L'ultima tratta verso il tetto d'Europa, sull'isola di Magerøya — l'unico tratto davvero mosso del percorso, dove il meteo cambia senza preavviso.",
    note: [
      "Il Tunnel di Capo Nord è aperto alle bici — 6.875 m, scende a −212 m sotto il livello del mare, pendenza media 9%. Luci accese e nervi saldi, la risalita è lunga quanto la discesa",
      "A circa 20 km da Honningsvåg una deviazione di 3,5 km porta a Skarsvåg — tre campeggi attrezzati con lavanderia e ristoranti, niente supermercati",
      "Negli ultimi 600–700 km le possibilità di assistenza specializzata sono molto basse — controlla la bici prima di questo tratto e porta il necessario per riparazioni di fortuna"
    ] }
],

gates: [
  { id: "g1", num: "Gate 1", nome: "München", luogo: "Hotel Krone München",
    indirizzo: "Theresienhöhe 8, 80339 München",
    maps: "https://maps.google.com/?q=Hotel+Krone+M%C3%BCnchen+Theresienh%C3%B6he+8",
    orari: "Timbro disponibile 7:30–22:00",
    note: "Prenotando direttamente dal sito dell'hotel, il codice CAPE4000 dà uno sconto ai rider.",
    solo: "rovereto" },
  { id: "g2", num: "Gate 2", nome: "Berlino", luogo: "Tourist Information alla Porta di Brandeburgo",
    indirizzo: "Pariser Platz 1, Berlino",
    maps: "https://maps.google.com/?q=Tourist+Information+Pariser+Platz+1+Berlin",
    orari: "Tutti i giorni 10–18",
    note: "Per chi parte da Berlino è qui che il viaggio comincia — il timbro segna la strada.",
    solo: null },
  { id: "g3", num: "Gate 3", nome: "Gränna", luogo: "Gränna Museum (Svezia)",
    indirizzo: "Brahegatan 38–40, Gränna",
    maps: "https://maps.google.com/?q=Gr%C3%A4nna+Museum+Brahegatan+38+Gr%C3%A4nna",
    orari: "Mar–ven 10–16 · sab–dom 12–16 · lunedì chiuso",
    note: "Se il Gate è chiuso quando passi, il tracking vale come convalida — vai avanti.",
    solo: null },
  { id: "g4", num: "Gate 4", nome: "Rovaniemi", luogo: "Santa Claus Office (Finlandia)",
    indirizzo: "Joulumaantie 1, 96930 Rovaniemi",
    maps: "https://maps.google.com/?q=Santa+Claus+Office+Joulumaantie+1+Rovaniemi",
    orari: "Tutti i giorni 9–18 fino al 17 agosto, poi 9–17",
    note: "Puoi arrivare a Rovaniemi quando vuoi, ma non puoi lasciare il Gate 4 prima delle 14:00 del 4 agosto.", // ✱ 2026
    solo: null },
  { id: "arrivo", num: "Arrivo", nome: "Capo Nord", luogo: "Nordkapp Visitor Center",
    indirizzo: "Nordkapp, 71.170909, 25.783756",
    maps: "https://maps.google.com/?q=71.170909,25.783756",
    orari: "Desk NC4K 11–23 fino al 9 agosto · 11–21 dal 10 agosto · dal 14 agosto gli arrivi si registrano da soli via satellite app",
    note: "L'arrivo è consentito dalle 11:00 di giovedì 6 agosto. L'ingresso al Capo è a pagamento — dai il BIB o il cognome al desk esterno per lo sconto rider del 70%.", // ✱ 2026
    solo: null }
],

finestre: [
  { id: "g4min", quando: "2026-08-04T14:00:00", icona: "stamp",
    testo: "Dalle 14:00 del 4 agosto puoi lasciare il Gate 4 di Rovaniemi e pedalare il tratto finale." },
  { id: "ncmin", quando: "2026-08-06T11:00:00", icona: "flag",
    testo: "Dalle 11:00 del 6 agosto si apre l'arrivo a Capo Nord." },
  { id: "finisher", quando: "2026-08-13T21:00:00", icona: "medal",
    testo: "La finestra Finisher si chiude alle 21:00 del 13 agosto." },
  { id: "extra", quando: "2026-08-20T23:59:00", icona: "medal",
    testo: "La finestra Extra Time Finisher si chiude il 20 agosto. Gli arrivi dal 21 non vengono registrati." }
],

ferry: {
  titolo: "Il traghetto — Świnoujście → Ystad",
  testo: "L'unica traversata ammessa, dal porto polacco di Świnoujście a Ystad in Svezia. Si prenota in autonomia, almeno 24 ore prima dell'imbarco. La traversata dura 6–7 ore.",
  terminal: "Terminal Promowy Świnoujście, ul. Dworcowa 1, 72-606 Świnoujście — adiacente alla stazione ferroviaria del porto.",
  operatori: [
    { nome: "Unity Line", url: "https://www.unityline.eu/" },
    { nome: "Polferries", url: "https://polferries.com" }
  ],
  corse: [
    { ora: "12:30 → 19:00", nave: "Polferries m/f Varsovia", nota: "check-in 90 min prima" },
    { ora: "13:00 → 20:15", nave: "Unity Line m/f Polonia", nota: "check-in 120 min prima" },
    { ora: "22:30 → 06:15 (+1)", nave: "Polferries m/f Mazovia", nota: "notturna" },
    { ora: "23:00 → 06:30 (+1)", nave: "Unity Line m/f Skania", nota: "notturna" }
  ],
  corseNota: "Partenze giornaliere tipiche nella finestra evento 2026 — lo schema si ripete giorno dopo giorno. Controlla i siti degli operatori per il giorno esatto in cui prevedi di attraversare." // ✱
},

rientro: {
  titolo: "Il rientro",
  intro: "Come un alpinista in vetta, a Capo Nord sei solo a metà — devi ancora scendere. I collegamenti quassù sono pochi e nelle settimane degli arrivi si riempiono, quindi pianifica il ritorno prima ancora di partire. Lo staff non può organizzare il rientro per ogni destinazione — questa sezione ti dà le opzioni che funzionano.",
  passi: [
    { id: "vc", icona: "map-pin", titolo: "Primo passo — tornare a Honningsvåg",
      testo: "Dal 2025 il bus dal Visitor Center a Honningsvåg può essere ridotto o cancellato, e non tutti trovano posto il giorno dell'arrivo. La maggior parte dei rider si rifà i 34 km in bici — attraverso il tunnel che ormai conosci. In zona esistono taxi e possono essere un'opzione se hai chiuso col pedalare — chiedi al desk del Visitor Center.",
      righe: [] },
    { id: "alta", icona: "bus", titolo: "Corridoio A — bus per Alta (la via maestra)",
      testo: "Il bus pubblico dal centro di Honningsvåg (fermata Rådhus, a 30 m dal porto) copre i ~200 km fino ad Alta in circa 4h20 e ferma all'aeroporto di Alta. Le bici viaggiano senza scatolone — ruota anteriore smontata, borse tolte. Biglietti a bordo, senza prenotazione. Dall'aeroporto di Alta, voli diretti su Oslo.",
      righe: [
        "Feriali 06:50 · 12:15 · 15:05", // ✱ orari agosto 2026 dalla guida
        "Sabato 15:05 · domenica 09:15 e 15:05",
        "La corsa delle 15:05 opera tutti i giorni"
      ] },
    { id: "tromso", icona: "ship", titolo: "Corridoio B — traghetto costiero per Tromsø (lo scenico)",
      testo: "Le linee costiere (Hurtigruten, Havila) toccano Honningsvåg in direzione sud lungo i fiordi — per molti rider è il modo più bello di chiudere il viaggio. Tromsø ha molte più connessioni aeree di Alta. Orari southbound, prezzi e politica bici cambiano con la stagione — verifica e prenota direttamente con l'operatore prima di contarci.",
      righe: [] },
    { id: "rovaniemi", icona: "bus", titolo: "Corridoio C — a sud verso Rovaniemi (l'economico)",
      testo: "Rovaniemi la conosci già — è il Gate 4 — e i voli da lì via Helsinki sono spesso i più economici per tornare. Collegamenti bus estivi tra Honningsvåg e la Lapponia finlandese hanno operato nelle stagioni passate, ma cambiano di anno in anno — verifica tratte, date e trasporto bici prima di puntare su questo corridoio.",
      righe: [] },
    { id: "scatoloni", icona: "package", titolo: "Uno scatolone per la bici",
      testo: "Tornare in aereo significa imballare la bici. Ad Alta chiedi nei supermercati per scatoloni grandi o nei bike shop della città per un box da bici vero. A Honningsvåg, Intersport ha i bike box. Molti rider hanno trovato scatoloni generici anche in ferramenta. In ogni caso chiama in anticipo — e verifica sempre col vettore se la bici viaggia imballata o no.",
      righe: [
        "Bus per Alta — bici senza scatolone, ruota anteriore smontata",
        "Traghetto costiero — bici in genere benvenute, conferma in prenotazione",
        "Aereo — box o sacca bici obbligatori"
      ] }
  ],
  chiusa: "I collegamenti lassù possono cambiare con poco preavviso — la flessibilità fa parte dell'avventura."
},

paesi: [
  { id: "it", bandiera: "🇮🇹", nome: "Italia", valuta: "Euro (EUR)", em: "112", sim: "Roaming UE" },
  { id: "at", bandiera: "🇦🇹", nome: "Austria", valuta: "Euro (EUR)", em: "112", sim: "Roaming UE" },
  { id: "de", bandiera: "🇩🇪", nome: "Germania", valuta: "Euro (EUR)", em: "112", sim: "Roaming UE" },
  { id: "pl", bandiera: "🇵🇱", nome: "Polonia", valuta: "Złoty (PLN)", em: "112", sim: "Roaming UE", market: "Biedronka, Żabka, Lidl" },
  { id: "se", bandiera: "🇸🇪", nome: "Svezia", valuta: "Corona (SEK) — carte ovunque", em: "112", sim: "Roaming UE", market: "ICA, Coop, Willys" },
  { id: "fi", bandiera: "🇫🇮", nome: "Finlandia", valuta: "Euro (EUR)", em: "112", sim: "Roaming UE", market: "K-Market, S-Market, Sale" },
  { id: "no", bandiera: "🇳🇴", nome: "Norvegia", valuta: "Corona (NOK) — carte ovunque", em: "112 · sanitaria 113", sim: "Fuori UE — molti piani UE la includono, verifica il tuo", market: "Rema 1000, Kiwi, Coop, Joker" }
],

/* Live tracking WHIP. Embed identico a quello della home di northcape4000.com
   (iframe verso www.whip.live/event-tracking/<CODICE>, nessun X-Frame-Options).
   Stringa vuota = la finestra non compare per niente.
   ✱ NC4R26 e' il codice dell'edizione 2026: quando WHIP apre l'evento dell'anno
   dell'app va cambiato qui, in tutte e due le lingue. */
whipUrl: "https://www.whip.live/event-tracking/NC4R26",

infoCards: [
  { id: "canali", tema: "Canali ufficiali", icona: "📧", titolo: "Una sola email, niente DM",
    corpo: "Tutta la comunicazione ufficiale passa da info@northcape4000.com — scrivi lì e aggiungila ai mittenti sicuri. I DM sui social si perdono e non ricevono risposta. Non disiscriverti dalla newsletter, gli aggiornamenti importanti viaggiano da lì.",
    cerca: "email ufficiale contatto info@northcape4000.com dm social newsletter comunicazione" },
  { id: "whatsapp", tema: "Canali ufficiali", icona: "📣", titolo: "Broadcast WhatsApp + segnalazioni",
    corpo: "Durante l'evento un gruppo WhatsApp broadcast ufficiale porta gli aggiornamenti importanti — è in sola lettura. Se trovi un problema sul percorso (una strada chiusa, una deviazione pericolosa), manda un messaggio di TESTO in inglese al +39 345 3463624. Niente vocali, niente domande — lo staff rilancia a tutti le segnalazioni confermate.",
    link: { testo: "Salva il numero segnalazioni", url: "tel:+393453463624" },
    cerca: "whatsapp gruppo broadcast aggiornamenti segnalazione strada chiusa problema numero testo" },
  { id: "documenti", tema: "Prima di partire", icona: "🛂", titolo: "Documenti e visto",
    corpo: "Tutto il percorso resta in area UE/Schengen. I cittadini UE viaggiano con la carta d'identità. Gli extra-UE hanno bisogno del passaporto ed eventualmente di un visto turistico — se ti serve la lettera d'invito, richiedila dal form nell'email di iscrizione entro il 31 marzo.", // ✱ 2026
    cerca: "documenti carta identità passaporto visto schengen lettera invito scadenza marzo" },
  { id: "certificato", tema: "Prima di partire", icona: "🩺", titolo: "Certificato medico",
    corpo: "Il certificato medico agonistico è obbligatorio per partecipare. Prenota la visita per tempo e caricalo entro fine maggio — non ridurti alle ultime settimane.", // ✱
    cerca: "certificato medico agonistico obbligatorio caricare scadenza maggio" },
  { id: "whip", tema: "Prima di partire", icona: "🛰️", titolo: "Tracking WHIP Live",
    corpo: "Il tracking è obbligatorio, gratuito, e gira sul telefono con l'app WHIP Live. Scaricala, registrati, apri il link dell'evento, scegli il punto di partenza, tocca I AM A PARTICIPANT, inserisci il PIN della tua partenza e il BIB. Il PIN della tua partenza compare qui quando la confermi nell'app. Niente tracker alternativi, niente GPX caricati a posteriori — e non spegnere il telefono mentre pedali (le soste lunghe vanno bene, e per le notti all'aperto puoi mettere in pausa la posizione).",
    pin: 1,
    link: { testo: "Apri la pagina evento su WHIP", url: "https://www.whip.live/in/event/NC4R26" }, // ✱ 2026
    cerca: "whip live tracking pin app attivazione obbligatorio finisher validazione bib satellite" },
  { id: "tracce", tema: "Prima di partire", icona: "🗺️", titolo: "Le tracce ufficiali",
    corpo: "Il percorso vive su Ride with GPS, diviso in 9 route ufficiali — da 01 a 03 per i partenti da Rovereto, due versioni della 04, e da 05 a 09 comuni fino al Capo. Crea un account gratuito, premi Join Event (è quello che sblocca la collection) e manda le route al tuo dispositivo. I partecipanti hanno 4 mesi di premium RwGPS — mappe offline e navigazione vocale comprese.",
    cerca: "tracce percorso gpx ride with gps join event premium download navigazione collection" },
  { id: "meccanico", tema: "Prima di partire", icona: "🔧", titolo: "Il meccanico della tua partenza",
    corpo: "Tutte e due le partenze hanno un meccanico ufficiale con trattamento dedicato ai rider. I dettagli della tua partenza compaiono qui quando la confermi.",
    meccanico: 1,
    cerca: "meccanico bici assistenza chebici gentle jaunt partner partenza controllo" },
  { id: "regole", tema: "Le regole", icona: "📖", titolo: "Le regole del viaggio",
    corpo: "Rispetta il codice della strada — le strade restano aperte al traffico. La bici deve essere in regola in ogni paese attraversato. Luci anteriore e posteriore e gilet alta visibilità sono obbligatori (gilet anche sul traghetto), casco sempre. Segui la traccia ufficiale tra i Gate — scorciatoie, Gate saltati o mezzi pubblici/privati per saltare pezzi di percorso portano alla squalifica in base ai dati del tracking. Le deviazioni sono ammesse solo per pericoli reali o chiusure.",
    cerca: "regole codice strada luci gilet casco obbligatori traccia scorciatoia trasporti squalifica" },
  { id: "gates", tema: "Le regole", icona: "🎫", titolo: "I Gate e il Carnet de Passage",
    corpo: "Quattro Gate obbligatori segnano la strada verso nord — a ognuno timbri la card ufficiale Carnet de Passage che ricevi alla partenza, e l'ultimo timbro ti aspetta a Capo Nord. Se un Gate è chiuso quando passi, il tracking convalida il passaggio. La sezione Carnet di questa app li tiene tutti in un posto solo, con indirizzi, orari e i tuoi progressi.",
    carnet: 1,
    cerca: "gate carnet passage timbro card obbligatori munchen berlino granna rovaniemi" },
  { id: "ferry", tema: "Sul percorso", icona: "⛴️", titolo: "Il traghetto per la Svezia",
    ferry: 1,
    corpo: "",
    cerca: "traghetto traversata swinoujscie ystad unity line polferries prenotare terminal orari polonia svezia" },
  { id: "paesi", tema: "Sul percorso", icona: "🌍", titolo: "Paesi, soldi e SIM",
    corpo: "Il percorso attraversa sette paesi. Il 112 è il numero d'emergenza ovunque lungo la strada — in Norvegia il 113 ti collega direttamente all'emergenza sanitaria. In Scandinavia le carte si usano quasi ovunque, quindi di contanti ne servono pochissimi — ricorda solo che Polonia, Svezia e Norvegia hanno la loro valuta.",
    paesi: 1,
    cerca: "paesi valuta soldi euro corona zloty emergenza 112 113 sim roaming norvegia svezia finlandia polonia" },
  { id: "sicurezza", tema: "Sul percorso", icona: "🦺", titolo: "Prima la sicurezza",
    corpo: "Le strade sono sempre aperte al traffico e il codice della strada vale per intero. Fatti vedere giorno e notte — le luci montate sulla bici vengono controllate a tutti prima della partenza. Attenzione speciale al primo tratto, quando tanti ciclisti condividono la strada. Non pedalare se sei troppo stanco, e se un tratto non ti convince fermati e valuta.",
    cerca: "sicurezza traffico visibile luci controllo partenza stanchezza codice strada" },
  { id: "nord", tema: "Sul percorso", icona: "🏔️", titolo: "Il grande nord è un'altra cosa",
    corpo: "Negli ultimi 600–700 km l'assistenza specializzata è rarissima e le distanze tra i servizi crescono a decine di chilometri. Controlla a fondo la bici prima della Lapponia, porta il necessario per riparazioni di fortuna e tratta ogni market aperto come il rifornimento della giornata. Oltre il Circolo Polare in piena estate il sole quasi non tramonta — ma freddo, vento e cambi di meteo improvvisi sono reali, soprattutto sull'isola di Magerøya.",
    cerca: "nord lapponia assistenza servizi distanze circolo polare sole mezzanotte freddo mageroya" },
  { id: "meteoist", tema: "Sul percorso", icona: "🌦️", titolo: "Il meteo di cui fidarsi",
    corpo: "Per la metà nord del percorso affidati agli istituti meteorologici ufficiali — le loro previsioni reggono il meteo artico molto meglio delle app generiche. La sezione Live di questa app mostra le previsioni lungo il percorso e dove sei.",
    link: { testo: "Istituto norvegese · met.no", url: "https://www.met.no/en" },
    link2: { testo: "Istituto finlandese · FMI", url: "https://en.ilmatieteenlaitos.fi/" },
    cerca: "meteo previsioni met.no fmi istituto norvegia finlandia ufficiale" },
  { id: "arrivocape", tema: "L'arrivo", icona: "🏁", titolo: "Arrivare al Capo",
    corpo: "L'ultimo timbro sul Carnet ti aspetta al desk NC4K dentro il Visitor Center — l'arrivo è consentito dalle 11:00 di giovedì 6 agosto, dopo aver lasciato Rovaniemi non prima delle 14:00 del 4. L'ingresso al Capo è a pagamento, ma i rider hanno lo sconto del 70% — dai il BIB o il cognome al desk esterno. Il Visitor Center è aperto 11–01; fuori orario niente spazi al chiuso, niente cibo né acqua. Lega la bici, festeggia con rispetto, e non pensare di accamparti al Center.", // ✱ 2026
    cerca: "arrivo capo nord visitor center desk timbro sconto bib tempo minimo finestra" },
  { id: "finisher", tema: "L'arrivo", icona: "🏅", titolo: "Finisher ed Extra Time",
    corpo: "Finisher significa raggiungere il Capo entro le 21:00 di giovedì 13 agosto. La finestra Extra Time Finisher — nata per chi pedala sui 150 km al giorno — resta aperta fino a giovedì 20 agosto, con gli arrivi registrati automaticamente via satellite app e live map. Dal 21 agosto gli arrivi non vengono più registrati.", // ✱ 2026
    cerca: "finisher extra time finestra scadenza registrato satellite app arrivo" },
  { id: "rientroinfo", tema: "Il rientro", icona: "🧭", titolo: "Pianifica il ritorno",
    corpo: "La pedalata finisce al Capo, il viaggio no. Bus, traghetti e voli dal grande nord — con la bici — meritano un piano fatto prima di partire.",
    rientro: 1,
    cerca: "rientro ritorno casa bus alta tromso rovaniemi voli scatolone bici piano" },
  { id: "emergenze", tema: "Emergenze", icona: "🆘", titolo: "Emergenze",
    corpo: "Per un'emergenza sanitaria chiama il 112 — funziona in ogni paese del percorso (in Norvegia il 113 è la linea sanitaria diretta). L'evento è in autonomia e non c'è un mezzo scopa. In caso di incidenti lo staff gestisce la comunicazione seguendo le volontà della famiglia del rider. Dalla sezione Live puoi condividere la tua posizione esatta con un tocco.",
    cerca: "emergenza 112 113 soccorso incidente aiuto posizione condividere famiglia comunicazione" },
  { id: "dovedormire", tema: "Dormire", icona: "🛏️", titolo: "Dove dormono i rider",
    corpo: "In autonomia significa che scegli tu — hotel, cabin, campeggi o un bivacco sotto il sole di mezzanotte. La sezione Dormire ha la mappa con prezzi e disponibilità reali lungo tutto il corridoio, prenotabile dall'app. Nel grande nord prenota in anticipo quando puoi — i letti sono pochi e le settimane degli arrivi sono piene.",
    cerca: "dormire hotel cabin campeggio bivacco prenotare mappa notte" }
],

live: {
  whip: {
    titolo: "Dove sono gli altri",
    testo: "La mappa del live tracking ufficiale. Vedi in tempo reale dove sono i partecipanti lungo il percorso.",
    nota: "",
    apri: "Apri a schermo intero"
  },
  gps: {
    titolo: "Dove sono?",
    testo: "Appena apri questa schermata la guida cerca la tua posizione e ti dice a che chilometro del percorso sei e cosa hai davanti — acqua, cibo, posti per dormire — e che tempo fa dove sei. La parte sul percorso si accende quando le tracce vengono caricate nell'app."
  }
},

dormire: {
  titolo: "Dormire lungo il percorso",
  intro: "Una ventina di notti in libertà — hotel, cabin e campeggi dalle Alpi all'Artico. Prenota presto la notte prima della tua partenza, e usa la mappa per bloccare le notti del nord, dove i letti sono pochi.",
  stay22: {
    titolo: "Prenota dalla mappa",
    testo: "La mappa si apre sulla tua città di partenza per la notte prima del via. Spostala lungo il percorso per prenotare qualsiasi altra notte — quello che vedi è prenotabile, con prezzi reali. Quando le tracce saranno caricate, sulla mappa comparirà anche la linea del percorso.",
    aid: "adventurelabsrl",
    campaign: "nc4kapp2027",
    venue: "Rovereto",
    lat: 45.8896, lng: 11.0440,
    checkin: "2026-07-23", checkout: "2026-07-24" // ✱ sovrascritti dalla partenza scelta
  },
  consigli: []
},

dopo: {
  titolo: "Ce l'hai fatta. Sei sul tetto d'Europa.",
  testo: "Fatti la foto al globo, prenditi l'ultimo timbro, respira. Poi resta una cosa sola — tornare a casa. Tutto quello che ti serve è nella sezione Il rientro.",
  azioni: [],
  prossimo: null
},

sponsor: { titolo: "", lista: [] },

meteo: {
  localita: [
    { nome: "Rovereto", lat: 45.889, lng: 11.044 },
    { nome: "München", lat: 48.137, lng: 11.575 },
    { nome: "Berlino", lat: 52.520, lng: 13.405 },
    { nome: "Świnoujście", lat: 53.910, lng: 14.247 },
    { nome: "Ystad", lat: 55.430, lng: 13.820 },
    { nome: "Gränna", lat: 58.025, lng: 14.467 },
    { nome: "Umeå", lat: 63.826, lng: 20.263 },
    { nome: "Rovaniemi", lat: 66.503, lng: 25.729 },
    { nome: "Alta", lat: 69.969, lng: 23.272 },
    { nome: "Capo Nord", lat: 71.171, lng: 25.784 }
  ],
  giorniEvento: ["2026-07-24","2026-07-25","2026-07-26","2026-07-27","2026-07-28","2026-07-29","2026-07-30","2026-07-31",
    "2026-08-01","2026-08-02","2026-08-03","2026-08-04","2026-08-05","2026-08-06","2026-08-07","2026-08-08","2026-08-09","2026-08-10",
    "2026-08-11","2026-08-12","2026-08-13","2026-08-14","2026-08-15","2026-08-16","2026-08-17","2026-08-18","2026-08-19","2026-08-20"] // ✱
},

ui: {
  stay22lang: "it",
  giorniSett: ["Dom","Lun","Mar","Mer","Gio","Ven","Sab"],
  countdown: { giorni: "giorni", ore: "ore", minuti: "minuti" },
  tabs: { home: "Home", percorso: "Percorso", info: "Info", dormire: "Dormire", live: "Live" },
  gate: {
    testo: "Questa guida è riservata ai partecipanti.|Inserisci il codice che trovi nell'email di conferma.",
    placeholder: "CODICE", bottone: "Entra",
    errore: "Codice non valido. Controlla l'email di conferma."
  },
  startpick: {
    titolo: "Da dove parti?",
    testo: "La guida ti mostra date, luoghi, PIN del tracking e meccanico della tua partenza. Puoi cambiare quando vuoi.",
    cambia: "Cambia partenza"
  },
  installa: {
    titolo: "Tieni la guida a portata di mano",
    testo: "Salvala sulla schermata Home. Diventa un'icona sul telefono — un tocco e sei dentro, anche senza segnale in Lapponia.",
    salva: "Salva sul telefono", dopo: "Più tardi",
    iosTitolo: "Salva la guida sull'iPhone",
    iosPassi: ["Tocca il tasto <b>Condividi</b> in basso in Safari (il quadrato con la freccia verso l'alto)",
               "Scorri e scegli <b>\"Aggiungi alla schermata Home\"</b>",
               "Tocca <b>Aggiungi</b> e da quel momento la guida è un'icona sul telefono, un tocco e sei dentro"],
    iosFatto: "Fatto"
  },
  avvisiTitolo: "Da sapere adesso",
  checklistTitolo: "Le cose da fare, in ordine",
  checklistSotto: "Segui l'ordine e spunta quello che completi. La lista si ricorda di te.",
  vai: "Vai",
  trePercorsi: "Le 9 route ufficiali", vaiPercorsi: "Vai ai percorsi",
  durante: {
    liveSotto: "Tocca qui e scopri dove sei e cosa hai davanti da mangiare e da dormire",
    emergenze: "Emergenze · 112", condividi: "Condividi posizione",
    meteo: "Meteo lungo il percorso", dormire: "Dormire stanotte", info: "Tutte le info",
    carnet: "Il mio Carnet", rientro: "Il rientro"
  },
  carnet: {
    titolo: "Carnet de Passage",
    sotto: "I quattro Gate e l'arrivo — la tua strada verso nord, timbro dopo timbro.",
    apri: "Apri il Carnet",
    fatto: "Timbrato", dafare: "Da timbrare",
    prossimo: "Prossimo Gate",
    tuttiFatti: "Tutti timbrati — il Capo è tuo.",
    maps: "Apri in Maps",
    nota: "Spunta ogni Gate quando timbri la card — l'app si ricorda i tuoi progressi. Gli orari possono cambiare, controlla i link dei Gate per gli aggiornamenti."
  },
  rientroUi: {
    apri: "Pianifica il rientro",
    titolo: "Il rientro"
  },
  finestreTitolo: "L'orologio del viaggio",
  pinTuo: "Il PIN della tua partenza",
  cercaLabel: "Cerca",
  cercaTip: "Qui dentro cerchi tutto: acqua, regole, i Gate, alloggi, il rientro.",
  cercaGlobale: "Cerca fra tutte le informazioni…",
  cercaNulla: "Nessun risultato. Prova con un'altra parola.",
  cercaInfo: "Cerca nelle informazioni…",
  percorsoScegli: "La tua strada verso nord",
  percorsoIntro: "Parti da |. Le tracce vivono su Ride with GPS — premi Join Event per sbloccare la collection, e studia le tratte qui man mano che arrivano nell'app.",
  mappaAltimetria: "Mappa + altimetria", gpx: "↓ GPX",
  inArrivo: {
    dati: "Km e dislivello su RwGPS",
    traccia: "Traccia in app in arrivo",
    mappa: "La mappa dei percorsi si accende appena carichiamo le tracce qui.",
    live: "Il Live si accende quando le tracce saranno caricate nell'app. Intanto qui sotto trovi già il meteo lungo il percorso."
  },
  prep: { apri: "Apri lo shop", codice: "Codice", inArrivo: "Link e sconto in arrivo" },
  rv: {
    torna: "Percorsi",
    aiuto: "Trascina il dito sull'altimetria e vedi il punto muoversi sulla mappa. Sulla mappa ingrandisci per far comparire più punti.",
    partenza: "Inizio tratta", arrivo: "Fine tratta",
    mostrati: "| punti in vista, raggruppati in | segni — il numero sul segno dice quanti ce ne sono lì",
    quiCiSono: "Qui ci sono | punti", eAltri: "e altri |", altriQui: "e altri | qui",
    prossimi: "Prossimi | km", tuttoIlPercorso: "Tutta la tratta",
    seiQui: "Sei al km | · quota | m",
    lontanoKm: "Punto più vicino del percorso al km | · quota | m",
    nessunPunto: "Nessun punto di questo tipo su questa tratta.",
    quota: "quota",
    daQui: "Da qui a fine tratta | km e | m di dislivello"
  },
  insieme: "Le tratte e i Gate insieme",
  partenzaArrivo: "Partenza / Arrivo",
  servizi: "Servizi lungo la tratta",
  serviziIntro: "Acqua, cibo e alloggi vicino alla traccia. La lista dice che un posto esiste, non che è aperto — per gli alloggi premi <b>Prenota</b> e vedi prezzi e disponibilità reali sulla mappa. Nel grande nord tratta ogni punto come prezioso.",
  filtri: { tutti: "Tutto", a: "Acqua", m: "Mangiare", d: "Dormire", b: "Bike shop" },
  conteggi: { m: "mangiare", d: "alloggi", a: "fontane" },
  prenota: "Prenota",
  buco: "km senza acqua né cibo", bucoDettaglio: "dal km | al km | — fai scorta prima",
  serviziInArrivo: "La lista servizi di questa tratta è in preparazione, arriva a breve.",
  mappaTraccia: "La mappa mostra la traccia del tuo percorso",
  caricamentoAlloggi: "Caricamento mappa alloggi…",
  mioPercorso: "La mia tratta",
  attivaGps: "Attiva il GPS",
  aggiornaPos: "Aggiorna la posizione",
  gpsCerco: "Ricerca posizione…",
  gpsNo: "GPS non disponibile su questo dispositivo.",
  gpsNegato: "Non riesco a leggere la posizione. Controlla i permessi del telefono.",
  gpsLontano: "Sei a | km dalla tratta |. Il punto più vicino è al km |.",
  gpsPosizione: "Sei circa al km | di | della tratta | — mancano | km a fine tratta. Forza! 💪",
  gpsQui: "Sei qui",
  condividiPos: "Condividi la posizione",
  condividiTesto: "La mia posizione sulla NorthCape4000",
  davanti: "Davanti a te", tra: "tra", km: "km", fontana: "fontana", fontane: "fontane", posti: "posti", alloggi: "alloggi",
  meteoTitolo: "Meteo", meteoDoveSono: "Meteo dove sono", meteoLocalita: "Lungo il percorso",
  meteoNota: "Anteprima con i prossimi giorni — durante l'evento questa tabella mostra la finestra dell'evento.",
  meteoAdesso: "dove sei adesso", vento: "vento", pioggia: "pioggia nelle prossime ore",
  tramontaQui: "🌇 Il sole qui tramonta alle",
  soleMezzanotte: "☀️ Il sole qui adesso non tramonta — sole di mezzanotte. Occhio comunque al freddo notturno.",
  tramonto: "🌇 <b>A Capo Nord oggi il sole tramonta alle |</b>.",
  tramontoPolare: "☀️ <b>A Capo Nord il sole in questi giorni non tramonta</b> — sole di mezzanotte. La notte è chiara, il freddo è vero.",
  tramontoOffline: "🌇 Orari del sole non disponibili offline.",
  meteoOffline: "Meteo non raggiungibile, serve connessione.",
  legenda: "NorthCape4000 · Guida in versione beta — la miglioriamo ogni settimana",
  searchExtra: {
    dormire: { t: "Dormire lungo il percorso", s: "La mappa alloggi con prezzi e disponibilità", k: "dormire prenotare hotel alloggio notte mappa campeggio cabin booking prenotazione" },
    live: { t: "Dove sono / Meteo", s: "GPS sul percorso, meteo lungo il corridoio", k: "live gps dove sono posizione meteo sole mezzanotte davanti" },
    prep: { t: "Arriva preparato", s: "Allenamento, bici, kit artico e la lista della spesa", k: "preparazione arriva preparato allenamento sconti sponsor acquisti lista spesa gomme borse sella scarpe casco antifurto nutrizione abbigliamento luci gilet vittoria miss grape selle italia northwave abus enervit rh sportler power bank" },
    carnet: { t: "Carnet de Passage", s: "I quattro Gate e l'arrivo, timbro dopo timbro", k: "carnet gate timbro munchen berlino granna rovaniemi capo nord passage card" },
    rientro: { t: "Il rientro", s: "Bus, traghetti, voli e scatoloni dal grande nord", k: "rientro ritorno casa bus alta tromso rovaniemi volo scatolone bici snelandia hurtigruten" }
  },
  poiSub: {}
}

} // fine it

};
