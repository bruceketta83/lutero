/* ==========================================================================
   IL MONDO — MOTORE
   Versione "gioco di ruolo online" di Inchiostro e Tempesta:
   - mappa a caselle vista dall'alto in diagonale, Lena cammina dove vuole;
   - i personaggi girano per la città e ogni tanto parlano da soli;
   - si parla per parole chiave (scritte o toccate), come nei giochi online;
   - dentro le case il tetto sparisce.
   La storia è la stessa del punta-e-clicca: ../js/stanze.js usa le funzioni
   di questo file (dialogo, conversa, leggi, prendi, fonte, cambiaStanza…).
   ========================================================================== */
const $ = (id) => document.getElementById(id);
const RADICE = '../';
const VEL_LENA = 3.4;        // caselle al secondo
const VEL_PERSONA = 1.3;
const DURATA_POSA = 150;     // millisecondi per posa della camminata

const stato = {
  idStanza: null, stanza: null, idMappa: null,
  x: 0, y: 0, verso: 1, cammina: null, dissolvenza: null,
  visti: {}, flag: {}, borsa: [], fonti: [], nomi: {},
};
let mappa = null;
let persone = [];
let interlocutore = null;
const camera = { x: 0, y: 0, pronta: false };
const diario = [];
const ridotto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const testoPiano = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };

/* ---------- Salvataggio (a parte da quello del punta-e-clicca) ---------- */
const SALVA_KEY = 'lutero-mondo-v1';
function salva() {
  if (!stato.idMappa) return;
  try {
    localStorage.setItem(SALVA_KEY, JSON.stringify({
      mappa: stato.idMappa, x: Math.floor(stato.x), y: Math.floor(stato.y), stanza: stato.idStanza,
      flag: stato.flag, visti: stato.visti, borsa: stato.borsa, fonti: stato.fonti, nomi: stato.nomi,
    }));
  } catch (e) { /* niente salvataggio: si gioca lo stesso */ }
}
function caricaSalvataggio() {
  try {
    const d = JSON.parse(localStorage.getItem(SALVA_KEY) || 'null');
    return d && MAPPE[d.mappa] && STANZE[d.stanza] ? d : null;
  } catch (e) { return null; }
}
function cancellaSalvataggio() { try { localStorage.removeItem(SALVA_KEY); } catch (e) { /* niente */ } }

/* ---------- Funzioni usate dalla storia (stesse del motore punta-e-clicca) ---------- */
const flag = (k) => !!stato.flag[k];
const setFlag = (k) => { stato.flag[k] = true; salva(); };

function avviso(testo, ms = 2400) {
  const a = $('avviso-borsa');
  a.textContent = testo;
  a.hidden = false;
  clearTimeout(avviso.t);
  avviso.t = setTimeout(() => { a.hidden = true; }, ms);
}
function prendi(id, nome) {
  if (!stato.borsa.includes(id)) stato.borsa.push(id);
  stato.nomi[id] = nome;
  salva();
  avviso(`Nella borsa: ${nome}`, 2200);
}
function lascia(id) { stato.borsa = stato.borsa.filter(x => x !== id); salva(); }
function fonte(id) {
  if (stato.fonti.includes(id)) return;
  stato.fonti.push(id);
  salva();
  if (typeof avvisoFonte === 'function') avvisoFonte(id);
}
/* Nella mappa i personaggi si vedono o no in base alla storia, a ogni fotogramma. */
function disegnaPersonaggi() { /* niente da fare */ }

/* ---------- Dialogo: riquadro in basso, fumetto sopra la testa, diario ---------- */
const STAMPA_MS = 22;
let stampa = null;
function finisciStampa() {
  if (!stampa) return;
  clearTimeout(stampa.timer);
  for (const n of stampa.lettere) n.style.visibility = '';
  stampa = null;
}
function dialogo(chi, testo, scelte = []) {
  finisciStampa();
  $('chi').textContent = chi || '';
  $('dialogo').classList.remove('chiuso');
  ritratto(chi);
  const box = $('testo');
  box.innerHTML = testo;
  if (testo) { annota(chi, testo); fumetto(chi, testo); }
  const lettere = [];
  const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  const nodi = [];
  while (walker.nextNode()) nodi.push(walker.currentNode);
  for (const t of nodi) {
    const frag = document.createDocumentFragment();
    for (const ch of t.textContent) {
      const sp = document.createElement('span');
      sp.className = 'l'; sp.textContent = ch; sp.style.visibility = 'hidden';
      frag.appendChild(sp); lettere.push(sp);
    }
    t.replaceWith(frag);
  }
  const subito = ridotto() || letturaSubito();
  if (typeof letturaSuDialogo === 'function') letturaSuDialogo(chi, testo);
  const sc = $('scelte');
  sc.innerHTML = '';
  nascondiArgomenti();
  const mostraScelte = () => {
    for (const s of scelte) {
      const b = document.createElement('button');
      b.textContent = s.testo;
      b.addEventListener('click', s.fai);
      sc.appendChild(b);
    }
    if (!scelte.length) mostraArgomenti();
  };
  if (subito) { for (const n of lettere) n.style.visibility = ''; mostraScelte(); return; }
  let i = 0;
  stampa = { lettere, timer: 0 };
  const avanti = () => {
    if (!stampa) return;
    for (let k = 0; k < 2 && i < lettere.length; k++) lettere[i++].style.visibility = '';
    if (i < lettere.length) stampa.timer = setTimeout(avanti, STAMPA_MS * 2);
    else { stampa = null; mostraScelte(); }
  };
  stampa.fine = mostraScelte;
  avanti();
}
function variante(id, lista) {
  const n = stato.visti[id] || 0;
  stato.visti[id] = n + 1;
  return lista[n % lista.length];
}
function conversa(battute, poi) {
  let i = 0;
  const mostra = () => {
    const [chi, testo] = battute[i];
    const ultima = i === battute.length - 1;
    dialogo(chi, testo, [{ testo: ultima ? 'Continua' : 'Continua ⟶', fai: (e) => {
      e.stopPropagation();
      if (ultima) { $('scelte').innerHTML = ''; if (poi) poi(); else mostraArgomenti(); } else { i++; mostra(); }
    } }]);
  };
  mostra();
}
function leggi(titolo, html, poi) {
  $('foglio-titolo').textContent = titolo;
  $('foglio-testo').innerHTML = html;
  $('foglio-box').hidden = false;
  $('foglio-testo').scrollTop = 0;
  leggi.poi = poi;
  annota('', `📄 ${titolo}`);
  if (typeof letturaSuFoglio === 'function') letturaSuFoglio(titolo, html);
  $('foglio-chiudi').focus({ preventScroll: true });
}
function chiudiFoglio() {
  $('foglio-box').hidden = true;
  const poi = leggi.poi; leggi.poi = null;
  if (poi) poi();
}
function apriGlossario(parola) {
  $('glossario-parola').textContent = parola[0].toUpperCase() + parola.slice(1);
  $('glossario-testo').textContent = GLOSSARIO[parola] || '';
  $('glossario').hidden = false;
  $('glossario-chiudi').focus();
}

/* Ritratto di chi parla: il volto dall'immagine del personaggio. */
function ritratto(chi) {
  const r = $('ritratto');
  let src = null;
  if (PROTAGONISTI[chi]) src = PROTAGONISTI[chi].ferma;
  else for (const s of Object.values(STANZE)) for (const p of s.personaggi || []) if (p.nome === chi) src = p.img;
  if (!src) { const a = ABITANTI.find(q => q.nome === chi && haImmagine(q)); if (a) src = `img/chars/${a.id}.webp`; }
  if (!src) { r.hidden = true; return; }
  r.style.backgroundImage = `url("${RADICE}${src}")`;
  r.hidden = false;
}

/* Diario: tutto quello che si dice resta scritto, come nei giochi online. */
function annota(chi, testo) {
  const t = testoPiano(testo);
  if (!t) return;
  const ultimo = diario[diario.length - 1];
  if (ultimo && ultimo.chi === chi && ultimo.testo === t) return;
  diario.push({ chi, testo: t });
  if (diario.length > 120) diario.shift();
}

/* Fumetto sopra la testa di chi parla (frase breve). */
function fumetto(chi, testo, ms) {
  const t = testoPiano(testo);
  if (!t) return;
  const breve = t.length > 110 ? t.slice(0, 107).replace(/\s+\S*$/, '') + '…' : t;
  const durata = ms || Math.min(7000, 2200 + breve.length * 45);
  if (chi === protagonista()) { if (t.length > 120) return; lena.fumetto = { testo: breve, fino: performance.now() + durata }; return; }
  const p = persone.find(q => q.nome === chi && q.visibile);
  if (p) p.fumetto = { testo: breve, fino: performance.now() + durata };
}

/* ---------- Mappa: caselle, zone, chi blocca il passo ---------- */
const idx = (x, y) => y * mappa.w + x;
const dentro = (x, y) => x >= 0 && y >= 0 && x < mappa.w && y < mappa.h;
const zonaDi = (x, y) => dentro(x, y) ? mappa.zona[idx(x, y)] : null;
const attivo = (o) => !o.se || o.se();
const oggettoStoria = (key) => {
  if (!key) return null;
  const [s, id] = key.split(':');
  return (STANZE[s]?.oggetti || []).find(o => o.id === id) || null;
};

/* Prepara una mappa una volta: griglie degli oggetti, porte, varchi. */
function preparaMappa(m) {
  if (m.pronta) return;
  const N = m.w * m.h;
  m.propA = new Array(N).fill(null);
  m.portaA = new Array(N).fill(null);
  m.varcoA = new Array(N).fill(null);
  m.pareteA = new Array(N).fill(null);
  for (const p of m.props) {
    p.ogg = p.ogg || null;
    p.zonaOgg = p.ogg ? p.ogg.split(':')[0] : m.zona[p.y * m.w + p.x];
    for (let y = p.y; y < p.y + p.d; y++) for (let x = p.x; x < p.x + p.w; x++) m.propA[y * m.w + x] = p;
  }
  for (const p of m.porte) m.portaA[p.y * m.w + p.x] = p;
  for (const v of m.varchi) for (const [x, y] of v.caselle) m.varcoA[y * m.w + x] = v;
  for (const p of m.pareti) { p.zonaOgg = p.ogg ? p.ogg.split(':')[0] : null; m.pareteA[p.y * m.w + p.x] = p; }
  // Case a due piani: per ogni muro, il piano terra e le facce sulla strada (dove il piano sporge).
  m.casaA = new Array(N).fill(null);
  for (const e of m.edifici || []) {
    if (e.piani !== 2) continue;
    for (let y = e.y0; y <= e.y1; y++) for (let x = e.x0; x <= e.x1; x++) {
      if (x !== e.x0 && x !== e.x1 && y !== e.y0 && y !== e.y1) continue;
      const i = y * m.w + x;
      const prima = m.casaA[i];
      m.casaA[i] = { terra: e.terra, sx: y === e.y1 || !!prima?.sx, dx: x === e.x1 || !!prima?.dx, h1: CASA.h1, h: CASA.h1 + CASA.h2 };
    }
  }
  for (const v of m.varchi) for (const [x, y] of v.caselle) { const c = m.casaA[y * m.w + x]; if (c) v.casa = c; }
  m.pronta = true;
}

