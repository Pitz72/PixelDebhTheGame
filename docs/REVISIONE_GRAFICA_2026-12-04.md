# Revisione della grafica, 4 dicembre 2026

Chiesta da Simone dopo la revisione del codice dello stesso giorno («un controllo di tutto il reparto grafico per vedere
se qualcosa può essere rifinito»). Si decide insieme cosa fare, un punto per volta.

**Stato (4 dicembre, notte): la revisione è chiusa. FATTI C1, C3, A1, A3, A4, A5, B1, B2, B4 (solo rana e gallina), B5, B7, B8, B9, B10 e le piattaforme del mondo rosso; decisi A2 (niente contorno), B3 (resta così) e B6 (l'HUD resta in inglese)** («inizia secondo logica», «b5 e b7 ok», poi le risposte al questionario: «facciamo tutto insieme e fammi domande a questionario su tutto quello che devo decidere»). Prove in `tests/graphics.test.ts`
e `tests/maze.test.ts`. Le foto prima e dopo, a 1280×720 in qualità Alta, sono in `exe/grafica/confronti/`, fuori da git.
- C1: l'abbassamento automatico della qualità vale solo per la partita in corso (`GameScreen.tsx`).
- A1: corpo delle piattaforme più chiaro e filo luminoso di 6 px (`renderer/palette.ts`); i muri del labirinto
  restano come prima.
- A2: **deciso da Simone: niente contorno.** Provato a 4 px e a 2 px, con le foto delle tre versioni in
  `exe/grafica/confronti/contorno-tre-versioni-*.png`: Simone preferisce Debh senza. Una prova controlla che non torni.
  Da ricordare per un'altra volta: in Pixi un filtro dentro il bagliore della scena va messo con
  `clipToViewport = false`, altrimenti viene saltato senza errori.
- A3: nei livelli più alti dello schermo, la camera sale fino a 120 px sopra il livello (`HUD_SAFE_TOP`).
- A5: oggetti degli scaffali del caveau più scuri e meno colorati; barre dei boss su una striscia scura.
- B3: **resta così, per scelta di Simone.** Debh tagliata nella fila del menu era già stata decisa: «a figura intera si
  sproporzionava, lei microscopica e gli altri a grandezza normale».
- B5: Bomby catturato diventa viola dappertutto: cupola, cannone, tappo, strisce e cingoli (`services/enemyArt.tsx`).
- B7: con un solo boss il nome del livello è scritto solo sopra la barra del boss, non più anche in alto a sinistra
  (`components/Hud.tsx`); nel caveau, dove le barre portano i nomi dei boss, il nome del livello resta in alto.

Le decisioni del questionario (4 dicembre, notte):
- B1: **«Vector HD Edition»** e **«Il videogioco ufficiale del canale YouTube»** ovunque (schermata iniziale, menu,
  descrizione della pagina web).
- B6: **l'HUD resta in inglese**, come nei giochi arcade.
- A4: **scritte più grandi per tutti**, senza interruttore.
- B4: **solo rana e gallina**; lo stile di Debh resta com'è. Poi Simone ha chiesto anche le braccia della rana («finiamo
  con le braccia della rana»): fatte nello stesso stile delle zampe.
- B9 sì (sfondo appena visibile), B10 sì, piattaforme del mondo rosso più chiare sì.

Fatto il 4 dicembre, notte (foto prima e dopo in `exe/grafica/confronti/`, nomi `a4-*`, `b1-*`, `b2-*`, `b4-*`, `b8-*`,
`b9-*`, `b10-*`, `mondo-rosso.png`):
- A4: nessuna scritta delle schermate del gioco è più sotto i 16 punti. Opzioni a 24 punti, con il riquadro più largo
  (1440); etichette dell'HUD, nomi sotto i personaggi del menu, numero di versione, riga dei tasti in pausa, crediti,
  trofei, istruzioni e avvisi ingranditi. Una prova controlla che non tornino `text-xs` e `text-sm`.
- B1: il sottotitolo del menu ora è quello della schermata iniziale (`locales/`, `index.html`).
- B2: il paesaggio della schermata iniziale è un componente unico (`components/SynthBackdrop.tsx`); il menu lo usa più
  scuro e con la griglia ferma.
