# ✒️ Inchiostro e Tempesta

Gioco di storia su Martin Lutero e la Riforma protestante, per la scuola media.
Avventura punta-e-clicca in stile fumetto in bianco e nero.

Indirizzo (quando sarà pubblicato): https://bruceketta83.github.io/lutero/

Stato: **inizio del capitolo 1 giocabile**: la tipografia con Mastro Grunenberg, il mercato con Frau Agnes e l'avviso dell'indulgenza, il Convento Nero con il portinaio e la cella del dottor Martin. Il resto del prologo e del capitolo 1 è in preparazione.

## Prova: «Il mondo» (stile gioco di ruolo online)

Indirizzo (quando sarà pubblicato): https://bruceketta83.github.io/lutero/mondo/

La stessa storia del capitolo 1, giocata in un altro modo, con il prologo «La tempesta» (1505) all'inizio e il capitolo 2 (Lipsia, 1519) dopo:

1. Wittenberg e la strada per Jüterbog sono una mappa unica, vista dall'alto in diagonale.
2. Lena cammina libera: tocca il terreno, oppure usa le frecce o WASD.
3. I personaggi girano per la città. Sulla mappa non ci sono scritte: il pulsante «Mostra» segna per un momento persone e oggetti con un anello oro. Le porte da cui si esce hanno un contorno azzurro trasparente, da fuori e da dentro. Strade e passaggi aperti non hanno segni.
4. Si parla toccando le persone, oppure scrivendo una parola (nome, lavoro, notizie, indulgenza…).
5. Ci sono abitanti nuovi: il mercante Kunz, la guardia Ulrich, lo studente Peter, la pellegrina Margarethe, lo scrivano della cassa e il contadino Gregor.
6. Quando Lena entra in una casa, il tetto sparisce e fuori c'è nebbia scura: si vede solo la stanza. La visuale mostra circa 9 caselle fuori e 6 dentro le case.
7. Il «Diario» tiene tutto quello che si è detto. La «Borsa» mostra gli oggetti.
8. Sotto il nome del luogo c'è l'obiettivo: che cosa fare adesso. Nel Taccuino, la scheda «Mappa» mostra Lena e dove andare.
9. Mentre Lena cammina, il riquadro del dialogo si riduce a una riga. «Chiedi…» compare vicino a una persona.
10. Suoni fatti nel codice (passi, porte, campane, pioggia, vento, torchio), con il pulsante 🔈 per spegnerli.
11. Dopo il primo viaggio, la porta della città porta direttamente a Jüterbog.
12. Il prologo: si gioca con Martin, studente di legge, nel temporale di Stotternheim e davanti al convento di Erfurt. Si può saltare.
13. Il capitolo 2, «Il duello delle parole»: Lena va a Lipsia per la disputa tra Eck e Lutero (1519). Due minigiochi: la disputa e il verbale. Comincia da Frau Agnes, dopo il finale del capitolo 1.

Grafica: suoli, muri, tetti, oggetti e abitanti sono immagini fatte con Gemini. Le case, le ombre, la grana di carta e il buio tratteggiato sono disegnati nel codice. Prompt e strumento: prompt in [docs/PROMPT-MONDO.md](docs/PROMPT-MONDO.md), strumento `tools/texture_mondo.py`.

File in `mondo/`: `mappa.js` (caselle, zone, oggetti, personaggi), `abitanti.js` (parole chiave e abitanti nuovi), `disegno.js` (grafica a inchiostro nel codice), `motore.js`. Dialoghi, prove e fonti vengono da `js/stanze.js`: una modifica alla storia vale per le due versioni. Il capitolo 2 è in `js/capitolo2.js`, solo per il «mondo». Il salvataggio è separato (`lutero-mondo-v1`).

## Documenti

- [PROGETTO.md](PROGETTO.md): decisioni, obiettivi didattici, personaggi, storia del prologo e del capitolo 1, bozza dei capitoli successivi.
- [GRAFICA.md](GRAFICA.md): stile, colori, formati delle immagini, uso di Gemini.
- [DIALOGHI.md](DIALOGHI.md): tono, forma e voce dei personaggi.
- [docs/PROMPT-SFONDI.md](docs/PROMPT-SFONDI.md), [docs/PROMPT-PERSONAGGI.md](docs/PROMPT-PERSONAGGI.md), [docs/PROMPT-OGGETTI.md](docs/PROMPT-OGGETTI.md): i prompt per preparare le immagini.

## Cartelle

- `index.html`, `style.css`, `js/`: il gioco. `js/stanze.js` contiene le stanze (sfondo, luci, oggetti, testi), `js/gioco.js` il motore.
- `tests/`: test automatici (Playwright). Avvio: `npm test`.

- `img/`: immagini pronte per il gioco (sfondi in `img/bg/`, personaggi in `img/chars/`).
- `originali/`: immagini originali di Gemini, per rifare i ritagli.
- `tools/`: strumenti per preparare le immagini (vedi [GRAFICA.md](GRAFICA.md)).

## Prossimi passi

1. Preparare con Gemini gli sfondi, i personaggi e gli oggetti del prologo e del capitolo 1.
2. Portare il motore di gioco da Espo-Nentia (stanze, dialoghi, Taccuino, opzioni di lettura, gioco offline, test).
3. Scrivere i dialoghi del prologo e del capitolo 1, dopo il controllo dei fatti (PROGETTO.md, sezione 9).