function libera(x, y, per) {
  if (!dentro(x, y)) return false;
  const i = idx(x, y);
  if (mappa.suolo[i] === 'vuoto' || mappa.muro[i] || mappa.portaA[i]) return false;
  const pr = mappa.propA[i];
  if (pr && !pr.piatto && attivo(pr)) return false;
  if (per) {
    if (mappa.varcoA[i]) return false;
    if (mappa.zona[i] !== per.zona) return false;
  }
  return true;
}

/* Percorso più breve (8 direzioni, senza tagliare gli angoli dei muri). */
const DIR8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function cerca(sx, sy, meta, per, maxCosto = Infinity) {
  const W = mappa.w, N = W * mappa.h;
  const g = new Float32Array(N).fill(Infinity);
  const da = new Int32Array(N).fill(-1);
  const chiuso = new Uint8Array(N);
  const start = sy * W + sx;
  if (meta(sx, sy)) return [];
  g[start] = 0;
  const heap = [[0, start]];
  const push = (n) => { heap.push(n); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0]; const last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length) {
    const [, cur] = pop();
    if (chiuso[cur]) continue;
    chiuso[cur] = 1;
    const cx = cur % W, cy = (cur / W) | 0;
    if (cur !== start && meta(cx, cy)) {
      const out = [];
      for (let n = cur; n !== start; n = da[n]) out.push([n % W, (n / W) | 0]);
      return out.reverse();
    }
    // Oltre un varco verso un'altra mappa non si va: ci si arriva e basta.
    if (cur !== start && mappa.varcoA[cur] && mappa.varcoA[cur].vai) continue;
    for (const [dx, dy] of DIR8) {
      const nx = cx + dx, ny = cy + dy;
      if (!libera(nx, ny, per)) continue;
      if (dx && dy && (!libera(cx + dx, cy, per) || !libera(cx, cy + dy, per))) continue;
      const ng = g[cur] + (dx && dy ? 1.414 : 1);
      if (ng > maxCosto) continue;
      const ni = ny * W + nx;
      if (ng < g[ni]) { g[ni] = ng; da[ni] = cur; push([ng, ni]); }
    }
  }
  return null;
}

/* ---------- Persone sulla mappa ---------- */
const lena = { fumetto: null, posa: 0 };
const immagini = {};
function immagine(src) {
  if (!immagini[src]) { const i = new Image(); i.src = RADICE + src; immagini[src] = i; }
  return immagini[src];
}
const LENA_FERMA = 'img/chars/lena.webp';
const LENA_POSE = [1, 2, 3, 4, 5, 6, 7, 8].map(i => `img/chars/lena-cammina-${i}.webp`);
/* Chi gioca: Martin nel prologo (mappa della Turingia, 1505), poi Lena. */
const PROTAGONISTI = {
  Lena: { ferma: LENA_FERMA, pose: LENA_POSE, alto: 1 },
  Martin: { ferma: 'img/chars/martin-giovane.webp', pose: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `img/chars/martin-giovane-cammina-${i}.webp`), alto: 1.17 },   // GRAFICA.md, sezione 4
};
function protagonista() { return ['turingia', 'erfurt'].includes(stato.idMappa) ? 'Martin' : 'Lena'; }

function nuovaPersona(d) {
  return {
    ...d, px: d.x + 0.5, py: d.y + 0.5, tx: d.x, ty: d.y, casa: [d.x, d.y],
    passi: [], dest: null, attesa: 1 + Math.random() * 4, fumetto: null, visibile: true,
    prossimaFrase: performance.now() + 6000 + Math.random() * 12000,
  };
}
function creaPersone(idMappa) {
  const out = [];
  for (const [key, pos] of Object.entries(PERSONE)) {
    if (pos.mappa !== idMappa) continue;
    const [sid, pid] = key.split(':');
    const p = STANZE[sid].personaggi.find(q => q.id === pid);
    if (!p) continue;
    const arg = pos.argomenti || pid;
    out.push(nuovaPersona({
      id: pid, nome: p.nome, img: p.img, alto: pos.alto || p.alto || 1, x: pos.x, y: pos.y,
      raggio: pos.raggio || 0, z: pos.z || 0, sposta: pos.sposta || null, zona: MAPPE[idMappa].zona[pos.y * MAPPE[idMappa].w + pos.x],
      storia: p, se: () => (!p.se || p.se()) && (!pos.se || pos.se()),
      argomenti: ARGOMENTI_STORIA[arg] || {}, frasi: FRASI_STORIA[arg] || [], verso: p.verso || 1,
    }));
  }
  for (const a of ABITANTI) {
    if (a.mappa !== idMappa) continue;
    out.push(nuovaPersona({
      ...a, alto: a.aspetto.alto || 1, z: 0, raggio: a.raggio || 0, abitante: a,
      img: haImmagine(a) ? `img/chars/${a.id}.webp` : null,
      zona: MAPPE[idMappa].zona[a.y * MAPPE[idMappa].w + a.x], verso: a.verso || 1,
    }));
  }
  return out;
}
const occupata = (x, y, chi) => (Math.floor(stato.x) === x && Math.floor(stato.y) === y) ||
  persone.some(q => q !== chi && q.visibile && ((q.tx === x && q.ty === y) || (q.dest && Math.floor(q.dest[0]) === x && Math.floor(q.dest[1]) === y)));
const versoSchermo = (dx, dy) => (dx - dy) > 0.01 ? 1 : ((dx - dy) < -0.01 ? -1 : 0);
const distanza = (p) => Math.max(Math.abs(p.px - stato.x), Math.abs(p.py - stato.y));

function aggiornaPersona(p, dt, ora) {
  p.visibile = !p.se || p.se();
  if (!p.visibile) return;
  // Chi parla con Lena si ferma e la guarda.
  if (interlocutore === p) {
    if (distanza(p) > 4.5) { interlocutore = null; nascondiArgomenti(); }
    else if (!p.dest) { const v = versoSchermo(stato.x - p.px, stato.y - p.py); if (v) p.verso = v; return; }
  }
  if (!p.dest && p.passi.length) {
    const [nx, ny] = p.passi[0];
    if (occupata(nx, ny, p)) { p.passi = []; p.attesa = 1; return; }
    p.passi.shift();
    p.dest = [nx + 0.5, ny + 0.5];
    const v = versoSchermo(p.dest[0] - p.px, p.dest[1] - p.py); if (v) p.verso = v;
  }
  if (p.dest) {
    const dx = p.dest[0] - p.px, dy = p.dest[1] - p.py, d = Math.hypot(dx, dy), s = VEL_PERSONA * dt;
    if (d <= s) { p.px = p.dest[0]; p.py = p.dest[1]; p.tx = Math.floor(p.px); p.ty = Math.floor(p.py); p.dest = null; }
    else { p.px += dx / d * s; p.py += dy / d * s; }
    return;
  }
  if (p.raggio > 0 && interlocutore !== p) {
    p.attesa -= dt;
    if (p.attesa <= 0) {
      p.attesa = 2.5 + Math.random() * 5;
      for (let t = 0; t < 6; t++) {
        const tx = p.casa[0] + Math.round((Math.random() * 2 - 1) * p.raggio);
        const ty = p.casa[1] + Math.round((Math.random() * 2 - 1) * p.raggio);
        if ((tx === p.tx && ty === p.ty) || !libera(tx, ty, p) || occupata(tx, ty, p)) continue;
        const via = cerca(p.tx, p.ty, (x, y) => x === tx && y === ty, p, p.raggio * 3);
        if (via && via.length) { p.passi = via; break; }
      }
    }
  }
  // Le frasi da sole sopra la testa non si mostrano più (niente scritte sopra le persone).
  return;
  // Ogni tanto dice qualcosa, se Lena è vicina.
  if (ora > p.prossimaFrase) {
    p.prossimaFrase = ora + 9000 + Math.random() * 14000;
    if (p.frasi?.length && distanza(p) < 7 && !stampa && !$('scelte').children.length && interlocutore !== p) {
      p.fumetto = { testo: p.frasi[Math.floor(Math.random() * p.frasi.length)], fino: ora + 3500 };
    }
  }
}

/* ---------- Lena cammina ---------- */
const sceltaInSospeso = () => $('scelte').children.length > 0;
const pannelloAperto = () => !$('foglio-box').hidden || !$('glossario').hidden || !$('mini').hidden || !$('taccuino').hidden || !$('lettura').hidden || !$('borsa').hidden || !$('diario').hidden;
function avvisaScelta() {
  const sc = $('scelte');
  sc.classList.remove('scuoti'); void sc.offsetWidth; sc.classList.add('scuoti');
}

function uscitaVarco(v) {
  const id = v.uscite[stato.idStanza];
  if (!id) return null;
  return (STANZE[stato.idStanza].uscite || []).find(u => u.id === id) || null;
}
const apertaUscita = (u) => !u.aperta || u.aperta();
const chiusaUscita = (u) => u.chiusa || ['Non posso andare di là, per ora.'];

/* passi: caselle da attraversare. poi: cosa fare all'arrivo. */
/* Il riquadro del dialogo si riduce a una riga mentre Lena cammina (se non c'è una scelta). */
function riduciDialogo() {
  if (!sceltaInSospeso() && !stampa && passiFatti >= 1) $('dialogo').classList.add('chiuso');
}
let passiFatti = 0;
function avviaCammino(passi, poi) {
  passiFatti = passi.length;
  if (passi.length) riduciDialogo();
  const prima = stato.cammina;
  stato.cammina = { passi, poi, dest: prima && prima.dest ? prima.dest : null, t0: performance.now() };
  if (!stato.cammina.dest && !passi.length) { stato.cammina = null; if (poi) poi(); }
}
function partenza() {
  const c = stato.cammina;
  if (c && c.dest) return [Math.floor(c.dest[0]), Math.floor(c.dest[1])];
  return [Math.floor(stato.x), Math.floor(stato.y)];
}
function aggiornaLena(dt) {
  const c = stato.cammina;
  if (!c || stato.dissolvenza) return;
  let resto = dt * VEL_LENA * (MONDO.veloce || 1);
  while (resto > 0 && stato.cammina === c) {
    if (!c.dest) {
      if (!c.passi.length) { stato.cammina = null; if (c.poi) c.poi(); return; }
      const [nx, ny] = c.passi[0];
      const v = mappa.varcoA[idx(nx, ny)];
      if (v) {
        const u = uscitaVarco(v);
        if (u && !apertaUscita(u)) {
          stato.cammina = null;
          dialogo(protagonista(), variante('uscita-' + u.id, chiusaUscita(u)));
          return;
        }
      }
      c.passi.shift();
      c.dest = [nx + 0.5, ny + 0.5];
      const vv = versoSchermo(c.dest[0] - stato.x, c.dest[1] - stato.y); if (vv) stato.verso = vv;
    }
    const dx = c.dest[0] - stato.x, dy = c.dest[1] - stato.y, d = Math.hypot(dx, dy);
    if (d <= resto) {
      stato.x = c.dest[0]; stato.y = c.dest[1]; resto -= d; c.dest = null;
      arrivo(c);
    } else { stato.x += dx / d * resto; stato.y += dy / d * resto; resto = 0; }
  }
}
/* Lena arriva su una casella: cambia zona? è un varco verso un'altra mappa? */
function arrivo(c) {
  const x = Math.floor(stato.x), y = Math.floor(stato.y);
  const v = mappa.varcoA[idx(x, y)];
  if (v && v.vai) {
    const u = uscitaVarco(v);
    if (!u || apertaUscita(u)) {
      stato.cammina = null;
      // Da Jüterbog a piedi, con le prove: è il ritorno (come con il carro di Hans), si va in tipografia.
      if (v.vai.mappa === 'wittenberg' && flag('lettera') && !flag('ritorno')) { setFlag('ritorno'); cambiaStanza('tipografia'); return; }
      teletrasporta(v.vai.mappa, v.vai.x, v.vai.y); return;
    }
  }
  const z = zonaDi(x, y);
  if (z && z !== stato.idStanza) entraZona(z);
  void c;
}

