/* ==========================================================================
   IL MONDO — SUONI (fatti nel codice con Web Audio, senza file)
   Passi (diversi su legno, pietra, terra), porte, campane, pioggia e vento,
   il torchio. Pulsante «Suoni» per accendere e spegnere (scelta salvata).
   L'audio parte solo dopo il primo tocco: i browser lo chiedono.
   ========================================================================== */
const Suoni = (() => {
  const KEY = 'lutero-suoni-v1';
  let acceso = true;
  try { acceso = localStorage.getItem(KEY) !== 'no'; } catch (e) { /* acceso */ }
  let ac = null, master = null, rumore = null;
  let pioggia = null, vento = null, prossimaCampana = 0;

  function avvia() {
    if (ac || !acceso) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    ac = new C();
    master = ac.createGain(); master.gain.value = 0.8; master.connect(ac.destination);
    // Rumore bianco di 2 secondi, usato da quasi tutti i suoni.
    rumore = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = rumore.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    pioggia = anello('highpass', 900, 0);
    vento = anello('lowpass', 380, 0);
    prossimaCampana = ac.currentTime + 25;
  }
  /* Rumore continuo filtrato, con il suo volume. */
  function anello(tipo, freq, vol) {
    const src = ac.createBufferSource(); src.buffer = rumore; src.loop = true;
    const f = ac.createBiquadFilter(); f.type = tipo; f.frequency.value = freq;
    const g = ac.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master); src.start();
    return { f, g };
  }
  /* Colpo di rumore breve: passi, porte, carta. */
  function colpo(tipo, freq, q, vol, durata, ritardo = 0) {
    if (!ac || !acceso) return;
    const t = ac.currentTime + ritardo;
    const src = ac.createBufferSource(); src.buffer = rumore;
    const f = ac.createBiquadFilter(); f.type = tipo; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + durata);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random() * 1.5); src.stop(t + durata + 0.05);
  }
  function tono(freq, vol, durata, ritardo = 0, forma = 'sine', fine) {
    if (!ac || !acceso) return;
    const t = ac.currentTime + ritardo;
    const o = ac.createOscillator(); o.type = forma; o.frequency.setValueAtTime(freq, t);
    if (fine) o.frequency.exponentialRampToValueAtTime(fine, t + durata);
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0005, t + durata);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + durata + 0.05);
  }

  const PASSI = {
    legno: ['bandpass', 650, 2.5, 0.35, 0.09], pietra: ['bandpass', 1900, 1.4, 0.22, 0.06], ciottoli: ['bandpass', 1500, 1.1, 0.25, 0.07],
    terra: ['lowpass', 420, 0.8, 0.45, 0.11], erba: ['lowpass', 900, 0.6, 0.22, 0.12], campo: ['lowpass', 380, 0.8, 0.4, 0.12],
  };
  return {
    get acceso() { return acceso; },
    imposta(v) {
      acceso = v;
      try { localStorage.setItem(KEY, v ? 'si' : 'no'); } catch (e) { /* solo per ora */ }
      if (v) avvia(); else if (ac) { pioggia.g.gain.value = 0; vento.g.gain.value = 0; }
    },
    avvia,
    passo(suolo) {
      const p = PASSI[suolo] || PASSI.terra;
      colpo(p[0], p[1] * (0.9 + Math.random() * 0.2), p[2], p[3], p[4]);
    },
    porta() {
      tono(95, 0.35, 0.25, 0, 'triangle', 55);
      colpo('bandpass', 700, 3, 0.15, 0.35, 0.02);
    },
    campana() {
      // Una campana di bronzo: parziali non armoniche che si spengono piano. Tre colpi.
      for (let k = 0; k < 3; k++) for (const [r, v] of [[0.5, 0.05], [1, 0.07], [1.19, 0.035], [1.5, 0.03], [2, 0.025], [2.74, 0.015]]) tono(196 * r, v, 4.5, k * 1.8);
    },
    torchio() {
      tono(130, 0.12, 0.5, 0, 'sawtooth', 70);           // il legno che geme
      colpo('lowpass', 300, 1, 0.5, 0.25, 0.45);         // il piano che preme
    },
    carta() { colpo('highpass', 2500, 0.7, 0.12, 0.25); },
    tuono(forte) {
      // Il tuono: un rombo basso che arriva dopo il lampo. Il fulmine vicino: subito, con uno schiocco.
      if (forte) colpo('highpass', 1800, 0.5, 0.5, 0.18);
      const r = forte ? 0.05 : 0.6 + Math.random() * 1.2;
      colpo('lowpass', forte ? 260 : 140, 0.7, forte ? 0.9 : 0.45, forte ? 3.2 : 2.4, r);
      colpo('lowpass', 90, 0.5, forte ? 0.7 : 0.35, forte ? 4 : 3, r + 0.25);
    },
    ambiente({ zona, aperto, pioggia: piove, neve }) {
      if (!ac || !acceso) return;
      const t = ac.currentTime;
      // Pioggia d'autunno: forte fuori, attutita dentro. Vento: fuori, più forte in campagna e d'inverno.
      pioggia.g.gain.setTargetAtTime(piove ? (aperto ? 0.07 : 0.025) : 0, t, 0.6);
      pioggia.f.frequency.setTargetAtTime(aperto ? 1100 : 500, t, 0.6);
      const campagna = ['confine', 'campi', 'tempesta'].includes(zona);
      const v = aperto ? ((campagna ? 0.06 : 0.03) + (neve ? 0.03 : 0) + (zona === 'tempesta' ? 0.03 : 0)) : 0.006;
      vento.g.gain.setTargetAtTime(v * (0.7 + 0.3 * Math.sin(t / 3)), t, 1);
      // Le campane, ogni tanto, quando si è fuori in città.
      if (aperto && !campagna && t > prossimaCampana) { prossimaCampana = t + 50 + Math.random() * 40; this.campana(); }
    },
  };
})();

window.addEventListener('DOMContentLoaded', () => {
  const b = document.getElementById('apri-suoni');
  const scrivi = () => { b.innerHTML = (Suoni.acceso ? '🔈' : '🔇') + '<span class="etichetta"> Suoni</span>'; b.setAttribute('aria-pressed', Suoni.acceso ? 'true' : 'false'); };
  scrivi();
  b.addEventListener('click', () => { Suoni.imposta(!Suoni.acceso); scrivi(); });
  // L'audio parte al primo tocco.
  window.addEventListener('pointerdown', () => Suoni.avvia(), { once: true });
  window.addEventListener('keydown', () => Suoni.avvia(), { once: true });
  // Torchio e carta nel minigioco e nei fogli.
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-passo="leva"]')) Suoni.torchio();
    if (e.target.closest('#foglio-chiudi, .tac-rileggi')) Suoni.carta();
  });
});
