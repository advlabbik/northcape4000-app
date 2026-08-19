# Istruzioni per le sessioni Claude Code su questo repo

Questa app è derivata da `advlabbik/tuscany-trail-app` (a sua volta da `tg-guida`) e ne eredita metodo di lavoro e trappole. Le regole sotto sono già costate tempo reale su quei repo: qui si applicano dal giorno uno. Il documento di progettazione (architettura, piano POI, capitolo Rientro, verifiche) è `Piano_App_NC4K_15ago2026.md` nella cartella Cowork "Sviluppo del business degli eventi".

## La bussola — a cosa serve quest'app

Prima di aggiungere, togliere o riprogettare qualcosa, rileggere «A cosa servono le app degli eventi» nel `README.md`. In breve — l'app tiene il filo col cliente dall'iscrizione alla fine dell'evento, e trasforma quell'attenzione **bilanciando utilità e vendita**: utilità = tutto ciò che serve per arrivare preparati e vivere al meglio l'avventura; vendita = solo tre strade (scoprire un altro evento, agganciarsi alla serie BAS, i due insieme con un contenuto utile come veicolo); più la superficie B2B, dove sponsor e territori entrano **dentro** una funzione utile (lista della spesa, POI partner) e mai come cartellone. L'utilità non arretra mai per far posto a chi paga.

## Tenere README.md e issue GitHub aggiornati — non è opzionale

Ogni volta che una sessione su questo repo:

- **finisce una feature, un fix o un merge rilevante** → aggiorna `README.md` (sezione `Struttura` se sono cambiati file, `Stato attuale` se è cambiato cosa c'è/cosa manca, `Deploy` se è cambiato lo stato di branch/deploy). Fallo come parte del lavoro, nello stesso commit o in uno immediatamente successivo.
- **apre, chiude o rende obsoleta un'issue GitHub** → aggiorna lo stato reale invece di lasciarla ambigua.
- **sblocca un ✱** (dato confermato da Andrea/organizzazione) → togli il ✱ dal codice e la riga dalla tabella "In sospeso" del README.

Prima di dichiarare un branch "pronto per il merge", verifica lo stato reale con `git log`/`git diff` contro `origin/main` aggiornato.

## Verificare in locale prima di pushare

`main` fa deploy automatico su GitHub Pages (produzione). Non serve pushare per "vedere se funziona": basta un server statico locale (`python -m http.server 8000`). Branch di vita breve → verifica locale → merge. Prima di una pubblicazione grossa, tag di ritorno su `main`. `git pull` sempre prima di pushare (Francesco lavora in parallelo).

## Le specificità NC4K da non rompere

1. **QUI L'INGLESE COMANDA**: default `en`, l'italiano è secondario. In `content.js` la sezione `en` viene prima. Ogni testo va in TUTTE E DUE le lingue.
2. **La partenza scelta pilota tutto**: `nc-start` in localStorage (rovereto|berlino) decide countdown, PIN WHIP, meccanico, tratte visibili (01-03+04r solo Rovereto, 04b solo Berlino, 05-09 comuni), centro mappa Stay22. Se aggiungi contenuto legato alla partenza, passalo da `START()` / `mieTratte()`.
3. **Tutti i dati evento sono 2026 ✱** (date, PIN, orari Gate, ferry): quando arrivano i dati X 2027 si aggiornano i campi marcati ✱ — sono CAMPI, mai scadenze scritte nel testo (lezione del codice Vittoria rimasto scaduto in guida per 7 versioni).
4. **Accordo RwGPS (sponsor €12,9k/anno)**: le tracce ufficiali vivono su Ride with GPS con Join Event. Prima di accendere viste percorso in-app o download GPX, rileggere l'accordo con Andrea — compromesso CiT: studio su mappa nostra, navigazione/download su RwGPS.
5. **Meteo/luce polare-aware**: sopra il Circolo Polare Open-Meteo può non dare il tramonto — `sunsetValido()` + `daylight_duration ≥ 86000` ⇒ messaggio sole di mezzanotte. Non "semplificare" togliendo questa gestione.
6. **POI su 4.000 km**: mai generare tutto insieme. Per tratta, dal nord, con corridoi allargati — la sezione NC4K in `docs/generazione-poi.md` viene PRIMA dello script.

## Regole editoriali dei contenuti (decisioni di Andrea — bloccanti)

1. **Mai i due punti `:` nella prosa** dei testi rivolti ai partecipanti, in nessuna lingua (ok negli orari tipo 14:30). Rileggere ogni testo cercando `:` prima di consegnare.
2. Nell'app c'è **solo quello che è stato comunicato**. Niente informazioni non decise, niente segnaposto visibili — i dati da confermare stanno nei commenti con ✱. Le opzioni del Rientro non in guida (Tromsø, Rovaniemi, taxi) restano senza orari/prezzi inventati, con l'invito a verificare con l'operatore.
3. **Niente link o pulsanti verso Airbnb**, in nessuna forma (regola 15/8/2026).
4. L'AID Stay22 è `adventurelabsrl` e non si cambia; la campagna qui è `nc4kapp2027`.

## Trappole tecniche

- Km e D+ ufficiali **non si ricalcolano mai dal GPX** (la traccia in `tracks.js` è semplificata, misura il 2-3% in meno).
- `tratte[].dplus` è testo formattato per lingua, non un numero; `km` può essere `null` (l'interfaccia gestisce da sola).
- Bumpare `CACHE` in `sw.js` a ogni modifica dei file dell'app.
- Chiavi `localStorage` prefissate `nc-` (stesso origin GitHub Pages di tg-guida `tg-` e tuscany-trail-app `tt-`: prefissi diversi o si pestano i piedi).
- Prima di generare i POI leggere `docs/generazione-poi.md` — la checklist di verifica finale non è opzionale.
- Le notifiche push NON sono qui: si riprendono da `advlabbik/tg-guida` con un progetto Supabase dedicato NC4K (mai riusare quello del Trentino).
