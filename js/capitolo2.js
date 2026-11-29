/* ==========================================================================
   CAPITOLO 2 — «Il duello delle parole» (Lipsia, giugno–luglio 1519)
   Solo nel «mondo» (mondo/index.html lo carica dopo stanze.js).
   Progetto e fonti: PROGETTO.md, sezione 10. I testi seguono DIALOGHI.md.
   Fatti non confermati (punto 10.9) NON entrano: niente parole del duca Giorgio su Hus,
   niente fiori in mano a Lutero.
   ========================================================================== */

Object.assign(GLOSSARIO, {
  notaio: 'Un uomo di legge che scrive documenti ufficiali. Quello che scrive un notaio vale come prova.',
  verbale: 'Il testo scritto di quello che si dice in una riunione o in una disputa, parola per parola.',
  concilio: 'Una grande riunione dei vescovi di tutta la Chiesa. Decide su che cosa si deve credere.',
  primato: 'Il primo posto. Il primato del papa: l\'idea che il vescovo di Roma comandi su tutta la Chiesa.',
  eretico: 'Chi, secondo la Chiesa, crede e insegna cose contrarie alla fede. Nel Cinquecento l\'eresia era un crimine.',
  bolla: 'Un documento ufficiale del papa. Si chiama così per il sigillo di piombo rotondo, la «bulla».',
});

/* ---------- Documenti del capitolo 2 ---------- */
const TESI13 = `<div class="foglio">
  <p class="titolo-foglio">La tesi 13 del dottor Martin (1519)</p>
  <p>Che la Chiesa di Roma sia sopra tutte le altre lo provano soltanto i decreti dei papi degli ultimi quattrocento anni.</p>
  <p>Contro ci sono la storia di millecento anni, il testo della Sacra Scrittura e il decreto del Concilio di Nicea (anno 325).</p>
  <p class="titolo-foglio">La tesi del dottor Eck</p>
  <p>La Chiesa di Roma era sopra tutte le altre già prima di papa Silvestro (anno 314).</p>
  <p class="nota-foglio">Riassunto in italiano semplice. Gli originali sono in latino. Fonti: PROGETTO.md, sezione 10.9.</p>
</div>`;
const LETTERA_MOSELLANO = `<div class="foglio">
  <p class="titolo-foglio">Pietro Mosellano a Julius Pflug</p>
  <p>Mosellano, professore di greco a Lipsia, racconta la disputa a un amico, Julius Pflug.</p>
  <p>Descrive anche i dottori. Lutero è di statura media, magro per le preoccupazioni e per lo studio.</p>
  <p class="nota-foglio">Riassunto di una piccola parte della lettera, scritta nel dicembre 1519. È una delle prime descrizioni di Lutero come persona.</p>
</div>`;
const VERBALE = `<div class="foglio">
  <p class="titolo-foglio">Verbale della disputa — 4 luglio 1519 e giorni seguenti</p>
  <p><strong>Eck:</strong> il primato del papa viene da Dio.</p>
  <p><strong>Lutero:</strong> la «pietra» del Vangelo di Matteo (16,18) è la fede in Cristo. La Chiesa greca, per più di mille anni, non è stata sotto Roma.</p>
  <p><strong>Lutero:</strong> i decreti dei papi degli ultimi quattrocento anni non provano il primato di Roma.</p>
  <p><strong>Eck:</strong> queste sono le idee di Jan Hus, condannato al Concilio di Costanza.</p>
  <p><strong>Lutero:</strong> tra le idee di Hus condannate a Costanza, alcune sono cristiane ed evangeliche.</p>
  <p><strong>Lutero:</strong> anche un concilio può sbagliare.</p>
  <p class="nota-foglio">Pagina ricostruita e semplificata per il gioco. Il verbale vero dei notai è in latino ed è molto più lungo.</p>
</div>`;
const CONDANNA_HUS = `<div class="foglio">
  <p class="titolo-foglio">Concilio di Costanza, 1415</p>
  <p>Il concilio condanna come eretiche molte idee di Jan Hus, sacerdote e professore a Praga.</p>
  <p>Hus non ritratta. Il 6 luglio 1415 muore sul rogo, a Costanza.</p>
  <p class="nota-foglio">Riassunto. Dopo la sua morte, in Boemia scoppiano le guerre degli Hussiti (1419–1434).</p>
</div>`;
const DUE_RACCONTI = `<div class="foglio">
  <p class="titolo-foglio">Da Wittenberg</p>
  <p>Il dottor Martin ha difeso la Scrittura e la storia della Chiesa. Eck ha una grande memoria, ma non ha portato prove buone.</p>
  <p class="titolo-foglio">Da Lipsia</p>
  <p>Il dottor Eck ha vinto. Ha dimostrato davanti a tutti che Lutero difende le idee dell'eretico Hus.</p>
  <p class="nota-foglio">Due fogli ricostruiti per il gioco. Si basano sulla lettera di Melantone a Ecolampadio (21 luglio 1519) e sulla risposta di Eck. Melantone poi risponde a Eck con la «Defensio contra Johannem Eckium» (1519).</p>
</div>`;

