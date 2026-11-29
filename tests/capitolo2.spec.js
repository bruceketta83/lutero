// Il mondo: il capitolo 2, «Il duello delle parole» (Lipsia, 1519), dall'inizio alla fine.
const { test, expect } = require('@playwright/test');

// Tutti i passi del capitolo 1: il capitolo 2 comincia dopo il finale con Frau Agnes.
const CAPITOLO_1 = ['prologo', 'vista-campi', 'libro-legge', 'voto', 'convento', 'compito', 'risma', 'agnes-1', 'avviso-letto', 'agnes-2',
  'lutero-1', 'missione', 'spalatino-1', 'divieto', 'passaggio', 'parole', 'lettera', 'ritorno', 'salmi', 'riga', 'prova',
  'autunno', 'tesi', 'porta', 'lavoro-tesi', 'tesi-composta', 'mappa', 'finale'];

test('capitolo 2 completo: tesi 13, Lipsia, la disputa, il verbale, la gara di stampa', async ({ page }) => {
  test.setTimeout(240_000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`file mancante (${r.status()}): ${r.url()}`); });

  const fermo = () => page.waitForFunction(() => !stato.cammina && !stato.dissolvenza, null, { timeout: 30000 });
  const aperto = async () => (await page.isVisible('#foglio-box')) || (await page.isVisible('#mini'));
  const testo = async () => { if (await aperto()) return; await page.click('#dialogo', { position: { x: 4, y: 4 } }); await page.waitForTimeout(40); };
  const usa = async (id) => { expect(await page.evaluate((id) => MONDO.usa(id), id)).toBe(true); await fermo(); await page.waitForTimeout(60); await testo(); };
  const continua = async (scegli = []) => {
    for (let i = 0; i < 80; i++) {
      if (await page.isVisible('#foglio-box')) { await page.click('#foglio-chiudi'); continue; }
      await testo();
      const bt = await page.$$('#scelte button');
      if (!bt.length) break;
      let b = bt[0];
      for (const x of bt) { const t = await x.textContent(); if (scegli.some(s => t.includes(s))) b = x; }
      await b.click(); await page.waitForTimeout(50);
    }
    await fermo();
  };
  // Va avanti (Continua, fogli) finché compare un pulsante con il testo t.
  const finoA = async (t) => {
    for (let i = 0; i < 40; i++) {
      if (await page.isVisible('#foglio-box')) { await page.click('#foglio-chiudi'); continue; }
      await testo();
      if (await page.locator('#scelte button', { hasText: t }).count()) return;
      const bt = await page.$$('#scelte button');
      if (bt.length) { await bt[0].click(); await page.waitForTimeout(50); }
    }
    throw new Error('Pulsante non trovato: ' + t);
  };
  const scegli = async (t) => { await testo(); await page.locator('#scelte button', { hasText: t }).first().click(); await page.waitForTimeout(50); };
  const flag = (k) => page.evaluate((k) => flag(k), k);
  const dove = () => page.evaluate(() => [stato.idMappa, stato.idStanza]);

  await page.goto('mondo/');
  await page.evaluate((f) => { MONDO.veloce = 8; f.forEach(setFlag); }, CAPITOLO_1);
  // Dal finale del capitolo 1: Frau Agnes offre il capitolo 2.
  await page.evaluate(() => { const a = ARRIVI.mercato; teletrasporta(a.mappa, a.x, a.y); });
  await fermo();
  await usa('agnes'); await continua(['Inizia il capitolo 2']);
  expect(await flag('cap2')).toBe(true);
  expect(await dove()).toEqual(['wittenberg', 'tipografia']);
  await expect(page.locator('#data')).toHaveText('Wittenberg, primavera 1519');

  // La tesi 13.
  await usa('grunenberg'); await continua();
  expect(await flag('tesi13-compito')).toBe(true);
  await usa('casse');
  for (const l of [...'il potere del papa']) await page.click(`#mini-cassa button[data-lettera="${l}"]`);
  await page.click('.mini-avanti');
  for (const p of ['inchiostra', 'foglio', 'leva']) await page.click(`[data-passo="${p}"]`);
  await page.click('.mini-avanti');
  await continua();
  expect(await flag('tesi13')).toBe(true);

  // Il viaggio e l'arrivo a Lipsia.
  await usa('grunenberg'); await continua(['Parti per Lipsia']);
  expect(await dove()).toEqual(['lipsia', 'grimma']);
  await expect(page.locator('#data')).toHaveText('Lipsia, 24 giugno 1519');
  await usa('kaspar'); await continua();
  expect(await flag('kaspar-1')).toBe(true);

  // Il notaio: il permesso per la sala. Poi la messa a San Tommaso.
  await usa('notaio'); await continua(['Aiuta il notaio']);
  expect(await flag('notaio-aiuto')).toBe(true);
  await usa('portale'); await continua();
  expect(await flag('apertura')).toBe(true);
  expect(await dove()).toEqual(['lipsia', 'sala']);

  // Eck contro Karlstadt, poi Eck contro Lutero.
  await usa('notaio-s'); await continua();
  expect(await flag('karlstadt')).toBe(true);
  await usa('lutero-s'); await finoA('avido');
  // Prima una risposta debole: il Taccuino spiega e si sceglie di nuovo.
  await scegli('avido');
  await expect(page.locator('#testo')).toContainText('non una prova');
  await scegli('Scegli di nuovo');
  await scegli('La pietra è la fede');
  await continua(['Chiesa greca', 'quattrocento anni', 'alcune sono cristiane']);
  expect(await flag('disputa')).toBe(true);

  // Il verbale: sei voci della strada.
  await usa('castello-da-sala');
  await usa('notaio'); await finoA('Detto davvero');
  for (const r of ['Detto davvero', 'Cambiato', 'Inventato', 'Detto davvero', 'Cambiato', 'Inventato']) {
    await scegli(r);
    await scegli('Continua');
  }
  await continua();
  expect(await flag('verbale')).toBe(true);
  await expect(page.locator('#data')).toHaveText('Lipsia, metà luglio 1519');

  // Kaspar, il dottor Martin, il ritorno.
  await usa('lotter-l');
  await usa('kaspar-b'); await continua();
  expect(await flag('saluto')).toBe(true);
  await usa('lutero-l'); await continua(['Torna a Wittenberg']);
  expect(await dove()).toEqual(['wittenberg', 'tipografia']);
  await usa('grunenberg'); await continua();
  expect(await flag('finale2')).toBe(true);
  await expect(page.locator('#testo')).toContainText('Fine del capitolo 2');
  expect(await page.evaluate(() => stato.fonti)).toEqual(expect.arrayContaining(['tesi13', 'mosellano', 'hus', 'verbale', 'racconti']));
  await expect(page.locator('#obiettivo')).toContainText('Fine del capitolo 2');
  expect(errors).toEqual([]);
});

test('capitolo 2: senza permesso non si entra nella sala', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('mondo/');
  await page.evaluate(() => { MONDO.veloce = 8; ['prologo', 'finale', 'cap2', 'tesi13-compito', 'tesi13', 'viaggio', 'kaspar-1'].forEach(setFlag); const a = ARRIVI.castello; teletrasporta(a.mappa, a.x, a.y); });
  await page.waitForFunction(() => !stato.cammina && !stato.dissolvenza);
  expect(await page.evaluate(() => MONDO.usa('portone-c'))).toBe(true);
  await page.waitForFunction(() => !stato.cammina);
  await expect(page.locator('#testo')).toContainText('Nessuno entra');
  expect(await page.evaluate(() => stato.idStanza)).toBe('castello');
  expect(errors).toEqual([]);
});
