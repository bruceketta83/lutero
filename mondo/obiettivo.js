/* ==========================================================================
   IL MONDO — OBIETTIVO E MAPPA
   - obiettivo(): che cosa deve fare Lena adesso (dai flag della storia).
     Si vede sotto il nome del luogo e nella mappa del Taccuino.
   - Mappa: scheda in più nel Taccuino, con Lena e la meta in azzurro.
   ========================================================================== */
const OBIETTIVI = [
  // [flag che deve mancare, testo, dove (id di persona o oggetto)]
  ['compito', 'Parla con Mastro Grunenberg.', 'grunenberg'],
  ['risma', 'Prendi una risma di carta, vicino alla lampada.', 'risme'],
  ['agnes-1', 'Al mercato parla con Frau Agnes.', 'agnes'],
  ['avviso-letto', 'Leggi l\'avviso sulla bacheca del mercato.', 'bacheca'],
  ['agnes-2', 'Racconta a Frau Agnes che cosa dice l\'avviso.', 'agnes'],
  ['missione', 'Porta la risma al dottor Martin, nel Convento Nero.', 'lutero'],
  ['spalatino-1', 'Porta il biglietto a Spalatino, nella Chiesa del Castello.', 'spalatino'],
  ['divieto', 'Rispondi alla domanda del Taccuino, accanto a Spalatino.', 'spalatino'],
  ['passaggio', 'Esci dalla porta della città: al confine c\'è un carrettiere.', 'hans'],
  ['parole', 'A Jüterbog ascolta la predica di frate Tetzel.', 'tetzel'],
  ['lettera', 'Hans ha comprato una lettera d\'indulgenza: chiedigli di leggerla.', 'hans-j'],
  ['ritorno', 'Torna a Wittenberg: Hans ti riporta con il carro.', 'hans-j'],
  ['salmi', 'In tipografia parla con Mastro Grunenberg.', 'grunenberg'],
  ['riga', 'Componi la riga alla cassa dei caratteri.', 'casse'],
  ['prova', 'Porta le prove di Jüterbog al dottor Martin.', 'lutero'],
  ['autunno', 'Parla ancora con il dottor Martin.', 'lutero'],
  ['tesi', 'Il dottor Martin ti ha fatto chiamare: vai nella sua cella.', 'lutero'],
  ['porta', 'Vai al portone della Chiesa del Castello.', 'portone'],
  ['lavoro-tesi', 'Porta la copia delle tesi a Mastro Grunenberg.', 'grunenberg'],
  ['tesi-composta', 'Componi la tesi alla cassa dei caratteri.', 'casse'],
  ['finale', 'Al mercato leggi la tesi 43 a Frau Agnes.', 'agnes'],
];
/* Prologo (si gioca con Martin). Se il prologo è saltato, non conta. */
const OBIETTIVI_PROLOGO = [
  ['libro-legge', 'Raccogli il libro di legge caduto nel fango.', 'libro'],
  ['voto', 'Cammina lungo la strada, verso Erfurt.', null],
  ['convento', 'Parla con il portinaio del convento.', 'portinaio-e'],
];
/* Capitolo 2 (js/capitolo2.js). */
const OBIETTIVI_CAP2 = [
  ['tesi13-compito', 'In tipografia parla con Mastro Grunenberg.', 'grunenberg'],
  ['tesi13', 'Componi la tesi 13 alla cassa dei caratteri.', 'casse'],
  ['viaggio', 'Parla con Mastro Grunenberg: i carri per Lipsia partono.', 'grunenberg'],
  ['kaspar-1', 'Nella Grimmaische Straße parla con il ragazzo vicino al carro rotto.', 'kaspar'],
  ['notaio-aiuto', 'Per entrare nella sala serve un permesso: al mercato c\'è un notaio.', 'notaio'],
  ['apertura', 'Vai alla chiesa di San Tommaso, per la messa di apertura.', 'mosellano'],
  ['karlstadt', 'Nella sala parla con il notaio: comincia la disputa.', 'notaio-s'],
  ['disputa', 'Eck contro Lutero: parla con il dottor Martin, nella sala.', 'lutero-s'],
  ['verbale', 'Al mercato confronta le voci con il verbale: parla con il notaio.', 'notaio'],
  ['saluto', 'Nella bottega di Lotter saluta Kaspar.', 'kaspar-b'],
  ['ritorno-lipsia', 'Torna a Wittenberg: parla con il dottor Martin, nella bottega di Lotter.', 'lutero-l'],
  ['finale2', 'In tipografia parla con Mastro Grunenberg.', 'grunenberg'],
];
function obiettivo() {
  if (!flag('prologo')) {
    for (const [f, testo, dove] of OBIETTIVI_PROLOGO) if (!flag(f)) return { testo, dove };
    return { testo: 'Leggi il messaggio da Mansfeld.', dove: null };
  }
  if (flag('cap2')) {
    for (const [f, testo, dove] of OBIETTIVI_CAP2) if (!flag(f)) return { testo, dove };
    return { testo: 'Fine del capitolo 2.', dove: null };
  }
  if (flag('finale')) return { testo: 'Parla con Frau Agnes per cominciare il capitolo 2.', dove: 'agnes' };
  for (const [f, testo, dove] of OBIETTIVI) if (!flag(f)) return { testo, dove };
  return { testo: 'Fine del capitolo 1.', dove: null };
}
/* Dove si trova una persona o un oggetto della storia: { mappa, x, y }. */
function posizione(id) {
  if (!id) return null;
  if (mappa) {
    const p = persone.find(q => q.id === id && q.visibile);
    if (p) return { mappa: stato.idMappa, x: p.px, y: p.py };
  }
  for (const [k, pos] of Object.entries(PERSONE)) if (k.split(':')[1] === id) return { mappa: pos.mappa, x: pos.x + 0.5, y: pos.y + 0.5 };
  for (const [nome, m] of Object.entries(MAPPE)) {
    const pr = m.props.find(q => q.ogg && q.ogg.split(':')[1] === id);
    if (pr) return { mappa: nome, x: pr.x + pr.w / 2, y: pr.y + pr.d / 2 };
    const po = m.porte.find(q => q.ogg && q.ogg.split(':')[1] === id);
    if (po) return { mappa: nome, x: po.x + 0.5, y: po.y + 0.5 };
  }
  return null;
}
function aggiornaObiettivo() {
  const el = document.getElementById('obiettivo');
  if (!el) return;
  const t = '➜ ' + obiettivo().testo;
  if (el.textContent !== t) el.textContent = t;
}