/* Fonti e linea del tempo: taccuino.js le aggiunge alle sue. */
const FONTI_CAP2 = [
  { id: 'tesi13', titolo: 'La tesi 13 e la tesi di Eck', tipo: 'Fonte primaria, riassunta',
    chi: 'Martin Lutero e Johann Eck', quando: 'Inizio 1519', perChi: 'Professori e studenti; chi andava alla disputa',
    perche: 'Dire su che cosa si disputa: il primato di Roma', html: () => TESI13 },
  { id: 'mosellano', titolo: 'La lettera di Mosellano', tipo: 'Fonte primaria, riassunta',
    chi: 'Pietro Mosellano, professore a Lipsia', quando: 'Dicembre 1519', perChi: 'L\'amico Julius Pflug',
    perche: 'Raccontare la disputa e i dottori', html: () => LETTERA_MOSELLANO },
  { id: 'hus', titolo: 'La condanna di Jan Hus', tipo: 'Fonte primaria, riassunta',
    chi: 'Il Concilio di Costanza', quando: '1415', perChi: 'Tutta la Chiesa',
    perche: 'Condannare le idee di Hus come eretiche', html: () => CONDANNA_HUS },
  { id: 'verbale', titolo: 'Il verbale della disputa', tipo: 'Fonte primaria (pagina ricostruita)',
    chi: 'I notai della disputa', quando: 'Luglio 1519', perChi: 'I giudici: le università di Erfurt e di Parigi',
    perche: 'Scrivere parola per parola quello che si è detto', html: () => VERBALE },
  { id: 'racconti', titolo: 'Due racconti della disputa', tipo: 'Fonti primarie di parte (ricostruite)',
    chi: 'Gli amici di Lutero e gli amici di Eck', quando: 'Luglio 1519', perChi: 'Chi non era a Lipsia',
    perche: 'Convincere che la propria parte ha vinto', html: () => DUE_RACCONTI },
];
const LINEA_CAP2 = [
  [1415.5, '6 luglio 1415', 'Jan Hus muore sul rogo a Costanza.', () => flag('disputa')],
  [1518.8, '12–14 ottobre 1518', 'Ad Augusta Lutero incontra il cardinale Caetano e non ritratta.', () => flag('cap2')],
  [1519.48, '27 giugno 1519', 'A Lipsia comincia la disputa: prima Eck contro Karlstadt.', () => flag('apertura')],
  [1519.51, '4 luglio 1519', 'Eck contro Lutero: il primato del papa e Jan Hus.', () => flag('disputa')],
  [1519.55, '21 luglio 1519', 'Melantone racconta la disputa in una lettera a Ecolampadio.', () => flag('finale2')],
  [1520.45, 'Giugno 1520', 'Il papa Leone X firma la bolla «Exsurge Domine» contro Lutero.', () => flag('finale2')],
];

function dataLipsia() {
  if (flag('verbale')) return 'Lipsia, metà luglio 1519';
  if (flag('karlstadt')) return 'Lipsia, 4 luglio 1519';
  if (flag('apertura')) return 'Lipsia, 27 giugno 1519';
  return 'Lipsia, 24 giugno 1519';
}
const fine = (testo) => dialogo('', testo);

