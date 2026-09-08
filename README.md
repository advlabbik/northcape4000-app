# NorthCape4000 App

Web app (PWA) che accompagna i partecipanti della **NorthCape4000** — l'avventura ultradistance da Rovereto/Berlino a Capo Nord — prima, durante e dopo l'evento. Sostituisce la Rider Guide su Canva (EN-only, 7 versioni re-inviate via email nel 2026) con **un solo link a contenuto sempre aggiornato**.

**Derivata da [`advlabbik/tuscany-trail-app`](https://github.com/advlabbik/tuscany-trail-app)** (a sua volta figlia di [`tg-guida`](https://github.com/advlabbik/tg-guida)): stessa architettura, contenuti e palette rifatti per la NC4K. Documento di progettazione completo: `Piano_App_NC4K_15ago2026.md` nella cartella Cowork "Sviluppo del business degli eventi".

Vanilla JS, nessun build step: `index.html` + file dati/logica/stile caricati come script globali. Nessun bundler, nessuna dipendenza npm.

## Le differenze strutturali rispetto a tuscany-trail-app

| Cosa | Come |
|---|---|
| **Lingua** | QUI L'INGLESE COMANDA (84% stranieri, guida ufficiale EN-only). Default `en`, italiano secondario. `content.js` ha `en` prima di `it` |
| **Due partenze** | Rovereto (NC4K, 25/7) e Berlino (NC3000, 30/7). Overlay di scelta al primo avvio (`nc-start` in localStorage) — pilota countdown, PIN WHIP, meccanico, tratte visibili, mappa Dormire |
| **`tratte[]` invece di `percorsi[]`** | 9 route ufficiali 01–09 + la variante 04 di Berlino (id `04r`/`04b`), con campo `partenza: rovereto\|berlino\|comune` |
| **`gates[]` + Carnet** | I 4 Gate + l'arrivo in una vista dedicata (#carnetview) con spunte manuali (`nc-carnet`), indirizzi tap-to-Maps, orari, note. Card di avanzamento in Home e Percorso |
| **`finestre[]`** | Le date-chiave (min partenza Gate 4, min/max Nordkapp, Finisher, Extra Time) mostrate in Home durante quando non ancora scadute |
| **Capitolo Rientro** | Tema dedicato dentro Info (`rientrosec`) + card in Home dopo: bus Alta, traghetto Tromsø, corridoio Rovaniemi, scatoloni, bici sui mezzi |
| **Meteo polare** | 10 località da Rovereto a Capo Nord, `timezone=auto` (3 fusi), max 7 colonne; widget sole con gestione **sole di mezzanotte** (daylight ≥ 24h ⇒ niente orario tramonto) |
| **Ferry** | Card dedicata in Info con operatori, terminal e partenze tipiche 2026 |

## Come si apre

Serve un server statico qualsiasi (serve HTTPS/localhost per geolocalizzazione e service worker):

```bash
python -m http.server 8000
```

Poi apri `index.html`. Il codice di accesso demo è `NC4K2027` (✱ segnaposto, vedi `#gate` in `index.html`). La barra per cambiare fase (prima/durante/dopo) si attiva con `?demo=1`. Al primo accesso l'app chiede la partenza (Rovereto/Berlino).

**Usa questo per vedere l'effetto di una modifica prima di pushare.** `main` fa deploy automatico su GitHub Pages, cioè in produzione.

## Struttura

| File/cartella | Contenuto |
|---|---|
| `index.html` | Markup + tutta la logica (tab, gate, scelta partenza, vista Carnet, vista percorso, GPS live, meteo polare, ricerca, PWA) |
| `content.js` | `window.CONTENT.en` / `.it` — tutti i testi, bilingue con **EN che comanda**. Contiene `partenze`, `tratte`, `gates`, `finestre`, `ferry`, `rientro`, `paesi`, `infoCards`, `preparazione` |
| `tracks.js` / `poi.js` | **Oggi vuoti**: si generano con gli script quando arrivano i GPX (le tracce vivono su RwGPS). POI: leggere PRIMA `docs/generazione-poi.md` — c'è la sezione NC4K (per tratta, nord prima, corridoi larghi) |
| `styles.css` | Design system. Palette NC4K dal sito ufficiale (blu petrolio `#00506f`, rosso `#c8090d`, teal, fondi freddi) — i **nomi** dei token restano quelli di tg-guida (`--lime` = primario, oggi blu NC4K) |
| `icons.js` + `icons/sprite.svg` | Icone Lucide via sprite (aggiunte stamp, ship, bus, package, medal, clock, globe, mail, id-card) |
| `assets/` | `nc-logo.svg` / `nc-logo-white.svg` — **wordmark segnaposto ✱**, da sostituire col logo ufficiale |
| `scripts/` | `gen_tracks.py` (GPX → tracks.js) e `gen_poi.py` (Overpass → poi.js), route-agnostici |
| `manifest.webmanifest`, `sw.js` | PWA + service worker network-first. **Bumpare `CACHE` in `sw.js` a ogni modifica dei file** |

## Stato attuale (15 agosto 2026) — prototipo, non inviato ai partecipanti

Fatto: contenuti bilingui EN/IT dal porting della Riders Guide 2026 V1.6 (mappa di porting nel documento di progettazione, §6), due partenze con scelta persistente, sezione Carnet, capitolo Rientro, finestre temporali, ferry, schede-paese, Arriva preparato in versione NC4K (gilet e luci obbligatori in cima), meteo lungo il corridoio con gestione artica, mappa Stay22 sulla città di partenza.

Le tracce non ci sono ancora e l'app lo dichiara — bottoni "Track in app coming soon", minimappa spenta, Live che spiega quando si accende. Non è uno stato rotto, è lo stato comunicato.

**⚠️ Tutti i dati sono dell'edizione 2026** (date, orari, PIN, link WHIP): l'app nasce così per progettare sui dati veri, e si aggiorna quando l'organizzazione chiude l'edizione X 2027. Ogni dato da aggiornare è marcato `✱` nei commenti: `grep -n '✱' content.js index.html styles.css` per l'elenco.

### In sospeso, con la dipendenza che li blocca (dal piano §8)

| Cosa | Chi sblocca |
|---|---|
| Date/orari/PIN edizione X 2027 (oggi tutto 2026 ✱) | organizzazione |
| Logo e palette ufficiali per l'app (oggi wordmark ✱ + colori letti dal sito) | Alessio |
| Lingue definitive (oggi EN+IT; il tedesco — 171 rider — è da decidere) | Andrea |
| Codice di accesso reale (oggi `NC4K2027` ✱) | Andrea |
| Tracce GPX per app (accordo RwGPS €12,9k/anno: **rileggere il contratto** prima di decidere quanto mostrare in-app — compromesso CiT: studio su mappa nostra, navigazione su RwGPS) | Andrea/contratto |
| POI per tratta (pipeline pronta, vedi `docs/generazione-poi.md` sezione NC4K) | dopo i GPX |
| Categoria bike shop nel gen_poi (da portare da `cycling-in-tuscany`, POI v2) | sessione dedicata |
| Bus Honningsvåg–Alta 2027 + spike API Entur (orari live con fallback statico) | verifica snelandia.no / entur.no |
| Taxi Honningsvåg/Nordkapp (numeri, bici a bordo) — non in guida, valore nostro | ricerca + telefonate |
| Traghetto costiero Honningsvåg→Tromsø (orari southbound, bici, prezzi) | hurtigruten.com / havilavoyages.com |
| Bus estivi Honningsvåg→Rovaniemi (esistenza 2027) | Eskelisen / Arctic Route |
| Orari ferry 2027 (oggi tabella 2026 ✱) | operatori, a marzo |
| WHIP confermato 2027 + funzionamento "satellite app" arrivi | organizzazione |
| Notifiche push (23 giorni di evento: massimo senso qui) | progetto Supabase dedicato NC4K — non riusare quello del Trentino |
| Woo northcape4000.com non collegato al Marketing Hub (ordini mai sincati) | fix pipeline — senza, il lancio dell'1/12 non è misurabile |

## Quando arrivano i GPX

1. Copia i file in `gpx/` (nome consigliato `nc4k-2027-05.gpx` ecc.).
2. Genera le tracce per tratta — le chiavi sono gli id di `content.js` (`01`…`09`, `04r`, `04b`):
   ```bash
   python scripts/gen_tracks.py 05="gpx/nc4k-2027-05.gpx"
   ```
3. In `content.js` imposta `tratte[].gpx` al percorso del file — in **tutte e due le lingue**.
4. Genera i POI **per tratta, partendo dal nord**: prima leggi `docs/generazione-poi.md` (sezione NC4K in testa).
5. Bumpa `CACHE` in `sw.js`.
6. Verifica in locale, poi branch → merge su `main`.

I km/D+ ufficiali per tratta arrivano da RwGPS/organizzazione — **mai ricalcolarli dal GPX**.

## Regole di scrittura dei testi (decisioni di Andrea)

- **Mai i due punti `:` nella prosa**, in nessuna lingua (ok solo negli orari tipo 14:30).
- Nell'app c'è **solo quello che è stato comunicato** ai partecipanti. Le voci del Rientro non presenti in guida (Tromsø, Rovaniemi, taxi) sono scritte senza orari/prezzi inventati e con l'invito esplicito a verificare con l'operatore.
- Bilingue: ogni testo nuovo va in **entrambe** le lingue in `content.js`, EN per primo.
- **Airbnb non si mette.** Nessun pulsante o link esterno, mai (regola 15/8/2026, vale per tutti i progetti).
- Le scadenze (codici sconto, promo) sono **campi**, non testo: il codice Vittoria 2026 è rimasto in guida con la scadenza vecchia per 7 versioni — errore da non replicare.

## Stay22

Mappa in Dormire con AID aziendale **`adventurelabsrl`** (quello che incassa le commissioni — non cambiarlo) e campagna **`nc4kapp2027`**. La mappa si centra sulla **città della partenza scelta** (Rovereto/Berlino) con check-in la notte prima del via; il potenziale vero sono le ~20 notti lungo tutto il corridoio (sul TG la mappa Stay22 ha fatto 38 prenotazioni in 48h su ~500 iscritti). `maincolor 00506F`.

## Deploy e metodo di lavoro

- Deploy automatico su **GitHub Pages da `main`** (produzione). Verificare **sempre in locale prima** di pushare.
- **Branch di vita breve → verifica → merge su `main`**. Prima di ogni pubblicazione grossa, **tag di ritorno** su `main` (rollback = push della tag vecchia con force).
- `git pull` sempre prima di pushare (Francesco lavora in parallelo).
- La build di Pages ogni tanto non parte da sola: se dopo qualche minuto il sito serve la versione vecchia, un commit vuoto la risveglia.
- README e issue si aggiornano **come parte del lavoro**, non dopo.

## Trappole note (ereditate da tg-guida/tuscany-trail-app)

- La traccia di `tracks.js` è semplificata e misura il 2-3% in meno del GPX; `routeGeom()` riallinea coi POI àncora. **Km e D+ ufficiali mai dal GPX.**
- `tratte[].dplus` è **testo formattato** per lingua; `km` è un numero o `null` (l'interfaccia mostra "in arrivo" da sola).
- `fitBounds` sulla vista percorso sempre con `animate:false`.
- Bumpare sempre `CACHE` in `sw.js`, o chi ha l'app installata resta indietro di una versione.
- Le chiavi `localStorage` sono prefissate **`nc-`**: tg-guida (`tg-`) e tuscany-trail-app (`tt-`) condividono l'origin `advlabbik.github.io` — senza prefisso ci si pesta i piedi.
- Frecce direzionali dentro la mappa Stay22: già provate e scartate (Stay22 le rende come pallini).
- **Marker delle mappe — regola condivisa con tutti i progetti BAS** (imparata a spese di `cycling-in-tuscany`, due bug identici il 18/8/2026). Il posizionamento del marker lo fa la libreria con una sua classe (`.leaflet-marker-icon` qui, `.maplibregl-marker` in MapLibre): **mai dichiarare `position`** sull'elemento passato al marker e **mai riassegnare `className`** su un marker già sulla mappa — l'attributo intero cancella le classi della libreria. Solo `classList.add/remove/toggle`. Sintomo: i pin lasciano il tracciato, vanno **in diagonale** e finiscono fuori mappa. Qui non capita perché al cambio filtro si ricostruiscono i layer: **è il metodo giusto, tenerlo.** Spiegazione estesa nel README di `advlabbik/cycling-in-tuscany`.

## Live — il GPS accende anche il meteo, e la finestra WHIP (19 agosto 2026)

Due modifiche decise da Andrea, uguali in tutte le app della famiglia.

**Un tocco solo per posizione e meteo.** Il tasto *Attiva il GPS* del pannello
"Dove sono?" ora chiama anche `meteoGPS()`. Il permesso di posizione e' lo stesso,
chiederlo due volte era lavoro inutile per chi e' in sella. `meteoGPS()` scrive in
due riquadri quando ci sono — `#gpsmeteo`, dentro il pannello GPS, e `#meteogps`,
nella card Meteo piu' in basso — passando dai setter `box.testo` / `box.html`.
Il testo del pannello lo dice, in italiano e in inglese.

**Finestra WHIP nel Live.** Card `#whipsec` con l'iframe del live tracking
ufficiale, lo stesso embed usato sulla home di northcape4000.com
(`https://www.whip.live/event-tracking/<CODICE>`; verificato il 19/8 che non manda
ne' `X-Frame-Options` ne' `frame-ancestors`, quindi si incorpora ovunque).
L'URL sta in `content.js` come `whipUrl`, **una riga per lingua**: se e' stringa
vuota la card non viene proprio generata, cosi' un evento senza codice non mostra
una pagina rotta. Testi in `live.whip` (titolo, testo, nota, apri).

**Codice evento** — `whipUrl` punta a `NC4R26`, il codice dell'edizione 2026 (✱): va aggiornato con quello dell'edizione dell'app quando WHIP lo apre.

## Tre correzioni d'uso, portate dalle app sorelle (8 settembre 2026, branch `cerca-info-live-posizione`)

Nate su `tuscany-trail-app` da tre osservazioni di Andrea, portate poi su
`tg-guida` e qui. Un commit per correzione, cherry-pick dagli altri repo.

1. **Il tasto Cerca si vede** — era una lente grigia fra elementi grigi. Ora e'
   in accento con la parola scritta accanto alla lente; sotto i 360 px resta la
   sola lente, colorata. Alla prima apertura un fumetto dice a cosa serve, con
   esempi presi da questa app (acqua, regole, i Gate, alloggi, il rientro); si
   chiude al tocco o da solo dopo 7 secondi e non torna piu' (`nc-cerca-visto`).
   Il pallino delle novita' e' passato a rosso e il logo sa restringersi:
   a 375 px col tasto scritto per esteso altrimenti finiva fuori schermo.
   Testi: `cercaLabel`, `cercaTip` (EN+IT).

2. **Le schede delle Informazioni tornano chiuse** — lista di titoli, si tocca
   quella che serve. Testata come bottone (`div` + `role="button"` +
   `aria-expanded`, Invio e Barra spaziatrice a mano), freccia in CSS, nessuna
   icona nuova nello sprite. Chi arriva da una ricerca globale trova la scheda
   aperta (`apriInfoCard`). **Due cose specifiche di questa app:** i contenuti
   "vivi" di `infoExtra()` (PIN WHIP, meccanico della partenza scelta, tabella
   del traghetto, schede paese, accesso al Carnet) e il secondo link stanno
   dentro il corpo che si apre; e le card del **Rientro** — quelle dei passi
   hanno la testata apribile come le altre, mentre l'intro e la chiusa, che
   testata non ce l'hanno, nascono con la classe `open`: senza, il corpo
   nascosto le farebbe sparire e non ci sarebbe modo di riaprirle.

3. **Il Live prende la posizione da solo** — l'apertura della tab chiede la
   posizione e con lo stesso permesso accende il meteo. Tutto passa da
   `avviaLive(forza)`, che alza il flag **prima** di `startGPS()` — che a sua
   volta chiama `openTab('live')` e altrimenti rientrerebbe all'infinito — e
   parte una volta sola per sessione; anche `data-gps` e `data-share` passano
   di li'. Il pulsante resta e forza il riavvio, e dal primo fix si chiama
   "Refresh my position" (`aggiornaPos`, EN+IT). Qui `TRACKS` e' vuoto: nel
   Live si vede il meteo e il messaggio che le tracce arrivano, che e' giusto.

Collaudo dell'8/9 in locale a 375 px con posizione simulata: fumetto, schede
info con PIN e Carnet dentro il corpo che si apre, card del Rientro (intro e
chiusa restano visibili, i cinque passi si aprono a tocco), e Live col meteo
al primo fix. Service worker a `nc4k-app-v3`.

## A cosa servono le app degli eventi (Andrea, 19 agosto 2026)

Cornice valida per tutte le app evento BAS, comprese quelle non ancora nate — da rileggere prima di aggiungere o togliere qualcosa.

L'app serve a **restare attaccati al cliente dal momento dell'iscrizione fino alla fine dell'evento**. In quella finestra il partecipante ci dà la sua attenzione, che è la cosa più preziosa che ha, e non ce la dà nessun altro canale. Quell'attenzione si spende **bilanciando utilità e vendita**.

- **Utilità** — dentro ci devono essere tutte le informazioni e gli strumenti per arrivare preparati e vivere al meglio la propria avventura in bicicletta. È la parte che si guadagna l'attenzione; senza, l'app non viene aperta e non c'è niente da bilanciare.
- **Vendita** — chi è già dentro deve poter spendere altri soldi con noi, in tre modi soltanto — fargli **scoprire un altro evento**, **agganciarlo alla Bike Adventure Series** (la serie, non il singolo evento), oppure **tutti e due insieme**, per esempio la BAS presentata con il link a un articolo che gli è davvero utile. Il contenuto utile è il veicolo della vendita, non il suo contorno.
- **B2B con intelligenza** — i partner entrano dentro un punto di forza per chi pedala, mai come cartellone. Qui sono i 10 slot di «Arriva preparato», gli slot del capitolo Rientro (scatoloni, spedizioni, negozi) e gli hotel consigliati delle tappe.

L'utilità non arretra mai per far posto a chi paga (regola D6 del registro). Ragionamento esteso e decisione **D17** nella pagina Notion linkata qui sotto.

## Decisioni ecosistema — 16 agosto 2026

Analisi completa dei 4 progetti digitali e registro decisioni con le motivazioni nella pagina Notion [Ecosistema App BAS — analisi e registro decisioni](https://app.notion.com/p/3bef88ad0121819487aceb41d1a89781). Qui solo ciò che tocca questo repo.

- **Timestamp sui timbri** — `nc-carnet` salva l'orario della spunta al posto di `true` (truthy-compatibile, zero migrazioni). Abilita parziale per Gate, delta tra Gate, card totale all'arrivo e countdown sulla chiusura Finisher (le date sono già in `finestre[]`). È un ricordo personale, non una classifica — il tracking ufficiale resta WHIP e va detto in interfaccia. Attenzione — `dataPartenza` va scritta con offset esplicito o calcolata in UTC, perché in Finlandia/Norvegia il telefono può passare a EET.
- **Tappe consigliate + hotel** — sezione per partenza appoggiata alle tratte 01-09, contenuti dal piano tappe di Andrea (pagina Notion "Come prepararsi per la NorthCape4000"); Stay22 con campagna per tappa e date mobili (da sistemare il ricentro che oggi tiene le date della notte pre-partenza); hotel consigliato a baratto il primo anno, non a listino. Da avere pronta per l'on-sale del 1/12.
- **Card condivisibili** — al timbro del Gate e all'arrivo, col parziale dentro (motore canvas + Web Share condiviso, nasce su tg-guida). Serve il logo vero da Alessio — una card mediocre non viene condivisa.
- **Push** — progetto Supabase dedicato NC4K, mai riusare quello del Trentino (subscription legate al dominio, raggio del danno separato).
