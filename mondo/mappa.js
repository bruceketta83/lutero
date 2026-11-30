/* ==========================================================================
   IL MONDO — MAPPE A CASELLE (vista isometrica)
   Mappe: la città di Wittenberg, la campagna fino a Jüterbog; per il prologo la Turingia ed Erfurt.
   Ogni casella ha: un suolo, a volte un muro, una zona (= una stanza di
   ../js/stanze.js). Le zone danno nome del luogo, data e testo d'ingresso.

   Coordinate: x verso destra-in basso, y verso sinistra-in basso sullo schermo.
   REGOLA: porte e decorazioni si vedono solo sulle facce dei muri rivolte
   a sud (+y, faccia "sx") o a est (+x, faccia "dx").

   - props: oggetti disegnati sulla mappa. "ogg" = 'stanza:id' di un oggetto
     di stanze.js (si tocca). Senza "ogg" è solo decorazione.
   - pareti: oggetti appesi a un muro (finestre, crocifisso, vetrate…).
   - porte: porte chiuse nei muri. Da fuori: l'azione dell'oggetto di stanze.js.
     Da dentro: l'uscita di stanze.js porta fuori.
   - varchi: passaggi aperti (porte della città, cancelli, la sbarra).
     Per ogni zona da cui si arriva: l'uscita di stanze.js da controllare.
   ========================================================================== */

function nuovaMappa(w, h, suolo) {
  return {
    w, h,
    suolo: new Array(w * h).fill(suolo),
    muro: new Array(w * h).fill(null),
    zona: new Array(w * h).fill(null),
    tetti: [], props: [], pareti: [], porte: [], varchi: [], luci: [], buio: {},
  };
}
const _i = (m, x, y) => y * m.w + x;
function riempi(m, x0, y0, x1, y1, suolo) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m.suolo[_i(m, x, y)] = suolo;
}
function zona(m, x0, y0, x1, y1, id) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m.zona[_i(m, x, y)] = id;
}
function muro(m, x, y, tipo) { m.muro[_i(m, x, y)] = tipo; }
function muriRiga(m, x0, x1, y, tipo) { for (let x = x0; x <= x1; x++) muro(m, x, y, tipo); }
function muriColonna(m, x, y0, y1, tipo) { for (let y = y0; y <= y1; y++) muro(m, x, y, tipo); }
function togliMuro(m, x, y) { m.muro[_i(m, x, y)] = null; }

/* Edificio: pavimento dentro, muri sul perimetro, tetto sopra.
   piani: 1 o 2. Con 2 piani: piano terra in muratura (terra: 'intonaco' o 'pietra'),
   piano superiore a graticcio che sporge un poco sulla strada (vedi GRAFICA.md, sezione 8).
   colmo: 'x' o 'y' = verso del colmo del tetto ('y' = punta del tetto verso sud/la piazza). */
function edificio(m, x0, y0, x1, y1, { muri = 'graticcio', pavimento = 'legno', tetto = 'tegole', camino = false, piani = 1, terra = 'intonaco', colmo = null } = {}) {
  riempi(m, x0, y0, x1, y1, pavimento);
  muriRiga(m, x0, x1, y0, muri); muriRiga(m, x0, x1, y1, muri);
  muriColonna(m, x0, y0, y1, muri); muriColonna(m, x1, y0, y1, muri);
  m.edifici = m.edifici || [];
  m.edifici.push({ x0, y0, x1, y1, muri, piani, terra });
  if (tetto) m.tetti.push({ x0, y0, x1, y1, tipo: tetto, muri, camino, piani, colmo });
}
/* Fila di case strette, una accanto all'altra, con la punta del tetto verso la strada. */
function fila(m, x0, x1, y0, y1, larghezze, opz) {
  let x = x0;
  larghezze.forEach((w, i) => {
    const fine = i === larghezze.length - 1 ? x1 : x + w;
    edificio(m, x, y0, fine, y1, { colmo: 'y', ...opz[i % opz.length] });
    x = fine;
  });
}
function prop(m, tipo, x, y, extra = {}) { m.props.push({ tipo, x, y, w: 1, d: 1, ...extra }); }