- B4: zampe e braccia della rana tonde, con luce e ombra (`components/bosses/FrogArt.tsx`; le dita restano sottili); palpebra della gallina sfumata, con
  un riflesso e la parte bassa in ombra (`components/bosses/ChickenEyeArt.tsx`).
- B8: il game over mostra il punteggio e «LIVELLO n DI 14» (con il LOOP dal secondo in poi).
- B9: il fondo del labirinto è una piastrella grande (512) con le piste di un circuito stampato, tenui
  (`makeFloorTexture` in `renderer/GameRenderer.ts`).
- B10: nella raffineria torri, ciminiere e serbatoi in ordine sparso e di larghezze diverse; nel cielo isole lontane di
  grandezze diverse, con tratti di cielo vuoto, più sbiadite e con il bordo più tenue (`renderer/worldArt.ts`).
- Mondo rosso: piattaforme più chiare (`renderer/palette.ts`).
- C3: la pagina di prova delle schermate carica i caratteri del gioco (`services/uiSheet.tsx`).
- Per le foto: la sonda di prova ha un comando in più, `lives(n)`, per arrivare in fretta al game over.

## Come l'ho fatta

- Le pagine di prova del progetto, che mostrano tutti i disegni insieme: Debh in tutte le pose (`character-sheet.html`), i
  cinque nemici nei loro stati (`enemy-sheet.html`), i quattordici oggetti (`items-sheet.html`), i due boss disegnati
  (`boss-sheet.html`), i quattro paesaggi (`backdrop-sheet.html`) e il menu (`ui-sheet.html`).
- Il gioco vero nel browser, in una finestra di 1280×720 (la grandezza tipica della finestra di Itch.io): titolo, menu,
  pausa, opzioni, game over, i livelli 1, 6, 10, i boss dei livelli 4 e 12, il labirinto e il caveau finale. Prima in
  qualità Bassa, poi in Alta.
- Il codice dove serviva: i colori dei mondi (`renderer/palette.ts`), la risoluzione e la qualità automatica
  (`renderer/GameRenderer.ts`), il caveau (`renderer/vaultArt.ts`), la camera (`engine/world.ts`), l'HUD (`components/Hud.tsx`).
- Fatta da me, senza agenti in parallelo.

## Il giudizio in breve

La grafica è in buona salute. Nessun errore in console, 60 fotogrammi al secondo in qualità Alta con meno di 1 ms di
lavoro per fotogramma. I quattro mondi hanno ciascuno un carattere chiaro (città al neon, raffineria, isole nel cielo,
cittadella rossa). Nemici e oggetti sono curati, e i nemici hanno tre stati che si distinguono bene. Le schermate sono
ordinate.

Quello che si può rifinire riguarda soprattutto **quanto si vede bene mentre si gioca**. Conta per tutti, e ancora di più
su Itch.io, dove la finestra è piccola. Poi qualche **incoerenza** tra schermate, e **un difetto tecnico** che nella
versione web pesa davvero (C1).

## A. Leggibilità mentre si gioca (i punti più utili)

**A1. Le piattaforme hanno quasi la stessa luminosità del cielo, in tutti e quattro i mondi.** Ho misurato il contrasto
tra il corpo delle piattaforme e il cielo dietro: da 1,02 a 1,31. 1 vuol dire identico; le regole sull'accessibilità chiedono almeno
3 per gli elementi grafici che servono a giocare. Le piattaforme si vedono solo grazie al filo luminoso sul bordo. Nella città al neon il filo è
azzurro acceso e basta. Nella **raffineria** (livelli 5-8: grigio su grigio-blu, filo arancio sottile) e nel **mondo dei
boss** (rosso scuro su rosso) le piattaforme si confondono con le sagome dello sfondo.
*Rimedio:* corpo delle piattaforme più chiaro o più saturo del cielo, e un filo un po' più spesso; i valori sono in
`renderer/palette.ts`. *Lavoro piccolo*, da provare mondo per mondo con le foto.

**A2. Debh non si stacca dallo sfondo.** Gli oggetti hanno un alone colorato; Debh no. Nei mondi scuri e pieni di
dettagli (la città con le finestre accese, la raffineria) si riconosce quasi solo dalla maglietta arancione. A 1280×720 è
alta circa 80 pixel.
*Rimedio:* un contorno chiaro sottile, o un alone morbido dietro di lei. Si può tenere sempre acceso, oppure metterlo come
interruttore in Opzioni › Accessibilità («Contorno di Debh»). *Lavoro piccolo-medio.*