/* ======================= STANZE DI LIPSIA ======================= */
Object.assign(STANZE, {
  grimma: {
    luogo: 'Lipsia, Grimmaische Straße',
    data: () => dataLipsia(),
    ingresso() {
      if (!flag('vista-grimma')) {
        setFlag('vista-grimma');
        return 'La porta di Grimma. I carri entrano in città. Crac: una ruota del carro del dottor Karlstadt si stacca, e lui cade nel fango. La gente ride.';
      }
      return 'La Grimmaische Straße. Porta dal mercato alla porta di Grimma.';
    },
    personaggi: [
      {
        id: 'karlstadt', nome: 'Il dottor Karlstadt', img: 'img/chars/karlstadt.webp', verso: -1, alto: 1.02,
        parla() {
          dialogo('Il dottor Karlstadt', variante('karlstadt-g', [
            'Le mie povere ossa. E i miei libri, nel fango!',
            'Senza i miei libri come disputo? Eck parla a memoria. Io no.',
          ]));
        },
      },
      {
        id: 'kaspar', nome: 'Kaspar', img: 'img/chars/kaspar.webp', verso: -1, alto: 1.05,
        parla() { kasparArrivo(); },
      },
    ],
    oggetti: [
      {
        id: 'carro', nome: 'Il carro rotto',
        testo: [
          'La ruota è nel fango. Dal carro sono caduti i libri del dottor Karlstadt e una borsa da viaggio.',
          'Un carro di libri. I dottori viaggiano con la loro biblioteca.',
        ],
      },
    ],
    uscite: [
      { id: 'porta-grimma', aperta: () => false,
        chiusa: ['Torno a Wittenberg con i carri, quando la disputa è finita.', 'Prima la disputa. Poi a casa.'] },
    ],
  },

  'lipsia-mercato': {
    luogo: 'Lipsia, piazza del mercato',
    data: () => dataLipsia(),
    ingresso() {
      if (!flag('vista-lipsia-mercato')) {
        setFlag('vista-lipsia-mercato');
        return 'La piazza del mercato di Lipsia. È più grande di quella di Wittenberg. Il municipio ha le finestre gotiche.';
      }
      if (flag('disputa') && !flag('verbale')) return 'Al mercato tutti parlano della disputa. Ognuno racconta una cosa diversa.';
      return 'Il mercato di Lipsia.';
    },
    personaggi: [
      {
        id: 'notaio', nome: 'Il notaio', img: 'img/chars/notaio.webp', verso: -1, alto: 1.08,
        se: () => !flag('apertura') || flag('disputa'),
        parla() { notaioMercato(); },
      },
      {
        id: 'cercatore-l', nome: 'L\'uomo con il mantello scuro', img: 'img/chars/cercatore.webp', verso: 1, alto: 1.2,
        se: () => flag('notaio-aiuto') && !flag('cercatore-l'),
        parla() {
          setFlag('cercatore-l');
          conversa([
            ['Lena', '<em>Quell\'uomo con il mantello scuro… L\'ho già visto. A Jüterbog.</em>'],
            ['Lena', 'Compra tutti i fogli del dottor Martin dal venditore. Tutti. Poi se ne va, senza una parola.'],
          ]);
        },
      },
    ],
    oggetti: [
      {
        id: 'bancarella', nome: 'La bancarella dei libri',
        testo: [
          'Fogli e libretti di Lipsia. Ci sono anche le tesi del dottor Martin, stampate qui.',
          'Un libretto costa meno di un pane? No. Ma meno di un libro scritto a mano, molto meno.',
        ],
      },
    ],
    uscite: [],
  },

  lotter: {
    luogo: 'Lipsia, bottega di Melchior Lotter',
    data: () => dataLipsia(),
    ingresso() {
      if (!flag('vista-lotter')) {
        setFlag('vista-lotter');
        return 'La bottega del tipografo Melchior Lotter, nella Hainstraße. Il torchio è più grande del nostro. Qui alloggia il dottor Martin.';
      }
      return 'La bottega di Lotter. Odora di inchiostro, come a casa.';
    },
    personaggi: [
      {
        id: 'lutero-l', nome: 'Il dottor Martin', img: 'img/chars/lutero.webp', verso: 1, alto: 1.17,
        se: () => !flag('apertura') || flag('disputa'),
        parla() { luteroLipsia(); },
      },
      {
        id: 'melantone', nome: 'Filippo Melantone', img: 'img/chars/melantone.webp', verso: -1, alto: 1.02,
        se: () => !flag('apertura') || flag('disputa'),
        parla() {
          dialogo('Filippo Melantone', variante('melantone', [
            'Sono Filippo Melantone. Insegno greco a Wittenberg.',
            'Il Nuovo Testamento è scritto in greco. Per questo il dottor Martin mi chiede sempre aiuto.',
            'Scrivo tutto quello che vedo. Poi lo racconterò ai nostri amici.',
          ]));
        },
      },
      {
        id: 'kaspar-b', nome: 'Kaspar', img: 'img/chars/kaspar.webp', verso: -1, alto: 1.05,
        se: () => flag('kaspar-1'),
        parla() { kasparBottega(); },
      },
    ],
    oggetti: [
      {
        id: 'torchio-l', nome: 'Il torchio di Lotter',
        testo: [
          'Il torchio di Lotter. Il mio padrone direbbe: troppo grande, troppo caro. Ma lo guarderebbe a lungo.',
          'Sul piano c\'è una pagina in latino, ancora umida.',
        ],
      },
    ],
    uscite: [],
  },

  tommaso: {
    luogo: 'Lipsia, chiesa di San Tommaso',
    data: () => dataLipsia(),
    ingresso() {
      if (!flag('vista-tommaso')) {
        setFlag('vista-tommaso');
        return 'La chiesa di San Tommaso. Qui comincia la disputa, con una messa.';
      }
      return 'La piazza davanti a San Tommaso.';
    },
    personaggi: [
      {
        id: 'mosellano', nome: 'Pietro Mosellano', img: 'img/chars/mosellano.webp', verso: 1, alto: 1.1,
        se: () => !flag('apertura'),
        parla() {
          dialogo('Pietro Mosellano', variante('mosellano', [
            'Sono Pietro Mosellano, professore di greco. Il duca mi ha chiesto il discorso di apertura. In latino, naturalmente.',
            'Parlerò di come si disputa sulla fede: con calma, senza insulti. Speriamo che mi ascoltino.',
          ]));
        },
      },
    ],
    oggetti: [
      {
        id: 'portale', nome: 'Il portale di San Tommaso',
        azione() {
          if (!flag('notaio-aiuto')) {
            dialogo('Lena', 'La chiesa di San Tommaso. Il 27 giugno qui comincia tutto. Ma senza un permesso non entrerò nella sala della disputa.');
            return;
          }
          if (!flag('apertura')) { scenaApertura(); return; }
          dialogo('Lena', 'La chiesa di San Tommaso. La disputa ora è al castello.');
        },
      },
    ],
    uscite: [],
  },

  castello: {
    luogo: 'Lipsia, castello della Pleissenburg',
    data: () => dataLipsia(),
    ingresso() {
      return flag('apertura') ? 'Il cortile del castello della Pleissenburg.' : 'Il castello della Pleissenburg, del duca Giorgio. Le guardie sono alla porta.';
    },
    personaggi: [],
    oggetti: [
      {
        id: 'portone-c', nome: 'La porta del castello',
        azione() {
          if (!flag('apertura')) {
            dialogo('Lena', 'Una guardia mi ferma: «Nessuno entra prima dell\'apertura, ragazzina.»');
            return;
          }
          dialogo('Lena', 'Mostro il permesso del notaio. La guardia mi lascia passare.');
          setTimeout(() => cambiaStanza('sala'), 1200);
        },
      },
    ],
    uscite: [],
  },

  sala: {
    luogo: 'Pleissenburg, la sala della disputa',
    data: () => dataLipsia(),
    ingresso() {
      if (!flag('vista-sala')) { setFlag('vista-sala'); return ''; }   // all'apertura parla Mosellano
      return 'La sala della disputa. Due cattedre, una di fronte all\'altra.';
    },
    personaggi: [
      {
        id: 'notaio-s', nome: 'Il notaio', img: 'img/chars/notaio.webp', verso: 1, alto: 1.08,
        se: () => !flag('disputa'),
        parla() {
          if (!flag('karlstadt')) { scenaKarlstadt(); return; }
          dialogo('Il notaio', variante('notaio-s', [
            'Scrivo, scrivo. La mano mi fa male.',
            'Porta l\'inchiostro, ragazza. E non perdere una parola.',
          ]));
        },
      },
      {
        id: 'lutero-s', nome: 'Il dottor Martin', img: 'img/chars/lutero.webp', verso: 1, alto: 1.17,
        se: () => !flag('disputa'),
        parla() {
          if (!flag('karlstadt')) { dialogo('Il dottor Martin', 'Prima disputa Karlstadt. Il mio turno arriva dopo. Ascolta e scrivi.'); return; }
          disputaLipsia();
        },
      },
      {
        id: 'eck', nome: 'Johann Eck', img: 'img/chars/eck.webp', verso: -1, alto: 1.18,
        parla() {
          if (flag('disputa')) { dialogo('Johann Eck', 'Avete sentito tutti? Ha difeso Hus. Ho vinto, ragazza.'); return; }
          dialogo('Johann Eck', variante('eck', [
            'Il dottor Martin è un uomo dotto. Ma ha torto, e lo dimostrerò davanti a tutti.',
            'Da secoli la Chiesa insegna che il papa è il suo capo, per volere di Dio.',
          ]));
        },
      },
      {
        id: 'duca', nome: 'Il duca Giorgio', img: 'img/chars/duca-giorgio.webp', verso: -1, alto: 1.12,
        parla() {
          if (flag('disputa')) { dialogo('Lena', 'Il duca Giorgio non mi guarda nemmeno. Da quando il dottor Martin ha parlato di Hus, ha il viso scuro.'); return; }
          dialogo('Il duca Giorgio', 'Silenzio. Nel mio castello si disputa con ordine.');
        },
      },
      {
        id: 'melantone-s', nome: 'Filippo Melantone', img: 'img/chars/melantone.webp', verso: 1, alto: 1.02,
        se: () => !flag('disputa'),
        parla() { dialogo('Filippo Melantone', 'Siediti vicino a me, se vuoi. Da qui si sente tutto.'); },
      },
    ],
    oggetti: [
      { id: 'cattedra-m', nome: 'La cattedra di Lutero',
        testo: ['La cattedra del dottor Martin, coperta da un drappo. Sopra c\'è un\'immagine di san Martino a cavallo.'] },
      { id: 'cattedra-g', nome: 'La cattedra di Eck',
        testo: ['La cattedra del dottor Eck. Sopra c\'è san Giorgio che uccide il drago. Giorgio, come il duca.'] },
      { id: 'tavolo-n', nome: 'Il tavolo dei notai',
        testo: ['Il tavolo dei notai: fogli, inchiostro, penne d\'oca. Qui si scrive il ' + gl('verbale') + ' della disputa.'] },
      { id: 'seggio', nome: 'Il seggio del duca',
        testo: ['Il seggio del duca Giorgio, con lo stemma. Da qui il duca vede tutta la sala.'] },
    ],
    uscite: [{ id: 'castello-da-sala' }],
  },
});