/* ======================= WITTENBERG ======================= */
const WITTENBERG = (() => {
  const m = nuovaMappa(46, 37, 'terra');
  // Bordo della mappa: niente.
  riempi(m, 45, 0, 45, 36, 'vuoto');
  riempi(m, 0, 36, 45, 36, 'vuoto');

  // Zone. Le zone dopo coprono quelle prima.
  zona(m, 0, 0, 45, 23, 'mercato');
  zona(m, 25, 0, 34, 7, 'tipografia');
  zona(m, 0, 6, 12, 21, 'cortile');
  zona(m, 0, 0, 6, 5, 'cortile');
  zona(m, 7, 0, 12, 5, 'cella');
  zona(m, 0, 24, 45, 36, 'chiesa');
  zona(m, 7, 26, 17, 32, 'reliquie');

  // Strade e piazza.
  riempi(m, 13, 0, 44, 7, 'ciottoli');
  riempi(m, 13, 8, 34, 21, 'ciottoli');
  riempi(m, 35, 8, 44, 21, 'erba');
  riempi(m, 35, 16, 44, 17, 'terra');

  // Case a nord della piazza. La tipografia ha la porta a sud, sulla piazza.
  // Il vecchio municipio: di pietra, due piani (il municipio di oggi è costruito dal 1522).
  edificio(m, 13, 0, 22, 6, { muri: 'pietra', pavimento: 'pietra', tetto: 'tegole', piani: 2, terra: 'pietra', colmo: 'x' });
  // Tipografia: due piani, la punta del tetto verso la piazza.
  edificio(m, 25, 0, 34, 7, { muri: 'graticcio', pavimento: 'legno', tetto: 'tegole', camino: true, piani: 2, colmo: 'y' });
  fila(m, 36, 42, 0, 6, [3, 3], [{ tetto: 'tegole', piani: 2, camino: true }, { tetto: 'scandole', piani: 2 }]);
  edificio(m, 37, 9, 43, 14, { muri: 'graticcio', tetto: 'tegole', camino: true, piani: 2, terra: 'pietra', colmo: 'x' });

  // Tipografia: porta aperta sulla piazza.
  togliMuro(m, 29, 7);
  m.varchi.push({ caselle: [[29, 7]], arco: 'x', uscite: { tipografia: 'mercato', mercato: 'tipografia' } });

  // Il Convento Nero: edificio scuro a nord, cortile chiuso da un muro.
  edificio(m, 0, 0, 6, 6, { muri: 'scuro', pavimento: 'pietra', tetto: 'tegole', colmo: 'x' });
  edificio(m, 6, 0, 12, 6, { muri: 'scuro', pavimento: 'legno', tetto: 'tegole', camino: true, colmo: 'x' });
  riempi(m, 1, 7, 11, 20, 'erba');
  riempi(m, 6, 7, 11, 16, 'terra');
  muriColonna(m, 0, 6, 21, 'scuro');
  muriColonna(m, 12, 6, 21, 'scuro');
  muriRiga(m, 0, 12, 21, 'scuro');
  // Cancello del cortile, sul muro a est.
  togliMuro(m, 12, 14);
  riempi(m, 12, 14, 12, 14, 'terra');
  m.varchi.push({ caselle: [[12, 14]], arco: 'y', uscite: { mercato: 'convento', cortile: 'mercato-da-cortile' } });
  // Porta della cella, sul muro a sud del convento.
  m.porte.push({ x: 9, y: 6, faccia: 'sx', fuori: 'cortile', dentro: 'cella', ogg: 'cortile:porta-cella', uscita: 'cortile-da-cella', esci: [9, 7] });

  // Case tra la piazza e la Chiesa del Castello. Una sola strada, con un cancello.
  riempi(m, 0, 22, 0, 24, 'erba');
  muriColonna(m, 0, 22, 24, 'mura');
  // Verso le mura: case povere, basse, con paglia e scandole. Verso il centro: due piani e tegole.
  fila(m, 1, 10, 22, 24, [3, 3, 3], [{ tetto: 'paglia' }, { tetto: 'scandole' }, { tetto: 'paglia', camino: true }]);
  fila(m, 11, 20, 22, 24, [3, 3, 3], [{ tetto: 'tegole', piani: 2, camino: true }, { tetto: 'scandole', piani: 2 }, { tetto: 'tegole', piani: 2, terra: 'pietra' }]);
  fila(m, 23, 33, 22, 24, [3, 4, 3], [{ tetto: 'tegole', piani: 2 }, { tetto: 'tegole', piani: 2, terra: 'pietra', camino: true }, { tetto: 'scandole', piani: 2 }]);
  fila(m, 34, 44, 22, 24, [3, 4, 3], [{ tetto: 'scandole', camino: true }, { tetto: 'paglia' }, { tetto: 'scandole' }]);
  riempi(m, 21, 22, 22, 24, 'ciottoli');
  m.varchi.push({ caselle: [[21, 23], [22, 23]], uscite: { mercato: 'chiesa', chiesa: 'mercato-da-chiesa' } });

  // Chiesa del Castello: portone sul lato est, verso la piazza.
  riempi(m, 1, 25, 44, 34, 'erba');
  riempi(m, 19, 25, 34, 34, 'ciottoli');
  riempi(m, 6, 34, 18, 34, 'terra');
  edificio(m, 6, 25, 18, 33, { muri: 'pietra', pavimento: 'pietra', tetto: 'ardesia', colmo: 'x' });
  m.porte.push({ x: 18, y: 28, faccia: 'dx', fuori: 'chiesa', dentro: 'reliquie', ogg: 'chiesa:portone', uscita: 'chiesa-da-reliquie', esci: [19, 28], portone: true });
  m.porte.push({ x: 18, y: 29, faccia: 'dx', fuori: 'chiesa', dentro: 'reliquie', ogg: 'chiesa:portone', uscita: 'chiesa-da-reliquie', esci: [19, 29], portone: true });
  edificio(m, 36, 26, 42, 31, { muri: 'graticcio', tetto: 'tegole', piani: 2, terra: 'pietra', colmo: 'y', camino: true });
  // Mura della città, con la porta verso la strada di Jüterbog.
  muriColonna(m, 0, 25, 35, 'mura');
  muriColonna(m, 44, 25, 35, 'mura');
  muriRiga(m, 0, 44, 35, 'mura');
  togliMuro(m, 26, 35);
  riempi(m, 26, 35, 26, 35, 'terra');
  // Porta della città. Dopo il primo viaggio a Jüterbog porta direttamente là (scorciatoia).
  m.varchi.push({ caselle: [[26, 35]], arco: 'x', uscite: { chiesa: 'strada' },
    get vai() {
      if (flag('finale')) return ARRIVI_INCROCIO.wittenberg;   // dopo il capitolo 1: l'incrocio con le direzioni
      return flag('vista-jueterbog') ? { mappa: 'campagna', x: 27, y: 9 } : { mappa: 'campagna', x: 2, y: 9 };
    } });

  /* ---------- Oggetti della storia ---------- */
  // Tipografia (dentro: x 26–33, y 1–6)
  prop(m, 'casse', 26, 1, { w: 2, ogg: 'tipografia:casse' });
  prop(m, 'tavolo-mazzi', 29, 2, { ogg: 'tipografia:tavolo' });
  prop(m, 'torchio', 30, 3, { w: 2, d: 2, ogg: 'tipografia:torchio' });
  prop(m, 'stendino', 31, 1, { w: 2, ogg: 'tipografia:fogli' });
  prop(m, 'lampada', 33, 4, { ogg: 'tipografia:lampada' });
  prop(m, 'risme', 33, 5, { ogg: 'tipografia:risme' });
  prop(m, 'botte', 26, 6);
  m.pareti.push({ x: 28, y: 0, faccia: 'sx', disegno: 'finestra', ogg: 'tipografia:finestra' });
  m.pareti.push({ x: 25, y: 4, faccia: 'dx', disegno: 'finestra' });

  // Piazza del mercato
  prop(m, 'pozzo', 22, 14, { ogg: 'mercato:pozzo' });
  prop(m, 'bancarella', 15, 11, { d: 2, ogg: 'mercato:bancarelle' });
  prop(m, 'bancarella', 15, 16, { d: 2, chiusa: true });
  prop(m, 'bancarella', 19, 19, { w: 2, chiusa: true });
  prop(m, 'bacheca', 26, 10, { ogg: 'mercato:bacheca' });   // davanti alla tipografia, staccata dal muro e lontana dalla porta
  prop(m, 'cesto', 17, 12);
  prop(m, 'botte', 35, 8);
  prop(m, 'botte', 36, 8);
  prop(m, 'albero', 40, 18);
  prop(m, 'albero', 43, 16);
  prop(m, 'albero', 36, 20);
  m.pareti.push({ x: 17, y: 6, faccia: 'sx', disegno: 'portale', ogg: 'mercato:municipio' });
  m.pareti.push({ x: 15, y: 6, faccia: 'sx', disegno: 'finestra' });
  m.pareti.push({ x: 20, y: 6, faccia: 'sx', disegno: 'finestra' });
  m.pareti.push({ x: 27, y: 7, faccia: 'sx', disegno: 'insegna' });
  m.pareti.push({ x: 32, y: 7, faccia: 'sx', disegno: 'finestra' });

  // Cortile del convento
  prop(m, 'albero', 4, 10, { ogg: 'cortile:albero' });
  prop(m, 'pozzo', 8, 13, { ogg: 'cortile:pozzo' });
  prop(m, 'legna', 1, 19, { ogg: 'cortile:legna' });
  prop(m, 'panca', 3, 15);
  m.pareti.push({ x: 4, y: 6, faccia: 'sx', disegno: 'finestra' });
  m.pareti.push({ x: 11, y: 6, faccia: 'sx', disegno: 'finestra' });

  // Cella del dottor Martin (dentro: x 7–11, y 1–5)
  prop(m, 'scaffale', 7, 1, { ogg: 'cella:libri' });
  prop(m, 'scrittoio', 8, 3, { ogg: 'cella:scrittoio' });
  prop(m, 'tavolino-candela', 9, 3, { ogg: 'cella:candela' });
  prop(m, 'leggio', 11, 2, { ogg: 'cella:bibbia' });
  m.pareti.push({ x: 6, y: 3, faccia: 'dx', disegno: 'crocifisso', ogg: 'cella:crocifisso' });
  m.pareti.push({ x: 10, y: 0, faccia: 'sx', disegno: 'finestra', ogg: 'cella:finestra-cella' });

  // Piazza della Chiesa del Castello
  // La torre rotonda del castello, attaccata alla chiesa (angolo sud-est), non in mezzo alla piazza.
  prop(m, 'torre', 19, 32, { w: 2, d: 2, ogg: 'chiesa:torre' });
  prop(m, 'foglie', 24, 27, { piatto: true, ogg: 'chiesa:foglie' });
  prop(m, 'albero', 3, 28);
  prop(m, 'albero', 2, 32);
  prop(m, 'albero', 38, 33);
  m.pareti.push({ x: 18, y: 31, faccia: 'dx', disegno: 'vetrata', ogg: 'chiesa:vetrate' });
  m.pareti.push({ x: 18, y: 26, faccia: 'dx', disegno: 'vetrata' });
  m.pareti.push({ x: 12, y: 33, faccia: 'sx', disegno: 'vetrata' });
  m.pareti.push({ x: 23, y: 35, faccia: 'sx', disegno: 'mura', ogg: 'chiesa:mura' });

  // Sala delle reliquie (dentro: x 7–17, y 26–32)
  prop(m, 'scaffale-reliquie', 8, 26, { w: 2, ogg: 'reliquie:cassette' });
  prop(m, 'croce-argento', 11, 26, { ogg: 'reliquie:croce-scaffale' });
  prop(m, 'candelabro', 7, 28, { ogg: 'reliquie:candele' });
  prop(m, 'teca', 7, 30, { ogg: 'reliquie:teca' });
  prop(m, 'scrigno', 9, 31, { ogg: 'reliquie:scrigno' });
  prop(m, 'tavolo-libro', 12, 29, { ogg: 'reliquie:libro-reliquie' });
  prop(m, 'libro-grande', 15, 31, { ogg: 'reliquie:libro-grande' });
  prop(m, 'croce-vaso', 16, 26, { ogg: 'reliquie:croce-destra' });
  prop(m, 'candelabro', 13, 26);
  prop(m, 'candelabro', 17, 32);

  /* ---------- Luci (per le stanze buie) ---------- */
  m.luci.push({ x: 33.5, y: 4.5, r: 3.2, tremola: true });   // lampada a olio
  m.luci.push({ x: 28.5, y: 1.5, r: 2.6 });                  // finestra della tipografia
  m.luci.push({ x: 9.5, y: 3.5, r: 2.4, tremola: true });    // candela del dottor Martin
  m.luci.push({ x: 10.5, y: 1.2, r: 1.8 });                  // finestra della cella
  m.luci.push({ x: 7.5, y: 28.5, r: 2.4, tremola: true });   // candele delle reliquie
  m.luci.push({ x: 13.5, y: 26.5, r: 2.2, tremola: true });
  m.luci.push({ x: 17.5, y: 32.5, r: 2.2, tremola: true });
  m.luci.push({ x: 12.5, y: 29.5, r: 2.2 });
  m.buio = { tipografia: 0.62, cella: 0.66, reliquie: 0.55, mercato: 0.16, cortile: 0.26, chiesa: 0.2 };
  return m;
})();

