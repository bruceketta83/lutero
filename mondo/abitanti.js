/* ==========================================================================
   IL MONDO — CHI ABITA LA MAPPA
   Come nei giochi di ruolo online, si parla con le persone per parole chiave:
   Lena scrive (o tocca) una parola, chi è vicino risponde.
   - ARGOMENTI_STORIA: parole chiave dei personaggi della storia (stanze.js).
   - FRASI_STORIA: frasi che dicono da soli, ogni tanto, sopra la testa.
   - ABITANTI: persone inventate, con aspetto disegnato nel codice.
   Testi come in DIALOGHI.md: frasi brevi, tono serio, niente parole moderne.
   Fatti controllati: vedi la tabella in fondo al file.
   ========================================================================== */

/* Parole diverse che portano allo stesso argomento. */
const SINONIMI = {
  nome: ['chi sei', 'come ti chiami', 'chi', 'tu'],
  lavoro: ['mestiere', 'cosa fai', 'che fai', 'lavori', 'bottega'],
  notizie: ['novita', 'cosa succede', 'che succede', 'cosa si dice'],
  'dottor martin': ['lutero', 'martin', 'dottore', 'frate martin', 'luther'],
  jüterbog: ['juterbog', 'jueterbog', 'jutterbog'],
  indulgenza: ['indulgenze', 'grazia', 'lettera'],
  reliquie: ['reliquia'],
  principe: ['federico', 'elettore', 'principe elettore', 'saggio'],
  'san pietro': ['basilica', 'roma', 'pietro'],
  università: ['universita', 'studio', 'studenti'],
  tesi: ['95 tesi', 'novantacinque'],
  confine: ['sbarra', 'frontiera'],
  agostiniani: ['convento', 'frati', 'convento nero', 'agostiniano'],
  carta: ['risma', 'risme', 'fogli'],
  torchio: ['stampa', 'stampare', 'pressa'],
  purgatorio: ['anime', 'morti', 'anima'],
  fiorino: ['fiorini', 'grosso', 'grossi', 'moneta', 'monete', 'soldi'],
  tempesta: ['fulmine', 'voto', 'sant anna', 'erfurt', 'monaco'],
  leggere: ['lettere', 'scrivere', 'leggi'],
  sassonia: ['regione', 'terra'],
  latino: ['lingua'],
  disputa: ['discussione', 'dispute'],
  fugger: ['banchieri', 'augusta', 'debito'],
  candele: ['candela', 'sego'],
};
const SALUTI = ['salve', 'ciao', 'buongiorno', 'buonasera', 'saluti', 'salute', 'pace', 'ehi'];
const CONGEDI = ['arrivederci', 'addio', 'a presto', 'grazie', 'buona giornata'];

