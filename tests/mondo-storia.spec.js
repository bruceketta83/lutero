// Il mondo: tutto il capitolo 1, dall'inizio al finale.
// Lena torna da Jüterbog a piedi (senza il carro di Hans): la storia deve andare avanti lo stesso.
const { test, expect } = require('@playwright/test');

test('capitolo 1 completo nel mondo, con il ritorno a piedi da Jüterbog', async ({ page }) => {
  test.setTimeout(240_000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`file mancante (${r.status()}): ${r.url()}`); });

  const fermo = () => page.waitForFunction(() => !stato.cammina && !stato.dissolvenza, null, { timeout: 20000 });
  const aperto = async () => (await page.isVisible('#foglio-box')) || (await page.isVisible('#mini'));
  const testo = async () => { if (await aperto()) return; await page.click('#dialogo', { position: { x: 4, y: 4 } }); await page.waitForTimeout(40); };
  const usa = async (id) => { expect(await page.evaluate((id) => MONDO.usa(id), id)).toBe(true); await fermo(); await page.waitForTimeout(60); await testo(); };
  const vai = async (x, y) => { await page.evaluate(([x, y]) => MONDO.vai(x, y), [x, y]); await fermo(); };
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
  };
  const flag = (k) => page.evaluate((k) => flag(k), k);
  const componi = async (riga) => {
    for (const l of [...riga]) await page.click(`#mini-cassa button[data-lettera="${l}"]`);
    await page.click('.mini-avanti');
    for (const p of ['inchiostra', 'foglio', 'leva']) await page.click(`[data-passo="${p}"]`);
    await page.click('.mini-avanti');
    await continua();
  };

  await page.goto('mondo/');
  await page.evaluate(() => { MONDO.veloce = 8; });
  await continua(['Salta il prologo']);   // il prologo ha un test a parte (prologo.spec.js)

  // Tipografia e mercato
  await usa('grunenberg'); await continua();
  await usa('risme');
  await usa('mercato'); await vai(29, 10);
  await usa('agnes'); await continua();
  await usa('bacheca'); await continua();
  await usa('agnes'); await continua();
  expect(await flag('agnes-2')).toBe(true);
  // Convento e cella
  await usa('convento'); await vai(10, 12);
  await usa('porta-cella'); await page.waitForTimeout(1800); await fermo(); await testo();
  await usa('lutero'); await continua();
  expect(await flag('missione')).toBe(true);
  // Chiesa del Castello e Spalatino
  await usa('cortile-da-cella');
  await usa('chiesa');
  await usa('portone'); await page.waitForTimeout(1800); await fermo(); await testo();
  await usa('libro-reliquie'); await continua();
  await usa('spalatino'); await continua(['soldi']);
  expect(await flag('divieto')).toBe(true);
  // Strada, Hans, Jüterbog, Tetzel
  await usa('chiesa-da-reliquie');
  await usa('strada');
  await usa('hans'); await continua(['6 grossi']);
  await usa('jueterbog'); await vai(30, 10);
  await usa('tetzel'); await continua();
  expect(await flag('parole')).toBe(true);

  // Lutero, senza la lettera: dice che manca la lettera (non «vai a Jüterbog»).
  await vai(5, 9);
  await usa('wittenberg');
  expect(await page.evaluate(() => stato.idStanza)).toBe('chiesa');
  expect(await flag('ritorno')).toBe(false);
  await usa('mercato-da-chiesa'); await usa('convento'); await usa('porta-cella');
  await page.waitForTimeout(1800); await fermo(); await testo();
  await usa('lutero'); await continua();
  await expect(page.locator('#testo')).toContainText('lettera');

  // Di nuovo a Jüterbog: la lettera di Hans.
  await usa('cortile-da-cella'); await usa('mercato-da-cortile'); await usa('chiesa');
  await usa('strada');
  await usa('jueterbog'); await vai(40, 11);
  await usa('hans-j'); await continua();
  expect(await flag('lettera')).toBe(true);

  // Ritorno a piedi, senza il carro: si arriva in tipografia e il ritorno vale.
  await vai(20, 9); await vai(5, 9);
  await usa('wittenberg');
  await page.waitForFunction(() => stato.idStanza === 'tipografia', null, { timeout: 8000 });
  expect(await flag('ritorno')).toBe(true);

  // Salmi, prova con Lutero, autunno, tesi, porta, tipografia, mappa, finale
  await usa('grunenberg'); await continua();
  expect(await flag('salmi')).toBe(true);
  await usa('casse'); await componi('pietà di me');
  expect(await flag('riga')).toBe(true);
  await usa('mercato'); await usa('convento'); await usa('porta-cella');
  await page.waitForTimeout(1800); await fermo(); await testo();
  await usa('lutero');
  await continua(['già perdonati', 'Metà a San Pietro', 'Solo l\'offerta', 'migliaia']);
  await page.waitForTimeout(300); await fermo();
  expect(await flag('prova')).toBe(true);
  expect(await flag('autunno')).toBe(true);
  await usa('lutero'); await continua();
  expect(await flag('tesi')).toBe(true);
  await usa('cortile-da-cella'); await usa('mercato-da-cortile'); await usa('chiesa');
  await usa('portone'); await continua(['quasi trent']);
  expect(await flag('porta')).toBe(true);
  await usa('mercato-da-chiesa'); await usa('tipografia');
  await usa('grunenberg'); await continua();
  await usa('casse'); await componi('fate penitenza');
  expect(await flag('mappa')).toBe(true);
  await usa('mercato'); await usa('agnes'); await continua();
  expect(await flag('finale')).toBe(true);
  expect((await page.evaluate(() => stato.fonti)).length).toBe(9);
  expect(errors).toEqual([]);
});