/* ======================= LA CAMPAGNA E JÜTERBOG ======================= */
/* Jüterbog nel capitolo 1: Tetzel predica. Dopo il capitolo 1 la predica è finita (si torna dall'incrocio). */
const predica = () => !flag('finale');
const CAMPAGNA = (() => {
  const m = nuovaMappa(50, 20, 'campo');
  riempi(m, 49, 0, 49, 19, 'vuoto');
  zona(m, 0, 0, 25, 19, 'confine');
  zona(m, 26, 0, 49, 19, 'jueterbog');

  // La strada, tra due staccionate.
  riempi(m, 0, 6, 25, 13, 'erba');
  riempi(m, 0, 8, 49, 11, 'terra');
  muriRiga(m, 0, 25, 5, 'staccionata');
  muriRiga(m, 0, 25, 14, 'staccionata');
  muriColonna(m, 25, 0, 4, 'staccionata');
  muriColonna(m, 25, 15, 19, 'staccionata');
  // Ritorno a Wittenberg: il bordo a ovest.
  m.varchi.push({ caselle: [6, 7, 8, 9, 10, 11, 12, 13].map(y => [0, y]), uscite: { confine: 'wittenberg' },
    get vai() { return flag('finale') ? ARRIVI_INCROCIO.jueterbog : { mappa: 'wittenberg', x: 26, y: 34 }; } });
  // La sbarra del confine: si passa solo con Hans.
  // Staccionata corta ai lati della sbarra. Dove i pali della sbarra toccano la staccionata
  // c'è un blocco invisibile: non si passa intorno alla sbarra.
  muro(m, 16, 13, 'staccionata');
  prop(m, 'blocco', 16, 6);
  prop(m, 'blocco', 16, 12);
  m.varchi.push({ caselle: [[16, 8], [16, 9], [16, 10], [16, 11]], uscite: { confine: 'jueterbog' }, sbarra: true });
  prop(m, 'sbarra', 16, 7, { ogg: 'confine:sbarra' });
  prop(m, 'casotto', 18, 6, { w: 2, d: 2, ogg: 'confine:casotto' });
  prop(m, 'carro', 9, 7, { w: 2, ogg: 'confine:carro', se: () => !flag('passaggio') });
  prop(m, 'albero-corvi', 4, 6, { ogg: 'confine:corvi' });
  prop(m, 'neve', 3, 12, { piatto: true, ogg: 'confine:neve' });
  prop(m, 'albero', 22, 13);
  prop(m, 'albero', 12, 2);
  prop(m, 'albero', 7, 17);

  // Jüterbog: la piazza, il palco, la croce con lo stemma del papa.
  riempi(m, 26, 4, 47, 15, 'ciottoli');
  fila(m, 26, 37, 0, 3, [3, 3, 3], [{ tetto: 'scandole', piani: 2, camino: true }, { tetto: 'tegole', piani: 2 }, { tetto: 'paglia' }]);
  edificio(m, 38, 0, 47, 3, { muri: 'pietra', pavimento: 'pietra', tetto: 'ardesia', colmo: 'x' });
  fila(m, 26, 36, 16, 19, [3, 4, 3], [{ tetto: 'tegole', piani: 2, camino: true }, { tetto: 'scandole', piani: 2 }, { tetto: 'paglia' }]);
  fila(m, 38, 47, 16, 19, [3, 3, 3], [{ tetto: 'paglia' }, { tetto: 'scandole', camino: true }, { tetto: 'paglia' }]);
  muriColonna(m, 37, 16, 19, 'staccionata');
  muriColonna(m, 48, 0, 19, 'mura');
  prop(m, 'palco', 31, 4, { w: 3, d: 2, se: predica });
  prop(m, 'croce-grande', 30, 5, { ogg: 'jueterbog:croce', se: predica });
  prop(m, 'stendardo', 29, 7, { ogg: 'jueterbog:stemma', se: predica });
  prop(m, 'cassa-offerte', 33, 7, { ogg: 'jueterbog:cassa', se: predica });
  // La folla ora è fatta di comparse (abitanti.js): qui resta solo il punto da toccare.
  prop(m, 'folla', 36, 9, { ogg: 'jueterbog:folla', piatto: true, se: predica });
  prop(m, 'carro', 44, 13, { w: 2, se: () => flag('passaggio') && predica() });
  prop(m, 'botte', 46, 12, { se: () => flag('passaggio') && predica() });
  m.pareti.push({ x: 42, y: 3, faccia: 'sx', disegno: 'portale', ogg: 'jueterbog:chiesa-j' });
  m.pareti.push({ x: 40, y: 3, faccia: 'sx', disegno: 'vetrata' });
  m.pareti.push({ x: 45, y: 3, faccia: 'sx', disegno: 'vetrata' });
  m.pareti.push({ x: 28, y: 3, faccia: 'sx', disegno: 'finestra' });
  m.pareti.push({ x: 34, y: 3, faccia: 'sx', disegno: 'finestra' });
  m.buio = { confine: 0.12, jueterbog: 0.16 };
  return m;
})();