/* ---------- Personaggi della storia ---------- */
const ARGOMENTI_STORIA = {
  grunenberg: {
    nome: 'Johann Grunenberg, tipografo. Stampo a Wittenberg dal 1508, per l\'università e per chi paga.',
    lavoro: 'Compongo, stampo, vendo. Libri di scuola, avvisi, calendari. E la sera conto i debiti.',
    torchio: 'Una grande vite di legno. Si tira la leva e il foglio è stampato. Il resto è fatica.',
    carta: 'La carta si fa con gli stracci di lino. Per un libro, spesso costa più di tutto il resto.',
    'dottor martin': 'Un frate che scrive più di quanto dorma. Mi porta lavoro. Ogni tanto paga.',
    notizie: () => {
      if (flag('mappa')) return 'Dicono che le tesi le stampano a Lipsia, a Norimberga, a Basilea. Un foglio corre più di un cavallo.';
      if (flag('autunno')) return 'Il dottor Martin scrive giorno e notte. Quando un frate scrive così, prima o poi qualcuno si arrabbia.';
      if (flag('ritorno')) return 'Il libretto dei salmi del dottor Martin, in tedesco. Lo leggerà anche chi non sa il latino.';
      return 'Mezza città va a Jüterbog per l\'indulgenza. Io resto qui: la carta non si stampa da sola.';
    },
  },
  agnes: {
    nome: 'Agnes, vedova di Jakob. Al mercato mi conoscono tutti per le candele.',
    lavoro: 'Faccio candele di sego e le vendo vicino al pozzo. Puzzano, ma costano poco.',
    candele: 'Sego di montone e uno stoppino. Le candele di cera d\'api sono per le chiese e per i ricchi.',
    jakob: 'Jakob è morto quest\'inverno, di febbre. Rideva forte. Ora la casa è troppo silenziosa.',
    purgatorio: 'Il prete dice che là le anime si purificano, prima del paradiso. Io prego che Jakob ci resti poco.',
    indulgenza: () => flag('parole')
      ? 'Ho dato il mio fiorino. Mi hanno detto che basta. Prego che sia vero.'
      : 'Dicono che con un\'offerta si libera un\'anima. Io ci credo. Devo crederci.',
  },
  portinaio: {
    nome: 'Qui il mio nome non conta, figliola. Sono il portinaio. Basta questo.',
    lavoro: 'Apro la porta e la chiudo. Do il pane a chi bussa. E prego, tra una campana e l\'altra.',
    agostiniani: 'Seguiamo la regola di sant\'Agostino. L\'abito è nero: per questo la gente dice Convento Nero.',
    'dottor martin': 'È entrato nell\'ordine a Erfurt, da giovane. Si dice per un voto fatto durante una tempesta.',
    preghiera: 'Ci alziamo anche di notte per cantare i salmi. Il corpo si lamenta. L\'anima ringrazia.',
  },
  lutero: {
    nome: 'Martin Lutero. Frate agostiniano, dottore in teologia, professore in questa università.',
    lavoro: 'Spiego la Bibbia agli studenti. Predico in città. E ascolto le confessioni.',
    indulgenza: 'Un\'indulgenza toglie una pena. Non toglie il peccato. Ma la gente crede di comprare il perdono.',
    tempesta: 'Nel 1505, vicino a Stotternheim, un fulmine mi gettò a terra. Promisi a sant\'Anna di farmi monaco.',
    bibbia: 'Leggo con gli studenti le lettere di san Paolo. Parola per parola, in latino e in greco.',
    tesi: () => flag('tesi')
      ? 'Novantacinque domande sulle indulgenze. Le voglio discutere in pubblico, con chi vuole.'
      : 'Le tesi si scrivono quando si sa cosa dire. Io non lo so ancora abbastanza.',
  },
  spalatino: {
    nome: 'Georg Spalatino. Segretario del principe Federico, e suo cappellano.',
    lavoro: 'Scrivo le lettere del principe e curo i suoi libri. Ascolto molto, parlo poco.',
    principe: 'Federico, duca di Sassonia e principe elettore. Lo chiamano il Saggio. Non decide mai in fretta.',
    reliquie: 'Nel libro stampato nel 1509 erano più di cinquemila. Oggi sono molte di più.',
    università: 'Il principe l\'ha fondata nel 1502. Vuole che Wittenberg sia famosa per i suoi maestri.',
    'dottor martin': 'Martin è un buon professore e un uomo onesto. Ma è impaziente.',
  },
  hans: {
    nome: 'Hans. Carrettiere. Vent\'anni di strade, e il cavallo è più vecchio di te.',
    lavoro: 'Porto birra, lana, sale. Quello che mi pagano per portare.',
    confine: 'Alla sbarra finisce la terra del principe Federico. Di là comanda l\'arcivescovo Alberto.',
    jüterbog: 'Una giornata di strada, se il cavallo non fa storie. Là c\'è la locanda del Cervo.',
    leggere: 'Leggere? Io leggo il cielo e il fango. Le lettere sono per i preti.',
  },
  tetzel: {
    nome: 'Johann Tetzel, dell\'Ordine dei Predicatori. Predico la grazia dell\'indulgenza per San Pietro.',
    lavoro: 'Vado di città in città. Predico, confesso, consegno le lettere di grazia.',
    indulgenza: 'È la grazia del Santo Padre. Chi la rifiuta, rifiuta la misericordia di Dio.',
    'san pietro': 'A Roma si costruisce la nuova basilica di San Pietro. Sarà la più grande della cristianità.',
    purgatorio: 'Le anime soffrono e aspettano. Una preghiera le aiuta. Un\'offerta le aiuta di più.',
  },
  cercatore: {},
};