function entraZona(id) {
  const s = STANZE[id];
  if (!s) return;
  stato.idStanza = id;
  stato.stanza = s;
  aggiornaTitolo();
  const t = s.ingresso ? s.ingresso() : '';
  if (t) dialogo(protagonista(), t);
  salva();
}
function aggiornaTitolo() {
  const s = stato.stanza;
  if (!s) return;
  if ($('luogo').textContent !== s.luogo) $('luogo').textContent = s.luogo;
  const d = typeof s.data === 'function' ? s.data() : s.data;
  if ($('data').textContent !== d) $('data').textContent = d;
}

/* Cambio di mappa o salto in una stanza, con dissolvenza al nero. */
function caricaMappa(id) {
  mappa = MAPPE[id];
  preparaMappa(mappa);
  stato.idMappa = id;
  persone = creaPersone(id);
  interlocutore = null;
  impronte.length = 0; polvere.length = 0; fumi.length = 0;
}
function teletrasporta(idMappa, x, y, poi) {
  stato.cammina = null;
  if (typeof Suoni !== 'undefined') Suoni.porta();
  $('scelte').innerHTML = '';
  const fai = () => {
    if (idMappa !== stato.idMappa) caricaMappa(idMappa);
    stato.x = x + 0.5; stato.y = y + 0.5;
    camera.pronta = false;
    interlocutore = null;
    lena.fumetto = null;   // la frase del luogo di prima non resta sopra la testa
    nascondiArgomenti();
    entraZona(zonaDi(x, y));
    if (poi) poi();
  };
  if (ridotto() || MONDO.veloce > 1) { fai(); return; }
  stato.dissolvenza = { t0: performance.now(), fai, fatto: false };
}
function cambiaStanza(id) {
  const a = ARRIVI[id];
  if (!a) return;
  teletrasporta(a.mappa, a.x, a.y);
}

/* ---------- Toccare: persone, oggetti, porte, varchi ---------- */
const vicini = (x, y) => DIR8.map(([dx, dy]) => [x + dx, y + dy]);
function metePer(b) {
  if (b.tipo === 'persona') {
    const p = b.ref;
    return (x, y) => Math.max(Math.abs(x - p.tx), Math.abs(y - p.ty)) === 1 && zonaDi(x, y) === p.zona;
  }
  if (b.tipo === 'prop') {
    const p = b.ref, set = new Set();
    for (let y = p.y; y < p.y + p.d; y++) for (let x = p.x; x < p.x + p.w; x++) {
      if (p.piatto) set.add(idx(x, y));
      for (const [vx, vy] of vicini(x, y)) if (dentro(vx, vy) && zonaDi(vx, vy) === p.zonaOgg) set.add(idx(vx, vy));
    }
    return (x, y) => set.has(idx(x, y));
  }
  if (b.tipo === 'parete' || b.tipo === 'porta') {
    const p = b.ref;
    const z = b.tipo === 'porta' ? (stato.idStanza === p.dentro ? p.dentro : p.fuori) : p.zonaOgg;
    const set = new Set();
    for (const [vx, vy] of vicini(p.x, p.y)) if (dentro(vx, vy) && zonaDi(vx, vy) === z) set.add(idx(vx, vy));
    return (x, y) => set.has(idx(x, y));
  }
  if (b.tipo === 'varco') { const [vx, vy] = b.casella; return (x, y) => x === vx && y === vy; }
  if (b.tipo === 'casella') { const [vx, vy] = b.casella; return (x, y) => x === vx && y === vy; }
  return () => false;
}
function guarda(x, y) { const v = versoSchermo(x - stato.x, y - stato.y); if (v) stato.verso = v; }

function vaiE(b, tentativo = 0) {
  if (stato.dissolvenza) return;
  if (sceltaInSospeso()) { avvisaScelta(); return; }
  const meta = metePer(b);
  const [sx, sy] = partenza();
  const via = cerca(sx, sy, meta);
  if (!via) {
    if (b.tipo !== 'casella') dialogo(protagonista(), 'Da qui non ci arrivo.');
    return;
  }
  if (b.tipo === 'persona') b.ref.fermoPer = performance.now() + 8000;
  avviaCammino(via, () => {
    const x = Math.floor(stato.x), y = Math.floor(stato.y);
    if (!meta(x, y)) {
      // La persona si è spostata: si riprova un paio di volte.
      if (b.tipo === 'persona' && tentativo < 3) vaiE(b, tentativo + 1);
      return;
    }
    agisci(b);
  });
}

function agisci(b) {
  if (b.tipo === 'persona') {
    const p = b.ref;
    p.passi = []; p.dest = null;
    guarda(p.px, p.py);
    const v = versoSchermo(stato.x - p.px, stato.y - p.py); if (v) p.verso = v;
    interlocutore = p;
    if (p.storia) p.storia.parla();
    else dialogo(p.nome, variante('saluto-' + p.id, p.abitante.saluto || ['…']));
    return;
  }
  if (b.tipo === 'prop' || b.tipo === 'parete') {
    const p = b.ref;
    guarda(p.x + (p.w || 1) / 2, p.y + (p.d || 1) / 2);
    const o = oggettoStoria(p.ogg);
    if (!o) return;
    if (o.azione) o.azione(); else dialogo(protagonista(), variante(o.id, o.testo));
    return;
  }
  if (b.tipo === 'porta') {
    const p = b.ref;
    guarda(p.x + 0.5, p.y + 0.5);
    if (stato.idStanza === p.dentro) {
      const u = (STANZE[p.dentro].uscite || []).find(q => q.id === p.uscita);
      if (u && !apertaUscita(u)) { dialogo(protagonista(), variante('uscita-' + u.id, chiusaUscita(u))); return; }
      teletrasporta(stato.idMappa, p.esci[0], p.esci[1]);
      return;
    }
    const o = oggettoStoria(p.ogg);
    if (o && o.azione) o.azione();
  }
}

/* ---------- Parlare per parole chiave ---------- */
function interlocutorePer() {
  if (interlocutore && interlocutore.visibile && distanza(interlocutore) <= 4.5) return interlocutore;
  let best = null, bd = 4.5;
  for (const p of persone) { if (!p.visibile) continue; const d = distanza(p); if (d <= bd) { bd = d; best = p; } }
  return best;
}
function chiaviArgomenti(p) { return Object.keys(p.argomenti || {}); }
function trovaArgomento(p, parola) {
  const w = norm(parola);
  if (!w) return null;
  for (const k of chiaviArgomenti(p)) {
    const cand = [k, ...(SINONIMI[k] || [])].map(norm);
    for (const c of cand) {
      if (w === c) return k;
      if (w.length >= 4 && c.length >= 4 && (w.includes(c) || c.includes(w))) return k;
    }
  }
  return null;
}
function dici(parola) {
  const testo = String(parola).trim();
  if (!testo) return;
  if (sceltaInSospeso()) { avvisaScelta(); return; }
  annota(protagonista(), testo);
  lena.fumetto = { testo, fino: performance.now() + 2600 };
  const p = interlocutorePer();
  const w = norm(testo);
  if (!p) {
    dialogo(protagonista(), 'Non c\'è nessuno abbastanza vicino da sentirmi. Devo avvicinarmi a qualcuno.');
    return;
  }
  interlocutore = p;
  const v = versoSchermo(stato.x - p.px, stato.y - p.py); if (v) p.verso = v;
  guarda(p.px, p.py);
  if (SALUTI.some(s => w === s || w.startsWith(s + ' '))) {
    if (p.storia) p.storia.parla();
    else dialogo(p.nome, variante('saluto-' + p.id, p.abitante.saluto || ['…']));
    return;
  }
  if (CONGEDI.some(s => w === s || w.startsWith(s))) {
    dialogo(p.nome, variante('congedo', ['Va\' con Dio.', 'A presto, ragazza.', 'Che Dio ti accompagni.']));
    interlocutore = null;
    nascondiArgomenti();
    return;
  }
  const k = trovaArgomento(p, testo);
  if (k) {
    const r = p.argomenti[k];
    dialogo(p.nome, typeof r === 'function' ? r() : r);
    return;
  }
  // Una parola del glossario: la spiegazione è nel glossario.
  const voce = Object.keys(GLOSSARIO).find(g => norm(g) === w || (w.length >= 5 && norm(g).startsWith(w.slice(0, 5))));
  const nonSo = p.storia || chiaviArgomenti(p).length
    ? variante('non-so', ['Di questo non so niente.', 'Non saprei, ragazza. Chiedi a qualcun altro.', 'Mm. Non è cosa mia.'])
    : variante('non-so-comparsa', ['Lasciami stare, ragazza.', 'Non ho tempo.']);
  dialogo(p.nome, voce ? `${nonSo}<br><em>Nel glossario: ${gl(voce)}.</em>` : nonSo);
}

/* Parole da toccare, per chi gioca sul telefono. */
function mostraArgomenti() {
  // Niente parole da toccare sotto il dialogo: si parla toccando le persone o scrivendo.
  nascondiArgomenti();
  return;
  const box = $('argomenti');
  const p = interlocutorePer();
  if (!p || sceltaInSospeso()) { nascondiArgomenti(); return; }
  const chiavi = chiaviArgomenti(p).slice(0, 6);
  box.innerHTML = `<span class="arg-chi">Chiedi a ${p.nome}:</span>`;
  for (const k of [...chiavi, 'arrivederci']) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = k[0].toUpperCase() + k.slice(1);
    b.addEventListener('click', (e) => { e.stopPropagation(); dici(k); });
    box.appendChild(b);
  }
  box.hidden = false;
}
function nascondiArgomenti() { const b = $('argomenti'); if (b) { b.hidden = true; b.innerHTML = ''; } }