/* ======================= WITTENBERG, PRIMAVERA 1519 ======================= */
/* Dopo il finale del capitolo 1: Augusta, poi la sfida di Eck. */
function iniziaCapitolo2() {
  setFlag('cap2');
  $('scelte').innerHTML = '';
  conversa([
    ['Taccuino dello storico', 'Ottobre 1518, Augusta. Lutero incontra il cardinale Caetano, mandato dal papa. Il cardinale gli chiede di ritrattare. Lutero dice di no.'],
    ['Taccuino dello storico', 'Nella notte del 20 ottobre Lutero lascia Augusta di nascosto. Il principe Federico non lo consegna a Roma.'],
    ['Taccuino dello storico', 'Johann Eck, professore a Ingolstadt, sfida Karlstadt, collega di Lutero, a una ' + gl('disputa') + ' pubblica a Lipsia. Ma il suo bersaglio vero è Lutero.'],
  ], () => dialogo('', '<em>Capitolo 2: «Il duello delle parole». Wittenberg, primavera 1519.</em>', [
    { testo: 'Continua', fai: (e) => { e.stopPropagation(); $('scelte').innerHTML = ''; cambiaStanza('tipografia'); } },
  ]));
}
function ingressoTipografiaCap2() {
  if (flag('ritorno-lipsia') && !flag('vista-tip-luglio')) {
    setFlag('vista-tip-luglio');
    return 'Luglio 1519. Di nuovo in bottega, con le pagine di Lipsia nella borsa.';
  }
  if (!flag('vista-tip-1519')) {
    setFlag('vista-tip-1519');
    return 'Primavera 1519. Ho quindici anni, e ora so comporre una pagina da sola. Sul tavolo del Mastro ci sono due fogli freschi di stampa.';
  }
  return 'La bottega di Mastro Grunenberg.';
}
function grunenbergCap2() {
  if (!flag('tesi13-compito')) {
    conversa([
      ['Mastro Grunenberg', 'Lena, vieni qui. Il dottor Eck di Ingolstadt ha stampato le sue tesi per la disputa. E il dottor Martin gli risponde con le sue.'],
      ['Mastro Grunenberg', 'Eck ha sfidato Karlstadt. Ma tutti sanno che vuole il dottor Martin.'],
      ['Mastro Grunenberg', 'Componi la tesi 13, quella sul potere del papa. È quella che farà rumore.'],
      ['Taccuino dello storico', 'La tesi 13 dice: il ' + gl('primato') + ' di Roma lo provano solo i decreti dei papi degli ultimi 400 anni. Contro ci sono 1100 anni di storia, la Scrittura e il Concilio di Nicea.'],
    ], () => { setFlag('tesi13-compito'); dialogo('Lena', 'La tesi 13. Alla cassa dei caratteri.'); });
    return;
  }
  if (!flag('tesi13')) { dialogo('Mastro Grunenberg', 'La tesi 13, alla cassa. Le lettere sono sempre allo specchio, non dimenticarlo.'); return; }
  if (!flag('viaggio')) {
    conversa([
      ['Mastro Grunenberg', 'A giugno i carri dell\'università partono per Lipsia. Il dottor Martin, Karlstadt, Melantone. E tu vai con loro.'],
      ['Lena', 'Io? A Lipsia?'],
      ['Mastro Grunenberg', 'Ascolta tutto e porta le parole esatte. Chi stampa per primo, racconta per primo.'],
    ], () => dialogo('Mastro Grunenberg', 'I carri partono. Sei pronta?', [
      { testo: 'Parti per Lipsia', fai: (e) => { e.stopPropagation(); scenaViaggio(); } },
    ]));
    return;
  }
  if (flag('ritorno-lipsia') && !flag('finale2')) { garaDiStampa(); return; }
  if (flag('finale2')) {
    dialogo('Mastro Grunenberg', variante('gr-fine2', [
      'Due fogli, due vittorie. Chi ha ragione? Lo decide chi legge.',
      'Torna al lavoro, Lena. La carta non si stampa da sola.',
    ]));
    return;
  }
  dialogo('Mastro Grunenberg', 'Sei ancora qui? I carri per Lipsia sono partiti!');
}
function minigiocoTesi13() {
  componiRiga({
    titolo: 'Comporre la tesi 13',
    testo: 'il potere del papa',
    cassa: ['i', 'l', 'p', 'q', 'o', 't', 'e', 'r', 'd', 'b', 'a', 'n'],
    poi: () => {
      setFlag('tesi13');
      fonte('tesi13');
      conversa([
        ['Mastro Grunenberg', 'Diritta e pulita. Ormai componi meglio di certi garzoni che ho avuto.'],
        ['Lena', 'Il potere del papa viene da Dio o dagli uomini? È questo che si discute a Lipsia?'],
        ['Mastro Grunenberg', 'È questo. E chi sbaglia la risposta, in questi tempi, rischia molto.'],
      ], () => dialogo('Lena', 'Ora parlo di nuovo con il Mastro.'));
    },
  });
}
function luteroCap2() {
  if (flag('ritorno-lipsia')) {
    dialogo('Il dottor Martin', variante('lutero-c2-fine', [
      'Hai fatto un buon lavoro a Lipsia, Lena. Ora Grunenberg ha bisogno di te.',
      'Eck è andato verso Roma, dicono. Ci sarà altro da stampare, presto.',
    ]));
    return;
  }
  dialogo('Il dottor Martin', variante('lutero-c2', [
    'Lipsia. Eck vuole me, non Karlstadt. Ci sarò.',
    'Studio la storia della Chiesa antica. Mi servono prove, non voci. Come sempre.',
  ]));
}
function scenaViaggio() {
  $('scelte').innerHTML = '';
  conversa([
    ['', '<em>24 giugno 1519. La strada per Lipsia.</em>'],
    ['Lena', 'Davanti va il carro del dottor Karlstadt, carico di libri. Dietro, il dottor Martin e il giovane maestro Melantone.'],
    ['Lena', 'A piedi ci sono circa duecento studenti, con spiedi e alabarde. Davanti a tutti cammina il loro rettore, il giovane duca Barnim di Pomerania.'],
    ['Lena', 'Perché le armi?'],
    ['Uno studente', 'A Lipsia non ci vogliono bene. Meglio essere pronti.'],
    ['Taccuino dello storico', 'Lipsia è nella Sassonia del duca Giorgio, cugino del principe Federico. Dal 1485 la Sassonia è divisa in due. L\'università di Lipsia è rivale di quella di Wittenberg.'],
  ], () => { setFlag('viaggio'); cambiaStanza('grimma'); });
}