/* ======================= TURINGIA (prologo, 1505) =======================
   La strada nei campi vicino a Stotternheim, verso Erfurt (2 luglio 1505). */
const TURINGIA = (() => {
  const m = nuovaMappa(40, 20, 'campo');
  zona(m, 0, 0, 27, 19, 'campi');
  zona(m, 28, 0, 39, 19, 'tempesta');
  // La strada di terra tra i campi, con un bordo d'erba.
  riempi(m, 0, 8, 39, 11, 'erba');
  riempi(m, 0, 9, 39, 10, 'terra');
  riempi(m, 0, 15, 13, 17, 'erba');
  // Più avanti c'è il temporale: si va solo con il libro di legge.
  m.varchi.push({ caselle: Array.from({ length: 20 }, (_, y) => [28, y]), uscite: { campi: 'avanti' } });
  prop(m, 'cartello', 13, 8, { ogg: 'campi:cartello' });
  prop(m, 'fango', 9, 10, { piatto: true });
  prop(m, 'libro', 9, 10, { piatto: true, ogg: 'campi:libro', se: () => !flag('libro-legge') });
  prop(m, 'albero', 20, 14, { ogg: 'campi:albero' });   // l'albero isolato nel campo
  prop(m, 'albero', 4, 2);
  prop(m, 'albero', 36, 2);
  prop(m, 'albero', 2, 17);
  prop(m, 'fango', 32, 9, { piatto: true });
  m.buio = { campi: 0.42, tempesta: 0.5 };
  return m;
})();