/* ---------- Disegno del mondo ---------- */
let cv, ctx, dpr = 1, scala = 0, larg = 0, alt = 0, scalaFuori = 1, scalaDentro = 1.5;
let bersagli = [];
let mostraTutto = 0;
let sopra = null;       // cosa c'è sotto il puntatore (desktop)
let segno = null;       // dove ha toccato il giocatore
const gocce = [];

function ridimensiona() {
  const box = $('scena-box');
  larg = box.clientWidth; alt = box.clientHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.max(1, Math.round(larg * dpr)); cv.height = Math.max(1, Math.round(alt * dpr));
  cv.style.width = larg + 'px'; cv.style.height = alt + 'px';
  // Visuale: fuori si vedono circa 9 caselle in larghezza, dentro le case circa 6.
  // Una casella è larga TW (64): 9 caselle = 576, 6 caselle = 384.
  // Conta la larghezza; l'altezza limita solo le finestre molto basse e larghe.
  scalaFuori = Math.max(0.5, Math.min(3, larg / (9 * TW), alt / 200));
  scalaDentro = Math.max(0.75, Math.min(4, larg / (6 * TW), alt / 150));
  if (!scala || scala === 1) scala = scalaFuori;
}

function zonaAperta() { return ['mercato', 'cortile', 'chiesa', 'confine', 'jueterbog', 'campi', 'tempesta', 'erfurt', 'grimma', 'lipsia-mercato', 'tommaso', 'castello', 'incrocio'].includes(stato.idStanza); }
/* Stagione del capitolo 1 (autunno e dicembre 1517). Nel capitolo 2 è estate: niente pioggia e niente neve. */
const autunno1517 = () => flag('autunno') && !flag('cap2');
const neve1517 = () => flag('mappa') && !flag('cap2');
/* Prologo: il temporale d'estate sui campi vicino a Stotternheim. */
const temporale = () => stato.idMappa === 'turingia';
/* Lampo: luce bianca su tutto, poi il tuono. forte = il fulmine del voto. */
function lampo(forte) {
  stato.lampo = { t: performance.now(), forte: !!forte };
  if (typeof Suoni !== 'undefined') Suoni.tuono(!!forte);
}

/* Che cosa sta davanti a cosa: ordinamento per scatole sulla mappa. */
function ordina(lista) {
  const n = lista.length;
  const dietro = (a, b) => a.x1 <= b.x0 + 1e-3 || a.y1 <= b.y0 + 1e-3;
  const archi = Array.from({ length: n }, () => []);
  const entr = new Int32Array(n);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const A = lista[i], B = lista[j];
    if (A.r[2] <= B.r[0] || B.r[2] <= A.r[0] || A.r[3] <= B.r[1] || B.r[3] <= A.r[1]) continue;
    let ab;
    if (dietro(A, B)) ab = true;
    else if (dietro(B, A)) ab = false;
    else if (A.dentro && !B.dentro) ab = false;
    else if (B.dentro && !A.dentro) ab = true;
    else ab = (A.x0 + A.x1 + A.y0 + A.y1) <= (B.x0 + B.x1 + B.y0 + B.y1);
    if (ab) { archi[i].push(j); entr[j]++; } else { archi[j].push(i); entr[i]++; }
  }
  const coda = [];
  for (let i = 0; i < n; i++) if (!entr[i]) coda.push(i);
  coda.sort((a, b) => lista[a].k - lista[b].k);
  const out = [];
  while (coda.length) {
    const i = coda.shift(); out.push(lista[i]);
    for (const j of archi[i]) if (!--entr[j]) coda.push(j);
  }
  if (out.length < n) for (const d of lista) if (!out.includes(d)) out.push(d); // cicli: raro
  return out;
}

function disegna(ora) {
  // Dentro una casa la visuale si avvicina, fuori si allontana: passaggio morbido.
  {
    const lx = Math.floor(stato.x), ly = Math.floor(stato.y);
    const inCasa = mappa.tetti.some(t => lx >= t.x0 && lx <= t.x1 && ly >= t.y0 && ly <= t.y1);
    const meta = inCasa ? scalaDentro : scalaFuori;
    scala = ridotto() || Math.abs(meta - scala) < 0.005 ? meta : scala + (meta - scala) * 0.12;
  }
  const k = scala * dpr;
  const R = Math.min(4, Math.max(1, Math.round(k * 2) / 2));
  const t = ora / 1000;
  // Camera su Lena.
  const [lx, ly] = P(stato.x, stato.y);
  const tx = lx - larg / scala / 2, ty = ly - 26 - alt / scala / 2;
  if (!camera.pronta) { camera.x = tx; camera.y = ty; camera.pronta = true; }
  camera.x += (tx - camera.x) * 0.18; camera.y += (ty - camera.y) * 0.18;
  const vx0 = camera.x - TW, vy0 = camera.y - 40, vx1 = camera.x + larg / scala + TW, vy1 = camera.y + alt / scala + 260;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0b0b0b';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(k, 0, 0, k, -camera.x * k, -camera.y * k);

  const lenaX = Math.floor(stato.x), lenaY = Math.floor(stato.y);
  const visibile = (sx, sy) => sx > vx0 && sx < vx1 && sy > vy0 && sy < vy1;

  const tettoNascosto = (tt) => lenaX >= tt.x0 && lenaX <= tt.x1 && lenaY >= tt.y0 && lenaY <= tt.y1;
  const casa = mappa.tetti.filter(tettoNascosto);
  // Dentro una casa: i muri a sud e a est si tagliano bassi, così la stanza si vede.
  const basso = (x, y) => casa.some(tt => (y === tt.y1 && x >= tt.x0 && x <= tt.x1) || (x === tt.x1 && y >= tt.y0 && y <= tt.y1));

  // 1. Suolo
  for (let y = 0; y < mappa.h; y++) for (let x = 0; x < mappa.w; x++) {
    const s = mappa.suolo[idx(x, y)];
    if (s === 'vuoto') continue;
    const [sx, sy] = P(x, y);
    if (!visibile(sx, sy)) continue;
    const sp = spriteSuolo(s, varianteSuolo(s, x, y), R);
    ctx.drawImage(sp.cv, sx - TW / 2 - sp.pad, sy - sp.pad, TW + sp.pad * 2, TH + sp.pad * 2);
  }
  // Neve di dicembre sul terreno all'aperto.
  const neve = neve1517() && zonaAperta();
  if (neve) { ctx.fillStyle = 'rgba(232,228,219,.34)'; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0); }
  // Ombre a terra di muri e oggetti solidi (un solo tracciato: le ombre non si sommano).
  ctx.beginPath();
  for (let y = 0; y < mappa.h; y++) for (let x = 0; x < mappa.w; x++) {
    const m = mappa.muro[idx(x, y)];
    if (!m || m === 'staccionata') continue;
    const [sx, sy] = P(x, y);
    if (!visibile(sx, sy)) continue;
    const casa = mappa.casaA[idx(x, y)];
    ombraBlocco(ctx, x, y, 1, 1, basso(x, y) ? 0.25 : (casa ? 1.6 : 1));
  }
  for (const p of mappa.props) if (OGGETTI_OMBRA.has(p.tipo) && attivo(p) && visibile(...P(p.x, p.y))) ombraBlocco(ctx, p.x + 0.1, p.y + 0.1, p.w - 0.2, p.d - 0.2, 0.6);
  ctx.fillStyle = 'rgba(0,0,0,.24)'; ctx.fill();
  // Orme nella neve, polvere sotto i piedi.
  orme(ora, neve);
  // Oggetti piatti (neve, foglie) e segno del tocco
  for (const p of mappa.props) if (p.piatto && attivo(p)) DISEGNI[p.tipo](ctx, p, t);
  if (segno && ora < segno.fino) {
    const [sx, sy] = P(segno.x + 0.5, segno.y + 0.5);
    if (segno.no) {
      const a = Math.min(1, (segno.fino - ora) / 600);
      ctx.strokeStyle = `rgba(20,16,12,${a})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(sx - 9, sy - 5); ctx.lineTo(sx + 9, sy + 5); ctx.moveTo(sx + 9, sy - 5); ctx.lineTo(sx - 9, sy + 5); ctx.stroke();
      ctx.strokeStyle = `rgba(236,230,216,${a})`; ctx.lineWidth = 2; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(sx, sy, 12, 6, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(236,230,216,${(segno.fino - ora) / 700})`; ctx.lineWidth = 1.5; ctx.stroke();
    }
  }

  // 2. Cose alte: muri, oggetti, persone, tetti, ordinati
  const roba = [];
  const rettangolo = (x0, y0, x1, y1, h) => {
    const a = P(x0, y1), b = P(x1, y0), c = P(x0, y0), d = P(x1, y1);
    return [a[0], c[1] - h, b[0], d[1]];
  };
  for (let y = 0; y < mappa.h; y++) for (let x = 0; x < mappa.w; x++) {
    const i = idx(x, y);
    const m = mappa.muro[i];
    if (!m) continue;
    const [sx, sy] = P(x, y);
    if (!visibile(sx, sy)) continue;
    const b = m !== 'staccionata' && basso(x, y);
    const h = m === 'staccionata' ? 24 : (b ? 12 : (mappa.casaA[idx(x, y)] ? CASA.h1 + CASA.h2 + 8 : MURI[m].h));
    roba.push({ tipo: 'muro', x, y, m, basso: b, x0: x, y0: y, x1: x + 1, y1: y + 1, r: rettangolo(x, y, x + 1, y + 1, h), k: x + y });
  }
  for (const v of mappa.varchi) if (v.arco) for (const [x, y] of v.caselle) {
    if (basso(x, y)) continue;
    const [sx, sy] = P(x, y);
    if (!visibile(sx, sy)) continue;
    const box = v.arco === 'x' ? [x, y + 0.45, x + 1, y + 0.55] : [x + 0.45, y, x + 0.55, y + 1];
    roba.push({ tipo: 'arco', x, y, asse: v.arco, x0: box[0], y0: box[1], x1: box[2], y1: box[3], r: rettangolo(x, y, x + 1, y + 1, (v.casa ? v.casa.h : WH) + 8), k: x + y + 0.5, casa: v.casa });
  }
  for (const p of mappa.props) {
    if (p.piatto || !attivo(p)) continue;
    const [sx, sy] = P(p.x, p.y);
    if (!visibile(sx, sy + 40)) continue;
    const h = altezzaProp(p, p.tipo === 'torre' ? 260 : (p.tipo.startsWith('albero') ? 135 : (p.tipo === 'croce-grande' ? 155 : (p.tipo === 'sbarra' ? 125 : 90))));
    const extra = p.tipo === 'sbarra' && !flag('passaggio') ? 5 : 0;
    roba.push({ tipo: 'prop', ref: p, x0: p.x, y0: p.y, x1: p.x + p.w, y1: p.y + p.d + (extra ? 0 : 0), r: rettangolo(p.x, p.y, p.x + p.w, p.y + p.d + extra, h), k: p.x + p.y + p.w + p.d });
  }
  for (const p of persone) {
    if (!p.visibile) continue;
    const [sx, sy] = P(p.px, p.py);
    if (!visibile(sx, sy)) continue;
    const H = 80 * (p.alto || 1) + (p.z || 0);
    roba.push({ tipo: 'persona', ref: p, x0: p.px - 0.3, y0: p.py - 0.3, x1: p.px + 0.3, y1: p.py + 0.3, r: [sx - 22, sy - H - 4, sx + 22, sy + 6], k: p.px + p.py });
  }
  const [lsx, lsy] = P(stato.x, stato.y);
  const lenaD = { tipo: 'lena', x0: stato.x - 0.3, y0: stato.y - 0.3, x1: stato.x + 0.3, y1: stato.y + 0.3, r: [lsx - 22, lsy - 84, lsx + 22, lsy + 6], k: stato.x + stato.y };
  roba.push(lenaD);
  for (const tt of mappa.tetti) {
    if (tettoNascosto(tt)) continue;
    const r = rettangolo(tt.x0, tt.y0, tt.x1 + 1, tt.y1 + 1, (tt.piani === 2 ? CASA.h1 + CASA.h2 : (MURI[tt.muri] || MURI.pietra).h) + 125);
    if (r[2] < vx0 || r[0] > vx1 || r[3] < vy0 || r[1] > vy1) continue;
    roba.push({ tipo: 'tetto', ref: tt, x0: tt.x0, y0: tt.y0, x1: tt.x1 + 1, y1: tt.y1 + 1, r, k: tt.x1 + tt.y1 + 2, dentro: true });
  }
  // Un tetto copre tutto quello che sta sotto, dentro la casa.
  for (const d of roba) if (d.tipo !== 'tetto') d.dentro = false;
  const ordinati = ordina(roba);
  // Dentro una casa: i tetti delle case davanti che coprono la stanza diventano trasparenti.
  const qui = casa[0];
  const rQui = qui ? rettangolo(qui.x0, qui.y0, qui.x1 + 1, qui.y1 + 1, 0) : null;
  const copreLaStanza = (d) => qui && d.tipo === 'tetto' && !casa.includes(d.ref) &&
    !(d.x1 <= qui.x0 || d.y1 <= qui.y0) &&
    !(d.r[2] <= rQui[0] || rQui[2] <= d.r[0] || d.r[3] <= rQui[1] || rQui[3] <= d.r[1]);
  const davanti = (d) => copreLaStanza(d) || d !== lenaD && d.tipo !== 'persona' &&
    !(d.x1 <= lenaD.x0 + 1e-3 || d.y1 <= lenaD.y0 + 1e-3) &&
    (lenaD.x1 <= d.x0 + 1e-3 || lenaD.y1 <= d.y0 + 1e-3 || d.tipo === 'tetto') &&
    !(d.r[2] <= lenaD.r[0] || lenaD.r[2] <= d.r[0] || d.r[3] <= lenaD.r[1] || lenaD.r[3] <= d.r[1]);

  bersagli = [];
  for (const d of ordinati) {
    // Dentro una casa: quello che sta fuori non si disegna (c'è la nebbia).
    if (qui && d !== lenaD && (d.x1 <= qui.x0 + 0.01 || d.x0 >= qui.x1 + 0.99 || d.y1 <= qui.y0 + 0.01 || d.y0 >= qui.y1 + 0.99)) continue;
    if (qui && d.tipo === 'tetto') continue;
    const trasparente = davanti(d);
    if (trasparente) ctx.globalAlpha = d.tipo === 'tetto' ? 0.25 : 0.38;
    if (d.tipo === 'muro') disegnaMuro(d.x, d.y, d.m, R, d.basso);
    else if (d.tipo === 'arco') arco(ctx, d.x, d.y, d.asse, d.casa);
    else if (d.tipo === 'prop') {
      const hp = disegnaProp(ctx, d.ref, t) || 30;
      // Zona da toccare: alta quanto l'oggetto disegnato, non quanto il rettangolo per l'ordine.
      if (d.ref.ogg) bersagli.push({ tipo: 'prop', ref: d.ref, r: [d.r[0], P(d.ref.x, d.ref.y)[1] - hp, d.r[2], d.r[3]] });
    } else if (d.tipo === 'persona') disegnaPersona(d.ref, t, ora);
    else if (d.tipo === 'lena') disegnaLena(ora);
    else if (d.tipo === 'tetto') { disegnaTetto(ctx, d.ref); d.ref.fumoOra = ora; }
    ctx.globalAlpha = 1;
  }
  fumo(ora, dtDisegno);
  // Le persone si toccano prima degli oggetti.
  for (const p of persone) if (p.visibile) { const [sx, sy] = P(...dove(p)); const H = 76 * (p.alto || 1) + (p.z || 0); bersagli.push({ tipo: 'persona', ref: p, r: [sx - 16, sy - H, sx + 16, sy + 6] }); }

  // 3. Luce e buio
  luci(ora, k);
  // 4. Pioggia d'autunno, neve di dicembre
  meteo(t, k);
  // Grana della carta su tutto.
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = ctx.createPattern(grana(dpr), 'repeat');
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.restore();
  // Contorni azzurri delle porte (azzurro = aiuto, GRAFICA.md): sopra il buio e la carta, così si vedono sempre.
  uscite(ora);
  // Dentro una casa: fuori c'è nebbia scura, si vede solo la stanza.
  nebbia(k);
  // 5. Testi sopra le teste
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  testi(ora, k);
  // 6. Dissolvenza
  if (stato.dissolvenza) {
    const dd = stato.dissolvenza, e = ora - dd.t0;
    if (!dd.fatto && e >= 280) { dd.fatto = true; dd.fai(); }
    const a = e < 280 ? e / 280 : Math.max(0, 1 - (e - 340) / 300);
    ctx.fillStyle = `rgba(0,0,0,${Math.min(1, a)})`; ctx.fillRect(0, 0, cv.width, cv.height);
    if (e > 660) stato.dissolvenza = null;
  }
}