**A3. L'HUD copre la parte alta dello schermo, e la camera può mettere Debh lì sotto.** La fascia dell'HUD è alta circa
110 pixel (su 1080). Quando Debh è in cima a un livello, la camera non sale oltre il bordo e lei finisce sotto le scritte.
L'ho visto all'inizio del livello 10 («The Drop») e nel labirinto, dove la testa di Debh tocca il nome del livello.
*Rimedio:* la camera lascia un margine sotto l'HUD. La camera serve solo al disegno: nella simulazione nessuno la legge,
quindi non cambia il gioco né il torneo. *Lavoro piccolo.*

**A4. Molte scritte sono piccole.** Le grandezze sono misurate sulla scena del gioco, che è di 1920×1080 punti:
- le voci delle Opzioni sono di 18 punti;
- le etichette dell'HUD («MAP», «TIME REMAINING», il contatore della catena di K.O.), i nomi sotto i personaggi del menu,
  il numero di versione e la riga dei tasti in pausa sono di 12 punti.

In una finestra di 1280×720 la scena si rimpicciolisce: 18 punti diventano 12 pixel, e 12 punti diventano 8 pixel, che
quasi non si leggono.
*Rimedio:* minimo 16-18 punti per le etichette dell'HUD, 22-24 per le voci dei menu. In più, volendo, un interruttore
«Testo grande» in Accessibilità. *Lavoro medio* (tante schermate, ma modifiche semplici). → **Fatto, per tutti.**

**A5. Il caveau finale è affollato.** Gli scaffali dietro i tre boss sono pieni degli stessi oggetti da collezione del
gioco, giganti. Il codice li scurisce del 52%, ma restano molto presenti, e sembrano oggetti da raccogliere. A questo si
aggiungono tre boss, tre barre della vita e i colpi: Debh si trova a fatica. In alto, poi, il nome del livello e le tre
barre dei boss stanno uno sopra l'altro, e i nomi dei boss si leggono male sopra lo scaffale.
*Rimedio:* scaffali più scuri e meno saturi, o un po' sfocati; le barre dei boss su una striscia scura propria.
*Lavoro piccolo.*

## B. Coerenza e rifinitura

**B1. Due sottotitoli diversi.** → **Fatto: «Vector HD Edition» ovunque.** La schermata «Premi un tasto» dice «Il videogioco ufficiale del canale YouTube» e
«Retro-Rescue! · Vector **HD** Edition». Il menu subito dopo dice «Canale YouTube ufficiale · Vector **Arcade** Edition».
Il titolo della pagina web dice «Vector HD Edition». Conviene sceglierne uno, prima di fare le schermate per Itch.io.
*Lavoro minimo* (testi in `locales/` e `components/PixelArcadeIntro.tsx`).

**B2. Il menu perde il paesaggio.** La schermata «Premi un tasto» ha le montagne al neon, la griglia e il sole; il menu che
viene dopo ha solo uno sfondo sfumato, quindi il passaggio sembra un salto all'indietro. *Rimedio:* lo stesso paesaggio,
un po' scurito, anche dietro il menu. *Lavoro piccolo.* → **Fatto.**

**B3. Nella fila dei personaggi del menu, Debh è tagliata alle ginocchia**; gli altri cinque sono interi. *Lavoro
minimo.* → **Resta così:** scelta già fatta, perché a figura intera Debh diventava minuscola accanto agli altri.

**B4. Due stili vicini.** Debh è disegnata piatta, con linee sottili, stile cartone. Nemici e oggetti sono lucidi, con
riflessi e sfumature. Accanto ai nemici Debh sembra di un altro gioco. Lo stesso vale, in piccolo, per:
- le zampe della rana-occhio, bastoncini piatti sotto un occhio molto rifinito;
- l'occhio chiuso del boss della gallina, un disco color pelle senza ombre.

