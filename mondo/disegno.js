/* ==========================================================================
   IL MONDO — DISEGNO A INCHIOSTRO
   Tutto è disegnato nel codice, in bianco e nero con i grigi del tratteggio
   (GRAFICA.md). Colori solo con un significato: oro = si può toccare,
   rosso cupo = potere (stemma del papa, sbarra del confine, sigillo).
   I personaggi della storia usano le loro immagini (../img/chars).
   ========================================================================== */
const TW = 64, TH = 32, WH = 58;           // casella larga 64, alta 32; muri alti 58
const INK = '#15120f';
const ORO = '#c9a227';
const ROSSO = '#8b1e1e';

/* Da coordinate della mappa (caselle, anche con decimali) a punto sullo schermo del mondo. */
const P = (x, y, z = 0) => [(x - y) * TW / 2, (x + y) * TH / 2 - z];

/* Numeri casuali sempre uguali per la stessa casella (texture stabili). */
function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
};

function poli(c, pts, fill, stroke = INK, lw = 1) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function linea(c, a, b, col = INK, lw = 1) {
  c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]);
  c.strokeStyle = col; c.lineWidth = lw; c.stroke();
}
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/* Tratteggio dentro un poligono: linee parallele dal punto a al punto b del lato. */
function tratteggio(c, pts, a, b, n, col, lw = 0.6) {
  c.save();
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.clip();
  c.strokeStyle = col; c.lineWidth = lw;
  c.beginPath();
  const dx = b[0] - a[0], dy = b[1] - a[1];
  for (let i = -n; i <= n * 2; i++) {
    const ox = (i / n) * dx, oy = (i / n) * dy;
    c.moveTo(a[0] + ox - dy * 3, a[1] + oy + dx * 3);
    c.lineTo(a[0] + ox + dy * 3, a[1] + oy - dx * 3);
  }
  c.stroke();
  c.restore();
}

/* Scatola isometrica: angolo nord (x, y), larga w (asse x), profonda d (asse y), alta h, da quota z.
   col = [sopra, faccia sinistra (+y), faccia destra (+x)]. */
function scatola(c, x, y, w, d, h, z, col, lw = 1) {
  const A = P(x, y, z + h), B = P(x + w, y, z + h), C = P(x + w, y + d, z + h), D = P(x, y + d, z + h);
  const Cb = P(x + w, y + d, z), Bb = P(x + w, y, z), Db = P(x, y + d, z);
  poli(c, [D, C, Cb, Db], col[1], INK, lw);
  poli(c, [B, C, Cb, Bb], col[2], INK, lw);
  poli(c, [A, B, C, D], col[0], INK, lw);
  return { A, B, C, D, Cb, Bb, Db };
}
/* Punto su una faccia: sx = faccia a +y (u lungo x), dx = faccia a +x (u lungo y). */
const suFacciaSx = (x, y, w, z, h) => (u, v) => P(x + u * w, y, z + v * h);
const suFacciaDx = (x, y, d, z, h) => (u, v) => P(x, y + u * d, z + v * h);

/* Cilindro (pozzo, botte, torre). */
function cilindro(c, cx, cy, r, h, z, chiaro, scuro, sopra) {
  const [sx, sy] = P(cx, cy, z);
  const rx = r * TW / Math.SQRT2, ry = r * TH / Math.SQRT2;
  const g = c.createLinearGradient(sx - rx, 0, sx + rx, 0);
  g.addColorStop(0, chiaro); g.addColorStop(1, scuro);
  c.beginPath();
  c.ellipse(sx, sy, rx, ry, 0, 0, Math.PI);
  c.lineTo(sx - rx, sy - h);
  c.ellipse(sx, sy - h, rx, ry, 0, Math.PI, 0, true);
  c.closePath();
  c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
  c.beginPath(); c.ellipse(sx, sy - h, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = sopra; c.fill(); c.stroke();
  return { sx, sy, rx, ry };
}

/* ---------- Texture fatte con Gemini ----------
   L'elenco dei file pronti è in texture.js (lo scrive tools/texture_mondo.py).
   Se una texture manca, quella cosa resta disegnata nel codice. */
const TEX = {};
function caricaTexture(radice) {
  if (typeof TEXTURE === 'undefined') return;
  const carica = (chiave, src) => {
    const i = new Image();
    i.onload = () => {
      TEX[chiave] = i;
      for (const k in cacheSuoli) delete cacheSuoli[k];
      for (const k in cacheMuri) delete cacheMuri[k];
      for (const k in cacheCase) delete cacheCase[k];
    };
    i.src = radice + src;
  };
  for (const n of TEXTURE.suoli || []) carica('suolo-' + n, `img/mondo/suolo-${n}.webp`);
  for (const n of TEXTURE.muri || []) carica('muro-' + n, `img/mondo/muro-${n}.webp`);
  for (const n of TEXTURE.tetti || []) carica('tetto-' + n, `img/mondo/tetto-${n}.webp`);
  for (const n of TEXTURE.oggetti || []) carica('oggetto-' + n, `img/mondo/oggetto-${n}.webp`);
}
/* Disegna un'immagine quadrata su un piano: (s, t) del quadrato → u·U + v·V + O sullo schermo. */
function suPiano(c, img, U, V, O) {
  const S = img.naturalWidth;
  c.save();
  c.transform(U[0] / S, U[1] / S, V[0] / S, V[1] / S, O[0], O[1]);
  c.drawImage(img, 0, 0);
  c.restore();
}
/* Riempie un poligono con una texture che si ripete. U, V: dove va un lato della texture sullo schermo; O: origine. */
function conTex(c, pts, tex, U, V, O, ombra = 0) {
  if (!tex) return false;
  const S = tex.naturalWidth;
  const pat = c.createPattern(tex, 'repeat');
  pat.setTransform(new DOMMatrix([U[0] / S, U[1] / S, V[0] / S, V[1] / S, O[0], O[1]]));
  c.save(); ritaglia(c, pts);
  c.fillStyle = pat; c.fill();
  if (ombra) { c.fillStyle = `rgba(0,0,0,${ombra})`; c.fill(); }
  c.restore();
  return true;
}
/* Texture del muro su una faccia verticale: come sui muri, 3 caselle di larghezza e 192 px di altezza. */
const texMuro = (tipo) => TEX['muro-' + ({ graticcio: 'intonaco' }[tipo] || tipo)];
function facciaMuro(c, pts, tex, faccia, ombra = faccia === 'dx' ? 0.22 : 0) {
  return conTex(c, pts, tex, faccia === 'sx' ? [TW * 1.5, TH * 1.5] : [-TW * 1.5, TH * 1.5], [0, 192], pts[0], ombra);
}
function ritaglia(c, pts) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.clip();
}