/* ======================= LIPSIA ======================= */
function kasparArrivo() {
  if (flag('kaspar-1')) { dialogo('Kaspar', 'Ci vediamo in bottega, da Lotter.'); return; }
  conversa([
    ['Kaspar', 'Ehi, quella di Wittenberg! Hai visto il vostro dottore nel fango? È un brutto segno per voi.'],
    ['Lena', 'È caduta una ruota. Può succedere a tutti.'],
    ['Kaspar', 'A Lipsia le ruote non cadono. Il dottor Eck vi farà a pezzi. A parole, si capisce.'],
    ['Kaspar', 'Io sono Kaspar, apprendista del tipografo Melchior Lotter. E tu?'],
    ['Lena', 'Lena. Apprendista di Mastro Grunenberg, a Wittenberg.'],
    ['Kaspar', 'Una tipografa! Allora dormi da noi. Il tuo dottor Martin alloggia dal mio padrone, nella Hainstraße. Il mio padrone stampa anche lui. Dice che si vende bene.'],
    ['Taccuino dello storico', 'Durante la disputa Lutero alloggia dal tipografo Melchior Lotter, nella Hainstraße. Negli anni dopo Lotter stamperà più di 160 scritti di Lutero.'],
  ], () => {
    setFlag('kaspar-1');
    dialogo('Lena', 'Per entrare nella sala della disputa serve un permesso. Forse al mercato trovo qualcuno che mi aiuta.');
  });
}
function notaioMercato() {
  if (!flag('notaio-aiuto')) {
    conversa([
      ['Il notaio', 'Attenta! Ecco, sono caduti tutti. Tutta la carta per il ' + gl('verbale') + ', nella polvere.'],
    ], () => dialogo('Il notaio', 'Non stare lì a guardare, ragazza.', [
      { testo: 'Aiuta il notaio a raccogliere i fogli', fai: (e) => {
        e.stopPropagation();
        conversa([
          ['Il notaio', 'Grazie. Noi ' + gl('notaio', 'notai') + ' scriviamo tutto quello che dicono i dottori, parola per parola.'],
          ['Lena', 'Io devo ascoltare la disputa per la mia bottega. Ma non ho il permesso.'],
          ['Il notaio', 'Sai leggere? Sai scrivere svelta? Allora mi servi: porterai carta e inchiostro al tavolo dei notai. Così entri.'],
          ['Taccuino dello storico', 'I notai scrivevano il verbale della disputa. I testi poi furono mandati ai giudici.'],
        ], () => {
          setFlag('notaio-aiuto');
          prendi('permesso', 'il permesso del notaio');
          dialogo('Lena', 'Il 27 giugno c\'è la messa di apertura nella chiesa di San Tommaso. La chiesa è in fondo alla piazza, a sinistra.');
        });
      } },
    ]));
    return;
  }
  if (!flag('apertura')) { dialogo('Il notaio', 'Ci vediamo a San Tommaso, per la messa. Poi tutti al castello.'); return; }
  if (!flag('verbale')) {
    conversa([
      ['Il notaio', 'Eccoti. Hai sentito che cosa dice la gente al mercato?'],
      ['Il notaio', 'Ecco una pagina del verbale. Leggila, poi dimmi: quello che dicono è vero?'],
    ], () => leggi('Il verbale della disputa', VERBALE, () => { fonte('verbale'); provaVerbale(); }));
    return;
  }
  dialogo('Il notaio', variante('notaio-fine', [
    'Il verbale va ai giudici. Le parole scritte restano.',
    'Ognuno racconta la disputa come gli conviene. Per questo serve il verbale.',
  ]));
}
function kasparBottega() {
  if (!flag('verbale')) {
    dialogo('Kaspar', variante('kaspar-b', [
      'Il mio padrone stampa di tutto, anche il tuo dottor Martin. Dice che si vende bene.',
      'Tu entri nella sala? Fortunata. Gli apprendisti restano in bottega.',
    ]));
    return;
  }
  if (flag('saluto')) { dialogo('Kaspar', 'Buon viaggio, Lena di Wittenberg.'); return; }
  conversa([
    ['Kaspar', 'Allora, chi ha vinto?'],
    ['Lena', 'Nessuno. I giudici sono le università di Erfurt e di Parigi. E il verdetto non c\'è.'],
    ['Kaspar', 'Al mercato dicono che ha vinto Eck.'],
    ['Lena', 'E a Wittenberg diranno che ha vinto il dottor Martin.'],
    ['Kaspar', 'All\'inizio ridevo del vostro dottore nel fango. Poi in bottega ho letto le sue tesi. Non è uno stupido.'],
    ['Lena', 'Neanche Eck. Ha una memoria che non ho mai visto.'],
    ['Kaspar', 'Allora siamo pari. Se torni a Lipsia, cercami da Lotter.'],
    ['Taccuino dello storico', 'Il 14 luglio si decide: per Eck e Lutero giudicheranno le università di Erfurt e di Parigi. Erfurt non darà mai un verdetto. Il giudizio di Parigi arriverà molto tardi.'],
  ], () => {
    setFlag('saluto');
    dialogo('Lena', 'Ora torno a Wittenberg con il dottor Martin. È qui, in bottega.');
  });
}
function luteroLipsia() {
  if (!flag('apertura')) {
    dialogo('Il dottor Martin', variante('lutero-l', [
      'Eck è un avversario forte. Ha una memoria straordinaria. Io porto la Scrittura e la storia.',
      'Hai trovato un modo per entrare nella sala? Bene. Scrivi tutto.',
    ]));
    return;
  }
  if (!flag('saluto')) {
    dialogo('Il dottor Martin', 'Eck dice di aver vinto. Lasciamolo dire. Le parole restano scritte.');
    return;
  }
  conversa([
    ['Il dottor Martin', 'Si torna a casa, Lena. Hai scritto tutto?'],
    ['Lena', 'Tutto. E ho confrontato le voci con il verbale del notaio.'],
    ['Il dottor Martin', 'Brava. Grunenberg ti aspetta.'],
  ], () => dialogo('Il dottor Martin', 'I carri sono pronti.', [
    { testo: 'Torna a Wittenberg', fai: (e) => { e.stopPropagation(); setFlag('ritorno-lipsia'); $('scelte').innerHTML = ''; cambiaStanza('tipografia'); } },
  ]));
}
/* Messa in San Tommaso, processione, discorso di Mosellano nella sala del castello. */
function scenaApertura() {
  conversa([
    ['', '<em>27 giugno 1519. La chiesa di San Tommaso.</em>'],
    ['Lena', 'Prima la messa, con la musica. Poi una processione fino al castello della Pleissenburg: i professori, gli studenti, il duca Giorgio.'],
  ], () => {
    setFlag('apertura');
    setFlag('vista-sala');
    const a = ARRIVI.sala;
    teletrasporta(a.mappa, a.x, a.y, () => conversa([
      ['Lena', 'La sala di corte del castello. Due cattedre, una di fronte all\'altra, coperte di drappi. Il duca Giorgio è seduto in prima fila.'],
      ['Pietro Mosellano', 'Illustrissimo principe, dottissimi maestri… Disputate con calma. Cercate la verità, non la vittoria.'],
      ['Lena', 'Mosellano parla in latino, con la voce debole. In fondo alla sala si sente poco.'],
      ['Taccuino dello storico', 'Il discorso di Mosellano parla di come si deve disputare sulla fede. Nel dicembre 1519 Mosellano racconterà la disputa in una lettera.'],
    ], () => {
      fonte('mosellano');
      dialogo('Lena', 'Io sto vicino al tavolo dei notai. Il notaio mi fa segno: comincia.');
    }));
  });
}
function scenaKarlstadt() {
  conversa([
    ['', '<em>Dal 27 giugno al 3 luglio: Eck contro Karlstadt.</em>'],
    ['Lena', 'Il dottor Karlstadt legge le citazioni dai suoi libri, una dopo l\'altra.'],
    ['Johann Eck', 'Signori, le regole dicono che si parla a memoria. Non leggendo dai fogli!'],
    ['Lena', 'Eck parla senza libri, svelto e sicuro. Quando parla Karlstadt, il pubblico sbadiglia. Quando parla Eck, tutti si svegliano.'],
    ['Lena', '<em>In una disputa non contano solo le prove. Conta anche come le dici.</em>'],
    ['Taccuino dello storico', 'Eck e Karlstadt disputano sulla grazia e sul libero arbitrio: l\'uomo può fare il bene da solo, o solo con l\'aiuto di Dio?'],
  ], () => {
    setFlag('karlstadt');
    dialogo('Lena', '4 luglio. Ora tocca al dottor Martin. È vicino alla cattedra di san Martino.');
  });
}

