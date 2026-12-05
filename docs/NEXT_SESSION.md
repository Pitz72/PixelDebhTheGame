# Decisioni e cose da fare per arrivare al 100% (stato al 2026-12-04, 1.20.0 pubblicata)

> **5 dicembre 2026: la pagina di Itch.io è online** (https://pitz72.itch.io/pixeldebh-retro-rescue, dettagli in
> `docs/ITCH.md`). Nota del giorno prima: **la pagina di Itch.io**, come quella de Il Viaggiatore, ma come **gioco web**
> (lo zip di `node tools/itch/build_web.mjs`, guida in `docs/ITCH.md`). Simone chiede che nelle descrizioni ci siano link
> o pulsanti verso tutte le versioni e i siti dove giocarlo o scaricarlo: release GitHub (Windows e Linux), gioco nel
> browser su GitHub Pages, sito del progetto, landing Ecosystem, www.pixeldebh.it/gioco con i tornei.

> **4 dicembre 2026, sera tardi: 1.20.0 PUBBLICATA e gioco nel browser sul sito.** Su richiesta di Simone («niente
> bozza. Passa direttamente al rilascio») la release è stata pubblicata subito con `mode = publish` (corsa
> 47418139068): `v1.20.0` è la «Latest», tag su `c667d31`, 10 file, `latest.json` a 1.20.0 con 6 piattaforme
> (verificato da fuori). Aggiornati README, `PRESENTAZIONE.md`, `docs/RILASCIO.md` (passo 8) e il log.
> **GitHub Pages:** oltre alla pagina c'è ora il gioco, in https://pitz72.github.io/PixelDebhTheGame/gioca/ (come chiesto
> da Simone, «come accade nel github pages de Il Viaggiatore»). Il workflow «Website» (`pages.yml`) lo costruisce
> dall'ultima release pubblicata, senza chiave del torneo; dopo ogni `mode = publish` parte da solo (job `website` in
> `release.yml`), e anche quando una release viene pubblicata a mano. La pagina ha il pulsante «Gioca nel browser», la
> sezione omonima, «Vector HD Edition · versione 1.20.0» e nove schermate nuove della 1.20.0. Provato dal vivo: intro,
> menu e livello 1 partono, nessun errore, nessun file mancante, nessuna chiave nel codice pubblicato.
> **Non provato:** l'aggiornamento vero dalla 1.19.2 sul PC di Simone, Linux nativo, il gamepad, Itch.io.
> **Landing Ecosystem alla 1.20.0** su OK di Simone («Sì, aggiornala»): sito v0.38.1, commit `a22ede0`, deployato e
> pushato; i 5 link `v1.20.0` rispondono 200, nelle pagine IT/EN non resta nessun «1.19.2», c'è il pulsante «Gioca nel
> browser». **www.pixeldebh.it/gioco è alla 1.20.0** (legge da solo `latest.json` una volta l'ora; nessuna modifica al
> suo codice): setup, AppImage, .deb e .rpm `v1.20.0` rispondono 200. Alla prima lettura mancava il portable (arriva
> dall'API di GitHub, che dall'hosting a volte non risponde): dovrebbe comparire alla lettura successiva, da controllare.
> La release `v1.19.2` è eliminata su OK di Simone («Sì, eliminala»; il tag `v1.19.2` resta, su `20a7420`): ora l'unica
> release è la `v1.20.0`. La pagina di Itch.io si
> fa insieme a Simone (`docs/ITCH.md`).

> **4 dicembre 2026, notte fonda: il progetto è chiuso e la versione è 1.20.0** (package.json, tauri.conf.json,
> Cargo.toml, Cargo.lock) con il suo log `log/1.20.0.md`. Anche le braccia della rana sono fatte. Simone: «possiamo
> chiudere il progetto e preoccuparci della distribuzione». Prossimo passo: la bozza della release
> (`gh workflow run release.yml -f mode=draft`), **solo con l'OK di Simone**, poi la prova sul suo PC (aggiornamento
> dalla 1.19.2), la pubblicazione con il suo OK, e la pagina di Itch.io insieme a Simone (`docs/ITCH.md`).

> **4 dicembre 2026, notte: la revisione della grafica è chiusa.** Fatti C1, C3, A1, A3, A4, A5, B1, B2, B4 (solo rana
> e gallina), B5, B7, B8, B9, B10 e le piattaforme del mondo rosso; decisi da Simone col questionario A2 (niente
> contorno), B3 (resta così), B6 (HUD in inglese), B1 («Vector HD Edition»). Dettagli in cima alla relazione. Prossimo
> passo: il numero 1.20.0 con il suo log e la bozza della release (chiedere a Simone prima).
>
> **4 dicembre 2026, notte: revisione della grafica fatta, niente corretto ancora.** Relazione in
> `docs/REVISIONE_GRAFICA_2026-12-04.md`. Nessun difetto rotto; da rifinire soprattutto la leggibilità in gioco: le
> piattaforme hanno quasi la stessa luminosità del cielo (contrasto da 1,02 a 1,31), Debh senza contorno, l'HUD che copre
> Debh in cima ai livelli, scritte da 12 punti, il caveau affollato. Poi alcune incoerenze, tra cui due sottotitoli
> diversi tra titolo e menu. Un difetto tecnico che conta per la versione web (C1): il gioco abbassa da solo la qualità e
> se la salva per sempre. Ordine consigliato e cose da far decidere a Simone in fondo alla relazione.

> **4 dicembre 2026, sera: le correzioni della revisione sono fatte (verso la 1.20.0).** Tutto il catalogo di
> `docs/REVISIONE_2026-12-04.md` è corretto comprese le tre decisioni di Simone. N6 (vita extra): il tetto segue la difficoltà
> (vita extra a punti e pieno prima del boss finale fino a 5 in Facile, 3 in Normale, 2 in Difficile). N5 (doppio
> salto dal bordo): resta così. N4 è deciso e fatto: nel labirinto il tempo scaduto costa una vita e il labirinto ricomincia (game over solo senza vite).
> La versione web senza chiave del torneo è confermata da Simone. Itch.io: versione web pronta e provata da una
> sottocartella (`node tools/itch/build_web.mjs --serve`, guida in `docs/ITCH.md`), senza chiave del torneo; la pagina si
> fa con Simone. Da fare: il numero di versione 1.20.0 con il suo log, la bozza della release
> (`gh workflow run release.yml -f mode=draft`) e la prova sul PC di Simone, la pubblicazione solo con il suo OK. Le
> librerie: prese solo le correzioni di sicurezza (falle a zero); Tauri 2.13 (porta gtk 0.19 su Linux) resta da fare a
> parte, con una prova su Linux.