/* ---------- La mappa nel Taccuino ---------- */
const LUOGHI = {
  wittenberg: [['Tipografia', 29.5, 3.5], ['Mercato', 24, 15], ['Convento Nero', 6, 12], ['Chiesa del Castello', 12, 29], ['Porta della città', 26.5, 34]],
  campagna: [['Confine', 12, 9.5], ['Jüterbog', 37, 9.5]],
  turingia: [['Strada per Erfurt', 12, 6.5]],
  erfurt: [['Convento degli agostiniani', 15, 4]],
  lipsia: [['Mercato', 18, 13], ['Bottega di Lotter', 5.5, 12], ['San Tommaso', 5, 22.5], ['Pleissenburg', 26, 24.5], ['Porta di Grimma', 40, 13]],
  incrocio: [['Wittenberg', 12.5, 1.5], ['Jüterbog', 23, 12.5], ['Lipsia', 12.5, 23.5], ['Erfurt', 2, 12.5]],
};
function disegnaMappaTaccuino(corpo) {
  const ob = obiettivo();
  const meta = posizione(ob.dove);
  const nome = stato.idMappa || 'wittenberg';
  const m = MAPPE[nome];
  corpo.innerHTML = `<p class="mappa-ob">➜ ${ob.testo}</p><canvas id="mappa-tac" aria-label="Mappa: il punto chiaro è ${protagonista()}, il rombo azzurro è dove andare."></canvas>
    <p class="mappa-leg"><span class="leg-lena">●</span> ${protagonista()} <span class="leg-meta">◆</span> Dove andare${meta && meta.mappa !== nome ? ' (in un\'altra zona: ' + ({ campagna: 'verso Jüterbog', wittenberg: 'a Wittenberg', turingia: 'in Turingia', erfurt: 'a Erfurt', lipsia: 'a Lipsia' }[meta.mappa]) + ')' : ''}</p>`;
  const c = document.getElementById('mappa-tac');
  const larg = Math.min(corpo.clientWidth || 520, 560);
  const d = Math.min(window.devicePixelRatio || 1, 2);
  const s = larg / ((m.w + m.h) * 0.5);        // larghezza di mezza casella
  const alt = (m.w + m.h) * s * 0.5 + 8;
  c.width = Math.round(larg * d); c.height = Math.round(alt * d);
  c.style.width = larg + 'px'; c.style.height = alt + 'px';
  const g = c.getContext('2d');
  g.scale(d, d);
  const Q = (x, y) => [(x - y + m.h) * s * 0.5, (x + y) * s * 0.25 + 4];
  const colori = { ciottoli: '#b3ab9c', terra: '#8a8173', erba: '#9a9686', campo: '#7a7264', legno: '#a8987f', pietra: '#a39d92' };
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    const i = y * m.w + x, su = m.suolo[i];
    if (su === 'vuoto') continue;
    const muro = m.muro[i];
    g.fillStyle = muro ? (muro === 'staccionata' ? '#6b6357' : '#2b2723') : colori[su] || '#999';
    const pts = [Q(x, y), Q(x + 1, y), Q(x + 1, y + 1), Q(x, y + 1)];
    g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
  }
  // Uscite in azzurro chiaro
  g.fillStyle = 'rgba(127,167,201,.9)';
  for (const v of m.varchi) for (const [x, y] of v.caselle) {
    const pts = [Q(x, y), Q(x + 1, y), Q(x + 1, y + 1), Q(x, y + 1)];
    g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
  }
  // Nomi dei luoghi
  g.font = `${Math.max(11, Math.round(s * 1.1))}px Fell, Georgia, serif`;
  g.textAlign = 'center';
  for (const [t, x, y] of LUOGHI[nome] || []) {
    const [px, py] = Q(x, y);
    g.lineWidth = 3; g.strokeStyle = 'rgba(236,230,216,.9)'; g.strokeText(t, px, py); g.fillStyle = '#1d1a16'; g.fillText(t, px, py);
  }
  // La meta
  if (meta && meta.mappa === nome) {
    const [px, py] = Q(meta.x, meta.y);
    g.beginPath(); g.moveTo(px, py - 9); g.lineTo(px + 9, py); g.lineTo(px, py + 9); g.lineTo(px - 9, py); g.closePath();
    g.fillStyle = '#7fa7c9'; g.fill(); g.strokeStyle = '#1d1a16'; g.lineWidth = 1.5; g.stroke();
  }
  // Lena
  const [lx, ly] = Q(stato.x, stato.y);
  g.beginPath(); g.arc(lx, ly, 5.5, 0, Math.PI * 2); g.fillStyle = '#f6f1e4'; g.fill(); g.strokeStyle = '#1d1a16'; g.lineWidth = 2; g.stroke();
}
/* Aggiunge la scheda «Mappa» al Taccuino di ../js/taccuino.js, senza cambiarlo. */
window.addEventListener('load', () => {
  const orig = window.disegnaTaccuino;
  if (typeof orig !== 'function') return;
  window.disegnaTaccuino = function () {
    if (schedaTaccuino !== 'mappa') return orig();
    document.querySelectorAll('.tac-scheda').forEach(b => {
      const on = b.dataset.scheda === 'mappa';
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
    });
    disegnaMappaTaccuino(document.getElementById('taccuino-corpo'));
  };
});
