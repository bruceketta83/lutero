# Inchiostro e Tempesta — progetto

Gioco di storia su Martin Lutero e la Riforma protestante, per la scuola media.
Avventura punta-e-clicca da esplorare, con personaggi da incontrare, fonti da raccogliere e scelte.

Stato: **prologo** e **capitolo 1** giocabili nel «mondo». Gli altri capitoli sono una bozza.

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
6. Il portinaio di Erfurt usa per ora l'immagine del portinaio di Wittenberg.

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
| 2 | Lipsia, 1519 | La disputa tra Lutero ed Eck. Minigioco della disputa. |
| 3 | Wittenberg, 1520 | La bolla del papa, il rogo davanti alla porta dell'Elster, la guerra dei volantini. Il Cercatore di libri entra in scena. |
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
