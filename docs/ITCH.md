# PixelDebh: Retro-Rescue! su Itch.io

Stato al 5 dicembre 2026: **la pagina è online, https://pitz72.itch.io/pixeldebh-retro-rescue**, fatta con Simone passo
per passo. Gioco web 1.20.0 (zip di `build_web.mjs`, finestra 960×540 con pulsante dello schermo intero: a 1280 la pagina si allarga e la colonna delle schermate sparisce; nel tema «Screenshots» non su «Auto», che per i giochi web nasconde la colonna), «No payments»,
descrizione in italiano e in inglese con i link a tutte le versioni e ai siti, copertina e banner nuovi senza scritte in
una lingua sola (`exe/itch/pagina/`, copia in Download\PixelDebh-itch), cinque schermate della 1.20.0, tema con i colori
del gioco (sfondo `#0b0620`, riquadro `#150a30`, testo `#ece6ff`, link `#5ee7ff`, titoli `#ffa43b`, pulsanti `#ff3d8b`;
titoli in Press Start 2P, testo in Lato Large), dichiarazione IA (Graphics, Sounds, Code, con il testo dell'autore),
Metadata (tastiera e pad, inglese e italiano, comandi configurabili) e link esterni. Controllata da fuori: la pagina e il
gioco incorporato rispondono, tutti i link ci sono. I file per Windows e Linux non sono caricati su Itch.io: la pagina
rimanda alla release di GitHub.

Sfondo del riquadro del gioco (tema → Embed BG): `exe/itch/pagina/embed-bg-1920x1080.png`. Itch.io la mostra a grandezza
naturale, quindi se ne vede solo il centro; `embed-bg-960x540.png` è la stessa immagine alla misura della finestra, per
vederla intera con il titolo.

Per una versione nuova: rifare lo zip con `node tools/itch/build_web.mjs` e sostituire il file in «Edit game» → Uploads.

## Cosa si carica

- **La versione web** (si gioca nella pagina): lo zip che fa `node tools/itch/build_web.mjs`, in
  `exe/itch/PixelDebh-<versione>-web.zip`. Tipo di progetto «HTML», e sul file la spunta «This file will be played in the
  browser». Dimensione della finestra: 1920×1080 in proporzione (per esempio 1280×720), con il pulsante dello schermo
  intero acceso: il gioco si adatta alla finestra e chiede lo schermo intero al primo clic.
- **I file per scaricare**: quelli della release di GitHub della stessa versione, così come sono: il `-setup.exe` e il
  `-portable.exe` per Windows, l'`.AppImage`, il `.deb` e il `.rpm` per Linux. Vanno caricati quelli della release (fatti
  da GitHub con la chiave del torneo), non quelli costruiti in locale.

## La versione web e il torneo

La versione web è costruita **senza la chiave del torneo**: nel browser la chiave sarebbe leggibile da chiunque nel codice
della pagina. Senza chiave il gioco non mostra l'interruttore del torneo; i tornei di www.pixeldebh.it restano nelle copie
per Windows e Linux. Nella pagina va detto: «I tornei si giocano con la versione da scaricare».
(Scelta confermata da Simone il 4 dicembre 2026.)

Il resto nel browser funziona già: i salvataggi stanno nel browser (`localStorage`, uno per sito), «Esci» e
l'aggiornamento non compaiono, il gamepad funziona dopo il primo tasto premuto.

## Provarla prima di caricarla

    node tools/itch/build_web.mjs --serve

costruisce lo zip e serve la stessa versione su http://localhost:8765/pixeldebh/, cioè da una sottocartella, come fa
Itch.io: se un file fosse chiamato con un percorso dalla radice, lì non si troverebbe. Con `--serve-only` serve l'ultima
costruita senza rifarla. (Nel progetto c'è anche la configurazione `itch-web` in `.claude/launch.json` per il browser di
Claude.)

Lo strumento controlla da solo ciò che chiede Itch.io: `index.html` in cima allo zip, al massimo 1.000 file, nessun file
sopra i 200 MB; e che nella costruzione non sia finita una chiave. Oggi: 36 file, circa 20 MB (18 MB nello zip).

## La pagina (da fare con Simone)

- Copertina 630×500, 3-5 schermate, eventualmente il video d'apertura.
- Descrizione in italiano e in inglese; gratis.
- Crediti e licenza: MIT il codice, CC BY-NC-SA i contenuti (vedi `LICENZE.md`).
- Per Windows l'avviso di SmartScreen («Ulteriori informazioni» → «Esegui comunque»), come nella pagina della release.
- **Dichiarazione dei contenuti fatti con l'IA generativa**: Itch.io la chiede nel modulo. Va detto con onestà (la musica
  generata con Lyria, il codice e la grafica scritti con l'aiuto di Claude; l'avviso «Fatto con l'IA, da un autore» del
  gioco lo racconta già).
- Materiali in una cartella come `grafica/itch/` del Viaggiatore.
- Dal Viaggiatore: il browser integrato di Claude si fermava al controllo anti-robot di Itch.io. Simone lavora nel suo
  browser e manda le schermate.

## Facoltativo: butler

`butler` è lo strumento a riga di comando di Itch.io: carica le versioni nuove sui «canali» (web, windows, linux) e i
giocatori con l'app di Itch.io le ricevono da sé. Serve una chiave dell'account di Simone, che si inserisce lui. Per ora
non serve: si può caricare tutto dalla pagina.