/* ---------- Minigioco A: la disputa. Il giocatore sceglie le risposte di Lutero. ----------
   Ogni turno: una prova dalla Scrittura, una dalla storia, una risposta debole.
   La risposta debole non fa perdere: il Taccuino spiega, e si sceglie di nuovo. */
const TURNI_DISPUTA = [
  {
    eck: 'Il papa è capo di tutta la Chiesa per volere di Dio. Lo dice il Vangelo: «Tu sei Pietro, e su questa pietra edificherò la mia Chiesa».',
    carte: [
      { tipo: 'scrittura', testo: 'La pietra è la fede di Pietro in Cristo, non Pietro stesso. La pietra vera è Cristo.',
        dopo: 'Il notaio scrive svelto. Melantone annuisce.' },
      { tipo: 'debole', testo: 'Il papa di Roma è un uomo avido. Non merita di comandare.',
        spiega: 'Questa è un\'accusa, non una prova. In una disputa vale solo quello che si dimostra con la Scrittura o con la storia. Scegli di nuovo.' },
      { tipo: 'storia', testo: 'Nei primi secoli i vescovi di Roma non comandavano su tutte le Chiese.',
        dopo: 'Un mormorio nella sala. Eck sorride: ha già pronta la risposta.' },
    ],
  },
  {
    eck: 'Da sempre tutti i cristiani obbediscono al papa di Roma.',
    carte: [
      { tipo: 'debole', testo: 'Chi dice questo è un ignorante di Ingolstadt.',
        spiega: 'Un insulto non è una prova. E il discorso di apertura chiedeva proprio di disputare senza insulti. Scegli di nuovo.' },
      { tipo: 'storia', testo: 'La Chiesa greca, per più di mille anni, non è stata sotto Roma. E ha avuto molti santi.',
        dopo: 'Silenzio. Poi gli studenti di Wittenberg battono i piedi. Il duca li guarda male.' },
      { tipo: 'scrittura', testo: 'Nella Scrittura non c\'è scritto che la Chiesa di Roma comanda sulle altre Chiese.',
        dopo: 'Il notaio scrive. Eck scuote la testa: per lui la Scrittura va letta con la tradizione della Chiesa.' },
    ],
  },
  {
    eck: 'I decreti dei papi provano che Roma è sopra tutte le Chiese.',
    carte: [
      { tipo: 'storia', testo: 'Quei decreti hanno solo quattrocento anni. Contro ci sono millecento anni di storia e il Concilio di Nicea.',
        dopo: 'È la tesi 13, quella che ho composto io. Sentirla dire nella sala mi fa battere il cuore.' },
      { tipo: 'scrittura', testo: 'I decreti degli uomini valgono meno della Scrittura.',
        dopo: 'Melantone scrive qualcosa sul suo libretto.' },
      { tipo: 'debole', testo: 'Io quei decreti non li leggo: sono noiosi.',
        spiega: 'Un dottore non può rifiutare di guardare le prove dell\'altro. Deve dimostrare che non valgono. Scegli di nuovo.' },
    ],
  },
];
function disputaLipsia() {
  conversa([
    ['', '<em>4 luglio 1519. Eck contro Lutero.</em>'],
    ['Taccuino dello storico', 'Ora scegli tu le risposte del dottor Martin. In una disputa servono prove: la Scrittura o la storia della Chiesa.'],
  ], () => turnoDisputa(0));
}
function turnoDisputa(i) {
  if (i >= TURNI_DISPUTA.length) { trappolaHus(); return; }
  const t = TURNI_DISPUTA[i];
  dialogo('Johann Eck', t.eck, t.carte.map(c => ({ testo: c.testo, fai: (e) => {
    e.stopPropagation();
    if (c.tipo === 'debole') {
      dialogo('Taccuino dello storico', c.spiega, [{ testo: 'Scegli di nuovo', fai: (e2) => { e2.stopPropagation(); turnoDisputa(i); } }]);
      return;
    }
    conversa([['Il dottor Martin', c.testo], ['Lena', c.dopo]], () => turnoDisputa(i + 1));
  } })));
}
/* La trappola di Hus: la storia va sempre come è andata. Le altre scelte hanno una spiegazione. */
function trappolaHus() {
  const storia = () => conversa([
    ['Il dottor Martin', 'Tra le idee di Hus condannate a Costanza, alcune sono cristiane ed evangeliche.'],
    ['Johann Eck', 'Allora, dottor Martin, anche un ' + gl('concilio') + ' può sbagliare?'],
    ['Il dottor Martin', 'Sì. Anche un concilio può sbagliare. La Scrittura no.'],
    ['Lena', 'Nella sala tutti si agitano. Il duca Giorgio si alza in piedi e scuote la testa.'],
    ['Taccuino dello storico', 'Jan Hus, professore a Praga, fu condannato come ' + gl('eretico') + ' dal Concilio di Costanza e morì sul rogo nel 1415. Poi vennero le guerre degli Hussiti. In Sassonia, vicino alla Boemia, il suo nome fa ancora paura.'],
    ['Taccuino dello storico', 'Eck ha ottenuto quello che voleva: ora può dire che Lutero difende un eretico.'],
    ['Taccuino dello storico', 'Le frasi della disputa nel gioco sono semplificate. Le parole vere sono nel verbale dei notai, in latino.'],
  ], () => {
    setFlag('disputa');
    fonte('hus');
    dialogo('Lena', 'La disputa continua per giorni, sul purgatorio e sulle indulgenze. In città tutti ne parlano. Torno al mercato, dal notaio.');
  });
  const altra = (spiega) => (e) => {
    e.stopPropagation();
    dialogo('Taccuino dello storico', spiega + ' Ma il dottor Martin, quel giorno, ha risposto in un altro modo.', [
      { testo: 'Ascolta che cosa ha detto davvero', fai: (e2) => { e2.stopPropagation(); storia(); } },
    ]);
  };
  dialogo('Johann Eck', 'Dottor Martin, queste sono le idee di Jan Hus, condannato come eretico dal Concilio di Costanza. Siete anche voi un hussita?', [
    { testo: 'Hus era un eretico. Io con lui non c\'entro niente.', fai: altra('Con questa risposta Lutero avrebbe accettato che il concilio non sbaglia mai. Allora anche il papa e i suoi decreti avrebbero avuto ragione.') },
    { testo: 'Tra le idee di Hus condannate a Costanza, alcune sono cristiane.', fai: (e) => { e.stopPropagation(); storia(); } },
    { testo: 'Non rispondo a questa domanda.', fai: altra('In una disputa pubblica chi non risponde sembra aver perso.') },
  ]);
}