> **4 dicembre 2026: revisione totale fatta, prossimo lavoro la 1.20.0 e Itch.io.** Catalogo in
> `docs/REVISIONE_2026-12-04.md`. Le voci aperte del 18 novembre sono tutte ancora aperte (nessuna corretta di nascosto).
> Nessun gravissimo; un grave (G3, `save.json` rovinato = tutto perso); medi M2, M3, M4, M5, M7, M8, M13, M14 più N1 (nessuna
> rete di sicurezza per gli errori) e N2 (due copie su Linux); i lievi; tre comportamenti da far decidere a Simone (N4 tempo
> del labirinto, N5 doppio salto dal bordo, N6 vita extra). Per Itch.io il gioco gira già nel browser (36 file, 20 MB), ma
> serve `base: './'` e percorsi relativi (I1, bloccante per la versione web) e una versione web senza la chiave del torneo
> (I2, da decidere). Grafica (`renderer/`, `characters/`, boss) NON revisionata: Simone la vuole dopo. Niente corretto ancora.

> **AGGIORNAMENTO del 19 novembre 2026 (sera), dalla sessione di Ecosystem, su OK di Simone: la landing è alla 1.19.2 e la
> `v1.19.1` è eliminata.** La scheda di PixelDebh: Retro-Rescue! (sito Ecosystem v0.37.2, commit `ae7b391`, deployata e
> pushata) ha versione, riga «Versione», i 5 link `v1.19.2` (tutti 200), il nome del portable e 864 test; nelle pagine
> online non c'è più nessun link alla `v1.19.1`. Poi Simone ha detto «Sì, elimina» e la release `v1.19.1` è stata eliminata
> da GitHub (`gh release delete v1.19.1 --yes`; il tag `v1.19.1` resta, su `2da2307`). **Ora l'unica release pubblicata è la
> `v1.19.2` («Latest»); il «da fare subito» qui sotto è superato.** Non verificato: che www.pixeldebh.it avesse già letto la
> 1.19.2 prima dell'eliminazione; se mostra ancora la 1.19.1 i suoi link darebbero 404, da controllare nel repo del sito
> (`GitHub\SITI-WEB\PIXELDEBH-Sito`).
> **Verificato da fuori il 19 novembre sera, dalla sessione del gioco: tutto chiuso.** Su GitHub c'è la sola release
> `v1.19.2` («Latest») e i sei tag ci sono tutti; `latest.json` pubblico a 1.19.2 con 6 piattaforme; la landing Ecosystem,
> in italiano e in inglese, ha i 5 link alla `v1.19.2` e rispondono tutti 200; i file della `v1.19.1` danno 404;
> **www.pixeldebh.it/gioco mostra già la 1.19.2** con i link alla `v1.19.2` (il punto «non verificato» qui sopra è
> risolto). Non resta nulla da fare per questa release.
>
> **1.19.2 PUBBLICATA il 19 novembre 2026** su OK di Simone («Latest», tag su `20a7420`; `latest.json` pubblico a 1.19.2
> con 6 piattaforme, verificato da fuori). **Da fare subito: la landing Ecosystem è ancora alla 1.19.1** (i suoi 5 link
> puntano ai file della `v1.19.1`). Simone ha chiesto di eliminare da GitHub tutte le release precedenti: **il 19
> novembre eliminate `v1.18.0`, `v1.18.1`, `v1.18.2` e `v1.19.0`** (solo le release, i tag restano tutti). **La `v1.19.1`
> è tenuta apposta** finché la landing non passa alla 1.19.2: eliminarla prima rompe quei 5 link. Poi va eliminata anche
> lei (`gh release delete v1.19.1 --yes`, senza togliere il tag), su conferma di Simone.
> **Messaggi lasciati il 19 novembre** (Simone: «lascia un messaggio nella repo di Ecosystem e del sito di Debh se
> necessario», la landing NON va aggiornata da qui): per Ecosystem nella nota `project_pixeldebh_landing.md` della memoria
> di quel progetto (riga «DA FARE», più l'indice); per il sito di Debh in cima a `docs/PROSSIMA-SESSIONE.md` del suo repo
> (`GitHub\SITI-WEB\PIXELDEBH-Sito`, non committata): il sito legge la versione da GitHub da solo, ma deve aver letto la
> 1.19.2 prima che la `v1.19.1` venga eliminata.
>
> **Com'è nata la 1.19.2: l'installatore controlla la cartella.** Più giocatori hanno
> difficoltà a installare o aggiornare la 1.19.1; l'unica prova è una schermata: «Errore nell'apertura del file in scrittura»
> con il gioco in `C:\Program Files (x86)` (l'installatore non ha i permessi di amministratore; «Ignora» faceva ricordare la
> cartella sbagliata). Ora l'installatore prova a scrivere nella cartella prima di copiare e, se non può, lo dice e propone
> quella consigliata (`src-tauri/windows/installer-hooks.nsh`, `log/1.19.2.md`). Provato sul PC con installatori di prova
> e con l'installatore vero senza finestra. Su richiesta di Simone («una versione unica») la 1.19.2 porta anche le voci più
> urgenti della revisione: la pratica non cancella la partita salvata, F5 non ricarica il gioco, «Continua» non riconta i
> trofei, schermata intera e tempo massimo durante l'aggiornamento, una sola copia del gioco su Windows, torneo che non
> scarta i punteggi senza sito. **Bozza `v1.19.2` costruita il 19 novembre** (corsa 44552871473, dal commit `20a7420`):
> 10 file, `latest.json` a 1.19.2 con 6 piattaforme, firme con la chiave `3E180F3F6F7C8052`; «Latest» resta la 1.19.1.
> **Provata sul PC di Simone il 19 novembre con l'installatore della bozza**, avviato come lo avvia il gioco
> (`/P /UPDATE /R`) con la 1.19.1 installata e aperta: gioco chiuso a 3,2 s, installatore finito a 5,0 s con codice 0,
> gioco riaperto da solo, exe e registro a 1.19.2 nella stessa cartella; un secondo avvio lascia una sola copia aperta (la
> stessa); chiusura normale riuscita; `save.json` identico alla copia fatta prima. **Non provati:** l'installatore con la
> finestra verso `Program Files` (provato solo con l'installatore di prova e, senza finestra, con quello costruito sul
> PC), F5 sull'exe, la pratica giocata fino al game over, il torneo contro il sito vero, e l'aggiornamento dal gioco con
> la schermata nuova (si vedrà solo dalla versione dopo la 1.19.2). **Restano:** pubblicazione su OK di Simone, poi la
> landing Ecosystem. Non si sa ancora se gli altri giocatori vedono lo stesso errore di installazione.
> Per il giocatore della schermata, se aveva premuto «Ignora»: l'installatore 1.19.2 gli mostra prima la pagina «già
> installato» con «Disinstalla prima di installare» preselezionato, che fallisce con «Impossibile disinstallare!» (il
> disinstallatore non esiste); deve scegliere «Non disinstallare», e alla cartella il messaggio nuovo propone quella giusta.
>
> **Revisione dei bug del 18 novembre (parziale):** catalogo in `docs/REVISIONE_BUG_2026-11-18.md` (3 gravi, 14 medi, i
> lievi; nessun gravissimo), con in cima cosa è corretto nella 1.19.2 e cosa resta aperto. Motore e grafica non
> revisionati, per scelta di Simone.

> **1.19.1 (17 novembre 2026): l'installatore aspetta che il gioco si chiuda.** Un giocatore, aggiornando dal gioco alla
> 1.19.0, ha visto l'installazione fermarsi con «Impossibile chiudere PixelDebh Retro-Rescue» (al secondo tentativo è andata):
> è la corsa nota di Tauri [tauri-apps/tauri#16277](https://github.com/tauri-apps/tauri/issues/16277), il controllo del gioco
> aperto arriva mentre il gioco si sta ancora chiudendo. Nello stesso messaggio c'era `{product_name}` al posto del nome
> (traduzione italiana di Tauri). Corretto con il passo `NSIS_HOOK_PREINSTALL` in `src-tauri/windows/installer-hooks.nsh`
> (durante un aggiornamento aspetta fino a 20 secondi che l'exe sia libero) e con `@tauri-apps/cli` 2.12.5. Dettagli in
> `log/1.19.1.md`.
> **PUBBLICATA il 17 novembre 2026, 14:02 UTC** su OK di Simone («Latest», tag su `2da2307`; bozza controllata: 10 file,
> `latest.json` a 1.19.1 con 6 piattaforme, firme con la chiave `3E180F3F6F7C8052`). **Provata sul PC con l'installatore della
> bozza**, avviato come lo avvia il gioco (`/P /UPDATE /R`) con la 1.19.0 installata e aperta: il gioco chiuso dopo 6 s →
> l'installatore ha aspettato (gioco uscito a 6,3 s), ha installato la 1.19.1 e ha riaperto il gioco; il gioco lasciato aperto →
> dopo circa 24 s l'installatore lo ha chiuso da sé e ha installato. Per confronto, l'installatore della 1.19.0 chiudeva il
> gioco di forza dopo 0,6 s (è lì che può fallire). `save.json` di Simone salvato prima e identico dopo. **Landing
> Ecosystem a 1.19.1 fatta il 17 novembre e caricata il 18** su OK di Simone (sito v0.37.0, commit `aaa4eaf`: versione, i 5
> link, nome del portable, 852 test, notizia in home; la riga «Tornei» resta «Dalla 1.19.0»; pagine online identiche alla
> build, audit a zero). Il 17 novembre **www.pixeldebh.it è aperto al pubblico** (`/`, `/gioco` e `/privacy` rispondono 200,
> c'è «Il torneo di PixelDebh: Retro-Rescue #1», aperto fino al 2 dicembre): il 18 novembre, su richiesta di Simone, la landing
> Ecosystem ha un pulsante «Tornei e classifica su pixeldebh.it» verso `https://www.pixeldebh.it/gioco#torneo` (sito v0.37.1,
> commit `14eeba2`, caricato e pushato, pagine online identiche alla build).

> **⚠ PROSSIMO LAVORO DEL GIOCO (6 novembre 2026): il torneo di pixeldebh.it. Leggere per primo `docs/TORNEO.md`.**
> La classifica online (D4 qui sotto) **non è più sospesa**: Simone l'ha voluta come torneo sul sito ufficiale del canale,
> che è già pronto a ricevere i punteggi. Manca la versione del gioco che li manda (interruttore nelle opzioni, sigla, codice
> della copia, firma, CSP). Le decisioni di Simone e il contratto con il sito sono in `docs/TORNEO.md`.
> **Fasi 1, 2 e 3 fatte il 6 novembre** (interruttore, consenso, codice della copia; stato all'avvio, invio firmato, coda,
> cancellazione, CSP; prova vera contro il runtime isolato del sito, anche con una partita giocata nell'exe). **Fase 4
> preparata** (versione 1.19.0 con il suo log, `release.yml` che passa la chiave e si ferma senza): il segreto
> `VITE_PIXELDEBH_TORNEO_CHIAVE` c'è (messo il 6 novembre, preso dal database del sito vero); la bozza `v1.19.0` è stata provata (il suo exe
> parla con il sito vero con la chiave giusta) e **la 1.19.0 è PUBBLICATA dal 6 novembre 2026, 15:54 UTC** («Latest», `latest.json`
> pubblico a 1.19.0, 6 piattaforme). Landing Ecosystem alla 1.19.0 caricata il 6 novembre (sito v0.34.0). Restano: il sito www.pixeldebh.it il 6 novembre è ancora **chiuso al pubblico** (503 «Torniamo presto»; risponde solo `api/torneo.php`), quindi anche il link all'informativa nella schermata del torneo porta lì: prima del primo torneo il sito va aperto, almeno `/privacy`. Per il torneo, nel
> pannello del sito: versione minima 1.19.0. Tabella delle fasi in cima a `docs/TORNEO.md`.

**1.18.2 pubblicata il 2026-10-18** (tag su `9456210`, «Latest»; `latest.json` pubblico a 1.18.2, 6 piattaforme, firme con la chiave `3E180F3F6F7C8052`): corregge il primo checkpoint del livello 3, che stava nel vuoto del baratro (campo `baseCheckpoint` in `levels.ts`, test su tutti i checkpoint), e nasconde la sonda di prova `window.__pdGame` nelle build di rilascio (serve una frase di sblocco, `services/devAccess.ts`; le istruzioni sono in `tools/dev/README.md`, non piu' nel README). Dettagli in `log/1.18.2.md`. **Landing Ecosystem aggiornata alla 1.18.2 il 2026-10-18** (sito v0.24.2, commit `c55d04d`, deploy fatto su OK dell'utente: link di download, versione e nome del portable; online 137/137 file identici, nessun «1.18.1» rimasto). Il testo che segue, scritto a 1.18.1, resta valido per il resto.

Il gioco e' finito e **pubblicato**: `v1.18.1` e' la release «Latest» su GitHub (installatore e portable per Windows, AppImage, .deb e .rpm per Linux; aggiornamento automatico provato dall'utente), c'e' la licenza a tre regimi, la landing e' online nel sito Ecosystem (dal 2026-10-18 in evidenza in Multimedia), e banner, poster e immagine social sono in `branding/`. 582 test verdi, `npm audit` a zero, tutto su `main`; a fine sessione il gioco e il sito Ecosystem erano allineati con `origin` (0 avanti, 0 indietro, verificato anche sul server con `ls-remote`).

## Per domani (sessione chiusa il 2026-10-18)

1.  ~~Anteprima social su GitHub~~ **FATTA** (caricata dall'utente il 2026-10-18, verificata con GraphQL `usesCustomOpenGraphImage`).
2.  ~~Link alla landing~~ **FATTI il 2026-10-18**: nel `releaseBody` di `release.yml` (si vedra' dalla prossima release; il testo della 1.18.1 gia' pubblicata si cambia a mano su GitHub o con `gh release edit`), nel README (elenco in cima: pagina del gioco IT/EN, sito, ultima release) e nel sito GitHub Pages. **Sito GitHub Pages**: cartella `site/` (una pagina bilingue IT/EN, senza richieste esterne, caratteri e immagini incorporati), pubblicata da `.github/workflows/pages.yml` a ogni modifica di `site/` su `main` (o a mano dalla scheda Actions) su https://pitz72.github.io/PixelDebhTheGame/. Il pulsante di download punta a `releases/latest`: non serve aggiornarlo a ogni release.
3.  **D4, la classifica online: SOSPESA il 2026-10-18** su decisione dell'utente («troppo complicato renderlo compatibile con le varie regole legali, privacy, GDPR»); l'idea resta per il futuro prossimo. Il gioco continua con la sola classifica locale. Vedi la riga D4 qui sotto e `docs/CLASSIFICA_ONLINE.md`.
4.  **Prove a mano dell'utente**: bilanciamento (molle, ascensore, traghetto, catena, boss a fasi, difficolta', labirinto, caveau, trofei), audio, `PRESENTAZIONE.md`.
5.  **Facoltativi**: ~~`cargo audit` (A8)~~ fatto (vedi la tabella sotto), ~~ripiego DOM `?dom` (A9)~~ deciso di no, l'avviso della portable, e nel sito Ecosystem i dati strutturati della landing che dicono «licenza MIT» per tutto il gioco (vale solo per il codice).

## Decisioni dell'utente (da prendere per prime)

| # | Decisione | Perche' serve | Consiglio |
|---|---|---|---|
| D1 | **Licenza** del repo (codice, grafica, musiche Lyria) e file `LICENSE` | **FATTA il 2026-10-17** sul modello di Il Relitto Silente e Il Viaggiatore: codice MIT; musiche, grafica vettoriale e testi di presentazione CC BY-NC-SA 4.0; nomi, loghi, icone e animazioni d'apertura (intro PixelDebh e logo Runtime) tutti i diritti riservati. Dettagli in `LICENZE.md` | Niente da fare |
| D2 | OK a impostare i **2 segreti GitHub** (`TAURI_SIGNING_PRIVATE_KEY`, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`) | **FATTA il 2026-10-17**: copia delle chiavi in `F:\Backup\PixelDebh-chiavi-firma-2026-10-17` (4 file, confronto SHA-256 identico), poi i due segreti impostati sul repo | Tenere la copia su F: e una seconda altrove (gestore di password): se la chiave si perde non si aggiornano piu' i giochi gia' installati |
| D3 | **Firma del codice** (SmartScreen di Windows) | Senza, i giocatori vedono "Esegui comunque" | **DECISA il 2026-10-17 dall'utente: NON si firma il codice (strada a).** Da fare con D5: spiegare l'avviso SmartScreen nella pagina di download (oggi c'e' solo una riga in inglese nel testo delle release, in `release.yml`) e togliere i riferimenti a SignPath. Motivo: **scoperto il 2026-10-17: SignPath Foundation NON va bene con la licenza scelta (D1).** Le sue condizioni ([signpath.org/terms](https://signpath.org/terms)) chiedono una licenza approvata OSI per **tutti** i componenti e nessun componente proprietario: la CC BY-NC-SA 4.0 (vieta l'uso commerciale, quindi non e' OSI) e i loghi/intro a diritti riservati non lo rispettano. Strade: (a) **non firmare** e dirlo nella pagina di download (SmartScreen smette di avvisare quando il file ha abbastanza scaricamenti) [consigliata]; (b) un certificato di firma **a pagamento** (da verificare prezzi e requisiti per un privato italiano); (c) cambiare licenza per renderla tutta OSI (contraddice D1) |
| D4 | **Classifica online** per tutti (`docs/CLASSIFICA_ONLINE.md`) | E' la richiesta 11: va deciso se e quando farla | **RIPRESA il 2026-11-06 come torneo di pixeldebh.it: vedi `docs/TORNEO.md` (decisioni di Simone, cosa fare nel gioco, contratto con il sito).** Prima: **SOSPESA il 2026-10-18 dall'utente** (rischio legale, privacy e GDPR giudicato troppo complicato per ora; da riprendere nel futuro prossimo, partendo da una valutazione GDPR: base giuridica, informativa, conservazione, cancellazione). Pensiero fino a quel momento: Fase 1 su Cloudflare, poi la verifica per rigiocata contro i trucchi. **Nuova opzione dell'utente (2026-10-17)**: appoggiarla al sito Ecosystem (PHP con SQLite o MySQL su Dreamhost, anche come pagina della landing), con la verifica per rigiocata fatta da una GitHub Action. Da verificare: PHP attivo sul sottodominio, CSP e CORS del gioco |
| D5 | **Dove e come si scarica** il gioco gratuito (solo GitHub Releases? un sito? itch.io?) | **DECISA il 2026-10-17 dall'utente**: la porta d'ingresso e' una **landing page tematica nella sezione Multimedia del sito Ecosystem** (repo `C:\Users\Utente\Documents\GitHub\SITI-WEB\ECOSYSTEM`, scheda `pixeldebh-retro-rescue`, commit `65c313b`; dal 2026-10-18 sito v0.24.1, commit `8d08405`: in evidenza in Multimedia e con il banner 16:9 come anteprima); i file restano nelle Release di GitHub (l'auto-update le legge). La landing spiega anche l'avviso SmartScreen (D3). **Sito pushato e deployato il 2026-10-17**: la landing e' online su https://ecosystem.runtimeradio.com/it/multimedia/pixeldebh-retro-rescue/ (e in inglese su `/en/`). Il banner in cima al README rimanda alla landing (fatto il 2026-10-18). **Da fare**: il link alla landing anche nel testo delle release (`release.yml`, oggi una riga in inglese sul SmartScreen). Nota lasciata al Claude di Ecosystem nella sua memoria (`project_pixeldebh_landing.md`). **Immagini promozionali** (2026-10-18): banner 16:9, 21:9, 1:1 e 9:16, immagine social per GitHub e poster in `branding/`, rifacibili con `tools/branding/` (vedi il suo README); **l'anteprima social di GitHub va caricata a mano** (Settings > General > Social preview, file `branding/social/github-social-preview-1280x640.png`: non c'e' un'API) | Niente da decidere; resta il link nelle release e il caricamento dell'anteprima social |

## Azioni dell'assistente (dopo le decisioni)

| # | Azione | Quando |
|---|---|---|
| A1 | `LICENSE`, `LICENZE.md`, sezione License nel README, campo `license` in `package.json` e `Cargo.toml` | **Fatta** (dopo D1) |
| A2 | Impostare i segreti con `gh secret set` (comandi in `docs/RILASCIO.md`) | **Fatta** (dopo D2) |
| A3 | Prima build di prova (Windows e Linux) | **Fatta il 2026-10-17** (si e' passati direttamente da `mode=draft`, a richiesta dell'utente). Servirono 3 corse, vedi sotto |
| A4 | Bozza di release con `latest.json` e `log/<versione>.md`, poi pubblicazione | **Fatta il 2026-10-17**: `v1.18.0` e' pubblicata ed e' la «Latest» ([release](https://github.com/Pitz72/PixelDebhTheGame/releases/tag/v1.18.0)), tag su `54dcb0f`. Pubblicata da Claude su richiesta esplicita dell'utente |
| A5 | **Prova dell'aggiornamento automatico**: 1.18.0 installata dall'utente con il setup (e provata), `v1.18.1` pubblicata come seconda release il 2026-10-17 (tag `5ceb020`: riga di licenza nei Crediti, nessuna novita' di gioco). Verificato dall'esterno: `latest.json` pubblico annuncia 1.18.1 con sei piattaforme, la firma ha lo stesso identificativo di chiave (`3E180F3F6F7C8052`) di quella pubblica nel gioco | **PROVATA dall'utente il 2026-10-17**: la 1.18.0 installata col setup si e' aggiornata da sola alla 1.18.1 (nei Crediti compare il numero nuovo con la riga di licenza). Resta, a gusto, l'avviso della portable (senza aggiornamento da solo) |
| A6 | ~~Firma del codice nella build~~ | **Annullata** (D3: non si firma). Resta solo spiegare l'avviso SmartScreen nella pagina di download (insieme a D5) |
| A7 | Classifica online (fase 1) | **Sospesa** insieme a D4 (2026-10-18) |
| A8 | `cargo audit` (installare lo strumento, circa 5 minuti) | **Fatta il 2026-10-18** (499 librerie, database RustSec con 1338 avvisi). **3 vulnerabilita'** nella libreria `zip` 4.6.1 (RUSTSEC-2026-0367, -0368, -0369, del 9-10 ottobre: estrazione di ZIP malevoli) che arriva **solo da `tauri-plugin-updater` 2.14.0** (l'ultima stabile; nessuna correzione a monte). **Non sfruttabile da noi**: l'estrazione ZIP c'e' solo su Windows e solo se l'aggiornamento scaricato e' uno ZIP (i nostri sono l'`.exe` NSIS), e il plugin verifica la firma con la nostra chiave prima di installare. Da fare: quando esce un updater con `zip` >= 9, `cargo update -p tauri-plugin-updater` e rilanciare `cargo audit` in `src-tauri/`. Inoltre 5 avvisi senza correzione da parte nostra, tutti dalla parte Linux di Tauri: `proc-macro-error`, `zbus_names`, `zvariant`, `zvariant_derive` (non piu' mantenuti), `glib` 0.18.5 (unsound). Lo strumento e' installato in `~/.cargo/bin` |
| A9 | Ripiego DOM (`?dom`): ha ancora il vecchio Debh e il vecchio sfondo; aggiornarlo oppure dichiararlo non supportato | **Deciso dall'utente il 2026-10-18: NO**, non si aggiorna; resta com'e' |

## Prove che solo l'utente puo' fare

-   Giocare a mano e **regolare i numeri**: forza delle molle (`SPRING_FORCE`), periodi di ascensore (L5, 6 s) e traghetto (L9, 7 s) in `levels.ts`, finestra della catena (`COMBO_WINDOW_MS`), fasi dei boss (`BOSS_PHASE_RATE`/`BOSS_PHASE_SPEED`), difficolta' facile/normale/difficile, labirinto (zoom 1,3, Debh all'80%, timer 17:00), stage finale a tre boss, livelli 10 e 11, soglie dei trofei.
-   **Ascoltare l'audio**: i 4 loop con dissolvenza lunga (world-adventure, boss-frog, boss-shadow-head, boss-chicken-eye), il bilanciamento dal pannello `O`, il jingle del trofeo; `Orbital_Lockdown.mp3` non e' assegnato.
-   **Rileggere `PRESENTAZIONE.md`** (riscritta dall'assistente il 2026-10-17, commit 712232f).
-   Dove possibile: provare su un **Linux vero** con GPU e audio, e su un monitor a **144 Hz o 4K** (qui il monitor e' a 60 Hz e il 4K e' emulato).
-   A gusto: gli archi del mondo boss sembrano ganci, l'astro del mondo industriale ricorda un pianeta a bande.

## Cosa ha insegnato la prima corsa del workflow (2026-10-17)

La build vera non era mai partita: ci sono volute tre corse, e i due difetti erano nel server, non nel gioco.

-   **Un test dipendeva dalla lingua del PC** (`tests/controls.test.ts`: `keyLabel(' ')` da `SPAZIO` sul PC italiano e `SPACE` sul server inglese). Ora il test fissa la lingua da se'. Per riprodurre un sistema inglese in locale basta una configurazione di Vitest con `navigator.language = 'en-US'` in un file di setup (`LANG` non basta su Windows).
-   **Linux: `libgstreamer1.0-dev` non si installava** su `ubuntu-22.04` (dipende da `libunwind-dev`, che il pacchetto `libunwind-14-dev` dell'immagine blocca). Il passo del workflow lo toglie prima. I pacchetti di sviluppo di GStreamer servono davvero: l'AppImage include il supporto audio (`bundleMediaFramework`).
-   **Il rifiuto «Resource not accessible by integration»** alla creazione della release (corsa 2, solo Windows) **non si e' ripresentato** nella corsa 3 e non e' spiegato: con lo stesso token e gli stessi campi di `tauri-action`, due prove isolate hanno creato la bozza senza errori. Se tornasse: guardare i log completi di quel passo, `X-Accepted-Github-Permissions` e se i due lavori (Windows e Linux) creano la bozza nello stesso istante.
-   **Una bozza non si vede**: la release in bozza non compare nell'elenco pubblico ne' come «Latest» (la vede solo chi ha i permessi, nella pagina Release con l'etichetta Draft). Finche' non si preme Publish, i giochi non vedono l'aggiornamento.
-   Le impostazioni di GitHub (permessi predefiniti dei workflow «read») non sono state toccate: `permissions: contents: write` nel workflow basta.

## Il percorso piu' corto

D1 + D2 -> A1 + A2 -> A3 (build di prova) -> A4 (bozza, pubblicazione) -> **A5 (installare 1.18.0 e provare l'aggiornamento con una seconda release)**. D3, D4, D5 e le prove a mano corrono in parallelo. Fatti: D1, D2, A1-A4.

---

# Prompt per la prossima sessione (copia e incolla)

*Nota del 2026-10-18: lo stato aggiornato (v1.18.1 pubblicata) e i punti di domani sono in cima a questo file; il prompt qui sotto descrive lo stato alla 1.18.0 ed e' storico.*

```
Riprendiamo il lavoro su PixelDebh: Retro-Rescue! (repo C:\Users\Utente\Documents\GitHub\PIXELDEBH, branch main, remoto Pitz72/PixelDebhTheGame).
Leggi prima: docs/NEXT_SESSION.md, log/1.18.0.md, log/1.17.0.md, log/1.16.0.md, log/1.15.0.md, log/1.14.0.md, log/1.13.0.md, log/1.12.0.md, log/1.11.0.md, log/1.10.0.md, log/1.9.0.md, log/1.8.0.md, log/1.7.0.md, log/1.6.0.md, log/1.5.0.md, log/1.4.0.md, log/1.3.0.md, README.md e la memoria del progetto (project_pixeldebh_todo.md, project_pixeldebh_game_tauri.md).

Stato (v1.18.0, tutto pubblicato su main):
- v1.2.0 Fasi 1-4: motore puro a 60 Hz, app Tauri a schermo intero, renderer PixiJS, Debh vettoriale.
- v1.3.0 Fase 5 audio: motore audio, 24 effetti sintetici, pannello `O`, 8 brani di Lyria (vittoria e game over = jingle sintetici).
- v1.4.0: livello mancante "Level 11: The Phantom Reach" e riordino: tre mondi da tre livelli e un boss, poi il labirinto (13 livelli; in 1.10.0 diventano 14, vedi sotto).
- v1.5.0: labirinto vero (mazeGen.ts, 36x22 celle, zoom 1,6, movimento secco, tutti gli oggetti da raccogliere, timer 16:00).
- v1.6.0: sei nuovi collezionabili (cassetta, gettone, TV a tubo, webcam, microfono, ring light; gli ultimi tre sostituiti in 1.8.0), debutti progressivi.
- v1.7.0: problema dello sprite di Debh in gravita' zero RISOLTO (vedi log/1.7.0.md): "gravita' zero" = movimento libero, non volo, quindi niente posa di volo (Debh cammina con i soliti cicli, anche su e giu', di profilo, niente animazioni nuove su/giu'); nel labirinto e' all'80% con un'impronta di collisione 44x56 ai piedi, zoom 1,3, margine di raccolta di 14 px. Nel labirinto un nemico al centro del corridoio orizzontale non si poteva superare (2 px di sovrapposizione): ora restano circa 30 px.
- v1.8.0: gli oggetti da raccogliere sono solo retrogaming (Debh e' collezionista): webcam, microfono e ring light sostituiti da Atari 2600, Amiga 500 e CD-ROM (stessi livelli di debutto 5, 6, 9), piu' NES (debutto livello 10) e Sega Mega Drive (livello 11): 11 tipi, il labirinto ne ha 2 di ciascuno + 6 power-up = 28 oggetti e un timer di 17:00. Sprite vettoriali nostri, senza loghi (vedi log/1.8.0.md).
- v1.9.0: i due boss ridisegnati sono nel gioco e si muovono (rana 'via di mezzo' con braccia e gambe che oscillano, LeGallineNellOcchi con la gallina che passeggia nella pupilla, lente e gallina come nel concept; vedi log/1.9.0.md). CapocciaNelBuio non toccato.
- v1.10.0: STAGE FINALE, livello 14 'The Collector's Vault' dietro l'uscita del labirinto: i tre boss tutti insieme (rana, occhio, CapocciaNelBuio) con il 25% della vita (8, 12, 14), ciascuno nella sua parte di sala (`Boss.arena`); sala-museo con scaffali di console giganti, movimento libero, Debh entra con vite al massimo e scudo; si vince quando cadono tutti e tre. Motore a piu' boss (`World.bosses`, `World.boss` resta alias del primo), tre barre di vita nell'HUD. In piu': il labirinto resta lo stesso ma a ogni LOOP ha un quinto di nemici in piu' e un minuto in meno (mai sotto `timeFloor`, circa 9:00). Vedi log/1.10.0.md.
- v1.11.0: TROFEI e musica del caveau. 21 trofei (6 normali, 7 rari, 5 difficili, 3 di completamento: elenco e condizioni in `trophies.ts`, soglie in costanti), contati dal motore (`engine/stats.ts`, `World.stats`) e salvati in `save.json` (`services/trophyService.ts`); notifica in gioco con jingle (`components/TrophyToast.tsx`) e schermata col tasto `T` nel titolo e in pausa (`components/TrophyScreen.tsx`); una partita con il God Mode non assegna nulla. Il livello 14 suona `world-adventure`, la traccia dei livelli 1-3. Vedi log/1.11.0.md.
- v1.12.0: L'AVVIO E IL RILASCIO. All'avvio: mezzo secondo di nero, logo animato di Runtime Multimedia (codice importato da *Il Relitto Silente*, `intro/`), mezzo secondo di nero, intro animata di PixelDebh (WebM da 8 MB, `public/intro/`), cartello sull'IA nello stile del gioco (`components/AiNotice.tsx`, testi in `locales/` IT/EN), poi il titolo; la dicitura «By Simone Pizzi - Runtime Multimedia» sulle schermate del titolo e nei dati dell'installatore. Rilascio: `.github/workflows/release.yml` ("Build and release") parte SOLO a mano (`mode`: build-only, draft, publish) e costruisce Windows (installatore + exe portable) e Linux (deb, rpm, AppImage); aggiornamento automatico (`services/updateService.ts`, tasto `U` nel titolo): chi ha l'installatore o l'AppImage si aggiorna da solo, chi ha il portable o i pacchetti riceve l'avviso con il link. Guida: `docs/RILASCIO.md`. Relazione sulla classifica online: `docs/CLASSIFICA_ONLINE.md`. DA FARE A MANO dall'utente: mettere i due segreti nel repository (`TAURI_SIGNING_PRIVATE_KEY` e la password; le chiavi sono in `C:\Users\Utente\.pixeldebh-signing\`) e lanciare la prima build.
- v1.13.0: GAMEPAD (non c'era), TASTI RIMAPPABILI, MENU E OPZIONI. `engine/gamepad.ts` (layout standard: A salta/conferma, X o Y cattura, B/RB/RT/LT sparano, croce e levetta muovono, Start pausa, B indietro) e `services/gamepadService.ts` (nei menu il pad diventa i tasti che le schermate gia' capiscono); `engine/input.ts` con la tabella dei tasti (`Bindings`) e `services/settings.ts` (qualita', lampi, scuotimento, pausa sui colpi, movimento ridotto, tasti); `components/OptionsScreen.tsx` a schede (audio, grafica, comandi, lingua, accessibilita'); menu del titolo (nuova partita, classifica, trofei, opzioni, come si gioca, crediti, esci) e della pausa (con "esci al titolo"), game over con menu, `CreditsScreen`, `HowToPlayScreen`, `MenuList`. Vedi log/1.13.0.md.
- v1.14.0: TUTTO IN DUE LINGUE (italiano e inglese; restano in inglese le grida arcade, l'HUD e i nomi propri), CONTINUA (`services/progress.ts`: partita salvata a ogni inizio livello con le statistiche dei trofei), SELEZIONE DEL LIVELLO (allenamento: niente classifica ne' trofei), DIFFICOLTA' (facile/normale/difficile, `DIFFICULTY` in constants.ts, scheda GIOCO nelle Opzioni), `@types/react` aggiunti (prima `tsc` non controllava i componenti). Vedi log/1.14.0.md.
- v1.15.0: FASE 6, PARTE 1. Catena di K.O. con moltiplicatore fino a x5 (pillola COMBO nell'HUD, 22° trofeo "Catena Infinita"), boss a fasi (sotto meta' e sotto un quarto di vita: attacchi e movimento piu' rapidi, annuncio PHASE n!), segnali dei nemici prima dell'attacco (Hoppy si accuccia, Bomby si gonfia, rana e occhio si illuminano), freccia verso gli ultimi 3 oggetti (spegnibile in Opzioni > GIOCO), MOLLE (lanciano a ~650 px: livelli 3 e 7) e PIATTAFORME MOBILI (ascensore al livello 5, traghetto al 9) sempre su percorsi facoltativi con un potenziamento in cima. Motore: `Spring`, `Platform.move`, `movingPlatformSpot` (`engine/world.ts`), `updateSprings`/`updateMovingPlatforms` (`engine/step.ts`); renderer: `SpringView`, interpolazione delle mobili in `syncPlatforms`. Un robot nei test (`tests/reachability.test.ts`) percorre le quattro vie sul motore vero. Vedi log/1.15.0.md.
- v1.16.0: FASE 6, PARTE 2. I cinque nemici ridisegnati in vettoriale HD (`services/enemyArt.tsx`, stessa sagoma e stesso riquadro; tre stati leggibili: normale, viola da catturato, occhi storditi) e **un paesaggio per ogni mondo** (`renderer/worldArt.ts`): citta' al neon (avventura), raffineria nello smog (industriale), isole fluttuanti con cristalli, aurora e pianeta ad anelli (etereo), cittadella in rovina sotto una luna rossa crepata (boss). Strisce disegnate a 2x e mostrate a meta' (`ART_SCALE`), mondi disegnati su richiesta (`renderer/textures.tsx`), pagine di prova `/enemy-sheet.html` e `/backdrop-sheet.html?theme=...&cam=...`. Vedi log/1.16.0.md.
- v1.17.0: DEBH NUOVA NELLA PARATA (mezzo busto in un riquadro di 72 px come i nemici, `characters/debh/paradeFrames.ts`, cotta durante le intro) e LE VERIFICHE: capriola, danno, gravita' zero e pollice alzato provati nell'exe; un DIFETTO TROVATO E CORRETTO (la risoluzione del canvas non seguiva un ridimensionamento della finestra: ora l'evento `resize` riadatta, 4K = 2880x1620 interni); il loop a passo fisso e' una funzione pura con test a 30-240 Hz (`engine/clock.ts`). Vedi log/1.17.0.md.
- v1.18.0: RIFINITURA. `npm audit` a ZERO (Tailwind 3 -> 4, con il look identico: `theme-v3-colors.css` tiene la tavolozza di prima, i gradienti restano in sRGB, il padding delle celle della tabella e' scritto a mano; verificato su 19 schermate con la pagina `/ui-sheet.html`, per pixel e per geometria), il codice morto tolto, `noUnusedLocals`/`noUnusedParameters` accesi, un difetto scovato dello strumento di migrazione (riscriveva la stringa `'blur'` di un `removeEventListener`; ora un test controlla che ogni listener si tolga con lo stesso nome con cui e' stato messo), le voci rimaste dell'audit chiuse o motivate (`docs/AUDIT.md`). Vedi log/1.18.0.md.
- 582 test (npm test). Provato su exe di release: boss colpiti, labirinto con un robot (tools/dev/maze_walk.ts) a 60 fps, l'intero stage finale giocato fino alla schermata di vittoria, e (1.11.0) un livello 1 vero con due trofei sbloccati e ancora presenti dopo il riavvio dell'app.

DA PROVARE A MANO (nessuno l'ha giocato): lo stage finale con tre boss insieme (difficolta' con il 25% della vita e senza fuoco rapido, tre boss in 2688 px: costante `FINAL_BOSS_HP_SHARE` e arene in levels.ts), i giri successivi del labirinto; sensazione dei comandi nel labirinto con Debh piccola e zoom 1,3, se 30 px di margine bastano, nemici e oggetti a 50 px (ora relativamente piu' grandi di Debh), i cinque sprite nuovi alla dimensione di gioco. Tutti i valori sono costanti in constants.ts (MAZE_ZOOM, MAZE_PLAYER_SCALE, MAZE_PLAYER_WIDTH/HEIGHT, MAZE_PICKUP_MARGIN). Dal 1.15.0 anche: le molle dei livelli 3 e 7 (`SPRING_FORCE`), l'ascensore del 5 e il traghetto del 9 (`move.range`/`move.period` in levels.ts: e' facile salirci?), la finestra della catena di K.O. (`COMBO_WINDOW_MS`), le fasi dei boss (`BOSS_PHASE_RATE`/`BOSS_PHASE_SPEED`) e la freccia guida (`GUIDE_MAX_LEFT`, `GUIDE_MIN_DISTANCE`).

DA DEFINIRE CON L'UTENTE (nell'ordine in cui servono):
 1. (fatto in 1.7.0: sprite di Debh in gravita' zero, zoom e impronta nel labirinto.)
 2. (fatto in 1.9.0: boss ridisegnati nel gioco con le scelte dell'utente.)
 3. Il labirinto provato a mano: sensazione dei comandi, velocita' di Debh e dei nemici, zoom 1,3 e Debh all'80% (da regolare giocando), larghezza dei corridoi, timer 17:00 (stimato a numeri), musica (il vecchio log lo voleva silenzioso, oggi suona "etereo"). (Fatto in 1.10.0: stesso labirinto a ogni LOOP, piu' nemici e meno tempo a ogni giro.)
 4. (fatto in 1.10.0: i tre boss insieme nello stage finale. Fatto in 1.11.0: musica del livello 14 = `world-adventure`.) Da decidere: eventuale breve scena o banner d'ingresso nel caveau; `Orbital_Lockdown.mp3` resta libera e non ascoltata.
 5. (fatto in 1.11.0: 21 trofei con notifica, schermata `T` e salvataggio.) Da regolare giocando: le soglie (100 oggetti, 100 nemici, 100.000 punti, 6 minuti nel labirinto, 5 doppi K.O., LOOP 3).
 6. Livello 11 giocato a mano (difficolta' e ritmo non tarati) e i nuovi collezionabili guardati alla dimensione di gioco.
 7. Audio da far ascoltare: i 4 loop con dissolvenza lunga (world-adventure, boss-frog, boss-shadow-head, boss-chicken-eye), bilanciamento musica/effetti dal pannello `O`, il jingle del trofeo. (Licenza dei brani Lyria: risolta, l'utente li ha fatti con il suo account Pro e si possono usare. Il gioco sara' GRATUITO: i dettagli della distribuzione li spieghera' l'utente.)

IL PIANO CONCORDATO (l'utente, 2026-10-17: «facciamo tutto quello che resta e i tuoi suggerimenti tutti»). Nell'ordine:
 A. (fatto, 1.12.0) Avvio con intro, cartello sull'IA, dicitura dell'autore, parata dei personaggi verificata.
 B. (fatto, 1.12.0) Build manuali su GitHub, release, aggiornamento automatico, avviso per la versione portable. Relazione sulla classifica online (docs/CLASSIFICA_ONLINE.md): da decidere con l'utente se e quando farla (Fase 1 su Cloudflare, poi la verifica per rigiocata).
 C. (fatto, 1.13.0) Gamepad, rimappa tasti, menu del titolo e di pausa, Opzioni a schede, Crediti, Come si gioca. Resta: la scheda della difficolta' nelle Opzioni (con la fase E), la rimappa dei pulsanti del pad (oggi layout fisso), la prova con un pad vero.
 D. (fatto, 1.14.0) Localizzazione IT/EN. Era: la base c'e' (`locales/it.ts` e `en.ts` con `t(key)`, `useLanguage()`; un test controlla che ogni `t('...')` del codice esista); tradotti cartello, avvisi di aggiornamento, menu, opzioni, crediti, come si gioca; DA FARE: HUD, schermata di vittoria, inserimento iniziali, titoli e descrizioni dei trofei, avvisi in partita (le "grida" arcade come STAGE CLEARED/OUCH! restano in inglese in entrambe le lingue), banner di compatibilita'.
 E. (fatto, 1.13.0-1.14.0) Salvataggio del progresso, selezione del livello, difficolta', accessibilita' (scuotimento, lampi, pausa sui colpi, movimento ridotto nelle intro). Resta: ripresa dall'ultimo checkpoint (oggi dall'inizio del livello), difficolta' provate a mano.
 F. (fatto in 1.15.0: guida ai collezionabili, combo, telegrafi dei nemici, boss a fasi, molle, piattaforme mobili; da regolare giocando: forza della molla, periodi di ascensore e traghetto, finestra della catena, fasi dei boss. Fatto in 1.16.0: nemici e sfondi potenziati.) RESTA: (parata col Debh nuovo e verifiche di capriola, gravita' zero, danno, pollice alzato, 4K e 144 Hz: FATTE in 1.17.0; manca solo Linux nativo con GPU e audio e un monitor vero a 144 Hz/4K), rifinitura (firma dell'installatore, magari con SignPath Foundation, npm audit: 7 avvisi tutti nella catena di sviluppo di Tailwind 3, audit M4, M7, M8, L4, L8, L9, L10).

Richieste fisse dell'utente: gioco desktop Windows+Linux che parte SEMPRE a schermo intero; stile vettoriale HD (niente pixel art); musiche e suoni retrogaming; trovare e correggere criticita'.

Regole di lavoro: testa SEMPRE l'exe di release (la CSP stretta nasconde problemi che `tauri dev` non mostra); regola fissa dell'utente: ogni fase si chiude con commit E push su main (nessuna conferma da chiedere), con tutte le verifiche fatte prima; merge di altri rami e force push solo se l'utente lo chiede; dichiara cio' che non hai potuto verificare (audio, sensazione dei comandi, difficolta', FPS su altro hardware); non toccare docs/MUSIC_BRIEF.md (l'utente ha chiesto di lasciarlo com'e').
```

## Comandi utili

```bash
npm install
npm run dev            # Vite
npm run desktop        # app Tauri in finestra (dev), hot reload
npm test               # 582 test (motore, input, livelli, raggiungibilita' con robot, meccaniche, labirinto, audio, oggetti)
npm run typecheck
npx tauri build --no-bundle        # exe di release (Windows), circa 1-3 minuti
npm run exe                        # come sopra, poi copia l'exe in exe/PixelDebh-<versione>.exe (cartella nella root, fuori da git)
npx tauri build --bundles nsis     # installatore Windows
```

- Pagine di prova (con `npm run dev`): `/ui-sheet.html?screen=howto` (le schermate HTML a 1920x1080, dati fissi e niente animazioni, per confrontare gli stili prima e dopo una modifica: schermate start, howto, credits, trophies, options&tab=0..5, highscore, gameover, completed, enterscore, levels, update, hud, hudboss, notice), `/enemy-sheet.html`, `/backdrop-sheet.html`, `/character-sheet.html` (pose di Debh, `?big=0,3,17` ingrandisce), `/items-sheet.html` (tutti gli oggetti, `?size=80`), `/boss-sheet.html` (i due boss ridisegnati nelle pose, `?size=230`). Immagine a piena risoluzione senza aprire un browser: `msedge --headless=new --disable-gpu --window-size=1500,960 --virtual-time-budget=4000 --screenshot=out.png <url>`.
- Tasti di gioco: `F`/`F11`/`Alt+Enter` finestra, `M` muto, `O` pannello audio, `Q` qualita', `F3` prestazioni. Tasti debug solo in dev: `0` god mode, `L` salta livello (i boss 1 e 2 "prestano" vite: saltarli lascia molte vite), `9` boss finale.
- Test sull'app vera con debug remoto WebView2: avviare l'exe con `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS='--remote-debugging-port=9333 --autoplay-policy=no-user-gesture-required'`. Sonde nella pagina: `window.__pdPerf` (fps, cpu), `window.__pdPlayer`, `window.__pdAudio` (stato audio, brano, livello d'uscita), `window.__pdGame` (`load(i)`, `warp(x,y)`, `god(on)`, `state()`). Script: `tools/dev/cdp2.mjs`, `tools/dev/maze_walk.ts` (guida Debh nel labirinto; si compila con esbuild, vedi il commento in testa), `tools/audio/` (effetti in WAV, preparazione dei brani). I tasti sintetici vanno inviati a `document.body`, non a `window`.

## Dove sta cosa

- `engine/` simulazione pura (`mazeGrid.ts` griglia del labirinto); `renderer/` PixiJS (`bossRigs.ts` monta i boss, `vaultArt.ts` disegna il caveau); `characters/debh/` personaggio; `components/` HUD, schermate e `components/bosses/` (disegni, pose e cottura dei due boss ridisegnati; `renderer/bossRigs.ts` li monta); `services/` audio, salvataggi, piattaforma, `assetService.tsx` (sprite degli oggetti); `audio/` sintetizzatore e effetti; `mazeGen.ts` generatore del labirinto; `levels.ts` livelli; `src-tauri/` guscio desktop; `tests/` e `engine/*.test.ts`; `public/audio/music/` brani e manifest.
- Un file di log per versione in `log/` (1.3.0-1.11.0 per questa tornata) con cosa e' stato fatto, verificato e non verificato.