function disegnaMuro(x, y, m, R, basso) {
  if (m === 'staccionata') {
    const lungoX = mappa.muro[idx(x - 1, y)] === 'staccionata' || mappa.muro[idx(x + 1, y)] === 'staccionata';
    staccionata(ctx, x, y, lungoX && !(mappa.muro[idx(x, y - 1)] === 'staccionata' && mappa.muro[idx(x, y + 1)] === 'staccionata'));
    return;
  }
  const [sx, sy] = P(x, y);
  const casa = mappa.casaA[idx(x, y)];
  const po0 = mappa.portaA[idx(x, y)];
  if (basso && po0) {
    // Dentro la casa: dove c'è la porta non resta nessun muretto, solo il contorno azzurro.
    bersagli.push({ tipo: 'porta', ref: po0, r: [sx - TW / 2, sy, sx + TW / 2, sy + TH] });
    return;
  }
  let sp;
  if (casa && !basso) {
    sp = spriteCasa(hash(x, y) % 9, R, { terra: casa.terra, sx: casa.sx, dx: casa.dx, deco: !!(mappa.pareteA[idx(x, y)] || mappa.portaA[idx(x, y)]) });
    ctx.drawImage(sp.cv, sx - TW / 2 - sp.pad, sy - sp.h - sp.pad, TW + sp.pad * 2, TH + sp.h + sp.pad * 2);
    sp = { h: casa.h1 };   // le decorazioni (porte, insegne, finestre) vanno sul piano terra
  } else {
    sp = spriteMuro(casa && casa.terra === 'pietra' ? 'pietra' : m, varianteMuro(m, x, y), R, basso);
    ctx.drawImage(sp.cv, sx - TW / 2 - 1, sy - sp.h - 1, TW + 2, TH + sp.h + 2);
  }
  const pa = mappa.pareteA[idx(x, y)];
  const po = mappa.portaA[idx(x, y)];
  if (basso) {
    // Muro tagliato: la porta resta segnata a terra, così si trova anche da dentro.
    if (po) { poli(ctx, [P(x + 0.2, y + 0.2, 12), P(x + 0.8, y + 0.2, 12), P(x + 0.8, y + 0.8, 12), P(x + 0.2, y + 0.8, 12)], '#3a2d20', INK, 1); bersagli.push({ tipo: 'porta', ref: po, r: [sx - TW / 2, sy - 30, sx + TW / 2, sy + TH] }); }
    return;
  }
  if (pa) { decorazione(ctx, x, y, pa.faccia, pa.disegno, sp.h); if (pa.ogg) bersagli.push({ tipo: 'parete', ref: pa, r: [sx - TW / 2, sy - sp.h, sx + TW / 2, sy + TH] }); }
  if (po) {
    decorazione(ctx, x, y, po.faccia, po.portone ? 'portone' : 'porta', sp.h);
    bersagli.push({ tipo: 'porta', ref: po, r: [sx - TW / 2, sy - sp.h, sx + TW / 2, sy + TH] });
  }
}

/* Immagine di un personaggio, rimpicciolita una volta sola (più nitida). */
const cacheFigure = {};
function figuraScalata(src, hpx) {
  const i = immagine(src);
  if (!i.complete || !i.naturalWidth) return null;
  const k = `${src}:${hpx}`;
  if (cacheFigure[k]) return cacheFigure[k];
  const w = Math.round(hpx * i.naturalWidth / i.naturalHeight);
  let src2 = i, sw = i.naturalWidth, sh = i.naturalHeight;
  // Riduzione a passi: meno sgranata.
  while (sh / 2 > hpx * 1.2) {
    const tmp = document.createElement('canvas');
    tmp.width = Math.round(sw / 2); tmp.height = Math.round(sh / 2);
    const c = tmp.getContext('2d'); c.imageSmoothingQuality = 'high';
    c.drawImage(src2, 0, 0, tmp.width, tmp.height);
    src2 = tmp; sw = tmp.width; sh = tmp.height;
  }
  const out = document.createElement('canvas');
  out.width = Math.max(1, w); out.height = Math.max(1, hpx);
  const c = out.getContext('2d'); c.imageSmoothingQuality = 'high';
  c.drawImage(src2, 0, 0, out.width, out.height);
  cacheFigure[k] = out;
  return out;
}
function disegnaImmagine(src, sx, sy, Hm, verso) {
  const k = scala * dpr;
  const hpx = Math.max(8, Math.round(Hm * k / 6) * 6);
  const f = figuraScalata(src, hpx);
  const Wm = Hm * 560 / 720;
  if (!f) return;
  ctx.save();
  ctx.translate(sx, sy);
  if (verso < 0) ctx.scale(-1, 1);
  ctx.drawImage(f, -Wm / 2, -Hm * (716 / 720), Wm, Hm);
  ctx.restore();
}
/* Ombra di una persona: sotto i piedi, più una parte lunga dal lato opposto alla luce.
   Dentro: la candela o la lampada più vicina. Fuori: il sole da nord-ovest, come per muri e oggetti. */