const FRASI_STORIA = {
  grunenberg: ['La carta non si stampa da sola.', 'Chi ha spostato il mio compositoio?', 'Olio, carta, piombo. Tutto costa.'],
  agnes: ['Candele! Candele di sego!', 'Jakob, Jakob…', 'Fa freddo, anche in primavera.'],
  portinaio: ['Pace a chi entra.', 'Un\'altra campana. Già.', 'Il pane è finito, fratello.'],
  lutero: ['Deve esserci una risposta…', 'Mi servono prove, non voci.', 'Latino, latino. E la gente?'],
  spalatino: ['Piano, qui si parla piano.', 'Il principe vorrà sapere.'],
  hans: ['Buono, buono. Bevi.', 'Fango fino ai raggi. Che strada.'],
  tetzel: ['Non sentite le voci dei vostri morti?', 'Il Santo Padre apre per voi il tesoro della Chiesa!', 'Pensate a chi avete perduto!'],
  cercatore: [],
};

/* ---------- Abitanti inventati ----------
   aspetto: veste (colore), cappello (berretto, cappuccio, velo, elmo, cuffia), alto, bastone, lancia. */
const ABITANTI = [
  {
    id: 'kunz', nome: 'Kunz il mercante', mappa: 'wittenberg', x: 16, y: 14, raggio: 1,
    aspetto: { veste: '#4a443c', cappello: 'berretto', alto: 1.08, mantello: true },
    saluto: ['Buongiorno, ragazza. Panno buono, di lana. Oggi però non compra nessuno.', 'Ancora tu? Se non compri, almeno fammi compagnia.'],
    frasi: ['Panno di lana! Caldo per l\'inverno!', 'Tutti a Jüterbog. E chi compra?', 'Lana grigia, lana nera, lana buona!'],
    argomenti: {
      nome: 'Kunz, mercante di panni. Giro le fiere della Sassonia con il mio carro.',
      lavoro: 'Vendo panno di lana. Grigio, nero, marrone. Il rosso costa troppo, per Wittenberg.',
      fiorino: 'Un fiorino d\'oro vale circa venti grossi d\'argento. Una vedova lo mette da parte in mesi.',
      jüterbog: 'Il frate dell\'indulgenza è a Jüterbog, appena oltre il confine. Tutti vanno da lui.',
      stampa: 'I libri stampati costano meno di quelli scritti a mano. Ma per me restano cari.',
      notizie: () => flag('tesi')
        ? 'Si parla di un foglio del frate Martin. È in latino, eppure lo cercano tutti.'
        : 'Oggi niente affari. La gente ha la testa al purgatorio, non al panno.',
    },
  },
  {
    id: 'ulrich', nome: 'Ulrich la guardia', mappa: 'wittenberg', x: 25, y: 33, raggio: 1,
    aspetto: { veste: '#3d3a36', cappello: 'elmo', alto: 1.15, lancia: true },
    saluto: ['Alt. Chi sei? Ah, la ragazza della tipografia. Passa pure.', 'Ancora tu. Hai fretta, come sempre.'],
    frasi: ['Al tramonto chiudo la porta.', 'Niente di nuovo sulla strada.', 'Fa freddo, sotto queste mura.'],
    argomenti: {
      nome: 'Ulrich, guardia della porta. Servo il consiglio della città.',
      lavoro: 'Guardo chi entra e chi esce, e cosa porta. Al tramonto chiudo la porta.',
      porta: 'Da questa porta parte la strada per Jüterbog. Una giornata a piedi, se il tempo è buono.',
      sassonia: 'Questa è la Sassonia del principe Federico. Qui il frate dell\'indulgenza non può predicare.',
      principe: 'Il principe ha vietato la predica di Tetzel nelle sue terre. Così la gente va da lui, oltre il confine.',
      confine: 'Il confine è a mezza giornata di strada. C\'è una sbarra e una guardia che dorme.',
    },
  },
  {
    id: 'peter', nome: 'Peter lo studente', mappa: 'wittenberg', x: 28, y: 29, raggio: 3,
    aspetto: { veste: '#26231f', cappello: 'berretto', alto: 1.1, mantello: true, libro: true },
    saluto: ['Salve! Non hai l\'aria di una studentessa. Le donne all\'università non entrano, sai?', 'Di nuovo tu. Vuoi che ti insegni il latino?'],
    frasi: ['Amo, amas, amat…', 'Domani c\'è disputa. Non ho studiato niente.', 'Il dottor Martin fa lezione alle sei.'],
    argomenti: {
      nome: 'Peter, studente. Vengo da un villaggio vicino a Lipsia. Studio le arti, poi forse teologia.',
      lavoro: 'Studio. Ascolto le lezioni, copio i libri, discuto. E ho sempre fame.',
      università: 'L\'ha fondata il principe Federico nel 1502. È giovane, ma viene gente da lontano.',
      latino: 'Lezioni, libri, dispute: tutto in latino. Chi non lo sa, all\'università non entra.',
      disputa: 'Uno propone delle tesi, gli altri le attaccano. Si discute in pubblico, a voce alta.',
      'dottor martin': 'Le sue lezioni sono piene. Spiega la Bibbia come se parlasse a ognuno di noi.',
      tesi: () => flag('tesi')
        ? 'Novantacinque tesi sulle indulgenze! Le copiamo a mano, tra studenti, una dopo l\'altra.'
        : 'Per una disputa si appendono le tesi al portone della chiesa. È la bacheca dell\'università.',
    },
  },
  {
    id: 'margarethe', nome: 'Margarethe la pellegrina', mappa: 'wittenberg', x: 21, y: 31, raggio: 3,
    aspetto: { veste: '#6a645a', cappello: 'velo', alto: 1.02, bastone: true },
    saluto: ['Dio ti benedica, piccola. Sono venuta per le sante reliquie.', 'Ancora tu. Hai pregato, oggi?'],
    frasi: ['Ave Maria, piena di grazia…', 'Che grande chiesa.', 'I piedi mi fanno male. Ma ne vale la pena.'],
    argomenti: {
      nome: 'Margarethe. Vengo da un villaggio lontano, a piedi, con il bastone.',
      lavoro: 'Filavo la lana. Ora sono vecchia, e cammino per le chiese.',
      reliquie: 'Il principe mostra le reliquie ai fedeli. Chi le visita con devozione riceve un\'indulgenza.',
      ognissanti: 'Nel giorno di Ognissanti le reliquie si mostrano a tutti. Allora la città si riempie.',
      purgatorio: 'Ho fatto tre pellegrinaggi. Uno per mia madre, uno per mio padre, uno per me.',
      notizie: 'Dicono che a Jüterbog un frate porta la grazia del papa. Io preferisco le reliquie.',
    },
  },
  {
    id: 'scrivano', nome: 'Lo scrivano della cassa', mappa: 'campagna', x: 34, y: 7, raggio: 0, se: predica,
    aspetto: { veste: '#2f2b27', cappello: 'cuffia', alto: 1.04, libro: true },
    saluto: ['Non ho tempo. Conto.', 'Ancora tu? Se non paghi, spostati.'],
    frasi: ['Un grosso… due grossi…', 'Nome? Luogo? Avanti il prossimo.'],
    argomenti: {
      nome: 'Il mio nome non serve. Scrivo. Conto.',
      lavoro: 'Ogni moneta che entra, la scrivo nel registro. Nome, luogo, quanto.',
      cassa: 'La cassa ha più di una serratura. Dicono che una chiave la tiene l\'uomo dei Fugger.',
      fugger: 'I banchieri di Augusta. Hanno prestato denaro all\'arcivescovo Alberto. Ora lo rivogliono.',
      'san pietro': 'Metà va alla basilica di Roma. L\'altra metà… non è affar tuo, ragazza.',
    },
  },
  {
    id: 'gregor', nome: 'Gregor il contadino', mappa: 'campagna', x: 35, y: 11, raggio: 1, se: predica,
    aspetto: { veste: '#5a5248', cappello: 'cappuccio', alto: 1.1 },
    saluto: ['Ssst. Il frate parla.', 'Ancora tu, ragazza?'],
    frasi: ['Due grossi. Basteranno?', 'Mia madre… mia madre…'],
    argomenti: {
      nome: 'Gregor. Lavoro la terra del mio signore, a mezza giornata da qui.',
      lavoro: 'Aro, semino, raccolgo. E pago: il signore, il prete, adesso anche il frate.',
      purgatorio: 'Mia madre è morta in autunno. Ho due grossi. Bastano, secondo te?',
      indulgenza: 'Il frate dice che la lettera vale anche per i morti. Io non so leggere. Mi fido.',
    },
  },
  // Comparse: hanno solo qualche frase.
  { id: 'pellegrino-1', nome: 'Un pellegrino', mappa: 'wittenberg', x: 27, y: 19, raggio: 2, se: () => !flag('divieto'),
    aspetto: { veste: '#57514a', cappello: 'cappuccio', alto: 1.12, bastone: true },
    saluto: ['Andiamo a Jüterbog, prima che chiudano la porta della città.'],
    frasi: ['A Jüterbog, prima di sera!', 'Hai preso il pane?'], argomenti: {} },
  { id: 'pellegrina-2', nome: 'Una pellegrina', mappa: 'wittenberg', x: 29, y: 20, raggio: 2, se: () => !flag('divieto'),
    aspetto: { veste: '#6b655b', cappello: 'velo', alto: 1.0 },
    saluto: ['Dicono che il frate di Jüterbog parla come un angelo.'],
    frasi: ['Per mio figlio, che è in cielo.', 'Aspettami!'], argomenti: {} },
  { id: 'folla-1', nome: 'Una donna nella folla', mappa: 'campagna', x: 33, y: 9, raggio: 0, se: predica, verso: 1,
    aspetto: { veste: '#605a50', cappello: 'velo', alto: 1.0 },
    saluto: ['Silenzio! Il frate parla.'], frasi: ['Per mio padre…', 'Silenzio!'], argomenti: {} },
  { id: 'folla-2', nome: 'Un artigiano nella folla', mappa: 'campagna', x: 31, y: 10, raggio: 0, se: predica, verso: 1,
    aspetto: { veste: '#3f3a34', cappello: 'berretto', alto: 1.12 },
    saluto: ['Quanto costa, per un\'anima? Lo sai tu?'], frasi: ['Quanto costa?', 'Che parole…'], argomenti: {} },
  { id: 'folla-3', nome: 'Un vecchio nella folla', mappa: 'campagna', x: 38, y: 7, raggio: 0, se: predica, verso: -1,
    aspetto: { veste: '#4d4740', cappello: 'cappuccio', alto: 1.0, bastone: true },
    saluto: ['Ho camminato tutta la notte. Non ho più l\'età.'], frasi: ['Signore, pietà.'], argomenti: {} },
  { id: 'folla-4', nome: 'Una madre con il bambino', mappa: 'campagna', x: 36, y: 8, raggio: 0, se: predica, verso: 1,
    aspetto: { veste: '#5a544a', cappello: 'velo', alto: 1.02 },
    saluto: ['Il bambino ha freddo. Ma il frate dice che oggi si salvano le anime.'], frasi: ['Sta\' buono, piccolo.', 'Ancora un poco, poi torniamo.'], argomenti: {} },
  { id: 'folla-5', nome: 'Un mendicante', mappa: 'campagna', x: 30, y: 9, raggio: 0, se: predica, verso: 1,
    aspetto: { veste: '#4a453e', cappello: 'cappuccio', alto: 1.1, bastone: true },
    saluto: ['Un pezzo di pane, per l\'amor di Dio.', 'Dio te ne renda merito, ragazza.'], frasi: ['Per l\'amor di Dio…', 'Un pezzo di pane…'], argomenti: {} },
  { id: 'lavandaia', nome: 'Una lavandaia', mappa: 'wittenberg', x: 21, y: 13, raggio: 1,
    aspetto: { veste: '#5f594f', cappello: 'velo', alto: 1.02 },
    saluto: ['Attenta, che ti bagno. Il secchio pesa.', 'Ancora tu? Allora porta il secchio con me.'], frasi: ['Acqua gelata, mani gelate.', 'Questo secchio pesa come un peccato.'], argomenti: {} },
  { id: 'garzone', nome: 'Il garzone del fornaio', mappa: 'wittenberg', x: 26, y: 12, raggio: 3,
    aspetto: { veste: '#8a8274', cappello: 'cuffia', alto: 0.88 },
    saluto: ['Pane caldo! Ma non è per te, è per il municipio.', 'Non posso fermarmi, il mastro mi aspetta.'], frasi: ['Pane caldo!', 'Largo, largo!'], argomenti: {} },
  { id: 'frate', nome: 'Un giovane frate', mappa: 'wittenberg', x: 5, y: 13, raggio: 3,
    aspetto: { veste: '#1f1c19', cappello: null, alto: 1.12 },
    saluto: ['Pace a te. Il portinaio è vicino alla porta.', 'Spazzo il cortile. Anche questo è pregare, dice il priore.'], frasi: ['Le foglie non finiscono mai.', 'Ave Maria…'], argomenti: {} },
  // Capitolo 2 (Lipsia, 1519): comparse.
  { id: 'studente-wittenberg', nome: 'Uno studente di Wittenberg', mappa: 'lipsia', x: 30, y: 12, raggio: 2, se: disputa,
    aspetto: { veste: '#3a3631', cappello: 'cappuccio', alto: 1.08 },
    saluto: ['Con le alabarde nessuno ci tocca.', 'Il nostro rettore è un duca, sai? Il giovane duca Barnim di Pomerania.'], frasi: ['Viva Wittenberg!', 'Dove si mangia, qui?'], argomenti: {} },
  { id: 'studente-wittenberg-2', nome: 'Uno studente di Wittenberg', mappa: 'lipsia', x: 23, y: 18, raggio: 2, se: disputa,
    aspetto: { veste: '#2c2824', cappello: 'cappuccio', alto: 1.06 },
    saluto: ['Lo spiedo? Per il viaggio. Le strade non sono sicure.', 'Il dottor Martin parlerà. E Eck dovrà ascoltare.'], frasi: ['Lipsia è grande, ma Wittenberg è meglio.', 'Che caldo.'], argomenti: {} },
  { id: 'studente-lipsia', nome: 'Uno studente di Lipsia', mappa: 'lipsia', x: 22, y: 14, raggio: 2,
    aspetto: { veste: '#2c2824', cappello: 'cappuccio', alto: 1.04 },
    saluto: ['Quelli di Wittenberg vengono qui con le armi. Che maniere.', 'Il nostro dottor Eck li rimanderà a casa.'], frasi: ['Eck! Eck!', 'Wittenberg? Un villaggio.'], argomenti: {} },
  { id: 'venditore-fogli', nome: 'Il venditore di fogli', mappa: 'lipsia', x: 15, y: 16, raggio: 1,
    aspetto: { veste: '#4a453e', cappello: 'cappello', alto: 1.04 },
    saluto: ['Fogli nuovi! Le tesi di Lutero, le tesi di Eck! Chi compra?', 'Tutti vogliono leggere. Chi non sa leggere, se le fa leggere.'], frasi: ['Fogli nuovi!', 'Le tesi, le tesi!'], argomenti: {} },
];

/* Fatti usati nei testi nuovi (fonti: PROGETTO.md, glossario di stanze.js, storia generale):
   - Rhau-Grunenberg tipografo a Wittenberg dal 1508 (PROGETTO.md, sezione 5).
   - Università di Wittenberg fondata da Federico il Saggio nel 1502.
   - Spalatino: segretario e cappellano di Federico il Saggio, curava la biblioteca.
   - Libro delle reliquie del 1509: più di 5000 reliquie elencate; la raccolta poi crebbe.
   - Lutero dottore in teologia dal 1512; lezioni sulle lettere di Paolo (1515–1517).
   - Jüterbog: terra dell'arcivescovo Alberto (arcidiocesi di Magdeburgo), fuori dalla Sassonia elettorale.
   - Nuova basilica di San Pietro: lavori iniziati nel 1506.
   - Un fiorino ≈ 20 grossi (glossario del gioco).
   - Agente dei Fugger presso la cassa: tradizione diffusa, detta con «dicono che». */