/* Erfurt, 17 luglio 1505: la piazza davanti al convento degli agostiniani.
   Mappa a parte: si arriva solo con la storia, dopo il voto. */
const ERFURT = (() => {
  const m = nuovaMappa(30, 12, 'vuoto');
  zona(m, 0, 0, 29, 11, 'erfurt');
  edificio(m, 8, 1, 22, 6, { muri: 'pietra', pavimento: 'pietra', tetto: 'tegole', colmo: 'x' });
  edificio(m, 2, 3, 7, 10, { muri: 'graticcio', tetto: 'tegole', piani: 2, camino: true, colmo: 'y' });
  edificio(m, 23, 3, 29, 10, { muri: 'graticcio', tetto: 'scandole', piani: 2, colmo: 'y' });
  riempi(m, 8, 7, 22, 11, 'ciottoli');
  m.pareti.push({ x: 15, y: 6, faccia: 'sx', disegno: 'portale', ogg: 'erfurt:portone' });
  m.pareti.push({ x: 11, y: 6, faccia: 'sx', disegno: 'vetrata' });
  m.pareti.push({ x: 19, y: 6, faccia: 'sx', disegno: 'vetrata' });
  m.pareti.push({ x: 7, y: 7, faccia: 'dx', disegno: 'finestra' });
  prop(m, 'albero', 21, 8);
  prop(m, 'botte', 9, 7);
  m.buio = { erfurt: 0.12 };
  return m;
})();

