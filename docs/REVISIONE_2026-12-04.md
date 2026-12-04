# Revisione totale, 4 dicembre 2026 (v1.19.2)

> **Stato delle correzioni, 4 dicembre 2026 sera (verso la 1.20.0).** Corretti nel codice, con le prove: G3, M2, M3, M4,
> M5, M7, M8, M13, M14, N1, N2, N3, N7 (solo le librerie con avvisi: `cargo audit` e `npm audit` a zero falle), N8 e
> tutti i lievi, compresa la musica in memoria (restano gli ultimi 3 brani). Itch.io: I1 (percorsi relativi, provata da
> una sottocartella nel browser), I3 (`tools/itch/build_web.mjs`, guida in `docs/ITCH.md`), I4; I2: versione web senza
> chiave del torneo, confermato da Simone. N4 deciso da Simone e fatto (il tempo scaduto costa una vita). N5: resta così. N6 deciso e fatto (il tetto delle vite segue la difficoltà). Le tre decisioni sono
> chiuse. **Restano:** la pagina di
> Itch.io (I5, con Simone), il numero di versione e il log della 1.20.0, la release (con l'OK di Simone). Tauri 2.13 e il
> nuovo gtk di Linux NON sono stati presi: troppo grandi da provare senza Linux, si fanno a parte.

Chiesta da Simone per correggere i problemi, fare una nuova versione e preparare il gioco per Itch.io (come Il Viaggiatore).
Prima di tutto: verificare se le voci aperte della revisione del 18 novembre (`docs/REVISIONE_BUG_2026-11-18.md`) sono state
corrette senza aggiornare i documenti.

**Letto:** il motore (`engine/`, `levels.ts`, `trophies.ts`; di `mazeGen.ts` solo il seme), le schermate e il flusso dell'app
(`App.tsx`, `GameScreen.tsx`, `index.tsx`, `components/` tranne boss e ripiego DOM), i servizi (salvataggi, torneo,
aggiornamento, trofei, impostazioni, lingua, gamepad, audio per sommi capi), il guscio Tauri (`src-tauri/`), l'installatore
(`installer-hooks.nsh`) e il rilascio (`release.yml`).
**NON letto, per scelta di Simone («poi ci occuperemo della grafica»):** `renderer/`, `characters/`, `components/bosses/`,
`services/assetService.tsx`, `services/enemyArt.tsx`, il ripiego DOM, le intro animate (`intro/`). Nemmeno `site/` e `tools/`.
(La grafica è stata rivista più tardi lo stesso giorno: `docs/REVISIONE_GRAFICA_2026-12-04.md`.)

Stato di partenza: `tsc --noEmit` pulito, 864 test verdi, `npm audit` del gioco a zero, nessun segreto nel repository (le
stringhe lunghe in `tests/tournamentApi.test.ts` sono i vettori di prova pubblici di HMAC). Niente è stato modificato nel codice.

Etichette: **[CODICE]** letto e seguito nel codice fino in fondo; **[NON PROVATO]** il meccanismo è nel codice ma non l'ho visto
succedere nel gioco avviato.

## 1. Le vecchie segnalazioni: nessuna corretta di nascosto

Tutte le voci che il 18 novembre risultavano aperte sono **ancora aperte** nel codice di oggi. Le voci date per corrette nella
1.19.2 lo sono davvero: G1 e M1 (pratica), M6 (F5), M9 (aggiornamento), M10 e M11 (torneo), M12 (trofei), G2 (una sola copia).
G2 però vale **solo su Windows** (vedi N2).

## 2. Gravissimi

Nessuno (nessun crash noto, nessuna schermata senza uscita, nessun dato personale esposto).

## 3. Gravi

| # | Problema | Dove | Prova |
|---|---|---|---|
| G3 | **Un `save.json` rovinato viene trattato come vuoto e poi sovrascritto.** Il plugin store ignora l'errore di lettura (`let _ = store_inner.load();` in tauri-plugin-store 2.5.0) e scrive il file in modo non atomico (`fs::write`), senza copia di riserva. Dopo uno spegnimento brusco durante un salvataggio il giocatore perde classifica, trofei, partita salvata, impostazioni e codice del torneo. | `services/storage.ts:24-36`; `tauri-plugin-store-2.5.0/src/store.rs` righe 235 e 310 | [CODICE] |

**Correzione proposta:** all'avvio, nel guscio Rust e prima che parta la pagina, controllare che `save.json` sia JSON valido. Se è
valido, copiarlo in `save.bak.json`; se non lo è, metterlo da parte con un altro nome e rimettere al suo posto `save.bak.json`.

## 4. Medi

| # | Problema | Dove | Prova |
|---|---|---|---|
| M2 | Sulla schermata VICTORY il punteggio esiste solo in memoria: la partita salvata è già cancellata. Chiudendo il gioco lì si perdono partita, classifica e torneo. | `GameScreen.tsx:554-556`, `App.tsx:234-238` | [CODICE] |
| M3 | Gamepad: START non toglie la pausa. Il menu riceve «Esc» e riprende; nello stesso fotogramma il ciclo di gioco vede START appena premuto e rimette in pausa. Succede perché il ciclo dei menu gira prima di quello del gioco. A e B funzionano. | `GameScreen.tsx:516,569`, `services/gamepadService.ts:37-48` | [CODICE], non provato con un pad |
| M4 | Classifica mostrata dopo 20 s di attesa: solo Invio, Spazio e clic riportano al menu, ogni altro tasto la tiene su altri 10 s. Il commento nel codice dice «qualsiasi tasto». | `App.tsx:255-289`, `components/HighscoreScreen.tsx:29-41` | [CODICE] |
| M5 | GAME OVER e VICTORY rispondono subito: lo Spazio premuto per saltare (una pressione nuova, non tenuta) sceglie subito «Riprova» o il giro successivo. | `components/GameoverScreen.tsx`, `components/CompletedScreen.tsx:13-21` | [CODICE] |
| M7 | Opzioni > Comandi: mentre il gioco aspetta il tasto nuovo, la croce del gamepad arriva come freccia e viene assegnata senza avviso. | `components/OptionsScreen.tsx:220-245` | [CODICE] |
| M8 | Il video d'apertura non ha un tempo massimo: se si blocca senza errore resta lo schermo nero (si esce con Esc, ma la scritta è a 13 px). | `components/DebhIntroVideo.tsx:31-60` | [CODICE] |
| M13 | Menu: Tab sposta il riquadro del browser, ma Invio agisce sulla riga evidenziata dal gioco (può partire «Nuova partita»); i lettori di schermo non sanno quale riga è scelta. | `components/MenuList.tsx:60-121` | [CODICE], non provato con un lettore di schermo |
| M14 | Gamepad: si legge solo il primo dispositivo, senza controllare che sia un pad «standard» (un volante o un pad virtuale possono muovere menu e personaggio). | `services/gamepadService.ts:16-24` | Sospetto, senza hardware |
| N1 | **Nessuna rete di sicurezza per gli errori imprevisti.** Non c'è un «error boundary» di React: un errore in una schermata lascia tutto nero. E se il motore lancia un errore durante un passo, il ciclo di gioco si ferma (il fotogramma dopo non viene chiesto): la partita resta congelata senza messaggio. Oggi non conosco errori che lo facciano scattare; è una protezione che manca. | `index.tsx:33-37`, `GameScreen.tsx:562-601` | [CODICE] |
| N2 | La «una sola copia del gioco» della 1.19.2 vale solo su Windows: su Linux (AppImage, .deb, .rpm) due copie aperte insieme possono ancora riscrivere `save.json` con dati vecchi (G2). | `src-tauri/src/lib.rs:40-56`, `src-tauri/Cargo.toml:30-31` | [CODICE] |

## 5. Lievi

Tutti ancora aperti dalla revisione del 18 novembre, ricontrollati oggi nel codice:

- Il carattere `'Orbitron'` non è mai caricato (esiste solo `'Orbitron Variable'`): l'avviso sull'IA, l'intro e la scritta «salta» del video usano un carattere di ripiego. `components/AiNotice.tsx:70`, `PixelArcadeIntro.tsx:122`, `DebhIntroVideo.tsx:81`, `services/assetService.tsx:836,847`.
- `<html lang="it">` non cambia con la lingua: l'inglese viene letto con la voce italiana. `index.html:2`.
- Trofeo guadagnato col colpo finale di un livello: l'avviso viene tagliato o non compare (il trofeo è salvato). `GameScreen.tsx:266-273`.
- Invio tenuto premuto sulla terza lettera della sigla salta anche la classifica (la classifica non guarda `e.repeat`). `components/HighscoreScreen.tsx:32`.
- L'interruttore «ho almeno 14 anni» cambia da solo con la freccia tenuta premuta. `components/TournamentConsent.tsx:124`.
- Le lettere O e T aprono le opzioni o i trofei anche sopra un'altra pagina aperta (crediti, classifica); in pausa O, T e H fanno lo stesso. `App.tsx:132-136`, `GameScreen.tsx:432-446`.
- Dopo «cancella i miei dati» nessuna riga è evidenziata. `components/OptionsScreen.tsx`.
- Backspace è scritto «CANC» in italiano (che è il tasto Canc). `locales/it.ts:35,86`.
- «Hai tre vite» in Come si gioca è sbagliato in Facile (5) e Difficile (2). `locales/it.ts:127`, `locales/en.ts:115`.
- Sigla del record: non si torna indietro su una lettera confermata. `components/EnterHighscoreScreen.tsx:46-67`.
- La musica del titolo continua con la finestra in secondo piano. `App.tsx:318-334`.
- Classifica locale letta senza controllare le voci: una voce rovinata a mano può dare schermo nero (vedi N1). `services/highscoreService.ts:15-32`.
- Torneo: a una copia squalificata viene detto «sei in posizione 0»; la scritta «torneo dal…» può restare con una data passata. `services/tournamentApi.ts:333`, `components/TournamentBanner.tsx`.
- Musica decodificata tenuta in memoria per tutta la sessione (circa 277 MB dopo una partita completa). Nel browser pesa di più (vedi Itch.io). `services/soundService.ts:192`.
- Ripiego DOM: ignora l'opzione «scuotimento schermo». `components/DomScene.tsx:41-42`.
- `release.yml`: le chiavi di firma sono visibili a tutti i passi del lavoro (anche a `npm ci`) e le azioni esterne non sono fissate a un commit. Irrobustimento.
- `tsconfig.json` senza `strict`.

Nuovi:

- **N3** Opzioni: tenendo premuta una freccia su una voce Sì/No, la voce cambia avanti e indietro finché non si lascia il tasto (la ripetizione è bloccata solo per Esc, O, M, Invio e Spazio). `components/OptionsScreen.tsx:253,278`. [CODICE]
- **N7** Librerie Rust (`cargo audit`): avvisi nuovi su `cookie` 0.18.2, `rustls-webpki` 0.103.15, `url` 2.5.8 e `webpki-root-certs` 1.0.9, che si chiudono con `cargo update`; sei avvisi su `zip` 4.6.1, che arriva solo attraverso il plugin di aggiornamento e serve una versione di Tauri che usi `zip` 9 (su Windows l'aggiornamento è un installatore firmato, non uno zip: rischio basso). JavaScript: 0 avvisi nel gioco, 1 «moderate» su `vite` 6.4.4 (solo sviluppo, si chiude con 6.4.6). Tauri 2.13 è uscito (noi 2.12).
- **N8** `.gitignore` non esclude i file `.env*`: chi mettesse la chiave del torneo in un `.env.local` per una prova rischierebbe di committarla. Il server di sviluppo ascolta su tutta la rete di casa (`host: '0.0.0.0'` in `vite.config.ts`).

## 6. Da decidere (comportamenti, non errori sicuri)

- **N4 — DECISO da Simone il 4 dicembre: il tempo scaduto costa una vita, «Continua» come nel resto del gioco. FATTO**
  (`timeUp` in `engine/step.ts`: con vite rimaste il labirinto ricomincia da capo, senza vite è game over; prove in
  `tests/maze.test.ts`). Prima: Nel labirinto, quando il tempo finisce la partita finisce, anche con vite ancora disponibili; e un game over cancella «Continua». Si perde una partita arrivata al livello 13 di 14. Il testo di Come si gioca dice solo «raccogli tutto prima che scada il tempo». Alternativa: il tempo scaduto costa una vita e ricomincia il labirinto. `engine/step.ts:158-164`. [CODICE]
- **N5 — DECISO da Simone il 4 dicembre: resta così** (perdona un bordo mancato; due salti in tutto in ogni caso).
  Prima: Cadendo da un bordo senza saltare si hanno due salti in aria (invece di uno). Può essere voluto, per generosità. `engine/step.ts:219-225,532`. [CODICE]
- **N6 — DECISO da Simone il 4 dicembre: il tetto segue la difficoltà. FATTO** (`livesCap` in `engine/world.ts`: la
  vita extra a punti e il pieno prima dello scontro finale arrivano alle vite di partenza, 5 Facile, 3 Normale, 2
  Difficile; Normale e quindi il torneo non cambiano; prove in `tests/progress.test.ts` e `tests/vault.test.ts`).
  Prima: La vita extra a punti arriva solo se le vite sono meno di 3: in Facile (5 vite) quasi mai. E il «pieno» prima dello scontro finale porta a 3 vite anche in Difficile, che parte da 2. `engine/world.ts:383-391,482-486`. [CODICE]

## 7. Controllato e pulito

Motore: passo fisso a 60 Hz e interpolazione, fisica e collisioni, salto (coyote time, salto in anticipo, doppio salto, salto
corto), molle e piattaforme mobili, nemici (camminatori, saltatori, volanti, bombardieri, fantasmi, nel labirinto lungo i
corridoi), cattura e lancio (anche il super lancio), i tre boss con le fasi, lo stage finale a tre boss con le vite prestate e
restituite, punteggio e combo, checkpoint e ripartenza, labirinto costruito da un seme (sempre uguale), trofei (anche il
conteggio di «Continua» corretto nella 1.19.2). Salvataggi letti in modo difensivo (partita, impostazioni, trofei, torneo).
Torneo: contratto, firma, orologio del sito, coda, cancellazione, le correzioni della 1.19.2. Aggiornamento offerto solo se più
nuovo, tempo massimo di scaricamento. Guscio Tauri: permessi minimi, CSP stretta, una sola copia su Windows. Installatore: prova
di scrittura nella cartella e attesa della chiusura del gioco. Chiavi di salvataggio tutte con il prefisso `pixelDebh` (importante
nel browser, vedi sotto).

## 8. Itch.io: cosa serve (preparazione, non errori del gioco di oggi)

La buona notizia: il gioco funziona già in una scheda del browser (salvataggi in `localStorage`, niente «Esci», niente
aggiornamento, schermo intero al primo clic), e la versione web è piccola: **36 file, 20 MB** (Itch.io accetta fino a 1.000
file). A differenza del Viaggiatore, su Itch.io si può quindi giocare direttamente nella pagina, oltre a scaricare i pacchetti.

| # | Cosa | Dove | Peso |
|---|---|---|---|
| I1 | **Bloccante per la versione web.** I file sono chiamati con percorsi assoluti (`/audio/music/`, `/intro/pixeldebh-intro.webm`, `/pixeldebh-logo.png`) e Vite costruisce con `base: '/'`. Itch.io serve il gioco da una sottocartella: così non troverebbe codice, musica, video e logo (schermo nero). Serve `base: './'` e i percorsi relativi (`import.meta.env.BASE_URL`), da provare anche nell'exe. | `vite.config.ts`, `services/soundService.ts:20`, `components/DebhIntroVideo.tsx:6`, `components/StartScreen.tsx:134`, `components/PixelArcadeIntro.tsx:183`, `index.html:5` | da fare |
| I2 | **La versione web senza la chiave del torneo.** Nel browser la chiave sarebbe leggibile da chiunque nel codice della pagina, e il sito probabilmente rifiuterebbe le richieste che arrivano dal dominio di Itch.io (non verificato). Senza la chiave l'interruttore del torneo non compare: il torneo resta nelle copie per Windows e Linux. Da scrivere nella pagina. | `services/tournament.ts:122-133`, CSP del sito | da decidere con Simone |
| I3 | Uno strumento che costruisce lo zip per Itch.io (versione web con `base: './'`, senza chiave) e uno zip del portable per Windows. Facoltativo: `butler` di Itch.io, che carica le versioni nuove sui «canali» e le aggiorna da solo. | `tools/` | da fare |
| I4 | Musica in memoria (circa 277 MB, vedi i lievi): su un PC modesto nel browser può pesare. Liberare i brani dei livelli già finiti. | `services/soundService.ts:192` | consigliato |
| I5 | La pagina: copertina 630×500, schermate, descrizione in italiano e inglese, gratis senza donazioni (come Il Viaggiatore?), crediti, licenza (MIT il codice, CC BY-NC-SA i contenuti), l'avviso di SmartScreen per Windows. **Itch.io chiede di dichiarare i contenuti fatti con l'IA generativa** (la musica Lyria, l'avviso sull'IA del gioco): va detto con onestà nel modulo. Materiali in una cartella come `grafica/itch/` del Viaggiatore. | — | con Simone, un passo per volta |

Dal Viaggiatore: il browser integrato di Claude si fermava al controllo anti-robot di Itch.io; Simone lavorava nel suo browser
e mandava le schermate.

## 9. Ordine proposto per la 1.20.0

1. G3 (salvataggio rovinato), poi M2 (vittoria), M3 (START), M5 (attimo di attesa), N1 (rete di sicurezza).
2. M7, M13, M4, M8, M14, N2, N3 e i lievi più semplici (testi, `lang`, ripetizioni dei tasti, Orbitron).
3. `cargo update` e gli aggiornamenti minori delle librerie (N7), `.gitignore` (N8).
4. Itch.io: I1 e I3, provati nel browser e nell'exe; I2 deciso con Simone.
5. Le decisioni N4, N5, N6: le prende Simone.
6. Poi la grafica, come ha chiesto Simone.
