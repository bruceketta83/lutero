# Inchiostro e Tempesta — progetto

Gioco di storia su Martin Lutero e la Riforma protestante, per la scuola media.
Avventura punta-e-clicca da esplorare, con personaggi da incontrare, fonti da raccogliere e scelte.

Stato: **prologo**, **capitolo 1** e **capitolo 2** giocabili nel «mondo». Il capitolo 3 è un progetto (sezione 11). Gli altri capitoli sono una bozza.

---

## 1. Decisioni prese

1. La protagonista è **Lena Hartmann**, 13 anni, apprendista in una tipografia di Wittenberg. È inventata, ma vive fatti veri.
2. Il tono è **serio e cupo**: tempi duri, freddo, povertà, paura dell'inferno e del purgatorio. **Niente meme e niente slang.**
3. La grafica è un **fumetto in bianco e nero**, con pochi colori che aiutano a giocare (vedi [GRAFICA.md](GRAFICA.md)).
4. Prima facciamo **prologo e capitolo 1**. Poi decidiamo se continuare.
5. Il gioco riusa il motore di Espo-Nentia: stanze, oggetti, dialoghi, Taccuino, opzioni di lettura, gioco offline, test automatici.
6. Indirizzo: `https://bruceketta83.github.io/lutero/`.

## 2. Obiettivi didattici

Programma di Storia, 2ª media: Riforma e Controriforma.

1. Capire la crisi della Chiesa all'inizio del Cinquecento: indulgenze, ricchezza, desiderio di riforma.
2. Conoscere le tappe di Lutero, dal 1505 al 1530.
3. Capire il ruolo della stampa: un foglio stampato arriva dove una persona non arriva.
4. Capire le conseguenze: guerra dei contadini, Europa divisa, Pace di Augusta (1555), Concilio di Trento (dal 1545).
5. Leggere le fonti: chi scrive, quando, per chi, con quale scopo. Fonte primaria o secondaria. Fatto o leggenda.

## 3. Regole per la storia

1. Mostra i punti di vista di tutti: Lutero, i cattolici, i contadini, gli umanisti.
2. Nessun personaggio è "il cattivo" solo perché è cattolico o protestante. Ogni personaggio ha le sue ragioni.
3. Mostra anche i lati discussi di Lutero. Esempio: la sua posizione dura contro i contadini ribelli (capitolo 6).
4. Separa i fatti certi dalle leggende. Quando un fatto è incerto, il gioco lo dice. Esempi:
   - le tesi affisse sulla porta della chiesa: lo racconta Melantone dopo la morte di Lutero, gli storici ne discutono;
   - la frase "Qui sto saldo, non posso fare altrimenti" forse è stata aggiunta dopo.
5. Rispetta tutte le confessioni religiose. Il gioco spiega, non giudica.
6. Tensione e paura sì, violenza mostrata no. Niente sangue e niente ferite a schermo.

## 4. Meccaniche