/* ======================= LIPSIA (capitolo 2, 1519) =======================
   Fatti: PROGETTO.md, sezione 10. Il municipio è quello gotico (quello di oggi è del 1556).
   Lutero alloggia dal tipografo Melchior Lotter, nella Hainstraße.
   La disputa è nella sala di corte del castello della Pleissenburg. */
/* Lipsia nel capitolo 2. Dopo il capitolo 2 la disputa è finita: i dottori sono partiti. */
const disputa = () => !flag('finale2');
const LIPSIA = (() => {
  const m = nuovaMappa(44, 30, 'ciottoli');
  zona(m, 0, 0, 43, 29, 'lipsia-mercato');
  zona(m, 26, 0, 43, 14, 'grimma');
  zona(m, 26, 15, 43, 29, 'castello');
  zona(m, 0, 17, 19, 29, 'tommaso');
  // Mura della città, con la porta di Grimma a est.
  muriColonna(m, 0, 0, 29, 'mura');
  muriRiga(m, 0, 43, 29, 'mura');
  muriColonna(m, 43, 0, 29, 'mura');
  togliMuro(m, 43, 13);
  // Dopo il capitolo 2 la porta di Grimma porta all'incrocio.
  m.varchi.push({ caselle: [[43, 13]], arco: 'y', uscite: { grimma: 'porta-grimma' }, get vai() { return ARRIVI_INCROCIO.lipsia; } });
  riempi(m, 26, 0, 42, 1, 'erba');
  // Il municipio, a nord della piazza.
  edificio(m, 12, 1, 24, 6, { muri: 'pietra', pavimento: 'pietra', tetto: 'tegole', colmo: 'x' });
  m.pareti.push({ x: 18, y: 6, faccia: 'sx', disegno: 'portale' });
  m.pareti.push({ x: 14, y: 6, faccia: 'sx', disegno: 'vetrata' });
  m.pareti.push({ x: 22, y: 6, faccia: 'sx', disegno: 'vetrata' });
  fila(m, 1, 11, 1, 7, [3, 4, 4], [{ tetto: 'tegole', piani: 2, camino: true }, { tetto: 'scandole', piani: 2 }, { tetto: 'tegole', piani: 2, terra: 'pietra' }]);
  // Grimmaische Straße: case a nord e a sud. La strada è larga 6 caselle (y 9–14): il carro rotto sta in mezzo.
  fila(m, 26, 42, 2, 8, [3, 4, 3, 3], [{ tetto: 'tegole', piani: 2 }, { tetto: 'tegole', piani: 2, camino: true, terra: 'pietra' }, { tetto: 'scandole', piani: 2 }, { tetto: 'tegole', piani: 2 }]);
  fila(m, 26, 42, 15, 17, [4, 4, 4], [{ tetto: 'scandole' }, { tetto: 'tegole', camino: true }, { tetto: 'scandole' }]);
  // Bottega di Melchior Lotter, a ovest della piazza: porta aperta sulla piazza.
  edificio(m, 2, 9, 9, 15, { muri: 'graticcio', pavimento: 'legno', tetto: 'tegole', piani: 2, camino: true, colmo: 'y' });
  zona(m, 2, 9, 9, 15, 'lotter');
  togliMuro(m, 9, 12);
  m.varchi.push({ caselle: [[9, 12]], arco: 'y', uscite: { lotter: 'mercato-l', 'lipsia-mercato': 'lotter-l' } });
  m.pareti.push({ x: 9, y: 10, faccia: 'dx', disegno: 'insegna' });
  m.pareti.push({ x: 9, y: 14, faccia: 'dx', disegno: 'finestra' });
  // Chiesa di San Tommaso, con il portale sulla piazza.
  edificio(m, 1, 18, 9, 27, { muri: 'pietra', pavimento: 'pietra', tetto: 'ardesia', colmo: 'y' });
  m.pareti.push({ x: 9, y: 22, faccia: 'dx', disegno: 'portale', ogg: 'tommaso:portale' });
  m.pareti.push({ x: 9, y: 19, faccia: 'dx', disegno: 'vetrata' });
  m.pareti.push({ x: 9, y: 25, faccia: 'dx', disegno: 'vetrata' });
  // Castello della Pleissenburg: dentro, la sala della disputa.
  edificio(m, 20, 21, 32, 28, { muri: 'pietra', pavimento: 'pietra', tetto: 'ardesia', colmo: 'x' });
  zona(m, 20, 21, 32, 28, 'sala');
  m.porte.push({ x: 32, y: 24, faccia: 'dx', fuori: 'castello', dentro: 'sala', ogg: 'castello:portone-c', uscita: 'castello-da-sala', esci: [33, 24] });
  m.pareti.push({ x: 32, y: 22, faccia: 'dx', disegno: 'finestra' });
  m.pareti.push({ x: 32, y: 27, faccia: 'dx', disegno: 'finestra' });
  m.pareti.push({ x: 26, y: 28, faccia: 'sx', disegno: 'finestra' });
  prop(m, 'torre', 34, 19, { w: 2, d: 2 });
  // Oggetti della piazza e della strada.
  prop(m, 'pozzo', 21, 10);
  prop(m, 'bancarella-libri', 13, 14, { w: 2, ogg: 'lipsia-mercato:bancarella' });
  prop(m, 'bancarella', 16, 9, { d: 2 });
  prop(m, 'botte', 24, 8);
  prop(m, 'cesto', 18, 10);
  prop(m, 'albero', 39, 0);
  prop(m, 'albero', 30, 0);
  prop(m, 'carro-rotto', 35, 11, { w: 2, ogg: 'grimma:carro', se: disputa });
  prop(m, 'botte', 41, 11);
  // Bottega di Lotter.
  prop(m, 'torchio', 5, 10, { w: 2, d: 2, ogg: 'lotter:torchio-l' });
  prop(m, 'casse', 3, 10, { w: 2 });
  prop(m, 'risme', 8, 14);
  // La sala: le due cattedre, i notai, i banchi, il seggio del duca.
  prop(m, 'cattedra-martino', 22, 22, { ogg: 'sala:cattedra-m' });
  prop(m, 'cattedra-giorgio', 30, 22, { ogg: 'sala:cattedra-g' });
  prop(m, 'tavolo-notai', 25, 22, { w: 2, ogg: 'sala:tavolo-n' });
  prop(m, 'banchi', 23, 26, { w: 2 });
  prop(m, 'banchi', 28, 26, { w: 2 });
  prop(m, 'seggio', 26, 27, { ogg: 'sala:seggio' });
  prop(m, 'drappo', 21, 25);
  prop(m, 'drappo', 31, 25);
  m.luci.push({ x: 26.5, y: 22.5, r: 3, tremola: true });   // candele dei notai
  m.luci.push({ x: 27.5, y: 27.2, r: 2.4 });                 // finestra della sala
  m.luci.push({ x: 8.5, y: 12.5, r: 2.4 });                  // porta della bottega
  m.buio = { grimma: 0.1, 'lipsia-mercato': 0.1, tommaso: 0.12, castello: 0.12, sala: 0.38, lotter: 0.45 };
  return m;
})();