/* ---------- Suoli: una piccola immagine per tipo e variante, rifatta quando cambia la scala ---------- */
const SUOLI = {
  ciottoli: '#a19b8f', terra: '#6f685e', erba: '#7d7b6e', campo: '#5e574d', legno: '#8b7e6a', pietra: '#918c82',
};
const cacheSuoli = {};
/* Con una texture: una texture copre 2 × 2 caselle. Senza: 8 varianti, con crepe, pozzanghere, sassi. */
const varianteSuolo = (tipo, x, y) => TEX['suolo-' + tipo] ? (x & 1) + ((y & 1) << 1) : hash(x, y) % 8;
function spriteSuolo(tipo, v, R) {
  const k = `${tipo}:${v}:${R}:${TEX['suolo-' + tipo] ? 1 : 0}`;
  if (cacheSuoli[k]) return cacheSuoli[k];
  const pad = 2;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil((TW + pad * 2) * R); cv.height = Math.ceil((TH + pad * 2) * R);
  const c = cv.getContext('2d');
  c.scale(R, R); c.translate(pad + TW / 2, pad);
  const e = 0.7; // un po' più grande: niente righe tra le caselle
  const rombo = [[0, -e], [TW / 2 + e * 2, TH / 2], [0, TH + e], [-TW / 2 - e * 2, TH / 2]];
  poli(c, rombo, SUOLI[tipo], null);
  c.save();
  ritaglia(c, rombo);
  const tex = TEX['suolo-' + tipo];
  if (tex) {
    const ox = v & 1, oy = v >> 1;
    suPiano(c, tex, [2 * TW / 2, 2 * TH / 2], [-2 * TW / 2, 2 * TH / 2], [(oy - ox) * TW / 2, -(ox + oy) * TH / 2]);
    // Un velo del colore del suolo: meno contrasto, così le persone si vedono bene.
    poli(c, rombo, SUOLI[tipo] + '40', null);
    c.restore();
    cacheSuoli[k] = { cv, pad };
    return cacheSuoli[k];
  }
  const r = rng(v * 977 + tipo.length * 131 + 7);
  const punto = () => { const a = r(), b = r(); return P(a, b); };
  const crepa = (col) => {
    let [x, y] = punto(); c.beginPath(); c.moveTo(x, y);
    for (let i = 0; i < 4; i++) { x += 3 + r() * 4; y += (r() - 0.5) * 4; c.lineTo(x, y); }
    c.strokeStyle = col; c.lineWidth = 0.8; c.stroke();
  };
  const sasso = () => { const [x, y] = punto(); c.beginPath(); c.ellipse(x, y, 2.6, 1.6, 0, 0, Math.PI * 2); c.fillStyle = '#9a948a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 0.6; c.stroke(); };
  const pozza = () => {
    const [x, y] = P(0.35 + r() * 0.3, 0.35 + r() * 0.3);
    c.beginPath(); c.ellipse(x, y, 9 + r() * 4, 3.5 + r() * 1.5, 0, 0, Math.PI * 2);
    c.fillStyle = '#4c473f'; c.fill(); c.strokeStyle = '#2f2b26'; c.lineWidth = 0.8; c.stroke();
    linea(c, [x - 5, y - 1], [x + 2, y - 1.6], 'rgba(236,230,216,.45)', 0.8);
  };
  const paglia = () => { for (let i = 0; i < 5; i++) { const [x, y] = punto(); linea(c, [x, y], [x + 4 * (r() - 0.3), y + 1.5 * (r() - 0.5)], '#c2b796', 0.7); } };
  if (tipo === 'ciottoli') {
    for (let i = 0; i < 9; i++) {
      const [x, y] = punto();
      c.beginPath(); c.ellipse(x, y, 4 + r() * 3, 2.2 + r() * 1.2, 0, 0, Math.PI * 2);
      c.fillStyle = r() < 0.5 ? '#b5afa3' : '#a8a296'; c.fill();
      c.strokeStyle = '#4a453e'; c.lineWidth = 0.7; c.stroke();
    }
    if (v === 5) crepa('#3c3832');
    if (v === 6) { const [x, y] = punto(); c.beginPath(); c.ellipse(x, y, 4, 2, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(60,55,48,.55)'; c.fill(); }
    if (v === 7) paglia();
  } else if (tipo === 'terra' || tipo === 'campo') {
    c.strokeStyle = tipo === 'campo' ? '#3c362f' : '#4a443c'; c.lineWidth = 0.7;
    if (tipo === 'campo') {
      for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6; linea(c, P(0, t), P(1, t), '#3c362f', 0.9); }
    }
    for (let i = 0; i < 10; i++) {
      const [x, y] = punto();
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3 + r() * 3, y + (r() - 0.5) * 1.5); c.stroke();
    }
    c.fillStyle = '#8a8378';
    for (let i = 0; i < 5; i++) { const [x, y] = punto(); c.fillRect(x, y, 1.2, 1.2); }
    if (tipo === 'terra' && (v === 5 || v === 7)) pozza();
    if (v === 6) { sasso(); sasso(); }
  } else if (tipo === 'erba') {
    c.strokeStyle = '#4b4a41'; c.lineWidth = 0.7;
    for (let i = 0; i < 16; i++) {
      const [x, y] = punto();
      c.beginPath(); c.moveTo(x - 1.5, y - 2.5); c.lineTo(x, y); c.lineTo(x + 1.2, y - 3); c.stroke();
    }
    if (v === 5) { c.fillStyle = '#e6dfcf'; for (let i = 0; i < 6; i++) { const [x, y] = punto(); c.fillRect(x, y, 1.4, 1.4); } }
    if (v === 6) sasso();
    if (v === 7) { c.strokeStyle = '#2f2e28'; for (let i = 0; i < 8; i++) { const [x, y] = P(0.4 + r() * 0.2, 0.4 + r() * 0.2); c.beginPath(); c.moveTo(x - 2, y - 4); c.lineTo(x, y); c.lineTo(x + 2, y - 4); c.stroke(); } }
  } else if (tipo === 'legno') {
    for (let i = 1; i < 4; i++) linea(c, P(0, i / 4), P(1, i / 4), '#4b4237', 0.8);
    c.fillStyle = '#3d352c';
    for (let i = 0; i < 4; i++) { const [x, y] = P(r(), (Math.floor(r() * 4) + 0.5) / 4); c.fillRect(x, y, 1, 1); }
    for (let i = 0; i < 3; i++) { const t = (Math.floor(r() * 4) + 0.5) / 4; const u = r(); linea(c, P(u, t - 0.12), P(u, t + 0.12), '#4b4237', 0.6); }
    if (v === 5) { const [x, y] = punto(); c.beginPath(); c.ellipse(x, y, 7, 3, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(20,16,12,.25)'; c.fill(); }
    if (v === 6) { const [x, y] = punto(); c.beginPath(); c.ellipse(x, y, 2.2, 1.2, 0.46, 0, Math.PI * 2); c.strokeStyle = '#3d352c'; c.lineWidth = 0.8; c.stroke(); }
  } else if (tipo === 'pietra') {
    linea(c, P(0.5, 0), P(0.5, 1), '#5a554d', 0.8);
    linea(c, P(0, 0.5), P(1, 0.5), '#5a554d', 0.8);
    poli(c, [P(0, 0), P(0.5, 0), P(0.5, 0.5), P(0, 0.5)], 'rgba(255,255,255,.07)', null);
    if (v === 5) crepa('#4a463f');
    if (v === 6) { const [x, y] = P(0.5, 0.5); c.beginPath(); c.ellipse(x, y, 12, 5, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(255,255,255,.06)'; c.fill(); }
  }
  c.restore();
  cacheSuoli[k] = { cv, pad };
  return cacheSuoli[k];
}

/* ---------- Muri ---------- */
const MURI = {
  pietra: { h: WH, top: '#4a463f', sx: '#8c867b', dx: '#6f6a61', righe: '#4e4a43' },
  mura: { h: WH + 8, top: '#3f3b35', sx: '#7f796f', dx: '#65605a', righe: '#46423c' },
  scuro: { h: WH, top: '#24221f', sx: '#4d4944', dx: '#3b3834', righe: '#25231f' },
  graticcio: { h: WH, top: '#2c2620', sx: '#d6cfbf', dx: '#bdb6a6', travi: '#2c2620' },
};
const cacheMuri = {};
const varianteMuro = (tipo, x, y) => TEX['muro-' + (tipo === 'graticcio' ? 'intonaco' : tipo)] ? hash(x, y) % 9 : hash(x, y) % 2;
/* basso = muro tagliato: quando Lena è dentro una casa, i muri davanti non coprono la stanza. */
function spriteMuro(tipo, v, R, basso = false) {
  const tex = TEX['muro-' + (tipo === 'graticcio' ? 'intonaco' : tipo)];
  const k = `${tipo}:${v}:${R}:${basso ? 1 : 0}:${tex ? 1 : 0}`;
  if (cacheMuri[k]) return cacheMuri[k];
  const M = MURI[tipo];
  const h = basso ? 12 : M.h;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil((TW + 2) * R); cv.height = Math.ceil((TH + h + 2) * R);
  const c = cv.getContext('2d');
  c.scale(R, R); c.translate(1 + TW / 2, 1 + h);   // origine = vertice nord del rombo a terra
  const q = (x, y, z) => P(x, y, z);
  const sopra = [q(0, 0, h), q(1, 0, h), q(1, 1, h), q(0, 1, h)];
  const fSx = [q(0, 1, h), q(1, 1, h), q(1, 1, 0), q(0, 1, 0)];
  const fDx = [q(1, 0, h), q(1, 1, h), q(1, 1, 0), q(1, 0, 0)];
  poli(c, fSx, M.sx, null); poli(c, fDx, M.dx, null);
  if (tex) {
    // Texture sulle due facce: la texture copre 3 caselle di larghezza e 3 altezze di muro.
    // Ogni casella ne mostra un pezzo diverso (v da 0 a 8), così le macchie non si ripetono.
    const alto = 64, i = v % 3, j = Math.floor(v / 3) % 3;
    for (const [f, U, O, ombra] of [[fSx, [TW / 2, TH / 2], [-TW / 2, TH / 2], 0], [fDx, [-TW / 2, TH / 2], [TW / 2, TH / 2], 0.22]]) {
      c.save(); ritaglia(c, f);
      suPiano(c, tex, [U[0] * 3, U[1] * 3], [0, alto * 3], [O[0] - i * U[0], O[1] - alto - j * alto]);
      if (ombra) poli(c, f, `rgba(0,0,0,${ombra})`, null);
      c.restore();
    }
  }
  const r = rng(v * 31 + tipo.length);
  if (M.righe && !basso && !tex) {
    // Corsi di pietre sfalsati.
    for (const [x0, y0, x1, y1, f] of [[0, 1, 1, 1, 'sx'], [1, 0, 1, 1, 'dx']]) {
      const n = Math.round(h / 9);
      for (let i = 1; i < n; i++) {
        const z = (i / n) * h;
        linea(c, q(x0, y0, z), q(x1, y1, z), M.righe, 0.7);
        for (let j = 0; j < 3; j++) {
          const u = (j + (i % 2 ? 0.25 : 0.75)) / 3;
          const a = f === 'sx' ? q(u, 1, z) : q(1, u, z);
          const b = f === 'sx' ? q(u, 1, z + h / n) : q(1, u, z + h / n);
          if (z + h / n <= h + 0.1) linea(c, a, b, M.righe, 0.6);
        }
      }
    }
    tratteggio(c, fDx, q(1, 0, 0), q(1, 0.08, 0), 14, 'rgba(0,0,0,.18)', 0.6);
  }
  if (M.travi && !basso) {
    // Graticcio: travi scure su intonaco chiaro.
    const lw = 2.4;
    for (const f of ['sx', 'dx']) {
      const pt = (u, z) => f === 'sx' ? q(u, 1, z) : q(1, u, z);
      linea(c, pt(0, 2), pt(1, 2), M.travi, lw);
      linea(c, pt(0, h * 0.52), pt(1, h * 0.52), M.travi, lw);
      linea(c, pt(0, h - 1.5), pt(1, h - 1.5), M.travi, lw);
      linea(c, pt(0.02, 0), pt(0.02, h), M.travi, lw);
      linea(c, pt(0.98, 0), pt(0.98, h), M.travi, lw);
      if ((v + (f === 'sx' ? 0 : 1)) % 2) linea(c, pt(0.05, h * 0.54), pt(0.95, h * 0.97), M.travi, lw * 0.8);
      else linea(c, pt(0.05, h * 0.05), pt(0.95, h * 0.5), M.travi, lw * 0.8);
    }
    tratteggio(c, fDx, q(1, 0, 0), q(1, 0.1, 0), 12, 'rgba(0,0,0,.12)', 0.6);
  }
  poli(c, fSx, null, INK, 1); poli(c, fDx, null, INK, 1);
  poli(c, sopra, M.top, INK, 1);
  cacheMuri[k] = { cv, h };
  return cacheMuri[k];
}

/* Staccionata: pali e due traverse, nel verso dei vicini. */
function staccionata(c, x, y, lungoX) {
  const a = lungoX ? P(x, y + 0.5) : P(x + 0.5, y);
  const b = lungoX ? P(x + 1, y + 0.5) : P(x + 0.5, y + 1);
  const palo = (p) => { linea(c, p, [p[0], p[1] - 22], '#2a241e', 3); };
  palo(a); palo(mix(a, b, 0.5));
  linea(c, [a[0], a[1] - 17], [b[0], b[1] - 17], '#4a4035', 2.2);
  linea(c, [a[0], a[1] - 8], [b[0], b[1] - 8], '#4a4035', 2.2);
}

/* Decorazioni sulle facce dei muri: finestre, portali, vetrate, crocifisso, insegna. */
function decorazione(c, x, y, faccia, tipo, h = WH) {
  const f = faccia === 'sx' ? suFacciaSx(x, y + 1, 1, 0, h) : suFacciaDx(x + 1, y, 1, 0, h);
  const quad = (u0, v0, u1, v1) => [f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)];
  if (tipo === 'finestra') {
    poli(c, quad(0.3, 0.45, 0.7, 0.8), '#1e1b17', INK, 1.4);
    linea(c, f(0.5, 0.45), f(0.5, 0.8), '#6b6357', 1);
    linea(c, f(0.3, 0.62), f(0.7, 0.62), '#6b6357', 1);
  } else if (tipo === 'portale') {
    poli(c, quad(0.2, 0, 0.8, 0.62), '#2a231c', INK, 1.4);
    poli(c, [f(0.2, 0.62), f(0.5, 0.78), f(0.8, 0.62)], '#2a231c', INK, 1.4);
    linea(c, f(0.5, 0), f(0.5, 0.7), '#4f4438', 1);
  } else if (tipo === 'vetrata') {
    poli(c, [f(0.35, 0.2), f(0.65, 0.2), f(0.65, 0.75), f(0.5, 0.9), f(0.35, 0.75)], '#cfc9bb', INK, 1.4);
    for (let i = 1; i < 4; i++) linea(c, f(0.35, 0.2 + i * 0.14), f(0.65, 0.2 + i * 0.14), '#5b554c', 0.7);
    linea(c, f(0.5, 0.2), f(0.5, 0.88), '#5b554c', 0.7);
  } else if (tipo === 'crocifisso') {
    linea(c, f(0.5, 0.3), f(0.5, 0.82), '#3b2f22', 3);
    linea(c, f(0.36, 0.68), f(0.64, 0.68), '#3b2f22', 3);
  } else if (tipo === 'insegna') {
    // Insegna della tipografia: una lettera A, come un carattere di piombo.
    poli(c, quad(0.2, 0.62, 0.8, 0.88), '#e6dfcf', INK, 1.2);
    c.save(); const m = f(0.5, 0.7); c.fillStyle = INK; c.font = 'bold 13px Fell, Georgia, serif'; c.textAlign = 'center'; c.fillText('A', m[0], m[1] + 1); c.restore();
  } else if (tipo === 'mura') {
    poli(c, quad(0.1, 0.25, 0.9, 0.55), 'rgba(0,0,0,.18)', null);
  } else if (tipo === 'porta') {
    poli(c, quad(0.2, 0, 0.8, 0.68), '#3a2d20', INK, 1.4);
    for (let i = 1; i < 4; i++) linea(c, f(0.2 + i * 0.15, 0), f(0.2 + i * 0.15, 0.68), '#22190f', 0.8);
    linea(c, f(0.24, 0.2), f(0.76, 0.2), '#15120f', 1.6);
    linea(c, f(0.24, 0.5), f(0.76, 0.5), '#15120f', 1.6);
    c.beginPath(); const m = f(0.7, 0.34); c.arc(m[0], m[1], 1.6, 0, Math.PI * 2); c.fillStyle = '#9a9488'; c.fill();
  } else if (tipo === 'portone') {
    poli(c, [f(0.08, 0), f(0.92, 0), f(0.92, 0.66), f(0.5, 0.86), f(0.08, 0.66)], '#3a2d20', INK, 1.6);
    for (let i = 1; i < 5; i++) linea(c, f(0.08 + i * 0.168, 0), f(0.08 + i * 0.168, 0.72), '#22190f', 0.9);
    // Il portone è la bacheca dell'università: avvisi inchiodati.
    poli(c, quad(0.22, 0.34, 0.42, 0.52), '#e6dfcf', INK, 0.8);
    poli(c, quad(0.55, 0.28, 0.72, 0.44), '#ddd6c6', INK, 0.8);
  }
}

/* Arco sopra un varco aperto in un muro. asse: 'x' muro in fila lungo x, 'y' lungo y. */
function arco(c, x, y, asse, casa) {
  const hp = casa ? casa.h1 : WH;          // altezza del passaggio
  const a = asse === 'x' ? P(x, y + 0.5) : P(x + 0.5, y);
  const b = asse === 'x' ? P(x + 1, y + 0.5) : P(x + 0.5, y + 1);
  linea(c, a, [a[0], a[1] - hp], '#2c2620', 4);
  linea(c, b, [b[0], b[1] - hp], '#2c2620', 4);
  poli(c, [[a[0], a[1] - hp - 6], [b[0], b[1] - hp - 6], [b[0], b[1] - hp + 2], [a[0], a[1] - hp + 2]], '#3a3229', INK, 1);
  if (casa) {
    // Il piano di sopra continua sopra la porta: niente buco nella facciata.
    const j = CASA.J;
    const w = asse === 'x' ? [x, y + 0.45, 1, 0.55 + j] : [x + 0.45, y, 0.55 + j, 1];
    scatola(c, w[0], w[1], w[2], w[3], casa.h - hp, hp, ['#2c2620', '#d2cbbb', '#bab3a3']);
    const x1 = w[0] + w[2], y1 = w[1] + w[3];
    if (asse === 'x') facciaMuro(c, [P(w[0], y1, casa.h), P(x1, y1, casa.h), P(x1, y1, hp), P(w[0], y1, hp)], TEX['muro-intonaco'], 'sx');
    else facciaMuro(c, [P(x1, w[1], casa.h), P(x1, y1, casa.h), P(x1, y1, hp), P(x1, w[1], hp)], TEX['muro-intonaco'], 'dx');
    const f = asse === 'x' ? suFacciaSx(x, y + 1 + j, 1, hp, casa.h - hp) : suFacciaDx(x + 1 + j, y, 1, hp, casa.h - hp);
    for (const u of [0.02, 0.5, 0.98]) linea(c, f(u, 0), f(u, 1), '#2c2620', 2.4);
    linea(c, f(0, 0.04), f(1, 0.04), '#2c2620', 2.6);
    linea(c, f(0, 0.97), f(1, 0.97), '#2c2620', 2.4);
  }
}

/* ---------- Case a due piani (Germania centrale, verso il 1500) ----------
   Piano terra in muratura (intonaco o pietra), piano di sopra a graticcio che sporge
   un poco sulla strada, con travi fitte, rinforzi a «Mann» e finestre piccole con imposte.
   Fonti e limiti: GRAFICA.md, sezione 8. */
const CASA = { h1: 46, h2: 46, J: 0.1 };
const cacheCase = {};
function spriteCasa(v, R, o) {
  // o: { terra: 'intonaco' | 'pietra', sx, dx (facce sulla strada: il piano sporge), deco (c'è una decorazione) }
  const k = `${v}:${R}:${o.terra}:${o.sx ? 1 : 0}${o.dx ? 1 : 0}${o.deco ? 1 : 0}:${TEX['muro-intonaco'] ? 1 : 0}${TEX['muro-pietra'] ? 1 : 0}`;
  if (cacheCase[k]) return cacheCase[k];
  const { h1, h2, J } = CASA, H = h1 + h2, pad = 10;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil((TW + pad * 2) * R); cv.height = Math.ceil((TH + H + pad * 2) * R);
  const c = cv.getContext('2d');
  c.scale(R, R); c.translate(pad + TW / 2, pad + H);
  const tex = TEX['muro-intonaco'];
  const pietra = o.terra === 'pietra';
  const conTexture = (f, U, O, alto, ombra, t = tex) => {
    const tex = t;
    if (!tex) return;
    c.save(); ritaglia(c, f);
    const i = v % 3;
    suPiano(c, tex, [U[0] * 3, U[1] * 3], [0, 64 * 3], [O[0] - i * U[0], O[1] - alto - (Math.floor(v / 3) % 3) * 64]);
    if (ombra) poli(c, f, `rgba(0,0,0,${ombra})`, null);
    c.restore();
  };
  // 1. Piano terra.
  const tSx = [P(0, 1, h1), P(1, 1, h1), P(1, 1, 0), P(0, 1, 0)];
  const tDx = [P(1, 0, h1), P(1, 1, h1), P(1, 1, 0), P(1, 0, 0)];
  const colT = pietra ? ['#8c867b', '#6f6a61'] : ['#d2cbbb', '#bab3a3'];
  poli(c, tSx, colT[0], null); poli(c, tDx, colT[1], null);
  const texPietra = TEX['muro-pietra'];
  if (!pietra) { conTexture(tSx, [TW / 2, TH / 2], [-TW / 2, TH / 2], h1, 0); conTexture(tDx, [-TW / 2, TH / 2], [TW / 2, TH / 2], h1, 0.22); }
  else if (texPietra) { conTexture(tSx, [TW / 2, TH / 2], [-TW / 2, TH / 2], h1, 0, texPietra); conTexture(tDx, [-TW / 2, TH / 2], [TW / 2, TH / 2], h1, 0.22, texPietra); }
  else {
    for (const [f, pt] of [[tSx, (u, z) => P(u, 1, z)], [tDx, (u, z) => P(1, u, z)]]) {
      for (let i = 1; i < 5; i++) linea(c, pt(0, i * h1 / 5), pt(1, i * h1 / 5), '#4e4a43', 0.7);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const u = (j + (i % 2 ? 0.25 : 0.75)) / 2; linea(c, pt(u, i * h1 / 5), pt(u, (i + 1) * h1 / 5), '#4e4a43', 0.6); }
      void f;
    }
  }
  // Zoccolo scuro (umidità e fango della strada).
  poli(c, [P(0, 1, 6), P(1, 1, 6), P(1, 1, 0), P(0, 1, 0)], 'rgba(40,34,28,.35)', null);
  poli(c, [P(1, 0, 6), P(1, 1, 6), P(1, 1, 0), P(1, 0, 0)], 'rgba(40,34,28,.35)', null);
  // Piano terra: una porta o una finestrella sulle facce della strada.
  if (!o.deco) {
    if (o.sx && v % 7 === 3) {
      const f = suFacciaSx(0, 1, 1, 0, h1);
      poli(c, [f(0.28, 0), f(0.72, 0), f(0.72, 0.78), f(0.5, 0.9), f(0.28, 0.78)], '#3a2d20', INK, 1.2);
      poli(c, [f(0.22, 0), f(0.28, 0), f(0.28, 0.8), f(0.5, 0.94), f(0.72, 0.8), f(0.72, 0), f(0.78, 0), f(0.78, 0.84), f(0.5, 1), f(0.22, 0.84)], pietra ? '#a39d91' : '#9a948a', INK, 0.8);
    } else if (o.sx && v % 3 === 2) {
      const f = suFacciaSx(0, 1, 1, 0, h1);
      poli(c, [f(0.38, 0.4), f(0.62, 0.4), f(0.62, 0.66), f(0.38, 0.66)], '#1e1b17', INK, 1.2);
      linea(c, f(0.5, 0.4), f(0.5, 0.66), '#5a5248', 1);
    }
    if (o.dx && v % 4 === 1) {
      const f = suFacciaDx(1, 0, 1, 0, h1);
      poli(c, [f(0.38, 0.4), f(0.62, 0.4), f(0.62, 0.66), f(0.38, 0.66)], '#1e1b17', INK, 1.2);
    }
  }
  poli(c, tSx, null, INK, 1); poli(c, tDx, null, INK, 1);
  // 2. Piano di sopra: sporge sulle facce della strada.
  const ax = o.dx ? J : 0, ay = o.sx ? J : 0;
  const z0 = h1, z1 = H;
  const uSx = [P(0, 1 + ay, z1), P(1 + ax, 1 + ay, z1), P(1 + ax, 1 + ay, z0), P(0, 1 + ay, z0)];
  const uDx = [P(1 + ax, 0, z1), P(1 + ax, 1 + ay, z1), P(1 + ax, 1 + ay, z0), P(1 + ax, 0, z0)];
  // Sotto lo sporto: ombra e teste delle travi.
  if (ay) poli(c, [P(0, 1, z0), P(1 + ax, 1, z0), P(1 + ax, 1 + ay, z0), P(0, 1 + ay, z0)], '#1f1b17', INK, 0.8);
  if (ax) poli(c, [P(1, 0, z0), P(1, 1 + ay, z0), P(1 + ax, 1 + ay, z0), P(1 + ax, 0, z0)], '#1f1b17', INK, 0.8);
  if (ay) for (let i = 0; i < 4; i++) { const m = P((i + 0.5) / 4, 1 + ay, z0 - 2); c.fillStyle = '#2c2620'; c.fillRect(m[0] - 2, m[1] - 1, 4, 4); }
  if (ax) for (let i = 0; i < 4; i++) { const m = P(1 + ax, (i + 0.5) / 4, z0 - 2); c.fillStyle = '#2c2620'; c.fillRect(m[0] - 2, m[1] - 1, 4, 4); }
  poli(c, uSx, '#d6cfbf', null); poli(c, uDx, '#bdb6a6', null);
  conTexture(uSx, [TW / 2, TH / 2], [-TW / 2 - ay * TW / 2, TH / 2 + ay * TH / 2 - z0], h2, 0);
  conTexture(uDx, [-TW / 2, TH / 2], [TW / 2 + ax * TW / 2, TH / 2 + ax * TH / 2 - z0], h2, 0.22);
  const travi = '#2c2620', lw = 2.4;
  for (const [fc, sul] of [['sx', o.sx], ['dx', o.dx]]) {
    const pt = fc === 'sx' ? (u, z) => P(u * (1 + ax), 1 + ay, z) : (u, z) => P(1 + ax, u * (1 + ay), z);
    linea(c, pt(0, z0 + 2), pt(1, z0 + 2), travi, lw + 0.6);         // soglia
    linea(c, pt(0, z0 + h2 * 0.36), pt(1, z0 + h2 * 0.36), travi, lw * 0.8); // traverso sotto le finestre
    linea(c, pt(0, z1 - 1.5), pt(1, z1 - 1.5), travi, lw);
    for (const u of [0.02, 0.5, 0.98]) linea(c, pt(u, z0), pt(u, z1), travi, lw);
    // Rinforzi: a «Mann» (due diagonali dal montante centrale) o una sola diagonale.
    if (v % 3 === 0) { linea(c, pt(0.5, z0 + h2 * 0.55), pt(0.06, z0 + 3), travi, lw * 0.8); linea(c, pt(0.5, z0 + h2 * 0.55), pt(0.94, z0 + 3), travi, lw * 0.8); }
    else linea(c, pt(0.05, z0 + 3), pt(0.45, z0 + h2 * 0.34), travi, lw * 0.8);
    // Finestra piccola con imposte, solo sulla strada.
    if (sul && ((fc === 'sx' && v % 3 !== 0) || (fc === 'dx' && v % 3 !== 1))) {
      const u0 = 0.6, u1 = 0.86, v0 = z0 + h2 * 0.42, v1 = z0 + h2 * 0.8;
      poli(c, [pt(u0, v1), pt(u1, v1), pt(u1, v0), pt(u0, v0)], '#1e1b17', INK, 1);
      linea(c, pt((u0 + u1) / 2, v0), pt((u0 + u1) / 2, v1), '#6b6357', 0.8);
      poli(c, [pt(u0 - 0.1, v1), pt(u0, v1), pt(u0, v0), pt(u0 - 0.1, v0)], '#4a3d2f', INK, 0.7);   // imposte aperte
      poli(c, [pt(u1, v1), pt(u1 + 0.1, v1), pt(u1 + 0.1, v0), pt(u1, v0)], '#4a3d2f', INK, 0.7);
    }
  }
  poli(c, uSx, null, INK, 1); poli(c, uDx, null, INK, 1);
  poli(c, [P(0, 0, z1), P(1 + ax, 0, z1), P(1 + ax, 1 + ay, z1), P(0, 1 + ay, z1)], '#2c2620', INK, 1);
  cacheCase[k] = { cv, pad, h: H };
  return cacheCase[k];
}

/* ---------- Tetti ---------- */
const TETTI = {
  // velo: un tono sopra la texture, così i tipi di tetto si distinguono anche da lontano.
  tegole: { falda: '#3a3631', scuro: '#2a2723', righe: '#1d1b18', velo: null },
  ardesia: { falda: '#33353a', scuro: '#25272b', righe: '#16171a', velo: 'rgba(16,18,24,.42)' },
  paglia: { falda: '#6e6553', scuro: '#57503f', righe: '#3e382c', velo: 'rgba(150,128,84,.22)' },
  scandole: { falda: '#5a544a', scuro: '#46413a', righe: '#2a2620', tacche: true, velo: 'rgba(92,72,48,.2)' },
};
function disegnaTetto(c, t) {
  const T = TETTI[t.tipo] || TETTI.tegole;
  const o = 0.18;
  const X0 = t.x0 - o, Y0 = t.y0 - o, X1 = t.x1 + 1 + o, Y1 = t.y1 + 1 + o;
  const h = t.piani === 2 ? CASA.h1 + CASA.h2 : (MURI[t.muri] || MURI.pietra).h;
  const lungoX = t.colmo ? t.colmo === 'x' : (X1 - X0) >= (Y1 - Y0);
  // Tetti ripidi, come nella Germania del tempo (circa 50–60°).
  const rh = Math.min(30 + (lungoX ? Y1 - Y0 : X1 - X0) * 15, 110);
  const tex = TEX['tetto-' + t.tipo];
  const fascia = (a, b, R0, R1, col, n) => {
    poli(c, [a, b, R1, R0], col, INK, 1.2);
    if (tex) {
      // Una texture = 2 caselle lungo il colmo e un terzo della falda.
      const lung = Math.max(1, (lungoX ? X1 - X0 : Y1 - Y0) / 2);   // una texture = 2 caselle lungo il colmo
      const U = [(b[0] - a[0]) / lung, (b[1] - a[1]) / lung];
      const nV = Math.max(2, Math.hypot(R0[0] - a[0], R0[1] - a[1]) / 42);   // un pezzo di texture ogni 42 px di falda
      const V = [(R0[0] - a[0]) / nV, (R0[1] - a[1]) / nV];
      const pat = c.createPattern(tex, 'repeat');
      const S = tex.naturalWidth;
      pat.setTransform(new DOMMatrix([U[0] / S, U[1] / S, V[0] / S, V[1] / S, a[0], a[1]]));
      c.save(); ritaglia(c, [a, b, R1, R0]);
      c.fillStyle = pat; c.fill();
      if (T.velo) poli(c, [a, b, R1, R0], T.velo, null);
      if (col === T.scuro) poli(c, [a, b, R1, R0], 'rgba(0,0,0,.28)', null);
      c.restore();
      poli(c, [a, b, R1, R0], null, INK, 1.2);
      return;
    }
    const nn = Math.max(n, Math.round(Math.hypot(R0[0] - a[0], R0[1] - a[1]) / 9));
    for (let i = 1; i < nn; i++) {
      const tt = i / nn; const p0 = mix(a, R0, tt), p1 = mix(b, R1, tt);
      linea(c, p0, p1, T.righe, 0.7);
      if (T.tacche) {
        // Scandole di legno: righe sfalsate.
        const q0 = mix(a, R0, (i - 1) / nn), q1 = mix(b, R1, (i - 1) / nn);
        const lung = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), passi = Math.max(2, Math.round(lung / 7));
        for (let j = 0; j < passi; j++) { const u = (j + (i % 2 ? 0.25 : 0.75)) / passi; linea(c, mix(q0, q1, u), mix(p0, p1, u), T.righe, 0.5); }
      }
    }
  };
  // Camino sulla falda davanti: da qui esce il fumo (motore.js).
  const camino = (xc, yc, zc) => {
    if (!t.camino) return;
    const q = scatola(c, xc - 0.16, yc - 0.16, 0.32, 0.32, 26, zc - 8, ['#2a2622', '#6f6a61', '#55514a']);
    const tp = TEX['muro-pietra'];
    if (tp) {
      facciaMuro(c, [q.D, q.C, q.Cb, q.Db], tp, 'sx', 0.15); facciaMuro(c, [q.B, q.C, q.Cb, q.Bb], tp, 'dx', 0.35);
      poli(c, [q.D, q.C, q.Cb, q.Db], null, INK, 1); poli(c, [q.B, q.C, q.Cb, q.Bb], null, INK, 1);
    }
    t.fumo = P(xc, yc, zc + 20);
  };
  const gable = t.muri === 'graticcio' ? '#cfc8b8' : (MURI[t.muri] || MURI.pietra).sx;
  // Timpano a graticcio: travi orizzontali e una finestrella in alto.
  const timpano = (a, b, R) => {
    for (const tt of [0.33, 0.62]) linea(c, mix(a, R, tt), mix(b, R, tt), '#2c2620', 1.8);
    const m = mix(mix(a, b, 0.5), R, 0.42);
    poli(c, [[m[0] - 3, m[1] - 4], [m[0] + 3, m[1] - 2], [m[0] + 3, m[1] + 5], [m[0] - 3, m[1] + 3]], '#1e1b17', INK, 0.8);
  };
  if (lungoX) {
    const ym = (Y0 + Y1) / 2;
    const R0 = P(X0, ym, h + rh), R1 = P(X1, ym, h + rh);
    fascia(P(X0, Y0, h), P(X1, Y0, h), R0, R1, T.scuro, 6);
    fascia(P(X0, Y1, h), P(X1, Y1, h), R0, R1, T.falda, 7);
    poli(c, [P(X1, Y0, h), P(X1, Y1, h), R1], gable, INK, 1.2);
    if (facciaMuro(c, [P(X1, Y0, h), P(X1, Y1, h), R1], texMuro(t.muri), 'dx')) poli(c, [P(X1, Y0, h), P(X1, Y1, h), R1], null, INK, 1.2);
    if (t.muri === 'graticcio') { linea(c, P(X1, ym, h), R1, '#2c2620', 2); timpano(P(X1, Y0, h), P(X1, Y1, h), R1); }
    linea(c, R0, R1, INK, 2);
    camino(X0 + (X1 - X0) * 0.72, ym + (Y1 - ym) * 0.35, h + rh * 0.65);
  } else {
    const xm = (X0 + X1) / 2;
    const R0 = P(xm, Y0, h + rh), R1 = P(xm, Y1, h + rh);
    fascia(P(X0, Y0, h), P(X0, Y1, h), R0, R1, T.scuro, 6);
    fascia(P(X1, Y0, h), P(X1, Y1, h), R0, R1, T.falda, 7);
    poli(c, [P(X0, Y1, h), P(X1, Y1, h), R1], gable, INK, 1.2);
    if (facciaMuro(c, [P(X0, Y1, h), P(X1, Y1, h), R1], texMuro(t.muri), 'sx')) poli(c, [P(X0, Y1, h), P(X1, Y1, h), R1], null, INK, 1.2);
    if (t.muri === 'graticcio') { linea(c, P(xm, Y1, h), R1, '#2c2620', 2); timpano(P(X0, Y1, h), P(X1, Y1, h), R1); }
    linea(c, R0, R1, INK, 2);
    camino(xm + (X1 - xm) * 0.35, Y0 + (Y1 - Y0) * 0.72, h + rh * 0.65);
  }
}

/* ---------- Persone disegnate (abitanti senza immagine) ---------- */
function figura(c, sx, sy, a, verso, t, z = 0) {
  const H = 64 * (a.alto || 1);
  const by = sy - z;
  const bob = Math.sin(t * 2.2 + sx) * 0.6;
  c.save();
  c.translate(sx, by);
  c.scale(verso < 0 ? -1 : 1, 1);
  // Ombra
  c.beginPath(); c.ellipse(0, 0, 11, 4.5, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.3)'; c.fill();
  const veste = a.veste || '#4a443c';
  const spalle = H * 0.74 + bob, testa = H * 0.86 + bob;
  // Bastone o lancia (dietro)
  if (a.lancia) { linea(c, [9, 2], [9, -H - 14], '#3a3026', 2); poli(c, [[9, -H - 22], [12, -H - 14], [6, -H - 14]], '#8a8a86', INK, 0.8); }
  // Veste
  const corpo = [[-6.5, -spalle], [6.5, -spalle], [10, -2], [-10, -2]];
  poli(c, corpo, veste, INK, 1.1);
  tratteggio(c, corpo, [0, 0], [2.4, 0], 6, 'rgba(0,0,0,.35)', 0.6);
  if (a.mantello) poli(c, [[-7, -spalle], [-11, -4], [-5, -6], [-3, -spalle + 4]], 'rgba(0,0,0,.35)', INK, 0.8);
  linea(c, [-6, -H * 0.42], [6, -H * 0.42], 'rgba(0,0,0,.5)', 1.2);  // cintura
  // Braccio
  linea(c, [5, -spalle + 2], [8, -H * 0.42], INK, 2.2);
  if (a.bastone) linea(c, [8.5, -H * 0.42 - 8], [11, 0], '#3a3026', 1.8);
  if (a.libro) poli(c, [[2, -H * 0.5], [9, -H * 0.52], [9, -H * 0.4], [2, -H * 0.38]], '#2b2620', INK, 0.8);
  // Testa
  c.beginPath(); c.arc(0, -testa, 5.6, 0, Math.PI * 2); c.fillStyle = '#d8d1c3'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
  c.fillStyle = INK; c.fillRect(2.2, -testa - 1, 1.2, 1.2);  // occhio
  // Copricapo
  const cp = a.cappello;
  if (cp === 'berretto') poli(c, [[-6.5, -testa - 2], [7.5, -testa - 3], [5, -testa - 7.5], [-5, -testa - 7]], '#1f1c18', INK, 0.8);
  else if (cp === 'cappuccio') { c.beginPath(); c.arc(0, -testa, 7.3, Math.PI * 0.95, Math.PI * 2.05); c.lineTo(5, -testa + 6); c.lineTo(-7, -testa + 6); c.closePath(); c.fillStyle = veste; c.fill(); c.stroke(); }
  else if (cp === 'velo') { c.beginPath(); c.arc(0, -testa, 7, Math.PI * 0.9, Math.PI * 2.1); c.lineTo(-7.5, -testa + 9); c.closePath(); c.fillStyle = '#e4ddcd'; c.fill(); c.stroke(); }
  else if (cp === 'elmo') { poli(c, [[-9, -testa - 2], [9, -testa - 2], [5, -testa - 8], [-5, -testa - 8]], '#8a8a86', INK, 1); }
  else if (cp === 'cuffia') { c.beginPath(); c.arc(0, -testa - 1, 6, Math.PI, Math.PI * 2); c.closePath(); c.fillStyle = '#2b2722'; c.fill(); c.stroke(); }
  c.restore();
  return H + 10;
}

/* ---------- Oggetti della mappa ---------- */
const LEGNO = ['#7a6650', '#5d4d3b', '#4a3d2f'];
const LEGNO_SCURO = ['#5a4a3a', '#43372b', '#33291f'];
const PIETRA = ['#a39d91', '#858075', '#6c675f'];
const CARTA = ['#efe9da', '#d8d1c0', '#c4bdac'];

function tavolino(c, x, y, w = 0.7, d = 0.6, h = 20) {
  const ox = x + (1 - w) / 2, oy = y + (1 - d) / 2;
  for (const [u, v] of [[0.08, 0.08], [w - 0.08, 0.08], [0.08, d - 0.08], [w - 0.08, d - 0.08]]) linea(c, P(ox + u, oy + v), P(ox + u, oy + v, h), '#3a2f24', 2);
  scatola(c, ox, oy, w, d, 3, h, LEGNO);
  return h + 3;
}
function fiamma(c, x, y, z, t) {
  const [sx, sy] = P(x, y, z);
  const f = 1 + Math.sin(t * 9 + x * 3) * 0.12;
  c.beginPath(); c.ellipse(sx, sy - 3 * f, 1.8, 3.6 * f, 0, 0, Math.PI * 2);
  c.fillStyle = '#fff6d8'; c.fill();
}
function persona(c, x, y, a, verso, t) { const [sx, sy] = P(x, y); figura(c, sx, sy, a, verso, t); }

const DISEGNI = {
  torchio(c, p) {
    const { x, y } = p;
    scatola(c, x + 0.25, y + 0.3, 1.5, 1.4, 12, 0, LEGNO_SCURO);
    scatola(c, x + 0.25, y + 0.85, 0.22, 0.3, 84, 0, LEGNO_SCURO);
    scatola(c, x + 1.53, y + 0.85, 0.22, 0.3, 84, 0, LEGNO_SCURO);
    scatola(c, x + 0.4, y + 0.55, 1.2, 0.9, 6, 30, LEGNO);          // piano con la forma
    scatola(c, x + 0.6, y + 0.7, 0.8, 0.6, 6, 44, LEGNO);           // piastra
    linea(c, P(x + 1, y + 1, 50), P(x + 1, y + 1, 72), '#2a2117', 3); // vite
    linea(c, P(x + 1, y + 1, 62), P(x + 1.9, y + 1.7, 58), '#3a2f24', 2.4); // leva
    scatola(c, x + 0.25, y + 0.85, 1.5, 0.3, 10, 72, LEGNO_SCURO);
    return 84;
  },
  casse(c, p) {
    const s = scatola(c, p.x + 0.08, p.y + 0.15, p.w - 0.16, 0.7, 44, 0, LEGNO);
    const f = suFacciaSx(p.x + 0.08, p.y + 0.85, p.w - 0.16, 0, 44);
    for (let i = 1; i < 6; i++) linea(c, f(0, i / 6), f(1, i / 6), '#2f261c', 0.8);
    for (let j = 1; j < 8; j++) linea(c, f(j / 8, 0), f(j / 8, 1), '#2f261c', 0.6);
    void s; return 44;
  },
  'tavolo-mazzi'(c, p, t) {
    const h = tavolino(c, p.x, p.y);
    for (const [u, v] of [[0.38, 0.45], [0.6, 0.5]]) {
      const [sx, sy] = P(p.x + u, p.y + v, h + 4);
      c.beginPath(); c.arc(sx, sy, 3.6, 0, Math.PI * 2); c.fillStyle = '#2a241e'; c.fill(); c.stroke();
      linea(c, [sx, sy - 3], [sx, sy - 9], '#5d4d3b', 2);
    }
    void t; return h + 10;
  },
  stendino(c, p) {
    const a = P(p.x + 0.2, p.y + 0.5), b = P(p.x + p.w - 0.2, p.y + 0.5);
    linea(c, a, [a[0], a[1] - 70], '#3a2f24', 2.4); linea(c, b, [b[0], b[1] - 70], '#3a2f24', 2.4);
    linea(c, [a[0], a[1] - 64], [b[0], b[1] - 64], '#2a241e', 1);
    for (let i = 0; i < 5; i++) {
      const m = mix([a[0], a[1] - 64], [b[0], b[1] - 64], (i + 0.6) / 5.4);
      poli(c, [[m[0] - 6, m[1] - 3], [m[0] + 6, m[1] + 3], [m[0] + 6, m[1] + 19], [m[0] - 6, m[1] + 13]], CARTA[0], INK, 0.8);
      for (let r = 0; r < 3; r++) linea(c, [m[0] - 4, m[1] + 2 + r * 4], [m[0] + 4, m[1] + 6 + r * 4], '#8a8274', 0.6);
    }
    return 72;
  },
  lampada(c, p, t) {
    const h = tavolino(c, p.x, p.y, 0.5, 0.5, 22);
    scatola(c, p.x + 0.42, p.y + 0.42, 0.16, 0.16, 8, h, ['#3b352e', '#2b2621', '#1e1a16']);
    fiamma(c, p.x + 0.5, p.y + 0.5, h + 10, t);
    return h + 16;
  },
  risme(c, p) {
    scatola(c, p.x + 0.15, p.y + 0.15, 0.7, 0.7, 6, 0, LEGNO_SCURO);
    for (let i = 0; i < 4; i++) scatola(c, p.x + 0.22 + (i % 2) * 0.03, p.y + 0.22, 0.56, 0.56, 6, 6 + i * 6, CARTA, 0.8);
    return 30;
  },
  botte(c, p) {
    const s = cilindro(c, p.x + 0.5, p.y + 0.5, 0.32, 30, 0, '#7a6650', '#3f3428', '#5d4d3b');
    for (const z of [6, 24]) { c.beginPath(); c.ellipse(s.sx, s.sy - z, s.rx, s.ry, 0, 0, Math.PI); c.strokeStyle = '#1d1812'; c.lineWidth = 1.6; c.stroke(); }
    return 30;
  },
  cesto(c, p) {
    const s = cilindro(c, p.x + 0.5, p.y + 0.5, 0.22, 12, 0, '#8a7a60', '#5a4c38', '#3a3026');
    for (let i = -2; i <= 2; i++) linea(c, [s.sx + i * 4, s.sy - 11], [s.sx + i * 4, s.sy + 2], '#3a3026', 0.6);
    return 12;
  },
  pozzo(c, p) {
    const cx = p.x + 0.5, cy = p.y + 0.5;
    const s = cilindro(c, cx, cy, 0.4, 22, 0, PIETRA[0], PIETRA[2], '#1a1714');
    for (const z of [7, 14]) { c.beginPath(); c.ellipse(s.sx, s.sy - z, s.rx, s.ry, 0, 0, Math.PI); c.strokeStyle = '#4e4a43'; c.lineWidth = 0.7; c.stroke(); }
    const a = P(cx - 0.36, cy), b = P(cx + 0.36, cy);
    linea(c, a, [a[0], a[1] - 52], '#3a2f24', 2.6); linea(c, b, [b[0], b[1] - 52], '#3a2f24', 2.6);
    linea(c, [a[0], a[1] - 44], [b[0], b[1] - 44], '#2a2117', 2);
    poli(c, [[a[0] - 6, a[1] - 50], [b[0] + 6, b[1] - 50], [s.sx, s.sy - 68]], '#3a3631', INK, 1);
    linea(c, [s.sx, s.sy - 44], [s.sx, s.sy - 30], '#2a2117', 0.8);
    scatola(c, cx - 0.06, cy - 0.06, 0.12, 0.12, 6, 24, LEGNO);
    return 68;
  },
  bancarella(c, p) {
    const { x, y, w, d } = p;
    for (const [u, v] of [[0.1, 0.1], [w - 0.1, 0.1], [0.1, d - 0.1], [w - 0.1, d - 0.1]]) linea(c, P(x + u, y + v), P(x + u, y + v, 54), '#3a2f24', 2);
    scatola(c, x + 0.1, y + 0.15, w - 0.2, d - 0.3, 4, 20, LEGNO);
    if (!p.chiusa) {
      for (let i = 0; i < 3; i++) {
        const [sx, sy] = P(x + 0.35 + (i % 2) * 0.3 * w, y + 0.4 + i * (d - 0.8) / 2, 26);
        c.beginPath(); c.ellipse(sx, sy, 5, 3, 0, 0, Math.PI * 2); c.fillStyle = i === 1 ? '#d8d1c3' : '#8a8274'; c.fill(); c.stroke();
      }
    } else {
      scatola(c, x + 0.2, y + 0.25, w - 0.4, d - 0.5, 8, 24, ['#5c564c', '#47423b', '#3a362f']);
    }
    // Telo a strisce grigie.
    const A = P(x, y, 56), B = P(x + w, y, 56), C = P(x + w, y + d, 48), D = P(x, y + d, 48);
    poli(c, [A, B, C, D], '#cfc8b8', INK, 1);
    const n = Math.max(3, Math.round((w + d) * 2));
    for (let i = 0; i < n; i += 2) poli(c, [mix(A, B, i / n), mix(A, B, (i + 1) / n), mix(D, C, (i + 1) / n), mix(D, C, i / n)], '#6a645a', null);
    return 56;
  },
  bacheca(c, p) {
    const a = P(p.x + 0.15, p.y + 0.55), b = P(p.x + 0.85, p.y + 0.55);
    linea(c, a, [a[0], a[1] - 52], '#3a2f24', 2.6); linea(c, b, [b[0], b[1] - 52], '#3a2f24', 2.6);
    scatola(c, p.x + 0.1, p.y + 0.5, 0.8, 0.08, 30, 20, LEGNO);
    const f = suFacciaSx(p.x + 0.1, p.y + 0.58, 0.8, 20, 30);
    poli(c, [f(0.08, 0.12), f(0.48, 0.12), f(0.48, 0.9), f(0.08, 0.9)], CARTA[0], INK, 0.8);
    poli(c, [f(0.56, 0.3), f(0.92, 0.3), f(0.92, 0.85), f(0.56, 0.85)], CARTA[1], INK, 0.8);
    for (let i = 0; i < 4; i++) linea(c, f(0.13, 0.78 - i * 0.14), f(0.43, 0.78 - i * 0.14), '#6b6357', 0.6);
    // Sigillo rosso sull'avviso dell'indulgenza (rosso = potere).
    const s = f(0.36, 0.22); c.beginPath(); c.arc(s[0], s[1], 2.4, 0, Math.PI * 2); c.fillStyle = ROSSO; c.fill();
    return 52;
  },
  albero(c, p, t) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    c.beginPath(); c.ellipse(sx, sy, 14, 6, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(0,0,0,.25)'; c.fill();
    const r = rng(hash(p.x, p.y));
    const ramo = (x, y, ang, len, w, n) => {
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      linea(c, [x, y], [x2, y2], '#1f1a15', w);
      if (n > 0) {
        const sway = Math.sin(t * 0.8 + p.x) * 0.02;
        ramo(x2, y2, ang - 0.45 - r() * 0.3 + sway, len * 0.7, w * 0.62, n - 1);
        ramo(x2, y2, ang + 0.4 + r() * 0.3 + sway, len * 0.68, w * 0.62, n - 1);
      }
    };
    ramo(sx, sy, -Math.PI / 2, 36, 6, 4);
    return 110;
  },
  'albero-corvi'(c, p, t) {
    DISEGNI.albero(c, p, t);
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5, 120);
    for (let i = 0; i < 5; i++) {
      const a = t * 0.7 + i * 1.3;
      const bx = sx + Math.cos(a) * (26 + i * 4), by = sy + Math.sin(a) * 9 - i * 3;
      c.beginPath(); c.moveTo(bx - 4, by - 2); c.lineTo(bx, by); c.lineTo(bx + 4, by - 2);
      c.strokeStyle = INK; c.lineWidth = 1.3; c.stroke();
    }
    return 130;
  },
  legna(c, p) {
    scatola(c, p.x + 0.1, p.y + 0.2, 0.8, 0.6, 22, 0, ['#5d4d3b', '#4a3d2f', '#3a3026']);
    const f = suFacciaDx(p.x + 0.9, p.y + 0.2, 0.6, 0, 22);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const m = f((i + 0.5) / 3, (j + 0.5) / 2);
      c.beginPath(); c.ellipse(m[0], m[1], 3.2, 4.2, 0, 0, Math.PI * 2); c.fillStyle = '#a08c6e'; c.fill(); c.strokeStyle = INK; c.lineWidth = 0.7; c.stroke();
    }
    return 22;
  },
  panca(c, p) {
    for (const u of [0.15, 0.85]) linea(c, P(p.x + u, p.y + 0.5), P(p.x + u, p.y + 0.5, 12), '#3a2f24', 2);
    scatola(c, p.x + 0.08, p.y + 0.38, 0.84, 0.24, 3, 12, LEGNO);
    return 15;
  },
  scaffale(c, p) {
    scatola(c, p.x + 0.08, p.y + 0.1, 0.84, 0.55, 74, 0, LEGNO_SCURO);
    const f = suFacciaSx(p.x + 0.08, p.y + 0.65, 0.84, 0, 74);
    const r = rng(hash(p.x, p.y));
    for (let s = 0; s < 4; s++) {
      linea(c, f(0, (s + 1) / 4.3), f(1, (s + 1) / 4.3), '#1d1812', 1);
      let u = 0.05;
      while (u < 0.92) {
        const w = 0.05 + r() * 0.06;
        const v0 = s / 4.3 + 0.02, v1 = (s + 1) / 4.3 - 0.02 - r() * 0.05;
        poli(c, [f(u, v0), f(u + w, v0), f(u + w, v1), f(u, v1)], r() < 0.5 ? '#8a7e6c' : '#4f463a', INK, 0.4);
        u += w + 0.01;
      }
    }
    return 74;
  },
  scrittoio(c, p) {
    const h = tavolino(c, p.x, p.y, 0.86, 0.62, 22);
    for (let i = 0; i < 3; i++) scatola(c, p.x + 0.2 + i * 0.12, p.y + 0.3 + i * 0.05, 0.3, 0.28, 0.8, h + i * 0.8, CARTA, 0.6);
    const [sx, sy] = P(p.x + 0.72, p.y + 0.36, h);
    c.beginPath(); c.arc(sx, sy - 2, 2.2, 0, Math.PI * 2); c.fillStyle = INK; c.fill();
    linea(c, [sx + 1, sy - 3], [sx + 7, sy - 14], '#e8e2d2', 1.2);
    return h + 8;
  },
  'tavolino-candela'(c, p, t) {
    const h = tavolino(c, p.x, p.y, 0.5, 0.5, 22);
    scatola(c, p.x + 0.45, p.y + 0.45, 0.1, 0.1, 9, h, CARTA, 0.6);
    fiamma(c, p.x + 0.5, p.y + 0.5, h + 11, t);
    return h + 16;
  },
  leggio(c, p) {
    linea(c, P(p.x + 0.5, p.y + 0.5), P(p.x + 0.5, p.y + 0.5, 30), '#3a2f24', 3);
    poli(c, [P(p.x + 0.2, p.y + 0.4, 36), P(p.x + 0.8, p.y + 0.4, 36), P(p.x + 0.8, p.y + 0.7, 28), P(p.x + 0.2, p.y + 0.7, 28)], LEGNO[1], INK, 1);
    poli(c, [P(p.x + 0.24, p.y + 0.42, 37), P(p.x + 0.5, p.y + 0.42, 38), P(p.x + 0.5, p.y + 0.68, 30), P(p.x + 0.24, p.y + 0.68, 29)], CARTA[0], INK, 0.7);
    poli(c, [P(p.x + 0.5, p.y + 0.42, 38), P(p.x + 0.76, p.y + 0.42, 37), P(p.x + 0.76, p.y + 0.68, 29), P(p.x + 0.5, p.y + 0.68, 30)], CARTA[1], INK, 0.7);
    return 40;
  },
  'scaffale-reliquie'(c, p) {
    scatola(c, p.x + 0.06, p.y + 0.1, p.w - 0.12, 0.5, 60, 0, LEGNO_SCURO);
    const f = suFacciaSx(p.x + 0.06, p.y + 0.6, p.w - 0.12, 0, 60);
    for (let s = 1; s < 3; s++) linea(c, f(0, s / 3), f(1, s / 3), '#1d1812', 1);
    for (let s = 0; s < 3; s++) for (let i = 0; i < 4; i++) {
      const u0 = 0.06 + i * 0.235, v0 = s / 3 + 0.03;
      poli(c, [f(u0, v0), f(u0 + 0.17, v0), f(u0 + 0.17, v0 + 0.2), f(u0, v0 + 0.2)], (i + s) % 2 ? '#b9b6ae' : '#8f8a80', INK, 0.6);
      if ((i + s) % 3 === 0) { const m = f(u0 + 0.085, v0 + 0.1); linea(c, [m[0] - 3, m[1] - 2], [m[0] + 3, m[1] + 2], INK, 0.7); linea(c, [m[0] - 3, m[1] + 2], [m[0] + 3, m[1] - 2], INK, 0.7); }
    }
    return 60;
  },
  'croce-argento'(c, p) {
    scatola(c, p.x + 0.3, p.y + 0.3, 0.4, 0.4, 18, 0, LEGNO_SCURO);
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5, 18);
    linea(c, [sx, sy], [sx, sy - 30], '#d4d2cc', 3.2); linea(c, [sx - 8, sy - 21], [sx + 8, sy - 21], '#d4d2cc', 3.2);
    linea(c, [sx, sy], [sx, sy - 30], INK, 0.6);
    return 50;
  },
  candelabro(c, p, t) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    linea(c, [sx, sy], [sx, sy - 40], '#4a4540', 2.4);
    linea(c, [sx - 9, sy - 40], [sx + 9, sy - 40], '#4a4540', 2);
    for (const dx of [-9, 0, 9]) { c.fillStyle = CARTA[0]; c.fillRect(sx + dx - 1.5, sy - 48, 3, 8); c.strokeRect(sx + dx - 1.5, sy - 48, 3, 8); }
    for (const [dx, k] of [[-9, 0], [0, 1], [9, 2]]) {
      const f = 1 + Math.sin(t * 9 + k * 2 + p.x) * 0.15;
      c.beginPath(); c.ellipse(sx + dx, sy - 51 * 1, 1.6, 3.2 * f, 0, 0, Math.PI * 2); c.fillStyle = '#fff6d8'; c.fill();
    }
    return 56;
  },
  teca(c, p) {
    scatola(c, p.x + 0.25, p.y + 0.25, 0.5, 0.5, 22, 0, PIETRA);
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5, 26);
    c.beginPath(); c.ellipse(sx, sy, 5, 2, 0.3, 0, Math.PI * 2); c.fillStyle = '#e8e2d2'; c.fill(); c.strokeStyle = INK; c.lineWidth = 0.6; c.stroke();
    c.save(); c.globalAlpha = 0.25;
    scatola(c, p.x + 0.28, p.y + 0.28, 0.44, 0.44, 22, 22, ['#ffffff', '#dfe6ea', '#c9d2d8'], 0.8);
    c.restore();
    c.save(); c.globalAlpha = 0.8; scatola(c, p.x + 0.28, p.y + 0.28, 0.44, 0.44, 22, 22, [null, null, null], 0.8); c.restore();
    return 44;
  },
  scrigno(c, p) {
    scatola(c, p.x + 0.18, p.y + 0.28, 0.64, 0.44, 16, 0, ['#8a7a5e', '#6a5c44', '#54482f']);
    scatola(c, p.x + 0.16, p.y + 0.26, 0.68, 0.48, 5, 16, ['#9a8a6e', '#7a6c54', '#64583f']);
    const f = suFacciaSx(p.x + 0.18, p.y + 0.72, 0.64, 0, 16);
    for (let i = 1; i < 4; i++) { const m = f(i / 4, 0.5); c.beginPath(); c.arc(m[0], m[1], 2.6, 0, Math.PI * 2); c.strokeStyle = INK; c.lineWidth = 0.7; c.stroke(); }
    const m = f(0.5, 0.85); c.fillStyle = '#2b2621'; c.fillRect(m[0] - 2, m[1] - 1, 4, 4);
    return 21;
  },
  'tavolo-libro'(c, p) {
    const h = tavolino(c, p.x, p.y, 0.8, 0.6, 22);
    poli(c, [P(p.x + 0.3, p.y + 0.35, h + 1), P(p.x + 0.5, p.y + 0.33, h + 2), P(p.x + 0.5, p.y + 0.66, h + 2), P(p.x + 0.3, p.y + 0.64, h + 1)], CARTA[0], INK, 0.7);
    poli(c, [P(p.x + 0.5, p.y + 0.33, h + 2), P(p.x + 0.72, p.y + 0.35, h + 1), P(p.x + 0.72, p.y + 0.64, h + 1), P(p.x + 0.5, p.y + 0.66, h + 2)], CARTA[1], INK, 0.7);
    // Una xilografia sulla pagina.
    const [sx, sy] = P(p.x + 0.6, p.y + 0.5, h + 2); c.strokeStyle = INK; c.lineWidth = 0.6; c.strokeRect(sx - 3, sy - 2, 6, 4);
    return h + 4;
  },
  'libro-grande'(c, p) {
    const h = tavolino(c, p.x, p.y, 0.7, 0.6, 14);
    scatola(c, p.x + 0.25, p.y + 0.28, 0.5, 0.44, 7, h, ['#4a3a2a', '#3a2d20', '#2a2117']);
    for (const [u, v] of [[0.25, 0.28], [0.75, 0.28], [0.25, 0.72], [0.75, 0.72]]) { const [sx, sy] = P(p.x + u, p.y + v, h + 7); c.fillStyle = '#9a9488'; c.fillRect(sx - 1.5, sy - 1.5, 3, 3); }
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5, h + 7); linea(c, [sx, sy], [sx, sy - 14], '#5d4d3b', 2); linea(c, [sx - 4, sy - 10], [sx + 4, sy - 10], '#5d4d3b', 2);
    return h + 22;
  },
  'croce-vaso'(c, p) {
    const h = tavolino(c, p.x, p.y, 0.7, 0.6, 18);
    const [sx, sy] = P(p.x + 0.4, p.y + 0.45, h);
    linea(c, [sx, sy], [sx, sy - 38], '#d4d2cc', 3); linea(c, [sx - 9, sy - 28], [sx + 9, sy - 28], '#d4d2cc', 3);
    cilindro(c, p.x + 0.66, p.y + 0.55, 0.1, 12, h, '#9a9488', '#5f5a52', '#2a2622');
    return h + 40;
  },
  carro(c, p) {
    const { x, y } = p;
    linea(c, P(x - 0.3, y + 0.3, 14), P(x + 0.15, y + 0.4, 16), '#3a2f24', 2.4);
    linea(c, P(x - 0.3, y + 0.7, 14), P(x + 0.15, y + 0.6, 16), '#3a2f24', 2.4);
    scatola(c, x + 0.15, y + 0.2, 1.7, 0.6, 12, 16, LEGNO);
    const paglia = P(x + 1, y + 0.5, 28); c.fillStyle = '#b8ac8e'; c.beginPath(); c.ellipse(paglia[0], paglia[1], 12, 4, 0, 0, Math.PI * 2); c.fill();
    for (const u of [0.55, 1.45]) {
      const [sx, sy] = P(x + u, y + 0.82, 14);
      c.beginPath(); c.ellipse(sx, sy, 7, 13, -0.45, 0, Math.PI * 2); c.strokeStyle = '#2a2117'; c.lineWidth = 2.4; c.stroke();
      for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; linea(c, [sx - Math.cos(a) * 6, sy - Math.sin(a) * 11], [sx + Math.cos(a) * 6, sy + Math.sin(a) * 11], '#2a2117', 1); }
    }
    return 34;
  },
  /* Blocco invisibile: chiude una casella senza disegnare niente. */
  blocco() { return 0; },
  sbarra(c, p) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.6);
    scatola(c, p.x + 0.35, p.y + 0.45, 0.3, 0.3, 40, 0, LEGNO_SCURO);
    const aperta = flag('passaggio');
    const base = [sx, sy - 34];
    const fine = aperta ? [sx + 4, sy - 120] : P(p.x + 0.5, p.y + 5.2, 32);
    // Sbarra a strisce rosse e chiare: il potere del principe sulla strada.
    for (let i = 0; i < 8; i++) linea(c, mix(base, fine, i / 8), mix(base, fine, (i + 1) / 8), i % 2 ? '#e6dfcf' : ROSSO, 4);
    linea(c, base, fine, INK, 0.6);
    return aperta ? 120 : 44;
  },
  casotto(c, p) {
    const { x, y } = p;
    const q = scatola(c, x + 0.15, y + 0.15, 1.7, 1.7, 44, 0, ['#2c2620', '#cfc8b8', '#b6af9f']);
    const ti = TEX['muro-intonaco'];
    if (ti) {
      facciaMuro(c, [q.D, q.C, q.Cb, q.Db], ti, 'sx'); facciaMuro(c, [q.B, q.C, q.Cb, q.Bb], ti, 'dx');
      poli(c, [q.D, q.C, q.Cb, q.Db], null, INK, 1); poli(c, [q.B, q.C, q.Cb, q.Bb], null, INK, 1);
    }
    const f = suFacciaSx(x + 0.15, y + 1.85, 1.7, 0, 44);
    poli(c, [f(0.3, 0), f(0.6, 0), f(0.6, 0.75), f(0.3, 0.75)], '#1e1b17', INK, 1);
    linea(c, f(0, 0.5), f(1, 0.5), '#2c2620', 2);
    const top = P(x + 1, y + 1, 76);
    const ts = TEX['tetto-scandole'];
    for (const [a, b, col, om] of [[P(x + 0.05, y + 0.05, 44), P(x + 1.95, y + 0.05, 44), '#2a2723', 0.4], [P(x + 1.95, y + 0.05, 44), P(x + 1.95, y + 1.95, 44), '#3a3631', 0.3], [P(x + 0.05, y + 1.95, 44), P(x + 1.95, y + 1.95, 44), '#4a453e', 0.1]]) {
      poli(c, [a, b, top], col, INK, 1);
      // Scandole: le file vanno parallele alla gronda.
      if (ts && conTex(c, [a, b, top], ts, [(b[0] - a[0]) * 0.9, (b[1] - a[1]) * 0.9], [(top[0] - a[0]) * 0.6, (top[1] - a[1]) * 0.6], a, om)) poli(c, [a, b, top], null, INK, 1);
    }
    return 76;
  },
  neve(c, p) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    c.beginPath(); c.ellipse(sx, sy, 22, 8, 0.1, 0, Math.PI * 2); c.fillStyle = '#d9d4c8'; c.fill();
    c.beginPath(); c.ellipse(sx + 8, sy + 2, 9, 3, 0, 0, Math.PI * 2); c.fillStyle = '#c4bfb3'; c.fill();
    return 2;
  },
  /* L'incrocio: senza immagine, un palo con due tavole (una lungo x, una lungo y). */
  'cartello-incrocio'(c, p) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    linea(c, [sx, sy], [sx, sy - 60], '#2c2620', 4);
    linea(c, P(p.x, p.y + 0.5, 50), P(p.x + 1, p.y + 0.5, 50), '#8a7a62', 6);
    linea(c, P(p.x + 0.5, p.y, 42), P(p.x + 0.5, p.y + 1, 42), '#8a7a62', 6);
    return 62;
  },
  /* Prologo: cartello di legno sulla strada per Erfurt. */
  cartello(c, p) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.6);
    linea(c, [sx, sy], [sx, sy - 52], '#2c2620', 4);
    // Tavola a freccia verso est (verso Erfurt): lungo l'asse x della mappa.
    const a = P(p.x + 0.2, p.y + 0.6, 40), b = P(p.x + 0.95, p.y + 0.6, 40), pu = P(p.x + 1.15, p.y + 0.6, 46);
    const a2 = P(p.x + 0.2, p.y + 0.6, 52), b2 = P(p.x + 0.95, p.y + 0.6, 52);
    poli(c, [a, b, pu, b2, a2], '#8a7a62', INK, 1.4);
    linea(c, mix(a, a2, 0.5), mix(b, b2, 0.5), '#3a3027', 1);
    return 54;
  },
  /* Prologo: pozzanghera di fango sulla strada. */
  fango(c, p) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    c.beginPath(); c.ellipse(sx, sy, 24, 9, 0.05, 0, Math.PI * 2); c.fillStyle = 'rgba(40,34,28,.55)'; c.fill();
    c.beginPath(); c.ellipse(sx - 5, sy - 1, 10, 3, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(190,185,175,.25)'; c.fill();
    return 2;
  },
  /* Prologo: il libro di legge di Martin, caduto nel fango. */
  libro(c, p) {
    const q = [P(p.x + 0.35, p.y + 0.4, 2), P(p.x + 0.7, p.y + 0.42, 2), P(p.x + 0.68, p.y + 0.66, 2), P(p.x + 0.33, p.y + 0.64, 2)];
    const q2 = q.map(([x, y]) => [x, y - 4]);
    poli(c, [q[1], q[2], q2[2], q2[1]], '#d8d0bf', INK, 0.8);
    poli(c, [q[2], q[3], q2[3], q2[2]], '#cfc6b3', INK, 0.8);
    poli(c, q2, '#4a3526', INK, 1.2);
    linea(c, mix(q2[0], q2[3], 0.5), mix(q2[1], q2[2], 0.5), '#2a1d14', 0.8);
    return 6;
  },
  foglie(c, p) {
    const r = rng(hash(p.x, p.y));
    for (let i = 0; i < 14; i++) {
      const [sx, sy] = P(p.x + 0.1 + r() * 0.8, p.y + 0.1 + r() * 0.8);
      c.beginPath(); c.ellipse(sx, sy, 2.6, 1.3, r() * 3, 0, Math.PI * 2); c.fillStyle = r() < 0.5 ? '#4a443a' : '#6e6658'; c.fill();
    }
    return 2;
  },
  torre(c, p) {
    const s = cilindro(c, p.x + 1, p.y + 1, 0.95, 150, 0, PIETRA[0], PIETRA[2], '#3a3631');
    const tp = TEX['muro-pietra'];
    if (tp) {
      // Pietra sul corpo della torre, poi un'ombra che la fa sembrare rotonda.
      const corpo = [[s.sx - s.rx, s.sy - 150]];
      for (let i = 0; i <= 16; i++) { const a = Math.PI * (1 - i / 16); corpo.push([s.sx + Math.cos(a) * s.rx, s.sy + Math.sin(a) * s.ry]); }
      corpo.push([s.sx + s.rx, s.sy - 150]);
      for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); corpo.push([s.sx + Math.cos(a) * s.rx, s.sy - 150 + Math.sin(a) * s.ry]); }
      conTex(c, corpo, tp, [s.rx * 1.6, 0], [0, 150], [s.sx - s.rx, s.sy - 150]);
      const g = c.createLinearGradient(s.sx - s.rx, 0, s.sx + s.rx, 0);
      g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(0.45, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)');
      c.save(); ritaglia(c, corpo); c.fillStyle = g; c.fill(); c.restore();
      poli(c, corpo, null, INK, 1);
    }
    for (let i = 1; i < 12 && !tp; i++) { c.beginPath(); c.ellipse(s.sx, s.sy - i * 12.5, s.rx, s.ry, 0, 0, Math.PI); c.strokeStyle = '#5a554d'; c.lineWidth = 0.7; c.stroke(); }
    for (const [dx, z] of [[-10, 60], [8, 100], [-4, 130]]) { c.fillStyle = '#1a1714'; c.fillRect(s.sx + dx - 2.5, s.sy - z, 5, 10); }
    // Cornicione di pietra in cima alla torre.
    c.beginPath(); c.ellipse(s.sx, s.sy - 150, s.rx + 3, s.ry + 1.5, 0, 0, Math.PI * 2); c.fillStyle = '#4a463f'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
    // Tetto a cono di ardesia: corsi di lastre che girano intorno al cono, più scuro a destra.
    const base = s.sy - 152, cima = s.sy - 238, rx = s.rx + 6, ry = s.ry + 3;
    const cono = [[s.sx - rx, base]];
    for (let i = 0; i <= 20; i++) { const a = Math.PI * (1 - i / 20); cono.push([s.sx + Math.cos(a) * rx, base + Math.sin(a) * ry]); }
    cono.push([s.sx, cima]);
    const g = c.createLinearGradient(s.sx - rx, 0, s.sx + rx, 0);
    g.addColorStop(0, '#5a5c62'); g.addColorStop(0.45, '#3a3c41'); g.addColorStop(1, '#1d1e22');
    poli(c, cono, null, null);
    c.save(); ritaglia(c, cono); c.fillStyle = g; c.fill();
    for (let k = 1; k < 12; k++) {            // file di lastre
      const t = k / 12, r1 = rx * (1 - t), r2 = ry * (1 - t), y = base + (cima - base) * t;
      c.beginPath(); c.ellipse(s.sx, y, r1, r2, 0, 0, Math.PI); c.strokeStyle = 'rgba(10,10,12,.75)'; c.lineWidth = 0.8; c.stroke();
      const n = Math.max(3, Math.round(14 * (1 - t)));
      for (let q = 0; q < n; q++) {           // giunti sfalsati tra le lastre
        const a = Math.PI * ((q + (k % 2 ? 0.5 : 0)) / n);
        const t2 = (k + 1) / 12, x1 = s.sx + Math.cos(a) * r1, y1 = y + Math.sin(a) * r2;
        const x2 = s.sx + Math.cos(a) * rx * (1 - t2), y2 = base + (cima - base) * t2 + Math.sin(a) * ry * (1 - t2);
        linea(c, [x1, y1], [x2, y2], 'rgba(10,10,12,.45)', 0.5);
      }
    }
    c.restore();
    poli(c, cono, null, INK, 1.2);
    // Punta: una piccola sfera e un'asta.
    linea(c, [s.sx, cima], [s.sx, cima - 12], INK, 1.6);
    c.beginPath(); c.arc(s.sx, cima - 4, 2.4, 0, Math.PI * 2); c.fillStyle = '#6b6357'; c.fill(); c.stroke();
    return 252;
  },
  palco(c, p) {
    const { x, y, w, d } = p;
    const q = scatola(c, x + 0.05, y + 0.05, w - 0.1, d - 0.1, 18, 0, ['#7a6650', '#5d4d3b', '#4a3d2f']);
    const tl = TEX['suolo-legno'];
    if (tl) {
      // Assi sul piano (come il pavimento) e sui fianchi.
      conTex(c, [q.A, q.B, q.C, q.D], tl, [TW, TH], [-TW, TH], q.A, 0.1);
      conTex(c, [q.D, q.C, q.Cb, q.Db], tl, [TW * 1.5, TH * 1.5], [0, 48], q.D, 0.25);
      conTex(c, [q.B, q.C, q.Cb, q.Bb], tl, [-TW * 1.5, TH * 1.5], [0, 48], q.B, 0.42);
      for (const f of [[q.A, q.B, q.C, q.D], [q.D, q.C, q.Cb, q.Db], [q.B, q.C, q.Cb, q.Bb]]) poli(c, f, null, INK, 1);
    }
    const f = suFacciaSx(x + 0.05, y + d - 0.05, w - 0.1, 0, 18);
    for (let i = 1; i < 8 && !tl; i++) linea(c, f(i / 8, 0), f(i / 8, 1), '#2f261c', 0.7);
    scatola(c, x + w * 0.4, y + d - 0.05, 0.5, 0.25, 8, 0, LEGNO);   // gradino
    return 18;
  },
  'croce-grande'(c, p) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    scatola(c, p.x + 0.3, p.y + 0.3, 0.4, 0.4, 10, 0, LEGNO_SCURO);
    linea(c, [sx, sy - 6], [sx, sy - 150], '#3a2f24', 6);
    linea(c, [sx - 24, sy - 118], [sx + 24, sy - 118], '#3a2f24', 6);
    // Stemma del papa: rosso, con le chiavi di san Pietro.
    poli(c, [[sx - 10, sy - 92], [sx + 10, sy - 92], [sx + 10, sy - 78], [sx, sy - 68], [sx - 10, sy - 78]], ROSSO, INK, 1.2);
    linea(c, [sx - 6, sy - 88], [sx + 6, sy - 74], '#e6dfcf', 1.4);
    linea(c, [sx + 6, sy - 88], [sx - 6, sy - 74], '#e6dfcf', 1.4);
    return 150;
  },
  stendardo(c, p, t) {
    const [sx, sy] = P(p.x + 0.5, p.y + 0.5);
    linea(c, [sx, sy], [sx, sy - 92], '#3a2f24', 2.6);
    const o = Math.sin(t * 2 + p.x) * 2;
    poli(c, [[sx + 1, sy - 88], [sx + 20, sy - 86 + o], [sx + 20, sy - 58 + o], [sx + 1, sy - 60]], ROSSO, INK, 1);
    linea(c, [sx + 6, sy - 82], [sx + 15, sy - 66 + o], '#e6dfcf', 1.2);
    linea(c, [sx + 15, sy - 82 + o], [sx + 6, sy - 66], '#e6dfcf', 1.2);
    return 92;
  },
  'cassa-offerte'(c, p) {
    scatola(c, p.x + 0.15, p.y + 0.25, 0.7, 0.5, 20, 0, ['#4a3a2a', '#3a2d20', '#2a2117']);
    const f = suFacciaSx(p.x + 0.15, p.y + 0.75, 0.7, 0, 20);
    for (const u of [0.15, 0.5, 0.85]) linea(c, f(u, 0), f(u, 1), '#6b6b6b', 2);
    const m = f(0.5, 0.6); c.fillStyle = '#9a9488'; c.fillRect(m[0] - 2.5, m[1] - 2, 5, 5);
    const g = suFacciaSx(p.x + 0.15, p.y + 0.25, 0.7, 20, 0); void g;
    return 20;
  },
  folla(c, p, t) {
    // La folla sono le comparse disegnate con Gemini: qui niente, solo il punto da toccare.
    void c; void p; void t;
    return 0;
  },
};