1. **Esplorazione:** ogni capitolo è un luogo con più stanze e personaggi. Lena cammina e tocca gli oggetti, come Aria in Espo-Nentia.
2. **Taccuino dello storico** (pulsante «📜 Taccuino» sotto il nome del luogo): raccoglie le **fonti** trovate (lettere, fogli stampati, frasi ascoltate) e la **linea del tempo**. Ogni fonte risponde a 4 domande (chi l'ha scritta, quando, per chi, perché) e si può rileggere. Le fonti non trovate restano coperte («? ? ?»). Elenco in `js/taccuino.js`.
3. **Domande sulle fonti:** chi l'ha scritta? Quando? Per convincere chi? Fonte primaria o secondaria?
4. **Glossario:** le parole difficili (indulgenza, purgatorio, reliquia, tesi, torchio) sono sottolineate. Si toccano e si legge la spiegazione.
5. **Prove:** al posto dei duelli di Espo-Nentia ci sono prove con domande. Le risposte sbagliate spiegano l'errore.
6. **Minigiochi legati alla storia:** la tipografia nel capitolo 1, la disputa nel capitolo 2, la propaganda nel capitolo 3, la traduzione nel capitolo 5.
7. **Scelte:** in alcuni momenti Lena decide cosa fare. Ogni scelta mostra un punto di vista storico.
8. **Niente punti "Aura" e niente negozio.** Il premio è completare il Taccuino e la linea del tempo.

## 5. Personaggi

| Personaggio | Chi è | Storico? |
| :--- | :--- | :--- |
| **Lena Hartmann** | 13 anni, apprendista tipografa. Sa leggere, è veloce, fa domande. Ha perso il padre nell'inverno. | Inventata |
| **Martin Lutero** | Nel prologo: studente di legge, 21 anni. Nel capitolo 1: frate agostiniano e professore all'università di Wittenberg, 33 anni. | Storico |
| **Mastro Johann Grunenberg** | Il tipografo di Lena. Burbero, onesto, preoccupato per i debiti. | Storico (Johann Rhau-Grunenberg, tipografo a Wittenberg dal 1508) |
| **Frau Agnes** | Vedova, vende candele al mercato. Non sa leggere. Vuole un'indulgenza per il marito morto. | Inventata |
| **Johann Tetzel** | Frate domenicano, predica l'indulgenza a Jüterbog. Convinto di fare il bene delle anime. | Storico |
| **Georg Spalatino** | Segretario del principe Federico il Saggio. Prudente, amico di Lutero. | Storico |
| **Il Cercatore di libri** | Uomo silenzioso con il mantello scuro. Nel capitolo 1 appare solo da lontano. Diventa l'antagonista dal capitolo 3. | Inventato |
| **Hans, il carrettiere** | Porta merci fino a Jüterbog. Chiede un favore in cambio del passaggio. | Inventato |
| **Hans Luder** (prologo) | Il padre di Martin. Vuole un figlio avvocato. Appare solo in una lettera. | Storico |

## 6. Prologo — "La tempesta" (Stotternheim, 2 luglio 1505)

**Scopo:** insegnare i comandi (camminare, toccare, prendere, usare). Durata: 5–8 minuti. Si gioca con **Martin**.

**Stanze**

| Stanza | Cosa c'è |
| :--- | :--- |
| Strada nei campi | Pioggia, vento, un cartello per Erfurt, un albero isolato, un libro di legge caduto nel fango. |
| Vecchia quercia | Un riparo, un sasso, un fulmine che cade vicino. |
| Portone del convento (Erfurt, 17 luglio 1505) | Il portone degli Agostiniani, un frate portinaio. |

**Svolgimento**
1. Martin torna a Erfurt dalla casa dei genitori. Il cielo diventa nero. Lena racconta con una voce fuori campo: "Questa storia me l'ha raccontata lui, molti anni dopo."
2. Martin raccoglie il libro di legge caduto nel fango (prendere un oggetto).
3. Il cartello indica Erfurt (leggere).
4. Martin cerca riparo. Sotto l'albero isolato no: è pericoloso. Il gioco lo dice e spiega perché.
5. Un fulmine cade vicinissimo. Martin cade a terra. Schermo bianco, poi nero.
6. Martin grida: "Aiutami, sant'Anna, diventerò monaco!" Sant'Anna era la protettrice dei minatori, il lavoro di suo padre.
7. Due settimane dopo, Martin è davanti al convento. Il portinaio chiede di lasciare fuori le cose del mondo.
8. Martin dà il libro di legge al portinaio (usare un oggetto). Tiene solo due libri di poeti latini, Virgilio e Plauto, come racconta la tradizione.
9. Arriva una lettera del padre: è furioso. Voleva un figlio avvocato.
10. Scritta: "Dodici anni dopo. Wittenberg, 1517." Inizia il capitolo 1.

**Nel gioco («Il mondo», novembre 2026)**
1. Il prologo si gioca solo nel «mondo». Una partita nuova comincia qui. Il pulsante «Salta il prologo» porta subito al capitolo 1.
2. Due luoghi: la strada nei campi vicino a Stotternheim (mappa `turingia`) e la piazza davanti al convento di Erfurt (mappa `erfurt`).
3. La «Vecchia quercia» non c'è più: un riparo sotto un albero contraddice il passo 4. Il fulmine cade sulla strada, più avanti, quando Martin ha il libro.
4. Al portone Martin dice di aver venduto quasi tutti i libri (fonte: Erfurt Tourismus, «Martin Luther in Erfurt»). Lascia al portinaio l'ultimo libro di legge.
5. La lettera del padre è inventata e il foglio lo dice. La rabbia del padre la racconta Lutero stesso, nella lettera al padre del 1521.

**Fonti per il Taccuino**
1. Il voto a sant'Anna. Fonte: Lutero lo racconta nei *Discorsi a tavola*, molti anni dopo. Domanda: è una fonte primaria? Sì, ma scritta molto dopo i fatti.

## 7. Capitolo 1 — "Il prezzo delle anime" (Wittenberg e Jüterbog, primavera–autunno 1517)

**Scopo:** capire cosa sono le indulgenze, perché Lutero protesta, come nascono e si diffondono le 95 tesi.

**Stanze**

| Stanza | Cosa c'è | Personaggi |
| :--- | :--- | :--- |
| Tipografia di Mastro Grunenberg (base) | Torchio, casse dei caratteri, risme di carta, fogli appesi ad asciugare, una lampada a olio. | Mastro Grunenberg |
| Piazza del mercato | Municipio, bancarelle, pozzo, una folla che parte per Jüterbog. | Frau Agnes, mercanti |
| Convento Nero (agostiniani) | Cortile, la cella di Lutero con scrittoio, candela, libri, una Bibbia in latino. | Lutero |
| Chiesa del Castello | Il portone di legno, la sala delle reliquie del principe. | Spalatino |
| Strada per Jüterbog | Il confine della Sassonia, un posto di guardia, il carro di Hans. | Hans il carrettiere |
| Jüterbog, la piazza | Un palco, una grande croce con lo stemma del papa, una cassa per le monete, la folla. | Tetzel, il Cercatore (da lontano) |

**Svolgimento**

1. **La bottega (primavera 1517).** Mastro Grunenberg dà a Lena un compito: portare una risma di carta al dottor Martin, nel Convento Nero. Primo contatto con il torchio (spiegazione breve).
2. **Il mercato.** La gente parte per Jüterbog. Frau Agnes vuole comprare un'indulgenza per il marito morto: ha paura che soffra nel purgatorio. Non sa leggere e chiede a Lena di leggerle un avviso. Lena scopre la parola "indulgenza" (glossario).
3. **Il Convento Nero.** Lutero è preoccupato. In confessione, molte persone gli mostrano le lettere d'indulgenza e non si pentono davvero. Chiede a Lena di portargli **prove**: le parole esatte del predicatore e una lettera d'indulgenza.
4. **La Chiesa del Castello.** Lutero dà a Lena un biglietto per Spalatino. Spalatino mostra la collezione di reliquie del principe Federico: migliaia di pezzi, esposti ogni anno a Ognissanti. Anche le reliquie danno indulgenze. Lena nota che il principe ha vietato a Tetzel di predicare nella sua Sassonia. Domanda per il Taccuino: perché un principe vieta un predicatore? (Risposta: per non perdere fedeli e denaro verso un'altra regione.) Nella sala c'è anche il libro delle reliquie stampato nel 1509, con le xilografie di Lucas Cranach: una fonte per il Taccuino.
5. **La strada per Jüterbog.** Jüterbog è fuori dalla Sassonia, a circa 40 km. Hans il carrettiere dà un passaggio a Lena se lei lo aiuta: deve leggere un foglio di consegna e dire quanti grossi gli spettano (Hans non sa leggere, lo nasconde: tiene il foglio al contrario).
6. **Jüterbog.** Tetzel predica davanti alla croce con lo stemma del papa. Lena ascolta e scrive nel Taccuino. Frase da raccogliere, come si racconta: "Appena la moneta tintinna nella cassa, l'anima salta fuori dal purgatorio." Il gioco spiega che questa frase circolava all'epoca ed è attribuita a Tetzel. Hans compra una lettera d'indulgenza e chiede a Lena di leggerla: Lena la copia. La lettera è stampata, con il nome scritto a mano. Frau Agnes ha dato il suo fiorino per Jakob. Un uomo con il mantello scuro guarda Lena che scrive. Poi sparisce.
7. **Il ritorno.** Hans riporta Lena a Wittenberg. Dopo la riga dei salmi in tipografia, Lena porta le prove a Lutero. **Prova del capitolo:** Lutero fa a Lena domande su quello che ha visto (indulgenze, prezzo, chi riceve i soldi, purgatorio). Le risposte sbagliate spiegano l'errore. Esempio: i soldi servono anche per la basilica di San Pietro a Roma, e una parte paga i debiti dell'arcivescovo Alberto con i banchieri Fugger.
8. **31 ottobre 1517.** (Nel gioco: salto di tempo dalla cella, «Passano i mesi…»; Lutero mostra le tesi 1, 27, 43, 86.) Lutero scrive le **95 tesi** in latino e le manda all'arcivescovo Alberto di Magonza con una lettera. Scena alla porta della Chiesa del Castello, con l'avviso: "Secondo la tradizione, le tesi furono affisse qui. Gli storici ne discutono."
9. **La tipografia — minigioco.** (Già giocabile in una prima forma dopo Jüterbog: Lena compone «pietà di me» per «I sette salmi penitenziali» di Lutero, stampati da Grunenberg nel 1517. Qui lo stesso minigioco serve per una tesi.) Lena e Mastro Grunenberg compongono una tesi con i caratteri mobili. Le lettere sono **al contrario**, come allo specchio, e si mettono nel compositoio da sinistra a destra. Poi il torchio: inchiostrare, posare il foglio, abbassare la leva.
10. **Le tesi viaggiano.** (Nel gioco il Taccuino avverte: non sappiamo se a Wittenberg le tesi furono stampate nel 1517; nessuna copia è arrivata fino a noi.) Una mappa mostra le copie stampate che arrivano a Lipsia, Norimberga e Basilea in poche settimane. Nel 1518 esce una traduzione in tedesco.
11. **Finale.** Lena legge a Frau Agnes la tesi 43 in tedesco. Frau Agnes resta in silenzio, poi dice: "Allora i soldi per la candela li do alla vicina malata." Lena capisce il potere della stampa. Ultima scena: una lettera con un sigillo rosso arriva da Roma (aggancio al capitolo 2 e 3).

**Fonti per il Taccuino del capitolo 1**

| Fonte | Tipo | Cosa insegna |
| :--- | :--- | :--- |
| Avviso dell'indulgenza al mercato | Primaria (ricostruita) | Come si annunciava un'indulgenza. |
| Lettera d'indulgenza copiata a Jüterbog | Primaria (ricostruita) | Che cosa compravano le persone. |
| "Appena la moneta tintinna…" | Frase attribuita | Come una frase diventa famosa. Fatto o leggenda? |
| Tesi 1 | Primaria | Tutta la vita del cristiano deve essere pentimento. |
| Tesi 27 | Primaria | Lutero critica proprio la frase della moneta e della cassa. |
| Tesi 43 | Primaria | Dare ai poveri vale più che comprare indulgenze. |
| Tesi 86 | Primaria | Perché il papa, ricchissimo, non costruisce San Pietro con i suoi soldi? |
| Racconto delle tesi sulla porta (Melantone) | Primaria, ma scritta dopo | Perché gli storici ne discutono. |

**Linea del tempo del capitolo 1:** 1505 voto di Martin · 1517 primavera, Tetzel a Jüterbog · 31 ottobre 1517, le 95 tesi · fine 1517, stampe a Lipsia e Norimberga · 1518, traduzione tedesca.

## 8. I capitoli dopo (bozza)

| Cap. | Luogo e anno | Cosa succede |
| :--- | :--- | :--- |
| 2 | Lipsia, 1519 | La disputa tra Lutero ed Eck. Minigioco della disputa. Progetto: sezione 10. |
| 3 | Wittenberg, 1520 | La bolla del papa, il rogo davanti alla porta dell'Elster, la guerra dei volantini. Il Cercatore di libri entra in scena. Progetto: sezione 11. |
| 4 | Worms, 1521 | La Dieta davanti all'imperatore Carlo V. Lutero non ritratta. |
| 5 | Castello della Wartburg, 1521–22 | Il finto rapimento, "Junker Jörg", la traduzione del Nuovo Testamento in tedesco. |
| 6 | Turingia, 1525 | La guerra dei contadini: i 12 articoli, Thomas Müntzer, la posizione di Lutero. Scelte difficili. |
| Epilogo | Augusta, 1530 → 1555 | Confessione di Augusta, Pace di Augusta, Concilio di Trento. Mappa dell'Europa divisa. |

**Il filo della storia di Lena:** prima stampa per lavoro, poi capisce il potere della stampa, poi vede che le parole possono portare anche alla violenza. Alla fine apre una tipografia sua e decide di stampare cose vere.

## 9. Fatti da ricontrollare prima di scrivere i dialoghi

1. Date e luoghi del prologo: Stotternheim, 2 luglio 1505; ingresso in convento, 17 luglio 1505.
2. Tetzel predica a Jüterbog nella primavera del 1517. Federico il Saggio gli vieta la Sassonia elettorale.
3. Accordo sull'indulgenza: parte dei soldi per San Pietro, parte per i debiti dell'arcivescovo Alberto con i Fugger.
4. Testo delle tesi 1, 27, 36, 43, 62, 86 (traduzione italiana da una fonte affidabile).
5. Prime stampe delle tesi: Lipsia, Norimberga, Basilea; traduzione tedesca di Kaspar Nützel (1518).
6. Johann Rhau-Grunenberg, tipografo a Wittenberg: anni di attività e opere stampate per Lutero.

## 10. Capitolo 2 — "Il duello delle parole" (Lipsia, giugno–luglio 1519)

Stato: **giocabile nel «mondo»** (29 novembre 2026). Codice in `js/capitolo2.js`, mappa `lipsia` in `mondo/mappa.js`, test `tests/capitolo2.spec.js`. Immagini: tutte fatte con Gemini.

**Nel gioco, cambi dal progetto:** la messa è in San Tommaso, il discorso di Mosellano nella sala del castello (come raccontano le fonti). Il viaggio e il ritorno sono scene, non strade da camminare. Il capitolo comincia da Frau Agnes, dopo il finale del capitolo 1.

### 10.1 Scopo

1. Capire che cos'è una disputa universitaria: tesi, regole, giudici, notai.
2. Capire la domanda vera della disputa: chi decide che cosa è giusto nella fede? La Scrittura, il papa o il concilio?
3. Capire perché il nome di Jan Hus fa paura in Sassonia nel 1519.
4. Capire che una disputa non finisce nella sala: chi stampa per primo racconta la sua versione. È l'aggancio al capitolo 3 (la guerra dei volantini).

### 10.2 Dove siamo nella storia

1. Il capitolo 1 finisce nell'agosto 1518: una lettera da Roma chiama Lutero a rispondere delle tesi.
2. Il capitolo 2 comincia nella primavera del 1519. Il Taccuino riassume quello che è successo nel mezzo, con 2 fatti:
   - 12–14 ottobre 1518, Augusta: Lutero incontra il cardinale Caetano nella casa dei Fugger e non ritratta. Nella notte del 20 ottobre lascia la città di nascosto;
   - il principe Federico non consegna Lutero a Roma.
3. Johann Eck, professore di Ingolstadt, sfida Karlstadt, collega di Lutero, a una disputa pubblica. Ma il suo bersaglio vero è Lutero.
4. Lena ha 15 anni. Lavora ancora da Mastro Grunenberg e ora sa comporre una pagina da sola.

### 10.3 Personaggi

| Personaggio | Chi è | Storico o inventato |
| :--- | :--- | :--- |
| **Lena** | 15 anni. Va a Lipsia per la bottega. | Inventato |
| **Martin Lutero** | 35 anni, professore a Wittenberg. Stessa immagine del capitolo 1. | Storico |
| **Mastro Grunenberg** | Manda Lena a Lipsia. Vuole stampare per primo il racconto della disputa. | Storico |
| **Johann Eck** | 32 anni (nato nel novembre 1486), professore a Ingolstadt. Alto e robusto, vivace, grande memoria, parla senza libri. Non è un cattivo: crede di difendere la Chiesa. | Storico |
| **Andreas Karlstadt** | Circa 33 anni, professore a Wittenberg. Piccolo, pallido, voce monotona. Il primo a disputare con Eck. | Storico |
| **Filippo Melantone** | 22 anni, giovane professore di greco a Wittenberg. Calmo, prende appunti. | Storico |
| **Il duca Giorgio di Sassonia** | 47 anni, detto «il Barbuto». Signore di Lipsia, cugino del principe Federico. Cattolico fedele, ma vuole la disputa nel suo castello. | Storico |
| **Pietro Mosellano** | 26 anni, professore di greco a Lipsia. Fa il discorso di apertura, con voce debole. Descrive la disputa in una lettera del dicembre 1519. | Storico |
| **Kaspar** | 15 anni, apprendista nella bottega del tipografo Melchior Lotter a Lipsia. Il suo padrone stampa Lutero perché si vende, ma Kaspar all'inizio sta con Eck e prende in giro Lena. Poi diventa un amico. Mostra il punto di vista di Lipsia. | Inventato |
| **Il notaio** | Uno dei notai che scrivono il verbale della disputa. Prende Lena come aiutante. | Inventato (i notai sono storici) |
| **Il Cercatore di libri** | Si vede a Lipsia vicino agli uomini di Eck. Compra tutti i fogli di Lutero che trova. | Inventato |
| **Studenti di Wittenberg e di Lipsia** | Comparse. Litigano per strada. | Storici come gruppo |

### 10.4 Luoghi

| Luogo | Cosa c'è | Personaggi |
| :--- | :--- | :--- |
| Tipografia di Wittenberg (inizio) | Il torchio, le tesi di Eck e di Lutero appena stampate. | Grunenberg, Lutero |
| Strada per Lipsia | I carri dei Wittenberghesi, gli studenti a piedi con spiedi e alabarde. | Karlstadt, Melantone, studenti |
| Lipsia, Grimmaische Straße | Il carro di Karlstadt rotto, la folla curiosa. | Karlstadt, Kaspar |
| Lipsia, piazza del mercato | Il municipio gotico (quello di oggi è del 1556), bancarelle, la tipografia di Melchior Lotter nella Hainstraße, dove alloggia Lutero. | Kaspar, studenti, il Cercatore |
| Chiesa di San Tommaso | La messa di apertura, il 27 giugno. | Mosellano, il duca Giorgio |
| Castello della Pleissenburg, la sala di corte (Hofstube) | Due cattedre di fronte, coperte di drappi: sopra quella di Lutero un'immagine di san Martino, sopra quella di Eck san Giorgio. I banchi del pubblico, il tavolo dei notai, i seggi dei principi. | Eck, Karlstadt, Lutero, il notaio, il duca |
| Tipografia di Wittenberg (fine) | La gara per stampare il racconto della disputa. | Grunenberg |

Nel «mondo»: una mappa nuova di Lipsia (porta, Grimmaische Straße, mercato, San Tommaso, castello). Il viaggio da Wittenberg a Lipsia (circa 70 km) è una scena con dissolvenza, non una mappa da camminare.

### 10.5 Svolgimento

1. **La bottega (primavera 1519).** Grunenberg stampa le tesi di Eck e le tesi di Lutero per la disputa. Lena compone la tesi 13 di Lutero, sul potere del papa (minigioco della tipografia, già esistente). Grunenberg le dà un compito: andare a Lipsia, ascoltare tutto e riportare le parole esatte. «Chi stampa per primo, racconta per primo.»
2. **Il viaggio (24 giugno).** Lena viaggia con i carri di Wittenberg. Davanti c'è Karlstadt, poi Lutero e Melantone. Circa 200 studenti camminano a fianco, armati di spiedi e alabarde, con il loro rettore, il giovane duca Barnim di Pomerania. Lena chiede perché le armi: gli studenti hanno paura di quelli di Lipsia.
3. **L'arrivo.** I carri entrano dalla porta di Grimma. Nella Grimmaische Straße una ruota del carro di Karlstadt si stacca e lui cade nel fango. La folla ride. Kaspar, apprendista di Lipsia, prende in giro Lena: «È un brutto segno per i vostri dottori.» Lutero alloggia dal tipografo Melchior Lotter: Lena dorme nella sua bottega, dove lavora Kaspar.
4. **Lipsia.** Lena cerca un posto nella sala. Senza un permesso non entra. Al mercato aiuta un notaio della disputa a portare la carta: lui la prende come aiutante. Lena vede il Cercatore di libri che compra fogli di Lutero da un venditore.
5. **L'apertura (27 giugno).** Messa nella chiesa di San Tommaso, poi una processione fino al castello. Mosellano fa un discorso lunghissimo in latino: chiede ai dottori di disputare con calma. Il duca Giorgio ascolta in prima fila.
6. **Eck contro Karlstadt (27 giugno–3 luglio).** Karlstadt legge le citazioni dai suoi libri. Eck protesta: secondo le regole si parla a memoria. Il pubblico si annoia con Karlstadt e si sveglia con Eck. Lena capisce che in una disputa conta anche come si parla.
7. **Eck contro Lutero (dal 4 luglio) — minigioco della disputa.** Il tema: il potere del papa viene da Dio o dagli uomini? Vedi il punto 10.6.
8. **La trappola di Hus.** Eck dice che le idee di Lutero sono le stesse di Jan Hus, condannato al rogo al Concilio di Costanza nel 1415. Lutero risponde che alcune idee di Hus erano cristiane. Quindi anche un concilio può sbagliare. La sala si agita. Il Taccuino spiega perché in Sassonia il nome di Hus fa paura: le guerre degli Hussiti, cento anni prima.
9. **Il verbale — minigioco di Lena.** Fuori dalla sala tutti raccontano la disputa in modo diverso. Lena confronta le voci della strada con il verbale del notaio: che cosa è stato detto davvero? Vedi il punto 10.6.
10. **La fine (metà luglio).** Nessun vincitore: i giudici sono le università di Erfurt e di Parigi, e il verdetto non arriva. Eck dice di aver vinto. Anche i Wittenberghesi dicono di aver vinto. Kaspar e Lena si salutano: lui ha capito che la storia ha due lati.
11. **Ritorno a Wittenberg — la gara di stampa.** Grunenberg stampa il racconto di Lena. A Lipsia escono fogli che danno la vittoria a Eck. Lena vede che lo stesso fatto diventa due storie diverse.
12. **Aggancio al capitolo 3.** Il Taccuino: Eck va a Roma. Nel giugno 1520 il papa firma una bolla contro Lutero, *Exsurge Domine*. Ultima scena: il Cercatore di libri, a Lipsia, consegna a qualcuno una lista di nomi. Sopra c'è anche «Grunenberg».

### 10.6 Minigiochi

**A. La disputa (Lena guarda, il giocatore sceglie le risposte di Lutero)**

1. Tre turni. In ogni turno Eck dice una tesi, in parole semplici.
2. Il giocatore sceglie la risposta di Lutero tra 3 carte: un passo della Scrittura, un fatto della storia della Chiesa, oppure una risposta debole (un insulto, una frase senza prova).
3. Dopo ogni turno: il notaio scrive, il pubblico mormora, Melantone annuisce o scuote la testa. Niente punti.
4. La risposta debole non fa perdere: il Taccuino spiega perché in una disputa non vale. Poi si sceglie di nuovo.
5. Esempio di turno:
   - Eck: «Il papa è capo della Chiesa per volere di Dio.»
   - Carta storica: «La Chiesa greca non ha mai obbedito al papa di Roma, e ha avuto molti santi.»
   - Carta della Scrittura: una frase del Vangelo, letta in due modi diversi da Eck e da Lutero.
6. Il quarto turno è la trappola di Hus. Il giocatore può scegliere 3 risposte. Il gioco segue sempre la storia: Lutero dice che alcune idee di Hus erano cristiane. Le altre scelte hanno una spiegazione: «Se Lutero avesse detto questo, avrebbe dovuto accettare che il concilio non sbaglia mai.»
7. Obiettivo didattico: in una disputa servono autorità e prove. La lotta vera è su quale autorità conta di più.

**B. Il verbale (fonti e voci)**

1. Al mercato Lena sente 6 frasi sulla disputa: dagli studenti, da Kaspar, da un venditore di fogli.
2. Lena le confronta con il verbale del notaio. Per ogni frase sceglie: «detto davvero», «cambiato», «inventato».
3. Ogni risposta sbagliata spiega l'errore e mostra la riga del verbale.
4. Obiettivo didattico: fonte primaria e voci; chi racconta e perché (obiettivo didattico 5).

### 10.7 Fonti per il Taccuino

| Fonte | Tipo | Chi, quando |
| :--- | :--- | :--- |
| Le tesi di Eck e la tesi 13 di Lutero: i decreti dei papi degli ultimi 400 anni contro 1100 anni di storia, la Scrittura e il Concilio di Nicea | Fonte primaria | Eck e Lutero, inizio 1519 |
| Lettera di Mosellano a Julius Pflug: com'era la disputa; Lutero magro per le preoccupazioni e lo studio | Fonte primaria | Pietro Mosellano, dicembre 1519 |
| Il verbale dei notai (una pagina, ricostruita e semplificata) | Fonte primaria | I notai della disputa, 1519 |
| La condanna di Hus al Concilio di Costanza | Fonte primaria, riassunta | Concilio di Costanza, 1415 |
| Due racconti della disputa: la lettera di Melantone a Ecolampadio (21 luglio 1519) e la risposta di Eck | Fonti primarie di parte | Melantone ed Eck, 1519 |
| L'arrivo dei Wittenberghesi a Lipsia, con gli studenti armati | Racconto ricostruito dagli storici | Università di Lipsia, cronache cittadine |

Domanda per il Taccuino sui due racconti: perché lo stesso fatto ha due versioni? Chi l'ha scritto, e per convincere chi?

### 10.8 Linea del tempo del capitolo 2

12–14 ottobre 1518, Augusta: Lutero davanti al cardinale Caetano · inizio 1519, Eck pubblica le sue tesi · 24 giugno 1519, i Wittenberghesi arrivano a Lipsia · 27 giugno 1519, apertura della disputa · 4 luglio 1519, Eck contro Lutero · metà luglio 1519, fine senza verdetto · giugno 1520, bolla *Exsurge Domine*.

### 10.9 Fatti

**Controllati (fonti):**

1. Disputa dal 27 giugno a metà luglio 1519 (15 o 16 luglio, secondo la fonte), nel castello della Pleissenburg, con il permesso del duca Giorgio. Eck contro Karlstadt dal 27 giugno al 3 luglio; Eck contro Lutero dal 4 luglio. Apertura con una messa in San Tommaso e il discorso di Mosellano. Fonti: [Leipzig Debate](https://en.wikipedia.org/wiki/Leipzig_Debate), [Università di Lipsia](https://research.uni-leipzig.de/agintern/UNIGESCH/ug102d.pdf), [Schaff, History of the Christian Church](https://ccel.org/ccel/schaff/hcc7.ii.iii.viii.html).
2. Temi: il potere del papa, il purgatorio, le indulgenze, la penitenza. Eck spinge Lutero a dire che anche i concili possono sbagliare e lo collega a Hus. Fonti: [Leipzig Debate](https://en.wikipedia.org/wiki/Leipzig_Debate), [1517.org](https://www.1517.org/articles/luther-and-the-leipzig-debate).
3. Giudici: l'Università di Erfurt per Eck–Karlstadt, Erfurt e Parigi insieme per Eck–Lutero (accordo del 14 luglio 1519). Erfurt non dà un verdetto; il giudizio di Parigi arriva tardi ed è descritto in modo diverso dalle fonti. Fonti: [Archivio di Stato della Sassonia](https://www.archiv.sachsen.de/download/Objekt_02.pdf), [Schaff](https://ccel.org/ccel/schaff/hcc7.ii.iii.viii.html).
4. Mosellano descrive Lutero, Karlstadt ed Eck in una lettera a Julius Pflug. Fonte: [Schaff](https://ccel.org/ccel/schaff/hcc7.ii.iii.viii.html).
5. I Wittenberghesi entrano in città con Karlstadt nel primo carro e Lutero e Melantone nel secondo, con circa 200 studenti armati di spiedi e alabarde. Fonti: [Università di Lipsia](https://research.uni-leipzig.de/agintern/UNIGESCH/ug102d.pdf), [L-IZ](https://www.l-iz.de/bildung/zeitreise/2016/02/mit-martin-luther-im-leipziger-barfussgaesschen-50-gulden-zum-doktor-werden-126985).
6. La disputa porta alla bolla *Exsurge Domine* del giugno 1520. Fonte: [Leipzig Debate](https://en.wikipedia.org/wiki/Leipzig_Debate).

**Controllati il 29 novembre 2026:**

7. Il carro di Karlstadt: i Wittenberghesi arrivano il 24 giugno dalla porta di Grimma; una ruota del carro di Karlstadt si stacca e lui cade nel fango. Due fonti: [L-IZ](https://www.l-iz.de/bildung/zeitreise/2016/02/mit-martin-luther-im-leipziger-barfussgaesschen-50-gulden-zum-doktor-werden-126985) e W. H. T. Dau, *The Leipzig Debate in 1519* (1919, [archive.org](https://archive.org/stream/cu31924029232372/cu31924029232372_djvu.txt)). Lo stesso libro: 200 studenti armati con il rettore, il duca Barnim di Pomerania.
8. Le cattedre: sopra quella di Lutero un'immagine di san Martino, sopra quella di Eck san Giorgio. Due fonti dell'Ottocento e del Novecento: Dau (1919) e [D'Aubigné](http://www.godrules.net/library/daubigne/77daubigne_i10.htm). Il duca sceglie la sala di corte della Pleissenburg ([Università di Lipsia](https://research.uni-leipzig.de/agintern/UNIGESCH/ug102.htm)).
9. Karlstadt legge le citazioni dai libri; Eck chiede che si parli a memoria, come nelle regole. Fonte: Dau (1919).
10. Tesi 13 di Lutero: i decreti dei papi degli ultimi 400 anni non provano il primato di Roma; contro ci sono 1100 anni di storia, la Scrittura e il Concilio di Nicea. Fonti: [Lutheran Reformation](https://lutheranreformation.org/history/the-leipzig-debate/), [German History Intersections](https://germanhistory-intersections.org/en/knowledge-and-education/ghis:document-10). Le tesi di Eck: le fonti danno dicembre 1518 o febbraio 1519; nel gioco «inizio 1519».
11. Lutero alloggia dal tipografo Melchior Lotter, nella Hainstraße. Fonte: [Università di Lipsia](https://research.uni-leipzig.de/agintern/UNIGESCH/ug102d.pdf). Lotter stampa più di 160 scritti di Lutero ([Città di Lipsia](https://english.leipzig.de/leisure-culture-and-tourism/reformation-celebrations-2017/reformation-in-leipzig/)).
12. Melantone scrive a Ecolampadio il 21 luglio 1519 (*Epistola de Lipsica disputatione*). Eck lo attacca; Melantone risponde con la *Defensio contra Johannem Eckium* (1519). Fonti: [Melanchthon-Regesten](https://melanchthon.hadw-bw.de/regest.html?reg_nr=59), [Catholic Encyclopedia](https://en.wikisource.org/wiki/Catholic_Encyclopedia_(1913)/Philipp_Melanchthon).
13. Mosellano scrive a Julius Pflug nel dicembre 1519. Descrive Lutero di statura media, magro per le preoccupazioni e lo studio. Fonti: [Deutsche Biographie](https://www.deutsche-biographie.de/sfz65643.html), [Digibron](https://www.digibron.nl/viewer/collectie/Digibron/id/tag:ProtestantsNederland,20140301:newsml_ae11eb3748cd7c0b17fc7b376ee7273e).
14. Augusta: incontri con Caetano dal 12 al 14 ottobre 1518, nella casa dei Fugger; fuga nella notte del 20 ottobre. Fonti: [Schaff](https://ccel.org/ccel/schaff/hcc7/hcc7.ii.iii.vi.html), [1517.org](https://www.1517.org/articles/luther-at-augsburg).
15. Il municipio di Lipsia nel 1519 è l'edificio tardo gotico del 1480; Hieronymus Lotter lo ricostruisce nel 1556. Fonti: [Old Town Hall (Leipzig)](https://en.wikipedia.org/wiki/Old_Town_Hall_(Leipzig)), [Visit Saxony](https://visitsaxony.com/poi/the-old-guildhall-of-leipzig-leipzig-museum-of-local-history).

**Non confermati: restano fuori dal gioco.**

1. Le parole del duca Giorgio quando Lutero difende Hus: nessuna fonte trovata. Una fonte dice solo che dopo le parole su Hus il duca diventa un avversario di Lutero ([Museo di storia della città di Lipsia](https://www.stadtgeschichtliches-museum-leipzig.de/en/exhibitions/past-exhibitions/past-exhibitions-2017-2018/luther-debating/)). Nel gioco: il duca si alza, scuote la testa, senza parole.
2. Lutero con un mazzo di fiori in mano: nessuna fonte trovata.
3. Il titolo della risposta di Eck a Melantone: da cercare quando si scrive la fonte.

### 10.10 Grafiche da preparare

1. **Personaggi:** Eck, Karlstadt, Melantone, il duca Giorgio, Mosellano, Kaspar, il notaio, 3 studenti (comparse).
2. **Oggetti:** 2 cattedre della disputa, il tavolo dei notai, i banchi del pubblico, un arazzo, il carro rotto, lo stemma del duca, bancarelle di Lipsia.
3. **Texture:** nessuna nuova; si usano quelle di Wittenberg.
4. Prompt: `docs/PROMPT-PERSONAGGI.md` (sezione «Capitolo 2») e `docs/PROMPT-MONDO.md` (sezione «Capitolo 2»).

### 10.11 Decisioni prese (29 novembre 2026)

Tutti i punti approvati:


1. Lena entra nella sala come aiutante del notaio.
2. Kaspar, l'apprendista di Lipsia, è un personaggio nuovo.
3. Due minigiochi: la disputa e il verbale.
4. Il capitolo 2 c'è solo nel «mondo», come il prologo.
5. Durata prevista: circa 45–60 minuti, come il capitolo 1.


## 11. Capitolo 3 — "Il fuoco e la carta" (Wittenberg, agosto 1520 – gennaio 1521)

Stato: **progetto approvato** (30 novembre 2026). Prossimo passo: i prompt delle grafiche (punto 11.10).

### 11.1 Scopo

1. Capire che cos'è una bolla del papa e che cosa chiede *Exsurge Domine*: ritrattare entro 60 giorni, bruciare i libri di Lutero.
2. Capire perché il 1520 è l'anno dei fogli stampati: Lutero scrive in tedesco, i tipografi stampano migliaia di copie, le immagini parlano a chi non sa leggere.
3. Capire che cos'è la propaganda: un foglio che vuole convincere, non solo informare. La usano tutte e due le parti.
4. Capire il rogo del 10 dicembre 1520: un gesto pubblico, non un incidente. Anche dall'altra parte si bruciano libri: a Lovanio, a Colonia, a Magonza.
5. Il filo di Lena: per la prima volta vede che le parole stampate possono portare alla rabbia e al fuoco (preparazione al capitolo 6).

### 11.2 Dove siamo nella storia

1. Il capitolo 2 finisce nel luglio 1519. Il Taccuino dice: Eck va a Roma; il 15 giugno 1520 il papa Leone X firma la bolla *Exsurge Domine*.
2. Ultima scena del capitolo 2: il Cercatore di libri consegna una lista di nomi. Sopra c'è «Grunenberg, tipografo, Wittenberg».
3. Il capitolo 3 comincia nell'agosto 1520 e finisce nel gennaio 1521, con la scomunica (*Decet Romanum Pontificem*, 3 gennaio 1521).
4. Lena ha 16 anni. Ora compone pagine intere e corregge le bozze.

### 11.3 Personaggi

| Personaggio | Chi è | Storico o inventato |
| :--- | :--- | :--- |
| **Lena** | 16 anni. Compone e corregge le bozze nella bottega di Grunenberg. | Inventato |
| **Martin Lutero** | 37 anni (nato nel novembre 1483). Scrive i tre libri del 1520. Stessa immagine dei capitoli 1 e 2. | Storico |
| **Mastro Grunenberg** | Stampa *La libertà del cristiano* (novembre 1520). Ha ancora debiti: il Cercatore gli offre soldi per smettere. | Storico |
| **Filippo Melantone** | 23 anni. Scrive il manifesto che invita gli studenti al rogo. | Storico |
| **Lucas Cranach il Vecchio** | Circa 48 anni (nato nel 1472). Pittore della corte, bottega sulla piazza del mercato. Nel 1520 fa il primo ritratto stampato di Lutero frate. | Storico |
| **Kaspar** | 16 anni. Ora lavora a Wittenberg nella bottega di Melchior Lotter il Giovane. Amico di Lena e concorrente: le due botteghe fanno a gara. | Inventato (Lotter il Giovane è storico) |
| **Il canonico** | Prete della chiesa del castello. Fedele al papa, non cattivo. Dice il punto di vista cattolico: obbedienza, unità della Chiesa, paura che ognuno legga la Bibbia a modo suo. | Inventato |
| **Il corriere di Lipsia** | Porta la bolla a Wittenberg nell'ottobre 1520. | Inventato (il fatto è storico) |
| **Georg Spalatino** | Spiega che il principe Federico non consegna Lutero e aspetta. | Storico |
| **Frau Agnes** | Non sa leggere. Nel minigioco guarda solo le immagini dei fogli. | Inventato |
| **Il Cercatore di libri** | L'antagonista. Raccoglie i libri di Lutero per farli bruciare. Ha la lista dei tipografi. | Inventato |
| **Studenti di Wittenberg** | Comparse. Portano libri al fuoco e fanno la processione per prendere in giro il papa. | Storici come gruppo |

### 11.4 Luoghi

| Luogo | Cosa c'è | Personaggi |
| :--- | :--- | :--- |
| Tipografia di Grunenberg | Il torchio, le bozze di *La libertà del cristiano*, la bacheca dei manifesti fuori dalla porta. | Grunenberg, Lena |
| Piazza del mercato | I venditori di fogli, la bottega di Lotter il Giovane, la folla che legge ad alta voce per chi non sa leggere. | Kaspar, Agnes, studenti, il Cercatore |
| Bottega di Cranach (nuova) | Tavoli di legno per le xilografie, il ritratto di Lutero frate appena stampato. | Cranach |
| Chiesa del castello | La porta delle tesi, la sacrestia. | Il canonico |
| Convento agostiniano (cortile, cella) | Lutero scrive. | Lutero, Melantone |
| Porta dell'Elster e cappella della Santa Croce (nuova) | La porta a est della città, vicino al convento. Fuori dalle mura: la cappella, lo spiazzo del fuoco. | Studenti, professori, Lutero |

Nel «mondo»: si usa la mappa di Wittenberg dei capitoli 1 e 2. Zone nuove: la bottega di Cranach e la porta dell'Elster (a est, vicino al convento). Ottobre con le foglie d'autunno (`autunno1517()`), dicembre con cielo grigio e freddo.

### 11.5 Svolgimento

1. **La gara delle botteghe (agosto 1520).** Lotter il Giovane stampa *Alla nobiltà cristiana della nazione tedesca*. Kaspar ora lavora da lui e mostra a Lena le copie. Grunenberg è preoccupato: la bottega nuova è più grande. Lena consegna i fogli in città.
2. **Notizie da Lipsia (settembre 1520).** Kaspar racconta: Eck è arrivato a Lipsia con la bolla. Gli studenti hanno cantato canzoni contro di lui sotto la finestra. Eck si è nascosto nel convento dei domenicani ed è partito di notte.
3. **La lista.** Il Cercatore entra nella bottega di Grunenberg. Compra tutti i fogli di Lutero. Poi offre soldi a Grunenberg per smettere di stampare Lutero. Grunenberg non risponde subito: ha debiti. Lena vede la lista con il nome della bottega.
4. **La bolla arriva (ottobre 1520).** Il corriere di Lipsia porta la bolla all'università. Lena legge l'inizio: «Sorgi, Signore… un cinghiale selvatico devasta la tua vigna.» 41 frasi di Lutero sono condannate, i suoi libri vanno bruciati, ha 60 giorni per ritrattare.
5. **Due punti di vista.** Il canonico spiega perché la bolla è giusta per lui: senza obbedienza la Chiesa si divide. Spalatino spiega che il principe Federico non consegna Lutero e aspetta. Il Taccuino: a Lovanio, l'8 ottobre, il nunzio Aleandro fa bruciare i libri di Lutero; poi anche a Colonia e a Magonza.
6. **La libertà del cristiano (novembre 1520) — minigioco A, il frontespizio.** Grunenberg decide: stampa il nuovo libro di Lutero, 3000–4000 copie. Lena prepara la prima pagina con Cranach. Vedi il punto 11.6.
7. **La guerra dei fogli — minigioco B, la bacheca.** Sulla bacheca e al mercato ci sono fogli di tutte e due le parti. Lena li divide: notizia o propaganda? Vedi il punto 11.6.
8. **Il manifesto (9–10 dicembre 1520).** Sulla bacheca appare il manifesto di Melantone: invita professori e studenti alla cappella della Santa Croce, fuori dalla porta dell'Elster.
9. **Il rogo (10 dicembre 1520).** Professori e studenti intorno al fuoco. Si bruciano i libri del diritto della Chiesa (il Decreto, le Decretali, il Sesto, le Clementine, le Stravaganti). Lutero aggiunge la bolla. Gli studenti portano anche libri degli avversari di Lutero.
10. **La scelta di Lena.** Uno studente le dà un libro di Eck: «Buttalo nel fuoco!» Il giocatore sceglie: buttarlo, rifiutare, oppure tenerlo per leggerlo. Nessuna scelta è «giusta»: ognuna mostra un punto di vista. Il Taccuino ricorda Lovanio: anche là si bruciavano libri, quelli di Lutero.
11. **La processione.** Gli studenti fanno una processione per prendere in giro il papa, con un fantoccio e una bolla finta, e cantano. Niente violenza a schermo. Kaspar: «Oggi ridono. E domani?» Lena sente per la prima volta che le parole possono diventare rabbia.
12. **La fine (gennaio 1521).** Il Taccuino: il 3 gennaio 1521 il papa scomunica Lutero con la bolla *Decet Romanum Pontificem*. Grunenberg rifiuta i soldi del Cercatore. Ultima scena: il Cercatore lascia Wittenberg. Va a Worms, dove l'imperatore Carlo V riunisce la Dieta. Aggancio al capitolo 4.

### 11.6 Minigiochi

**A. Il frontespizio (fare propaganda)**

1. Lena prepara la prima pagina di *La libertà del cristiano*. Sceglie 3 cose: il titolo, l'immagine, una frase.
2. Titolo: semplice e chiaro, oppure lungo e in latino.
3. Immagine (dalla bottega di Cranach): il ritratto di Lutero frate, una cornice di fiori, oppure una caricatura del papa.
4. Frase: una frase del libro («Il cristiano è libero signore di tutte le cose…»), oppure un insulto.
5. Tre lettori guardano la pagina: Frau Agnes (guarda solo l'immagine), uno studente, il canonico. Ognuno dice che cosa capisce e che cosa sente.
6. Niente punti. Il gioco mostra l'effetto: la caricatura fa ridere lo studente, offende il canonico, e Agnes non capisce di che libro si tratta.
7. Poi Kaspar mostra la pagina di un foglio cattolico di Lipsia: usa gli stessi trucchi contro Lutero.
8. Obiettivo didattico: un'immagine arriva a chi non sa leggere; la stessa immagine può spiegare o deformare.

**B. La bacheca (riconoscere la propaganda)**

1. Sulla bacheca ci sono 6 fogli: 3 dalla parte di Lutero, 3 dalla parte del papa.
2. Per ogni foglio Lena sceglie: «fatto che si può controllare», «opinione», «insulto o paura».
3. Ogni risposta sbagliata spiega l'errore e mostra la parola che tradisce il foglio.
4. Alla fine il Taccuino mostra i numeri: Lutero scrive da solo circa un quinto di tutti i fogli stampati in Germania dal 1500 al 1530.
5. Obiettivo didattico: chi scrive, per chi, con quale scopo (obiettivo didattico 5). Stesso schema del verbale nel capitolo 2.

### 11.7 Fonti per il Taccuino

| Fonte | Tipo | Chi, quando |
| :--- | :--- | :--- |
| La bolla *Exsurge Domine*: l'inizio («Sorgi, Signore… un cinghiale selvatico») e le richieste (60 giorni, bruciare i libri) | Fonte primaria, riassunta | Papa Leone X, 15 giugno 1520 |
| *Alla nobiltà cristiana della nazione tedesca*: i principi devono riformare la Chiesa | Fonte primaria, riassunta | Lutero, agosto 1520 |
| *La libertà del cristiano*: «Il cristiano è libero signore di tutte le cose… Il cristiano è servo di tutte le cose…» | Fonte primaria | Lutero, novembre 1520 |
| Il ritratto di Lutero frate | Fonte primaria (immagine) | Lucas Cranach il Vecchio, 1520 |
| Il manifesto di Melantone: l'invito al rogo | Fonte primaria, riassunta | Melantone, 10 dicembre 1520 |
| Il rogo dei libri di Lutero a Lovanio | Racconto degli storici | Aleandro, 8 ottobre 1520 |
| La bolla *Decet Romanum Pontificem*: la scomunica | Fonte primaria, riassunta | Papa Leone X, 3 gennaio 1521 |

Domanda per il Taccuino sul frontespizio: perché sulla prima pagina c'è un'immagine? Per chi è?

### 11.8 Linea del tempo del capitolo 3

15 giugno 1520, bolla *Exsurge Domine* · 18 agosto 1520, *Alla nobiltà cristiana* · 6 ottobre 1520, *La cattività babilonese della Chiesa* · 8 ottobre 1520, rogo dei libri di Lutero a Lovanio · ottobre 1520, la bolla arriva a Wittenberg · novembre 1520, *La libertà del cristiano* · 10 dicembre 1520, il rogo alla porta dell'Elster · 3 gennaio 1521, scomunica.

### 11.9 Fatti

**Controllati il 30 novembre 2026:**

1. *Exsurge Domine*: firmata il 15 giugno 1520; Lutero ha 60 giorni per ritrattare. Leone X incarica Eck di pubblicarla in Germania. Fonti: [Exsurge Domine](https://en.wikipedia.org/wiki/Exsurge_Domine), [Library of Congress](https://blogs.loc.gov/international-collections/2017/10/martin-luther-as-priest-heretic-and-outlaw-the-reformation-at-500/).
2. A Lipsia gli studenti cantano canzoni contro Eck sotto la finestra; Eck si nasconde in un convento ed esce di notte. Fonti: [Christian History Institute](https://christianhistoryinstitute.org/magazine/article/luther-gallery-of-friends-and-enemies), [History of the Germans, ep. 244](https://historyofthegermans.com/2026/11/244/).
3. Il rogo: 10 dicembre 1520, alla porta dell'Elster, vicino alla cappella della Santa Croce. Melantone affigge l'invito; ci sono professori e studenti. Bruciano il Decreto, le Decretali, il Sesto, le Clementine, le Stravaganti; Lutero aggiunge la bolla. Gli studenti girano in città e portano altri libri. Fonti: [Schaff](https://www.ccel.org/ccel/schaff/hcc7.ii.iii.xviii.html), [Crossway](https://crossway.org/articles/the-day-martin-luther-was-excommunicated), [1517.org](https://1517.org/articles/luther-on-the-verge-burning-the-papal-bull).
4. La processione degli studenti con un fantoccio del papa e una bolla finta, e i canti. Fonti: [New Cambridge Modern History](https://www.cambridge.org/core/books/abs/new-cambridge-modern-history/reformation-movements-in-germany/BE9415935AC3E0C43178424E533480B2), [LCMS New Jersey](https://www.njdistrict.org/in-commemoration-of-the-reformation/burning-of-the-popes-bull).
5. *Alla nobiltà cristiana* esce il 18 agosto 1520, stampata da Melchior Lotter il Giovane a Wittenberg; nel 1520 escono altre 15 edizioni. Fonti: [Columbia University](https://exhibitions.library.columbia.edu/exhibits/show/martin-luther/theology/nobility), [bavarikon](https://bavarikon.de/object/bav:BSB-HSS-00000BSB00027041?lang=en).
6. *La cattività babilonese*: stampata da Melchior Lotter il Giovane, Wittenberg, 6 ottobre 1520. Fonte: [Columbia University](https://dlc.library.columbia.edu/catalog/cul:mcvdncjvvm).
7. *La libertà del cristiano*: prima edizione di Johann Rhau-Grunenberg, Wittenberg, novembre 1520, 3000–4000 copie. 30 edizioni dal 1520 al 1526. Fonti: [Taylor Institution, Oxford](https://historyofthebook.mml.ox.ac.uk/?p=445), [Fortress Press](https://ms.fortresspress.com/downloads/9781506413518_Introduction.pdf).
8. Lotter il Giovane guida a Wittenberg la bottega della famiglia Lotter di Lipsia; torna a Lipsia nel 1525. Fonte: [Deutsche Biographie](https://www.deutsche-biographie.de/sfz54431.html).
9. Lovanio: l'8 ottobre 1520 Aleandro pubblica la bolla e fa bruciare i libri di Lutero. Roghi anche a Colonia e a Magonza (date non trovate). Fonti: [Schaff](https://ccel.org/ccel/schaff/hcc6.ii.ix.ix.html), [University of Notre Dame](https://sites.nd.edu/rbsc/?p=10428).
10. Il ritratto di Lutero frate di Cranach (1520) è tra i primi ritratti stampati di Lutero; nel 1520 la gente vuole immagini di Lutero. Fonti: [Metropolitan Museum](https://metmuseum.org/toah/works-of-art/20.64.21), [British Museum](https://www.britishmuseum.org/collection/object/P_1854-1113-232).
11. Lutero scrive circa il 20% di tutti i fogli stampati dal 1500 al 1530 (conto di Köhler, citato da Edwards). Contro gli avversari cattolici pubblica 5 a 3. Fonti: [Edwards, Printing, Propaganda, and Martin Luther](https://publishing.cdlib.org/ucpressebooks/public/book/printing-propaganda-and-martin-luther.html), [recensione](https://web.english.upenn.edu/~traister/edwardsrev.html).
12. *Decet Romanum Pontificem*, 3 gennaio 1521: la scomunica. Fonte: [Decet Romanum Pontificem](https://en.wikipedia.org/wiki/Decet_Romanum_Pontificem).

**Incerti: il gioco dice che le fonti non sono d'accordo.**

1. Chi porta la bolla a Wittenberg e quando: un corriere di Lipsia (3, 10 o 11 ottobre, secondo la fonte); un'altra fonte dice Eck in persona. Nel gioco: un corriere, «in ottobre».
2. L'ora del rogo: le 9 di mattina (Schaff), il pomeriggio (1517.org), le 9 di sera (Crossway). Nel gioco: nessuna ora.

**Non confermati: restano fuori dal gioco.**

1. Johann Agricola che accende il fuoco: nessuna fonte trovata. Nel gioco: «un maestro dell'università».
2. Le parole di Lutero quando butta la bolla nel fuoco: da cercare in una fonte affidabile prima di scrivere il dialogo.
3. «4000 copie vendute in pochi giorni» per *Alla nobiltà cristiana*: nessuna fonte trovata.
4. La quercia di Lutero: la pianta di oggi è del 1830 circa; la prima quercia è una tradizione. Nel gioco: niente quercia.
5. Un foglio cattolico preciso del 1520 (Murner, Emser): le date dei fogli di Emser sono 1520 o 1521, secondo la fonte. Nel gioco: «un foglio di Lipsia», senza autore.
6. La predica di Lutero agli studenti l'11 dicembre: una sola fonte non accademica.

**Per i capitoli dopo:** il *Passional Christi und Antichristi* (Cranach e Lutero) esce nel maggio 1521, dopo Worms ([Emory](https://digital.pitts.emory.edu/pubs/passional/introduction-article-1/)). Va nel capitolo 4 o 5, non nel 3.

### 11.10 Grafiche da preparare

1. **Personaggi:** Cranach, il canonico, il corriere di Lipsia. Gli altri ci sono già (Lena, Lutero, Melantone, Grunenberg, Kaspar con la camminata, Spalatino, Agnes, il Cercatore, studenti).
2. **Oggetti:** la porta dell'Elster, la cappella della Santa Croce, il fuoco (animato), la pila di libri, la bolla con il sigillo, il tavolo delle xilografie, il ritratto di Lutero frate, il fantoccio del papa, la bottega di Lotter il Giovane (insegna).
3. **Minigiochi:** 3 titoli, 3 immagini e 2 frasi per il frontespizio; 6 fogli per la bacheca.
4. **Texture:** nessuna nuova. Forse un suolo d'inverno (terra gelata).
5. Prompt: da scrivere in `docs/PROMPT-PERSONAGGI.md` e `docs/PROMPT-MONDO.md` (sezione «Capitolo 3»), dopo le decisioni.

### 11.11 Decisioni prese (30 novembre 2026)

Tutti i punti approvati:

1. Kaspar viene a Wittenberg e lavora per Lotter il Giovane.
2. Il Cercatore offre soldi a Grunenberg per smettere di stampare Lutero. Nel capitolo 3 si dice per chi lavora: per il nunzio del papa Girolamo Aleandro, che fa bruciare i libri di Lutero a Lovanio (fatto 9). Il Cercatore è inventato; Aleandro è storico. Il Cercatore ha le sue ragioni: crede che i libri di Lutero portino le anime all'inferno.
3. Al rogo Lena sceglie che cosa fare del libro di Eck: 3 scelte, nessuna «giusta».
4. Due minigiochi: il frontespizio e la bacheca.
5. Il capitolo 3 c'è solo nel «mondo». Durata prevista: circa 45–60 minuti.

## 12. Viaggi tra le città: l'incrocio

Stato: **giocabile nel «mondo»** (30 novembre 2026). Codice in `js/viaggi.js`, mappa `incrocio` in `mondo/mappa.js`, test `tests/viaggi.spec.js`.

1. Dopo la fine di un capitolo, la porta della città porta a un incrocio. Un cartello con 4 frecce indica le direzioni.
2. Ogni strada porta a una città: a nord Wittenberg, a est Jüterbog, a sud Lipsia, a ovest Erfurt.
3. Wittenberg e Jüterbog si aprono dopo il capitolo 1. Lipsia si apre dopo il capitolo 2. Erfurt resta chiusa: è il luogo del prologo, con Martin.
4. Si arriva all'incrocio da 3 porte: la porta di Wittenberg verso sud, il bordo ovest della strada per Jüterbog, la porta di Grimma a Lipsia.
5. Si cammina fino alla fine di una strada, oppure si tocca il cartello e si sceglie la città.
6. Le città dei capitoli finiti si visitano «dopo i fatti». La data è quella del capitolo in corso (esempio: «Lipsia, luglio 1519»).
7. Chi era lì solo per l'evento è partito: a Jüterbog Tetzel, il palco, la croce e la folla; a Lipsia i dottori della disputa, il carro rotto, gli studenti di Wittenberg. Il notaio e Kaspar restano, con frasi nuove.
8. Durante un capitolo le strade verso le sue città restano chiuse, se la storia ci porta con una scena (esempio: Lipsia nel capitolo 2).
9. Ogni capitolo nuovo aggiunge la sua città all'incrocio: una strada, una riga in `CITTA_INCROCIO` e le condizioni «dopo i fatti».
10. Immagine: `cartello-incrocio` (Higgsfield, nano_banana_2), prompt in `docs/PROMPT-MONDO.md`.