/* ======================= L'INCROCIO =======================
   Fuori dalle porte delle città: le strade si incrociano, un cartello indica le direzioni.
   Si arriva dopo la fine di un capitolo (js/viaggi.js). Ogni strada porta a una città:
   a nord Wittenberg, a est Jüterbog, a sud Lipsia, a ovest Erfurt (chiusa). */
const INCROCIO = (() => {
  const m = nuovaMappa(26, 26, 'campo');
  zona(m, 0, 0, 25, 25, 'incrocio');
  riempi(m, 10, 0, 15, 25, 'erba');
  riempi(m, 0, 10, 25, 15, 'erba');
  riempi(m, 11, 0, 14, 25, 'terra');
  riempi(m, 0, 11, 25, 14, 'terra');
  const lato = (caselle, uscita, vai) => m.varchi.push({ caselle, uscite: { incrocio: uscita }, vai });
  const da = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  lato(da(11, 14).map(x => [x, 0]), 'verso-wittenberg', { mappa: 'wittenberg', x: 26, y: 34 });
  lato(da(11, 14).map(y => [25, y]), 'verso-jueterbog', { mappa: 'campagna', x: 2, y: 9 });
  lato(da(11, 14).map(x => [x, 25]), 'verso-lipsia', { mappa: 'lipsia', x: 41, y: 13 });
  lato(da(11, 14).map(y => [0, y]), 'verso-ovest');
  prop(m, 'cartello-incrocio', 15, 10, { ogg: 'incrocio:cartello' });
  prop(m, 'albero', 4, 4);
  prop(m, 'albero', 20, 3);
  prop(m, 'albero-corvi', 21, 20);
  prop(m, 'albero', 3, 21);
  prop(m, 'fango', 12, 12, { piatto: true });
  m.buio = { incrocio: 0.12 };
  return m;
})();
/* Dove si arriva all'incrocio, secondo la città da cui si esce. */
const ARRIVI_INCROCIO = {
  wittenberg: { mappa: 'incrocio', x: 12, y: 2 },
  jueterbog: { mappa: 'incrocio', x: 23, y: 12 },
  lipsia: { mappa: 'incrocio', x: 13, y: 23 },
};