/* Oggetti con un'immagine (texture.js): l'immagine poggia sull'angolo davanti della base. */
const OGGETTI_FISSI = new Set(['sbarra', 'folla', 'albero-corvi']);   // si muovono: restano nel codice
function immagineOggetto(p) {
  // Sbarra chiusa e alzata: due immagini con la stessa cornice (tools/sbarra_alzata.py).
  if (p.tipo === 'sbarra') return TEX[flag('passaggio') ? 'oggetto-sbarra-alzata' : 'oggetto-sbarra'] || null;
  return OGGETTI_FISSI.has(p.tipo) ? null : TEX['oggetto-' + p.tipo] || null;
}
/* Base sulla mappa per misurare l'immagine. La sbarra chiusa attraversa la strada: 5,4 caselle lungo y. */
const baseImmagine = (p) => p.tipo === 'sbarra' ? { ...p, d: 5.4 } : p;
/* Grandezza dell'immagine rispetto alla base (Lena è alta 80: circa 1,6 m). */
const SCALA_OGGETTI = {
  sbarra: 1,
  torchio: 0.72, pozzo: 0.95, bancarella: 0.95, carro: 1.05, 'croce-grande': 1.5, 'cassa-offerte': 0.8,
  casotto: 0.95, stendardo: 0.7, legna: 0.75, panca: 0.7, scaffale: 0.95, scrittoio: 0.65, 'tavolino-candela': 0.5,
  leggio: 0.68, 'scaffale-reliquie': 0.7, 'croce-argento': 0.53, candelabro: 0.48, teca: 0.68, scrigno: 0.6,
  'tavolo-libro': 0.72, 'libro-grande': 0.7, 'croce-vaso': 0.85,
  casse: 0.65, 'tavolo-mazzi': 0.72, stendino: 1, lampada: 0.55, risme: 0.75, botte: 0.6, cesto: 0.5, bacheca: 1.1, albero: 1.8, cartello: 0.9,
  // Capitolo 2
  'cattedra-martino': 0.9, 'cattedra-giorgio': 0.9, 'tavolo-notai': 0.85, banchi: 0.8, seggio: 0.75, 'carro-rotto': 1.0,
  'bancarella-libri': 0.95, drappo: 0.8,
  // L'incrocio (dopo i capitoli)
  'cartello-incrocio': 1.0,
};
/* Le immagini hanno il lato lungo lungo l'asse y della mappa: se l'oggetto è lungo x, si specchia. */
const OGGETTI_LUNGHI = new Set(['carro', 'bancarella', 'scaffale-reliquie', 'stendino']);
function misuraProp(p, im) {
  const lx = P(p.x, p.y + p.d)[0], rx = P(p.x + p.w, p.y)[0], by = P(p.x + p.w, p.y + p.d)[1];
  const k = SCALA_OGGETTI[p.tipo] || 1;
  const w = (rx - lx) * k, h = w * im.naturalHeight / im.naturalWidth;
  return { x: (lx + rx) / 2 - w / 2, y: by - h + (1 - Math.min(1, k)) * TH * 0.5, w, h };
}
function disegnaProp(c, p, t) {
  const im = immagineOggetto(p);
  if (!im) return DISEGNI[p.tipo](c, p, t);
  const m = misuraProp(baseImmagine(p), im);
  if (OGGETTI_LUNGHI.has(p.tipo) && p.w > p.d) {
    c.save(); c.translate(m.x + m.w / 2, 0); c.scale(-1, 1);
    c.drawImage(im, -m.w / 2, m.y, m.w, m.h);
    c.restore();
  } else c.drawImage(im, m.x, m.y, m.w, m.h);
  return m.h;
}
function altezzaProp(p, base) {
  const im = immagineOggetto(p);
  if (!im) return base;
  const m = misuraProp(baseImmagine(p), im);
  return Math.max(base, P(p.x + p.w, p.y + p.d)[1] - m.y - (p.w + p.d) * TH / 2);
}