/* ---------- Minigioco B: il verbale. Voci della strada contro il verbale dei notai. ---------- */
const VOCI = [
  { chi: 'Uno studente di Wittenberg', voce: 'Il dottor Martin ha detto che la Chiesa greca non è stata sotto Roma per più di mille anni.', giusta: 'detto',
    spiega: 'È nel verbale, quasi con le stesse parole.' },
  { chi: 'Uno studente di Lipsia', voce: 'Lutero ha detto che Hus era un santo!', giusta: 'cambiato',
    spiega: 'Lutero ha detto che alcune idee di Hus sono cristiane. Non ha detto che Hus era un santo.' },
  { chi: 'Il venditore di fogli', voce: 'Eck ha buttato a terra un libro di Lutero, davanti a tutti!', giusta: 'inventato',
    spiega: 'Nel verbale non c\'è niente di simile.' },
  { chi: 'Uno studente di Wittenberg', voce: 'Il dottor Martin ha detto che anche un concilio può sbagliare.', giusta: 'detto',
    spiega: 'È nel verbale. È la frase che ha fatto più rumore.' },
  { chi: 'Il venditore di fogli', voce: 'Lutero ha detto che tutti i decreti dei papi sono falsi.', giusta: 'cambiato',
    spiega: 'Lutero ha detto che i decreti degli ultimi quattrocento anni non provano il primato di Roma. Non che tutti i decreti sono falsi.' },
  { chi: 'Uno studente di Lipsia', voce: 'Il duca Giorgio ha gridato che Lutero deve finire sul rogo!', giusta: 'inventato',
    spiega: 'Il duca si è alzato e ha scosso la testa. Nel verbale non c\'è nessun grido.' },
];
const RISPOSTE_VOCI = [['detto', 'Detto davvero'], ['cambiato', 'Cambiato'], ['inventato', 'Inventato']];
function provaVerbale() {
  let n = 0;
  const chiedi = () => {
    const v = VOCI[n];
    dialogo(v.chi, v.voce, RISPOSTE_VOCI.map(([k, t]) => ({ testo: t, fai: (e) => {
      e.stopPropagation();
      if (k !== v.giusta) {
        dialogo('Il notaio', 'Guarda meglio il verbale. ' + v.spiega, [{ testo: 'Riprova', fai: (e2) => { e2.stopPropagation(); chiedi(); } }]);
        return;
      }
      n++;
      dialogo('Il notaio', 'Giusto. ' + v.spiega, [{ testo: n < VOCI.length ? 'Continua ⟶' : 'Continua', fai: (e2) => {
        e2.stopPropagation();
        if (n < VOCI.length) chiedi(); else fineVerbale();
      } }]);
    } })));
  };
  conversa([['Lena', 'Al mercato sento sei frasi sulla disputa. Per ognuna guardo il verbale: detta davvero, cambiata o inventata?']], chiedi);
}
function fineVerbale() {
  conversa([
    ['Il notaio', 'Ognuno racconta la disputa come gli conviene. Per questo serve il verbale.'],
    ['Taccuino dello storico', 'Una voce della strada non è una fonte sicura. Il verbale scritto dai notai, nel momento in cui si parla, è una fonte molto migliore.'],
  ], () => {
    setFlag('verbale');
    dialogo('Lena', 'Metà luglio. La disputa è finita. Vado a salutare Kaspar, nella bottega di Lotter.');
  });
}