const MAPPE = { wittenberg: WITTENBERG, campagna: CAMPAGNA, turingia: TURINGIA, erfurt: ERFURT, lipsia: LIPSIA, incrocio: INCROCIO };

/* Dove arriva Lena quando la storia la porta in una stanza (cambiaStanza). */
const ARRIVI = {
  tipografia: { mappa: 'wittenberg', x: 29, y: 5 },
  mercato: { mappa: 'wittenberg', x: 29, y: 9 },
  cortile: { mappa: 'wittenberg', x: 9, y: 8 },
  cella: { mappa: 'wittenberg', x: 9, y: 5 },
  chiesa: { mappa: 'wittenberg', x: 20, y: 28 },
  reliquie: { mappa: 'wittenberg', x: 16, y: 29 },
  confine: { mappa: 'campagna', x: 2, y: 9 },
  jueterbog: { mappa: 'campagna', x: 27, y: 9 },
  // Prologo
  campi: { mappa: 'turingia', x: 4, y: 9 },
  erfurt: { mappa: 'erfurt', x: 15, y: 10 },
  // Capitolo 2
  grimma: { mappa: 'lipsia', x: 40, y: 13 },
  'lipsia-mercato': { mappa: 'lipsia', x: 18, y: 13 },
  lotter: { mappa: 'lipsia', x: 6, y: 13 },
  tommaso: { mappa: 'lipsia', x: 12, y: 24 },
  castello: { mappa: 'lipsia', x: 34, y: 24 },
  sala: { mappa: 'lipsia', x: 26, y: 25 },
  incrocio: { mappa: 'incrocio', x: 12, y: 2 },
};

/* Dove stanno i personaggi della storia. raggio = quante caselle girano intorno a casa.
   alto: altezza rispetto a Lena (GRAFICA.md, sezione 4). se: condizione in più. */
const PERSONE = {
  'tipografia:grunenberg': { mappa: 'wittenberg', x: 31, y: 5, raggio: 2 },
  'mercato:agnes': { mappa: 'wittenberg', x: 24, y: 15, raggio: 1,
    // Dopo la Chiesa del Castello, Frau Agnes è già partita per Jüterbog.
    se: () => !(flag('divieto') && !flag('ritorno')) },
  'cortile:portinaio': { mappa: 'wittenberg', x: 7, y: 9, raggio: 2 },
  'cella:lutero': { mappa: 'wittenberg', x: 10, y: 4, raggio: 1 },
  'reliquie:spalatino': { mappa: 'wittenberg', x: 14, y: 30, raggio: 2 },
  'confine:hans': { mappa: 'campagna', x: 8, y: 9, raggio: 1, se: () => !flag('passaggio') },
  // Tetzel sta al centro del palco, verso la ringhiera (sposta: solo il disegno; si parla dalla casella davanti).
  'jueterbog:tetzel': { mappa: 'campagna', x: 32, y: 5, z: 26, raggio: 0, alto: 1.15, sposta: [0.15, -0.6], se: predica },
  'jueterbog:agnes-j': { mappa: 'campagna', x: 37, y: 9, raggio: 1, argomenti: 'agnes', se: predica },
  'jueterbog:hans-j': { mappa: 'campagna', x: 43, y: 11, raggio: 1, argomenti: 'hans', se: predica },
  'jueterbog:cercatore': { mappa: 'campagna', x: 41, y: 6, raggio: 0, alto: 1.2 },
  // Prologo
  'erfurt:portinaio-e': { mappa: 'erfurt', x: 15, y: 8, raggio: 1 },
  // Capitolo 2 (Lipsia)
  'grimma:karlstadt': { mappa: 'lipsia', x: 36, y: 13, raggio: 0, se: disputa },
  'grimma:kaspar': { mappa: 'lipsia', x: 33, y: 12, raggio: 1, se: () => !flag('kaspar-1') },
  'lipsia-mercato:notaio': { mappa: 'lipsia', x: 18, y: 15, raggio: 1 },
  'lipsia-mercato:cercatore-l': { mappa: 'lipsia', x: 12, y: 16, raggio: 0 },
  'lotter:lutero-l': { mappa: 'lipsia', x: 4, y: 13, raggio: 1, se: disputa },
  'lotter:melantone': { mappa: 'lipsia', x: 7, y: 12, raggio: 1, se: disputa },
  'lotter:kaspar-b': { mappa: 'lipsia', x: 6, y: 14, raggio: 1 },
  'tommaso:mosellano': { mappa: 'lipsia', x: 12, y: 22, raggio: 1 },
  'sala:notaio-s': { mappa: 'lipsia', x: 26, y: 23, raggio: 0 },
  'sala:lutero-s': { mappa: 'lipsia', x: 23, y: 23, raggio: 0 },
  'sala:eck': { mappa: 'lipsia', x: 29, y: 23, raggio: 0, se: disputa },
  'sala:duca': { mappa: 'lipsia', x: 27, y: 27, raggio: 0, se: disputa },
  'sala:melantone-s': { mappa: 'lipsia', x: 22, y: 24, raggio: 0 },
};