/* Ombre a terra: la luce viene da nord-ovest. Pezzi solidi della mappa. */
const OGGETTI_OMBRA = new Set(['torchio', 'casse', 'scaffale', 'scaffale-reliquie', 'bancarella', 'casotto', 'carro', 'torre', 'palco', 'legna', 'botte', 'pozzo', 'risme', 'cassa-offerte', 'scrigno', 'teca', 'libro-grande', 'cesto']);
function ombraBlocco(c, x, y, w, d, l) {
  const a = l * 0.55, b = l * 0.18;
  const pts = [[x, y], [x + w, y], [x + w + a, y + b], [x + w + a, y + d + b], [x + a, y + d + b], [x, y + d]].map(([u, v]) => P(u, v));
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
}

/* Carta: una grana leggera su tutto, come un foglio stampato. */
let granaCarta = null;
function grana(dpr) {
  const lato = Math.round(220 * dpr);
  if (granaCarta && granaCarta.width === lato) return granaCarta;
  const cv = document.createElement('canvas');
  cv.width = cv.height = lato;
  const c = cv.getContext('2d');
  const img = c.createImageData(lato, lato);
  const r = rng(12345);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 236 + Math.floor(r() * 20);
    img.data[i] = v; img.data[i + 1] = v - 2; img.data[i + 2] = v - 6; img.data[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  c.strokeStyle = 'rgba(120,108,90,.18)'; c.lineWidth = dpr * 0.7;
  for (let i = 0; i < 70; i++) {
    const x = r() * lato, y = r() * lato, a = r() * Math.PI, l = (6 + r() * 16) * dpr;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l / 2 + r() * 3, y + Math.sin(a) * l / 2, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
  }
  granaCarta = cv;
  return cv;
}
/* Tratteggio per il buio: righe diagonali, come in un'incisione. */
let righeBuio = null;
function tratteggioBuio(dpr) {
  const lato = Math.max(4, Math.round(4.5 * dpr));
  if (righeBuio && righeBuio.width === lato) return righeBuio;
  const cv = document.createElement('canvas');
  cv.width = cv.height = lato;
  const c = cv.getContext('2d');
  c.strokeStyle = '#000'; c.lineWidth = Math.max(1, dpr * 0.6);
  c.beginPath(); c.moveTo(-1, lato + 1); c.lineTo(lato + 1, -1); c.stroke();
  c.beginPath(); c.moveTo(-1, 1); c.lineTo(1, -1); c.moveTo(lato - 1, lato + 1); c.lineTo(lato + 1, lato - 1); c.stroke();
  righeBuio = cv;
  return cv;
}