/* ======================= RITORNO: LA GARA DI STAMPA ======================= */
function garaDiStampa() {
  conversa([
    ['Mastro Grunenberg', 'Lena! Hai le parole?'],
    ['Lena', 'Tutte. E le ho confrontate con il verbale del notaio.'],
    ['Mastro Grunenberg', 'Brava. Ma guarda qui: questo foglio viene da Lipsia, questo dai nostri amici. Sono arrivati prima di te.'],
    ['Mastro Grunenberg', 'Lo stesso fatto. Due storie.'],
  ], () => leggi('Due racconti della disputa', DUE_RACCONTI, () => {
    fonte('racconti');
    conversa([
      ['Taccuino dello storico', 'Perché lo stesso fatto ha due versioni? Chi le ha scritte, e per convincere chi? È la domanda da fare a ogni fonte.'],
      ['Taccuino dello storico', 'Il 21 luglio 1519 Melantone racconta la disputa in una lettera a Ecolampadio. Eck risponde attaccandolo. La disputa continua sulla carta stampata.'],
      ['Taccuino dello storico', 'Dopo Lipsia, Eck va a Roma. Nel giugno 1520 il papa Leone X firma una ' + gl('bolla') + ' contro Lutero: «Exsurge Domine». Lutero ha sessanta giorni per ritrattare.'],
      ['', '<em>Intanto, a Lipsia, l\'uomo con il mantello scuro consegna a qualcuno una lista di nomi. In fondo alla lista c\'è scritto: «Grunenberg, tipografo, Wittenberg».</em>'],
    ], () => {
      setFlag('finale2');
      fine('<em>Fine del capitolo 2. Il capitolo 3, la bolla del papa e il rogo di Wittenberg, arriva presto.</em>');
    });
  }));
}
