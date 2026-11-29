// Il mondo: il prologo «La tempesta» (1505). Si gioca con Martin, poi si passa a Lena nel 1517.
const { test, expect } = require('@playwright/test');

test('prologo completo: libro, temporale, voto, convento di Erfurt, poi Wittenberg', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`file mancante (${r.status()}): ${r.url()}`); });

  const fermo = () => page.waitForFunction(() => !stato.cammina && !stato.dissolvenza, null, { timeout: 20000 });
  const testo = async () => { if (await page.isVisible('#foglio-box')) return; await page.click('#dialogo', { position: { x: 4, y: 4 } }); await page.waitForTimeout(40); };
  const usa = async (id) => { expect(await page.evaluate((id) => MONDO.usa(id), id)).toBe(true); await fermo(); await page.waitForTimeout(60); await testo(); };
  const vai = async (x, y) => { await page.evaluate(([x, y]) => MONDO.vai(x, y), [x, y]); await fermo(); };
  const continua = async (scegli = []) => {
    for (let i = 0; i < 40; i++) {
      if (await page.isVisible('#foglio-box')) { await page.click('#foglio-chiudi'); continue; }
      await testo();
      const bt = await page.$$('#scelte button');
      if (!bt.length) break;
      let b = bt[0];
      for (const x of bt) { const t = await x.textContent(); if (scegli.some(s => t.includes(s))) b = x; }
      await b.click(); await page.waitForTimeout(50);
    }
  };
  const flag = (k) => page.evaluate((k) => flag(k), k);
  const dove = () => page.evaluate(() => [stato.idMappa, stato.idStanza]);

  await page.goto('mondo/');
  await page.evaluate(() => { MONDO.veloce = 8; });
  await expect(page.locator('#luogo')).toHaveText('Strada per Erfurt, vicino a Stotternheim');
  await expect(page.locator('#data')).toHaveText('2 luglio 1505');
  expect(await page.evaluate(() => protagonista())).toBe('Martin');
  await continua(['Inizia il prologo']);
  await expect(page.locator('#obiettivo')).toContainText('libro di legge');

  // Senza il libro di legge la strada è chiusa.
  await vai(30, 9);
  expect(await dove()).toEqual(['turingia', 'campi']);
  await expect(page.locator('#testo')).toContainText('libro di legge');

  // L'albero isolato: il Taccuino spiega il pericolo. Il cartello. Il libro nel fango.
  await usa('albero'); await continua();
  expect(await flag('albero-visto')).toBe(true);
  await usa('cartello'); await continua();
  await usa('libro'); await continua();
  expect(await page.evaluate(() => stato.borsa)).toContain('libro-legge');

  // Il temporale: il fulmine e il voto.
  await vai(31, 9);
  expect(await dove()).toEqual(['turingia', 'tempesta']);
  await page.waitForFunction(() => document.getElementById('testo').textContent.length > 0);
  await continua(['Aiutami']);
  expect(await flag('voto')).toBe(true);
  expect(await page.evaluate(() => stato.fonti)).toContain('voto');

  // Erfurt, due settimane dopo: il portinaio, il libro di legge, la lettera del padre.
  await fermo();
  expect(await dove()).toEqual(['erfurt', 'erfurt']);
  await expect(page.locator('#data')).toHaveText('17 luglio 1505');
  await usa('portinaio-e');
  await continua(['Dai il libro', 'Inizia il capitolo']);
  await fermo();
  expect(await flag('convento')).toBe(true);
  expect(await page.evaluate(() => stato.borsa)).not.toContain('libro-legge');

  // Dodici anni dopo: si gioca con Lena, in tipografia.
  expect(await flag('prologo')).toBe(true);
  expect(await dove()).toEqual(['wittenberg', 'tipografia']);
  expect(await page.evaluate(() => protagonista())).toBe('Lena');
  await expect(page.locator('#obiettivo')).toContainText('Mastro Grunenberg');

  // Il Taccuino: la fonte del voto e due fatti nella linea del tempo.
  await page.click('#apri-taccuino');
  await expect(page.locator('.tac-fonte[data-fonte="voto"]')).toBeVisible();
  await page.click('.tac-scheda[data-scheda="linea"]');
  await expect(page.locator('#taccuino-corpo')).toContainText('2 luglio 1505');
  await expect(page.locator('#taccuino-corpo')).toContainText('17 luglio 1505');
  await page.click('#taccuino-chiudi');

  expect(errors).toEqual([]);
});

test('il prologo si può saltare: la storia parte dalla tipografia', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('mondo/');
  for (let i = 0; i < 6; i++) {
    const salta = page.locator('#scelte button', { hasText: 'Salta il prologo' });
    if (await salta.count()) { await salta.click(); break; }
    await page.click('#dialogo', { position: { x: 4, y: 4 } });
    const bt = await page.$$('#scelte button');
    if (bt.length && !(await bt[0].textContent()).includes('Inizia')) await bt[0].click();
    await page.waitForTimeout(60);
  }
  await page.waitForFunction(() => stato.idStanza === 'tipografia' && !stato.dissolvenza, null, { timeout: 10000 });
  await expect(page.locator('#luogo')).toHaveText('Tipografia di Mastro Grunenberg');
  expect(await page.evaluate(() => [flag('prologo'), protagonista()])).toEqual([true, 'Lena']);
  expect(errors).toEqual([]);
});