function ombra(sx, sy, px, py) {
  ctx.beginPath(); ctx.ellipse(sx, sy, 11, 4.5, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fill();
  if (px === undefined) return;
  let dx = 0.55, dy = 0.18, lung = 0.55, forza = 0.22;
  let migliore = null, md = Infinity;
  for (const l of mappa.luci) { const d = Math.hypot(px - l.x, py - l.y); if (d < l.r * 1.4 && d < md) { md = d; migliore = l; } }
  if (migliore && md > 0.05) {
    dx = (px - migliore.x) / md; dy = (py - migliore.y) / md;
    lung = Math.min(1.1, 0.3 + md * 0.28); forza = 0.32;
  }
  const [ex, ey] = P(px + dx * lung, py + dy * lung);
  const [ox, oy] = P(px, py);
  const vx = ex - ox, vy = ey - oy, L = Math.hypot(vx, vy);
  if (L < 1) return;
  ctx.save();
  ctx.translate(sx + vx / 2, sy + vy / 2);
  ctx.rotate(Math.atan2(vy, vx));
  const g = ctx.createLinearGradient(-L / 2, 0, L / 2, 0);
  g.addColorStop(0, `rgba(0,0,0,${forza})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, 0, L / 2 + 6, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* Personaggi non giocanti con la camminata: immagine ferma -> 8 pose (GRAFICA.md, «Camminata da un video»). */
const POSE_CAMMINATA = Object.fromEntries(['kaspar'].map(n =>
  [`img/chars/${n}.webp`, [1, 2, 3, 4, 5, 6, 7, 8].map(i => `img/chars/${n}-cammina-${i}.webp`)]));
function disegnaPersona(p, t, ora) {
  const [sx, sy0] = P(...dove(p));
  const sy = sy0 - (p.z || 0);
  const evid = mostraTutto > ora || sopra === p || interlocutore === p;
  if (evid) { ctx.beginPath(); ctx.ellipse(sx, sy, 15, 6.5, 0, 0, Math.PI * 2); ctx.strokeStyle = ORO; ctx.lineWidth = 1.6; ctx.stroke(); }
  if (p.img) {
    ombra(sx, sy, ...dove(p));
    // Personaggi con la camminata (8 pose da un video): le pose al posto del su e giù.
    const pose = POSE_CAMMINATA[p.img];
    if (p.dest && pose) {
      disegnaImmagine(pose[Math.floor(ora / DURATA_POSA) % pose.length], sx, sy, 80 * (p.alto || 1), p.verso);
      return;
    }
    const bob = p.dest ? Math.abs(Math.sin(t * 9)) * -1.6 : 0;
    disegnaImmagine(p.img, sx, sy + bob, 80 * (p.alto || 1), p.verso);
  } else {
    figura(ctx, sx, sy + (p.dest ? Math.abs(Math.sin(t * 9)) * -1.4 : 0), p.aspetto, p.verso, t);
  }
}
function disegnaLena(ora) {
  const [sx, sy] = P(stato.x, stato.y);
  ombra(sx, sy, stato.x, stato.y);
  const c = stato.cammina;
  const posa = Math.floor(Math.max(0, (c ? ora - c.t0 : 0)) / DURATA_POSA);
  const pr = PROTAGONISTI[protagonista()];
  const src = (c && (c.dest || c.passi.length)) ? pr.pose[posa % pr.pose.length] : pr.ferma;
  // Un passo a ogni mezzo ciclo della camminata.
  if (c && (c.dest || c.passi.length) && posa !== disegnaLena.posa && posa % 4 === 1) {
    if (typeof Suoni !== 'undefined') Suoni.passo(mappa.suolo[idx(Math.floor(stato.x), Math.floor(stato.y))]);
  }
  disegnaLena.posa = posa;
  disegnaImmagine(src, sx, sy, 80 * pr.alto, stato.verso);
}

const AZZURRO = [127, 167, 201];
/* Uscite: solo il contorno della porta, azzurro trasparente (azzurro = aiuto, GRAFICA.md).
   Porte nei muri e archi. I passaggi aperti (strade, sbarra, bordo della mappa) non hanno segno. */
function contorno(pts, a) {
  const [r, g, b] = AZZURRO;
  ctx.save();
  ctx.shadowColor = `rgba(${r},${g},${b},${0.6 * a})`;
  ctx.shadowBlur = 8;
  poli(ctx, pts, null, `rgba(${Math.min(255, r + 60)},${Math.min(255, g + 50)},${Math.min(255, b + 40)},${0.55 * a})`, 2.4);
  ctx.restore();
}
function uscite(ora) {
  const a = ridotto() ? 1 : 0.75 + 0.25 * Math.sin(ora / 420);
  const z = stato.idStanza;
  for (const v of mappa.varchi) {
    if (!v.uscite[z] || !v.arco) continue;
    const h = v.casa ? v.casa.h1 : WH, m = 0.1;
    for (const [x, y] of v.caselle) {
      const pa = v.arco === 'x' ? P(x + m, y + 0.5) : P(x + 0.5, y + m);
      const pb = v.arco === 'x' ? P(x + 1 - m, y + 0.5) : P(x + 0.5, y + 1 - m);
      contorno([pa, pb, [pb[0], pb[1] - h], [pa[0], pa[1] - h]], a);
    }
  }
  for (const p of mappa.porte) {
    if (z !== p.dentro && z !== p.fuori) continue;
    const casa = mappa.casaA[idx(p.x, p.y)];
    const h = casa ? casa.h1 : (MURI[mappa.muro[idx(p.x, p.y)]] || MURI.pietra).h;
    const f = p.faccia === 'sx' ? suFacciaSx(p.x, p.y + 1, 1, 0, h) : suFacciaDx(p.x + 1, p.y, 1, 0, h);
    contorno(p.portone ? [f(0.08, 0), f(0.92, 0), f(0.92, 0.66), f(0.5, 0.86), f(0.08, 0.66)]
                       : [f(0.2, 0), f(0.8, 0), f(0.8, 0.68), f(0.2, 0.68)], a);
  }
}

/* Nebbia fuori dalla casa: quando Lena è dentro un edificio, tutto il resto sparisce
   nella nebbia scura. Resta visibile solo l'edificio (pavimento e muri di fondo). */
let nc = null, nctx = null, nebbiaA = 0;
function nebbia(k) {
  const lx = Math.floor(stato.x), ly = Math.floor(stato.y);
  const casa = mappa.tetti.find(t => lx >= t.x0 && lx <= t.x1 && ly >= t.y0 && ly <= t.y1);
  // Entrata e uscita morbide.
  nebbiaA += ((casa ? 1 : 0) - nebbiaA) * (ridotto() ? 1 : 0.15);
  if (casa) nebbia.casa = casa;
  const c = nebbia.casa;
  if (nebbiaA < 0.02 || !c) return;
  if (!nc) { nc = document.createElement('canvas'); nctx = nc.getContext('2d'); }
  if (nc.width !== cv.width || nc.height !== cv.height) { nc.width = cv.width; nc.height = cv.height; }
  nctx.setTransform(1, 0, 0, 1, 0, 0);
  nctx.globalCompositeOperation = 'source-over';
  nctx.clearRect(0, 0, nc.width, nc.height);
  nctx.fillStyle = 'rgb(16,15,14)';
  nctx.fillRect(0, 0, nc.width, nc.height);
  // Buco della forma della casa: pavimento più i muri di fondo.
  const h = c.piani === 2 ? CASA.h1 + CASA.h2 : (MURI[c.muri] || MURI.pietra).h;
  const o = 0.1, X0 = c.x0 - o, Y0 = c.y0 - o, X1 = c.x1 + 1 + o, Y1 = c.y1 + 1 + o;
  const pts = [P(X0, Y1, 0), P(X1, Y1, 0), P(X1, Y0, 0), P(X1, Y0, h + 6), P(X0, Y0, h + 6), P(X0, Y1, h + 6)]
    .map(([x, y]) => [(x - camera.x) * k, (y - camera.y) * k]);
  nctx.globalCompositeOperation = 'destination-out';
  nctx.filter = `blur(${Math.round(10 * dpr)}px)`;
  nctx.beginPath(); pts.forEach(([x, y], i) => i ? nctx.lineTo(x, y) : nctx.moveTo(x, y)); nctx.closePath();
  nctx.fillStyle = '#000'; nctx.fill();
  nctx.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.96 * nebbiaA;
  ctx.drawImage(nc, 0, 0);
  ctx.restore();
}

/* Dove si disegna una persona (Tetzel sul palco è spostato un poco). */
const dove = (p) => p.sposta ? [p.px + p.sposta[0], p.py + p.sposta[1]] : [p.px, p.py];

/* Abitanti con un'immagine fatta con Gemini (texture.js), come i personaggi della storia. */
const haImmagine = (a) => typeof TEXTURE !== 'undefined' && (TEXTURE.abitanti || []).includes(a.id);

/* Fumo dai camini. */
const fumi = [];
let dtDisegno = 0;
function fumo(ora, dt) {
  if (!ridotto()) for (const tt of mappa.tetti) {
    if (!tt.camino || !tt.fumo || tt.fumoOra !== ora) continue;
    if (Math.random() < dt * 2.2) fumi.push({ x: tt.fumo[0], y: tt.fumo[1], t0: ora, s: Math.random() });
  }
  const vento = autunno1517() ? 14 : 7;
  for (let i = fumi.length - 1; i >= 0; i--) {
    const f = fumi[i], e = (ora - f.t0) / 4200;
    if (e >= 1) { fumi.splice(i, 1); continue; }
    const x = f.x + e * vento * 3 + Math.sin(e * 6 + f.s * 9) * 4, y = f.y - e * 70;
    ctx.beginPath(); ctx.arc(x, y, 3 + e * 13, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,195,186,${0.32 * (1 - e)})`; ctx.fill();
  }
}

/* Orme nella neve e polvere sulla terra, quando Lena cammina. */
const impronte = [], polvere = [];
let ultimaOrma = null, latoOrma = 1;
function orme(ora, neve) {
  const c = stato.cammina;
  const sta = c && (c.dest || c.passi.length);
  const suolo = mappa.suolo[idx(Math.floor(stato.x), Math.floor(stato.y))];
  if (sta) {
    if (!ultimaOrma || Math.hypot(stato.x - ultimaOrma[0], stato.y - ultimaOrma[1]) > 0.38) {
      ultimaOrma = [stato.x, stato.y];
      latoOrma = -latoOrma;
      if (neve) impronte.push({ x: stato.x, y: stato.y, l: latoOrma, t: ora });
      else if (!ridotto() && (suolo === 'terra' || suolo === 'campo')) polvere.push({ x: stato.x, y: stato.y, t: ora });
      if (impronte.length > 70) impronte.shift();
    }
  }
  for (const o of impronte) {
    const e = (ora - o.t) / 16000;
    if (e >= 1) continue;
    const [sx, sy] = P(o.x, o.y);
    ctx.beginPath(); ctx.ellipse(sx + o.l * 3, sy + o.l * 1, 2.4, 1.3, 0.45, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(70,64,56,${0.5 * (1 - e)})`; ctx.fill();
  }
  for (let i = polvere.length - 1; i >= 0; i--) {
    const o = polvere[i], e = (ora - o.t) / 700;
    if (e >= 1) { polvere.splice(i, 1); continue; }
    const [sx, sy] = P(o.x, o.y);
    ctx.beginPath(); ctx.ellipse(sx, sy - e * 4, 3 + e * 7, 1.5 + e * 3, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(150,142,128,${0.28 * (1 - e)})`; ctx.fill();
  }
}

/* Buio della zona, con le luci (lampade, candele, finestre) e la luce intorno a Lena. */
let lc = null, lctx = null;
function luci(ora, k) {
  const b = mappa.buio[stato.idStanza] ?? 0.2;
  const autunno = autunno1517() && zonaAperta() ? 0.18 : 0;
  const buio = Math.min(0.85, b + autunno);
  if (buio <= 0.02) return;
  if (!lc) { lc = document.createElement('canvas'); lctx = lc.getContext('2d'); }
  if (lc.width !== cv.width || lc.height !== cv.height) { lc.width = cv.width; lc.height = cv.height; }
  lctx.globalCompositeOperation = 'source-over';
  lctx.setTransform(1, 0, 0, 1, 0, 0);
  lctx.clearRect(0, 0, lc.width, lc.height);
  // Buio: un velo scuro e sopra un tratteggio, come le ombre di un'incisione.
  lctx.fillStyle = `rgba(6,5,4,${buio * 0.78})`;
  lctx.fillRect(0, 0, lc.width, lc.height);
  lctx.globalAlpha = Math.min(0.6, buio * 0.85);
  lctx.fillStyle = lctx.createPattern(tratteggioBuio(dpr), 'repeat');
  lctx.fillRect(0, 0, lc.width, lc.height);
  lctx.globalAlpha = 1;
  lctx.globalCompositeOperation = 'destination-out';
  const fonti = [...mappa.luci, { x: stato.x, y: stato.y, r: 3.4, forza: 0.75 }];
  for (const l of fonti) {
    const [wx, wy] = P(l.x, l.y, 24);
    const sx = (wx - camera.x) * k, sy = (wy - camera.y) * k;
    const tr = l.tremola ? 1 + Math.sin(ora / 160 + l.x) * 0.04 + Math.sin(ora / 67 + l.y) * 0.03 : 1;
    const rr = l.r * TW * 0.62 * k * tr;
    if (sx < -rr || sy < -rr || sx > lc.width + rr || sy > lc.height + rr) continue;
    lctx.save();
    lctx.translate(sx, sy); lctx.scale(1, 0.72);
    const g = lctx.createRadialGradient(0, 0, 0, 0, 0, rr);
    const f = (l.forza ?? 1) * (l.tremola ? 0.88 + Math.sin(ora / 90 + l.x * 7) * 0.08 + Math.sin(ora / 41) * 0.04 : 1);
    g.addColorStop(0, `rgba(0,0,0,${f})`); g.addColorStop(0.55, `rgba(0,0,0,${f * 0.55})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = g; lctx.beginPath(); lctx.arc(0, 0, rr, 0, Math.PI * 2); lctx.fill();
    lctx.restore();
  }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(lc, 0, 0); ctx.restore();
}

function meteo(t, k) {
  if (ridotto() || !zonaAperta()) return;
  const neve = neve1517() && !temporale(), forte = temporale(), pioggia = (autunno1517() && !neve) || forte;
  if (!neve && !pioggia) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const n = neve ? 70 : (forte ? 150 : 90);
  if (gocce.length > n) gocce.length = n;
  while (gocce.length < n) gocce.push({ x: Math.random(), y: Math.random(), v: 0.6 + Math.random() * 0.6 });
  ctx.strokeStyle = 'rgba(220,215,205,.35)'; ctx.fillStyle = 'rgba(236,230,216,.8)'; ctx.lineWidth = 1 * dpr;
  for (const g of gocce) {
    g.y += (neve ? 0.0012 : 0.012) * g.v; g.x += neve ? Math.sin(t + g.v * 9) * 0.0006 : -0.003 * g.v;
    if (g.y > 1) { g.y = 0; g.x = Math.random(); }
    if (g.x < 0) g.x += 1;
    const x = g.x * cv.width, y = g.y * cv.height;
    if (neve) { ctx.beginPath(); ctx.arc(x, y, 1.6 * dpr * g.v, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3 * dpr, y + 11 * dpr); ctx.stroke(); }
  }
  // Lampi lontani nel temporale; il fulmine del voto è più forte e più lungo.
  if (forte && !stato.lampo && Math.random() < 0.0025) lampo(false);
  if (stato.lampo) {
    const e = performance.now() - stato.lampo.t, dur = stato.lampo.forte ? 1400 : 450;
    if (e > dur) stato.lampo = null;
    else {
      const a = (stato.lampo.forte ? 0.95 : 0.4) * (1 - e / dur) * (e % 160 < 90 ? 1 : 0.55);
      ctx.fillStyle = `rgba(245,243,236,${a})`; ctx.fillRect(0, 0, cv.width, cv.height);
    }
  }
  ctx.restore();
  void k;
}

/* Fumetti, nomi e nomi delle uscite, in pixel dello schermo. */
function scrivi(testo, x, y, col, maxW) {
  const fs = Math.round(15 * dpr);
  ctx.font = `${fs}px Fell, Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  const parole = testo.split(' ');
  const righe = []; let riga = '';
  for (const w of parole) { const prova = riga ? riga + ' ' + w : w; if (ctx.measureText(prova).width > maxW && riga) { righe.push(riga); riga = w; } else riga = prova; }
  if (riga) righe.push(riga);
  const lh = fs * 1.15;
  ctx.lineJoin = 'round'; ctx.lineWidth = 3.5 * dpr; ctx.strokeStyle = 'rgba(0,0,0,.9)'; ctx.fillStyle = col;
  righe.forEach((r, i) => { const yy = y - (righe.length - 1 - i) * lh; ctx.strokeText(r, x, yy); ctx.fillText(r, x, yy); });
  return righe.length * lh;
}
function testi(ora, k) {
  const sch = (wx, wy) => [(wx - camera.x) * k, (wy - camera.y) * k];
  const maxW = Math.min(240 * dpr, cv.width * 0.6);
  // Niente nomi delle uscite: le uscite sono segnate in blu sul terreno (uscite()).
  // Nomi in oro: con «Mostra» o sotto il puntatore.
  const nomi = mostraTutto > ora;
  for (const p of persone) {
    if (!p.visibile) continue;
    const H = 84 * (p.alto || 1) + (p.z || 0);
    const [sx, sy] = sch(...P(...dove(p), H));
    // Niente scritte sopra le persone: «Mostra» le segna solo con l'anello oro a terra.
    void sx; void sy;
  }
  if (nomi || sopra) {
    const og = [...mappa.props.filter(p => p.ogg && attivo(p)), ...mappa.pareti.filter(p => p.ogg), ...mappa.porte];
    const fatti = new Set();
    for (const p of og) {
      if (!nomi && sopra !== p) continue;
      const o = oggettoStoria(p.ogg);
      if (!o || fatti.has(o)) continue;
      fatti.add(o);
      const [sx, sy] = sch(...P(p.x + (p.w || 1) / 2, p.y + (p.d || 1) / 2, 40));
      ctx.save(); ctx.setTransform(k, 0, 0, k, -camera.x * k, -camera.y * k);
      for (let y = p.y; y < p.y + (p.d || 1); y++) for (let x = p.x; x < p.x + (p.w || 1); x++) poli(ctx, [P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)], 'rgba(201,162,39,.18)', ORO, 1.4);
      ctx.restore();
      void sx; void sy;   // niente nome scritto: il riquadro oro basta
    }
  }
}

/* ---------- Tocchi e tastiera ---------- */
function puntoMondo(e) {
  const r = cv.getBoundingClientRect();
  const sx = (e.clientX - r.left) / scala + camera.x, sy = (e.clientY - r.top) / scala + camera.y;
  return [sx, sy, (e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr];
}
function casellaDa(wx, wy) {
  const a = wx / (TW / 2), b = wy / (TH / 2);
  return [Math.floor((a + b) / 2), Math.floor((b - a) / 2)];
}
function bersaglioIn(wx, wy) {
  for (let i = bersagli.length - 1; i >= 0; i--) {
    const b = bersagli[i];
    if (b.tipo === 'persona' && wx >= b.r[0] && wx <= b.r[2] && wy >= b.r[1] && wy <= b.r[3]) return b;
  }
  const [cx, cy] = casellaDa(wx, wy);
  if (dentro(cx, cy)) {
    const i = idx(cx, cy);
    if (mappa.portaA[i]) return { tipo: 'porta', ref: mappa.portaA[i] };
    if (mappa.pareteA[i]?.ogg) return { tipo: 'parete', ref: mappa.pareteA[i] };
    const pr = mappa.propA[i];
    if (pr && pr.ogg && attivo(pr)) return { tipo: 'prop', ref: pr };
  }
  for (let i = bersagli.length - 1; i >= 0; i--) {
    const b = bersagli[i];
    if (b.tipo !== 'persona' && wx >= b.r[0] && wx <= b.r[2] && wy >= b.r[1] && wy <= b.r[3]) return b;
  }
  if (dentro(cx, cy) && mappa.varcoA[idx(cx, cy)]) return { tipo: 'varco', casella: [cx, cy] };
  return { tipo: 'casella', casella: [cx, cy] };
}
function tocco(e) {
  if (stato.dissolvenza || pannelloAperto()) return;
  const [wx, wy] = puntoMondo(e);
  const b = bersaglioIn(wx, wy);
  if (b.tipo === 'casella') {
    const [cx, cy] = b.casella;
    if (!libera(cx, cy) || !cerca(...partenza(), (x, y) => x === cx && y === cy)) {
      // Di là non si passa: una croce a terra e, ogni tanto, una frase.
      segno = { x: cx, y: cy, fino: performance.now() + 900, no: true };
      if (dentro(cx, cy) && mappa.suolo[idx(cx, cy)] !== 'vuoto' && !sceltaInSospeso() && performance.now() - (tocco.ultimoNo || 0) > 4000) {
        tocco.ultimoNo = performance.now();
        dialogo(protagonista(), variante('non-si-passa', ['Di là non si passa.', 'Da qui non ci arrivo.', 'Per quella strada non si va.']));
      }
      return;
    }
    segno = { x: cx, y: cy, fino: performance.now() + 700 };
  }
  vaiE(b);
}
function muoviPuntatore(e) {
  if (e.pointerType !== 'mouse') return;
  const [wx, wy] = puntoMondo(e);
  const b = bersaglioIn(wx, wy);
  sopra = (b.tipo === 'persona' || b.tipo === 'prop' || b.tipo === 'parete' || b.tipo === 'porta') ? b.ref : null;
  cv.style.cursor = sopra ? 'pointer' : 'crosshair';
}
const tasti = new Set();
const DIREZIONI = { ArrowUp: [-1, -1], KeyW: [-1, -1], ArrowDown: [1, 1], KeyS: [1, 1], ArrowLeft: [-1, 1], KeyA: [-1, 1], ArrowRight: [1, -1], KeyD: [1, -1] };
function passoTastiera() {
  if (!tasti.size || stato.cammina || stato.dissolvenza || pannelloAperto()) return;
  if (sceltaInSospeso()) return;
  let dx = 0, dy = 0;
  for (const t of tasti) { const d = DIREZIONI[t]; if (d) { dx += d[0]; dy += d[1]; } }
  dx = Math.sign(dx); dy = Math.sign(dy);
  if (!dx && !dy) return;
  const x = Math.floor(stato.x), y = Math.floor(stato.y);
  const prova = [[dx, dy], [dx, 0], [0, dy]];
  for (const [ax, ay] of prova) {
    if (!ax && !ay) continue;
    const nx = x + ax, ny = y + ay;
    if (!libera(nx, ny)) continue;
    if (ax && ay && (!libera(x + ax, y) || !libera(x, y + ay))) continue;
    avviaCammino([[nx, ny]]);
    return;
  }
}

/* Pulsante «Chiedi…»: si vede solo vicino a una persona; apre il campo per scrivere una parola. */
function aggiornaChiedi() {
  const b = $('chiedi'), f = $('parla');
  if (!b) return;
  const vicino = !!interlocutorePer();
  b.hidden = !vicino || !f.hidden;
  if (!vicino && !f.hidden && document.activeElement !== $('parla-testo')) f.hidden = true;
}

/* ---------- Pannelli: borsa e diario ---------- */
function apriBorsa() {
  const c = $('borsa-corpo');
  c.innerHTML = stato.borsa.length
    ? `<ul class="borsa-lista">${stato.borsa.map(id => `<li>${stato.nomi[id] || id}</li>`).join('')}</ul>`
    : '<p class="vuoto">La borsa è vuota. Solo il taccuino e una matita.</p>';
  $('borsa').hidden = false;
  $('borsa-chiudi').focus({ preventScroll: true });
}
function apriDiario() {
  const c = $('diario-corpo');
  c.innerHTML = diario.length
    ? diario.map(r => `<p>${r.chi ? `<strong>${r.chi}:</strong> ` : ''}${r.testo.replace(/</g, '&lt;')}</p>`).join('')
    : '<p class="vuoto">Ancora niente.</p>';
  $('diario').hidden = false;
  c.scrollTop = c.scrollHeight;
  $('diario-chiudi').focus({ preventScroll: true });
}

/* ---------- Avvio e ciclo ---------- */
let ultimo = 0, conta = 0;
function ciclo(ora) {
  const dt = Math.min(0.05, (ora - (ultimo || ora)) / 1000);
  ultimo = ora;
  dtDisegno = dt;
  passoTastiera();
  aggiornaLena(dt);
  for (const p of persone) aggiornaPersona(p, dt, ora);
  if (++conta % 30 === 0) {
    aggiornaTitolo();
    if (typeof aggiornaObiettivo === 'function') aggiornaObiettivo();
    aggiornaChiedi();
    if (typeof Suoni !== 'undefined') Suoni.ambiente({ zona: stato.idStanza, aperto: zonaAperta(), pioggia: (autunno1517() && !neve1517()) || temporale(), neve: neve1517() && !temporale() });
  }
  if (larg > 0 && alt > 0) disegna(ora);
  requestAnimationFrame(ciclo);
}

function partiDa(idMappa, x, y) {
  caricaMappa(idMappa);
  stato.x = x + 0.5; stato.y = y + 0.5;
  camera.pronta = false;
}
/* Nuova partita: il prologo nei campi di Stotternheim (si può saltare). */
function iniziaPrologo() {
  const a = ARRIVI.campi;
  partiDa(a.mappa, a.x, a.y);
  entraZona('campi');
  introPrologo();
}
function avvio() {
  const d = caricaSalvataggio();
  if (!d) { iniziaPrologo(); return; }
  Object.assign(stato, { flag: d.flag || {}, visti: d.visti || {}, borsa: d.borsa || [], fonti: d.fonti || [], nomi: d.nomi || {} });
  partiDa(d.mappa, d.x, d.y);
  if (!libera(d.x, d.y)) { const a = ARRIVI[d.stanza] || ARRIVI.tipografia; partiDa(a.mappa, a.x, a.y); }
  stato.idStanza = zonaDi(Math.floor(stato.x), Math.floor(stato.y));
  // Salvato nel temporale prima del fulmine: si riparte poco prima, così il fulmine arriva.
  if (stato.idStanza === 'tempesta' && !flag('voto')) { const a = ARRIVI.campi; partiDa(a.mappa, a.x, a.y); stato.idStanza = 'campi'; }
  stato.stanza = STANZE[stato.idStanza];
  aggiornaTitolo();
  const continua = { testo: 'Continua la storia', fai: (e) => { e.stopPropagation(); dialogo(protagonista(), `${stato.stanza.luogo}. Riprendo da qui.`); } };
  const ricomincia = { testo: 'Ricomincia da capo', fai: (e) => {
    e.stopPropagation();
    dialogo('', 'Vuoi davvero ricominciare? La storia riparte dal prologo e perdi gli avanzamenti.', [
      { testo: 'Sì, ricomincia da capo', fai: (e2) => {
        e2.stopPropagation();
        cancellaSalvataggio();
        Object.assign(stato, { flag: {}, visti: {}, borsa: [], fonti: [], nomi: {} });
        $('scelte').innerHTML = '';
        iniziaPrologo();
      } },
      { testo: 'No, continua la storia', fai: continua.fai },
    ]);
  } };
  dialogo('', `Bentornato. La storia riprende da: <em>${stato.stanza.luogo}</em>.`, [continua, ricomincia]);
}

/* Per i test automatici e per chi vuole provare dalla console. */
const MONDO = {
  veloce: 1,
  saltaPrologo: () => saltaPrologo(),
  casella: () => [Math.floor(stato.x), Math.floor(stato.y)],
  persona: (id) => persone.find(p => p.id === id && p.visibile),
  /* Va da una persona, un oggetto, una porta o un varco (id di stanze.js) e lo usa. */
  usa(id) {
    const p = persone.find(q => q.id === id && q.visibile);
    if (p) { vaiE({ tipo: 'persona', ref: p }); return true; }
    const pr = mappa.props.find(q => q.ogg && q.ogg.split(':')[1] === id && attivo(q));
    if (pr) { vaiE({ tipo: 'prop', ref: pr }); return true; }
    const pa = mappa.pareti.find(q => q.ogg && q.ogg.split(':')[1] === id);
    if (pa) { vaiE({ tipo: 'parete', ref: pa }); return true; }
    const po = mappa.porte.find(q => q.ogg.split(':')[1] === id || q.uscita === id);
    if (po) { vaiE({ tipo: 'porta', ref: po }); return true; }
    const v = mappa.varchi.find(q => Object.values(q.uscite).includes(id));
    if (v) {
      const [sx, sy] = partenza();
      let best = v.caselle[0], bd = Infinity;
      for (const c of v.caselle) { const d = Math.hypot(c[0] - sx, c[1] - sy); if (d < bd) { bd = d; best = c; } }
      vaiE({ tipo: 'varco', casella: best });
      return true;
    }
    return false;
  },
  vai(x, y) { vaiE({ tipo: 'casella', casella: [x, y] }); },
  dici,
};

window.addEventListener('DOMContentLoaded', () => {
  cv = $('mondo');
  ctx = cv.getContext('2d');
  ridimensiona();
  new ResizeObserver(ridimensiona).observe($('scena-box'));
  window.addEventListener('resize', ridimensiona);
  // Le immagini arrivano subito, così la prima camminata non lampeggia.
  for (const pr of Object.values(PROTAGONISTI)) for (const s of [pr.ferma, ...pr.pose]) immagine(s);
  for (const pose of Object.values(POSE_CAMMINATA)) for (const s of pose) immagine(s);
  for (const s of Object.values(STANZE)) for (const p of s.personaggi || []) immagine(p.img);

  caricaTexture(RADICE);
  cv.addEventListener('click', tocco);
  cv.addEventListener('pointermove', muoviPuntatore);
  cv.addEventListener('pointerleave', () => { sopra = null; });
  $('mostra-oggetti').addEventListener('click', () => { mostraTutto = performance.now() + 2600; });
  $('dialogo').addEventListener('click', (e) => {
    if (e.target.closest('#parla') || e.target.closest('#argomenti') || e.target.closest('#chiedi')) return;
    $('dialogo').classList.remove('chiuso');
    if (stampa) { const f = stampa.fine; finisciStampa(); if (f) f(); }
  });
  $('chiedi').addEventListener('click', (e) => {
    e.stopPropagation();
    $('dialogo').classList.remove('chiuso');
    $('parla').hidden = false; $('chiedi').hidden = true;
    $('parla-testo').focus();
  });
  $('parla').addEventListener('submit', (e) => {
    e.preventDefault();
    const i = $('parla-testo');
    const t = i.value;
    i.value = '';
    dici(t);
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.gl');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    apriGlossario(a.dataset.gl);
  }, true);
  $('foglio-chiudi').addEventListener('click', chiudiFoglio);
  $('glossario-chiudi').addEventListener('click', () => { $('glossario').hidden = true; });
  $('apri-borsa').addEventListener('click', apriBorsa);
  $('borsa-chiudi').addEventListener('click', () => { $('borsa').hidden = true; });
  $('apri-diario').addEventListener('click', apriDiario);
  $('diario-chiudi').addEventListener('click', () => { $('diario').hidden = true; });
  window.addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (DIREZIONI[e.code]) { tasti.add(e.code); e.preventDefault(); }
    if (e.key === 'Enter' && !pannelloAperto() && !sceltaInSospeso() && !$('chiedi').hidden) { $('chiedi').click(); e.preventDefault(); }
  });
  window.addEventListener('keyup', (e) => tasti.delete(e.code));
  window.addEventListener('blur', () => tasti.clear());
  window.addEventListener('pagehide', salva);
  document.addEventListener('visibilitychange', () => { if (document.hidden) salva(); });
  avvio();
  requestAnimationFrame(ciclo);
});