*Rimedio:* un'ombra e una luce sulla maglietta, sui capelli e sulla pelle di Debh, e zampe più piene per la rana. *Lavoro
medio-grande*, perché Debh ha una ventina di pose: è il punto più costoso della lista. → **Fatto solo per rana e
gallina, per scelta di Simone; Debh resta com'è.**
(CapocciaNelBuio, il boss del livello 12, è l'unico in pixel art: se è un omaggio voluto, va bene così.)

**B5. Bomby «catturato» quasi non cambia.** Gli altri nemici catturati diventano viola per intero; Bomby ha solo una
fascia viola sottile. *Rimedio:* più viola sulla scocca (`services/enemyArt.tsx`). *Lavoro minimo.* → **Fatto.**

**B6. L'HUD è in inglese anche in italiano**: SCORE, LIVES, STAGE, MAP, TIME REMAINING e i nomi dei livelli. Nei giochi
arcade è un'abitudine, e può restare; dillo tu. → **Resta in inglese, per scelta di Simone.**

**B7. Nei livelli dei boss il nome del livello compare due volte**: in alto a sinistra e sopra la barra del boss.
*Lavoro minimo.* → **Fatto.**

**B8. Il game over non dice niente della partita**: né il punteggio né il livello raggiunto. Una riga con questi dati
renderebbe la schermata meno vuota. *Lavoro piccolo.* → **Fatto.**

**B9. Il labirinto è spoglio**: fondo blu scuro e muri blu, senza niente dietro. Aiuta a leggere i corridoi, ma rispetto
agli altri mondi è povero. Basterebbe uno sfondo appena visibile. *Facoltativo.* → **Fatto.**

**B10. Ripetizioni negli sfondi.** Le isole del mondo del cielo e le torri della raffineria si ripetono a distanze
uguali, e le isole sullo sfondo somigliano a piattaforme vere. *Facoltativo.* → **Fatto.**

## C. Tecnica

**C1. Quando il gioco abbassa da solo la qualità, se la ricorda per sempre.** Se per 3 secondi di fila il gioco va sotto i
40 fotogrammi al secondo, passa alla qualità Bassa. In Bassa non ci sono bagliori né luci, e la risoluzione scende, quindi
l'immagine è più sfocata. Il gioco poi **salva** la scelta: nelle partite seguenti resta in Bassa, anche se il PC torna a
correre.

È successo davvero durante questa prova: il gioco nel browser era già in Bassa. Rimessa la qualità Alta, girava a 60
fotogrammi al secondo senza fatica.

Nella versione web può capitare spesso. Sui portatili a batteria, il risparmio energetico di Chrome limita i giochi a 30
fotogrammi al secondo, e basta questo a far scattare il passaggio.
*Rimedio:* l'abbassamento automatico vale solo per la partita in corso e non si salva; la scelta fatta a mano in Opzioni
resta salvata come oggi. *Lavoro piccolo*, con una prova.

**C2. Sugli schermi 4K l'immagine è un po' morbida.** La risoluzione è limitata a 1,5 volte la scena, per non affaticare
la scheda video. È una scelta sensata, e la lascerei così.

**C3. La pagina di prova del menu (`ui-sheet.html`) non carica il carattere del gioco** e mostra le scritte con un altro
carattere: chi la usa per un controllo viene ingannato. Nel gioco vero il carattere c'è. *Lavoro minimo*, solo per lo
sviluppo. → **Fatto.**

## Cosa non serve toccare

- **I quattro paesaggi:** belli e diversi tra loro.
- **I nemici e i loro stati:** a parte Bomby catturato (B5).
- **Gli oggetti da collezione:** coerenti tra loro.
- **Le schermate di intro:** a posto.
- **La pausa:** a posto.
- **Le prestazioni:** 60 fotogrammi al secondo, meno di 1 ms di lavoro per fotogramma, nessun errore.

## L'ordine che consiglio

1. **C1** (la qualità che resta bassa): conta per la versione web e per Itch.io.
2. **A1, A2, A3, A5:** si vede meglio mentre si gioca. Sono lavori piccoli e si provano con le foto.
3. **B1, B3, B5, B7:** ritocchi di pochi minuti l'uno.
4. **A4:** le scritte più grandi; è lungo ma semplice.
5. **B2, B8**, poi, se vuoi, **B4** (lo stile di Debh, il più costoso), **B9** e **B10**.

Le cose da decidere sono tue: B1 (quale sottotitolo), B6 (HUD in inglese o in italiano), e se il contorno di Debh (A2) e
il testo grande (A4) devono essere sempre accesi o interruttori in Accessibilità.
