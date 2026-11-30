/* ==========================================================================
   VIAGGI TRA LE CITTÀ — solo nel «mondo» (mondo/index.html lo carica dopo capitolo2.js).
   Dopo la fine di un capitolo, fuori dalla porta della città c'è un incrocio con un cartello
   (mappa «incrocio» in mondo/mappa.js). Ogni strada porta a una città:
   - Wittenberg (nord) e Jüterbog (est): dopo il capitolo 1;
   - Lipsia (sud): dopo il capitolo 2;
   - Erfurt (ovest): chiusa (è il luogo del prologo, con Martin).
   Le città dei capitoli finiti si visitano «dopo i fatti»: chi era lì solo per l'evento
   è partito (mondo/mappa.js e mondo/abitanti.js: predica, disputa).
   ========================================================================== */

/* Il periodo della storia, preso dalla data di Wittenberg: «dicembre 1517», «luglio 1519»… */
const periodoStoria = () => dataWittenberg().replace(/^Wittenberg, /, '');
const dataVisita = (luogo) => `${luogo}, ${periodoStoria()}`;

/* Le città dell'incrocio. uscita = l'uscita della stanza «incrocio» (e del varco sulla mappa). */
const CITTA_INCROCIO = [
  { nome: 'Wittenberg', dove: 'a nord', uscita: 'verso-wittenberg', aperta: () => true },
  { nome: 'Jüterbog', dove: 'a est', uscita: 'verso-jueterbog', aperta: () => flag('finale') },
  { nome: 'Lipsia', dove: 'a sud', uscita: 'verso-lipsia', aperta: () => flag('finale2') },
  { nome: 'Erfurt', dove: 'a ovest', uscita: 'verso-ovest', aperta: () => false },
];
function vaiCitta(c) {
  const v = MAPPE.incrocio.varchi.find(q => q.uscite && q.uscite.incrocio === c.uscita);
  if (v && v.vai) teletrasporta(v.vai.mappa, v.vai.x, v.vai.y);
}

Object.assign(STANZE, {
  incrocio: {
    luogo: 'L\'incrocio',
    data: () => dataVisita('Sassonia'),
    ingresso() {
      if (!flag('vista-incrocio')) {
        setFlag('vista-incrocio');
        return 'Fuori dalla porta la strada si divide in quattro. Un cartello di legno indica le direzioni.';
      }
      return 'L\'incrocio. Il cartello indica le strade.';
    },
    personaggi: [],
    oggetti: [
      {
        id: 'cartello', nome: 'Il cartello',
        azione() {
          const frecce = CITTA_INCROCIO.map(c => `${c.nome} ${c.dove}`).join(', ');
          const scelte = CITTA_INCROCIO.filter(c => c.aperta()).map(c => ({
            testo: 'Vai a ' + c.nome, fai: (e) => { e.stopPropagation(); vaiCitta(c); },
          }));
          scelte.push({ testo: 'Resta qui', fai: (e) => { e.stopPropagation(); dialogo('Lena', 'Resto ancora un poco all\'incrocio.'); } });
          dialogo('Lena', `Il cartello ha quattro frecce: ${frecce}. Dove vado?`, scelte);
        },
      },
    ],
    uscite: [
      { id: 'verso-wittenberg' },
      { id: 'verso-jueterbog', aperta: () => flag('finale'), chiusa: ['Jüterbog è lontana, e il mio lavoro è a Wittenberg.'] },
      {
        id: 'verso-lipsia', aperta: () => flag('finale2'),
        get chiusa() {
          return flag('cap2')
            ? ['Lipsia. Ci andrò con i carri dell\'università, non da sola.']
            : ['La strada per Lipsia. È lunga, e là non ho niente da fare. Per ora.'];
        },
      },
      {
        id: 'verso-ovest', aperta: () => false,
        chiusa: ['La strada per Erfurt. Là il dottor Martin è entrato in convento, tanti anni fa. È troppo lontana.'],
      },
    ],
  },
});

/* ---------- Wittenberg: dopo il capitolo 1 la porta della città porta all'incrocio ---------- */
(() => {
  const u = STANZE.chiesa.uscite.find(q => q.id === 'strada');
  const prima = u.aperta;
  u.aperta = () => flag('finale') || prima();
})();

/* ---------- Jüterbog e il confine, dopo il capitolo 1 ---------- */
(() => {
  const j = STANZE.jueterbog, c = STANZE.confine;
  const dataJ = j.data, dataC = c.data, ingressoJ = j.ingresso;
  j.data = () => flag('finale') ? dataVisita('Jüterbog') : dataJ;
  c.data = () => flag('finale') ? dataVisita('Strada per Jüterbog') : dataC;
  j.ingresso = function () {
    if (!flag('finale')) return ingressoJ.call(this);
    if (!flag('jueterbog-dopo')) {
      setFlag('jueterbog-dopo');
      return 'La piazza di Jüterbog. Il palco e la croce non ci sono più: frate Tetzel è partito da tempo. Restano le case e il silenzio.';
    }
    return 'La piazza di Jüterbog.';
  };
})();

/* ---------- Lipsia, dopo il capitolo 2: la disputa è finita ---------- */
(() => {
  const dataCap2 = dataLipsia;
  dataLipsia = () => flag('finale2') ? dataVisita('Lipsia') : dataCap2();   // eslint-disable-line no-global-assign

  const g = STANZE.grimma;
  g.uscite.find(q => q.id === 'porta-grimma').aperta = () => flag('finale2');
  const ingressoG = g.ingresso;
  g.ingresso = function () {
    if (!flag('finale2')) return ingressoG.call(this);
    if (!flag('lipsia-dopo')) {
      setFlag('lipsia-dopo');
      return 'Lipsia, di nuovo. La disputa è finita da tempo. Il carro rotto non c\'è più, e la gente pensa ai suoi affari.';
    }
    return 'La Grimmaische Straße.';
  };

  const portone = STANZE.castello.oggetti.find(o => o.id === 'portone-c');
  const azioneP = portone.azione;
  portone.azione = function () {
    if (flag('finale2')) { dialogo('Lena', 'Il castello del duca Giorgio. La disputa è finita: la guardia non fa entrare nessuno.'); return; }
    azioneP.call(this);
  };

  const notaio = STANZE['lipsia-mercato'].personaggi.find(p => p.id === 'notaio');
  const parlaN = notaio.parla;
  notaio.parla = function () {
    if (!flag('finale2')) { parlaN.call(this); return; }
    dialogo('Il notaio', variante('notaio-dopo', [
      'La ragazza di Wittenberg! Il verbale della disputa è partito per i giudici, a Erfurt e a Parigi.',
      'Ora scrivo contratti e testamenti. Meno parole, e nessuno che grida.',
    ]));
  };

  const kaspar = STANZE.lotter.personaggi.find(p => p.id === 'kaspar-b');
  const parlaK = kaspar.parla;
  kaspar.parla = function () {
    if (!flag('finale2')) { parlaK.call(this); return; }
    dialogo('Kaspar', variante('kaspar-dopo', [
      'Lena di Wittenberg! Sei tornata davvero.',
      'Il padrone stampa ancora il tuo dottor Martin. E anche chi gli risponde. Si vende tutto.',
      'Al mercato ancora litigano su chi ha vinto la disputa. Io dico: ha vinto chi stampa.',
    ]));
  };
})();
