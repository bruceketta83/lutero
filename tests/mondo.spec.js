// Il mondo (versione "gioco di ruolo online"): mappa, personaggi, parole chiave e storia.
const { test, expect } = require('@playwright/test');

function watch(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(`file mancante (${r.status()}): ${r.url()}`); });
  return errors;
}

function aiuti(page) {
  const aperto = async () => (await page.isVisible('#foglio-box')) || (await page.isVisible('#mini'));
  const testo = async () => { if (await aperto()) return; await page.click('#dialogo', { position: { x: 4, y: 4 } }); await page.waitForTimeout(40); };
  const fermo = () => page.waitForFunction(() => !stato.cammina && !stato.dissolvenza, null, { timeout: 20000 });
  const usa = async (id) => {
    expect(await page.evaluate((id) => MONDO.usa(id), id)).toBe(true);
    await fermo(); await page.waitForTimeout(60); await testo();
  };
  // Va avanti con le scelte; se una scelta contiene uno dei testi indicati, sceglie quella.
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
  return { testo, fermo, usa, continua };
}

test('il mondo si apre sul telefono senza errori e senza scorrimento orizzontale', async ({ page }) => {
  const errors = watch(page);
  await page.goto('mondo/');
  await page.waitForTimeout(800);
  // Una partita nuova comincia con il prologo, nei campi vicino a Stotternheim.
  await expect(page.locator('#luogo')).toHaveText('Strada per Erfurt, vicino a Stotternheim');
  const pieno = await page.evaluate(() => {
    const c = document.getElementById('mondo');
    const d = c.getContext('2d').getImageData(c.width / 2, c.height / 2, 1, 1).data;
    return d[0] + d[1] + d[2];
  });
  expect(pieno).toBeGreaterThan(0);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('la storia funziona nella mappa: dalla tipografia alla missione di Lutero', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = watch(page);
  const { testo, fermo, usa, continua } = aiuti(page);
  await page.goto('mondo/');
  await page.evaluate(() => { MONDO.veloce = 8; });
  await continua(['Salta il prologo']);
  await expect(page.locator('#luogo')).toHaveText('Tipografia di Mastro Grunenberg');

  // Prima del compito la porta resta chiusa.
  await usa('mercato');
  expect(await page.evaluate(() => stato.idStanza)).toBe('tipografia');
  await expect(page.locator('#testo')).toContainText('Mastro');

  await usa('grunenberg');
  await continua();
  expect(await page.evaluate(() => flag('compito'))).toBe(true);
  // Parole chiave: Grunenberg risponde.
  await expect(page.locator('#argomenti button')).toHaveCount(0);
  // «Chiedi…» si vede vicino a una persona e apre il campo per scrivere.
  await expect(page.locator('#chiedi')).toBeVisible();
  await page.click('#chiedi');
  await page.fill('#parla-testo', 'carta');
  await page.press('#parla-testo', 'Enter');
  await expect(page.locator('#chi')).toHaveText('Mastro Grunenberg');
  await expect(page.locator('#testo')).toContainText('stracci');

  await usa('risme');
  expect(await page.evaluate(() => stato.borsa)).toEqual(['risma']);
  // L'obiettivo cambia con la storia.
  await expect(page.locator('#obiettivo')).toContainText('Frau Agnes');

  await usa('mercato');
  await page.evaluate(() => MONDO.vai(29, 10)); await fermo();
  expect(await page.evaluate(() => stato.idStanza)).toBe('mercato');
  await usa('agnes'); await continua();
  await usa('bacheca');
  await expect(page.locator('#foglio-testo')).toContainText('Jüterbog');
  await continua();
  expect(await page.evaluate(() => stato.fonti)).toContain('avviso');
  await usa('agnes'); await continua();
  expect(await page.evaluate(() => flag('agnes-2'))).toBe(true);

  await usa('convento');
  await page.evaluate(() => MONDO.vai(10, 12)); await fermo();
  expect(await page.evaluate(() => stato.idStanza)).toBe('cortile');
  await usa('porta-cella');
  await page.waitForFunction(() => stato.idStanza === 'cella', null, { timeout: 8000 });
  await fermo(); await testo();
  await usa('lutero'); await continua();
  expect(await page.evaluate(() => flag('missione'))).toBe(true);
  expect(await page.evaluate(() => stato.borsa)).toEqual(['biglietto']);

  // Dalla cella si esce dalla porta.
  await usa('cortile-da-cella');
  expect(await page.evaluate(() => stato.idStanza)).toBe('cortile');
  // Il salvataggio ricorda la storia.
  const salvato = await page.evaluate(() => JSON.parse(localStorage.getItem('lutero-mondo-v1')));
  expect(salvato.flag.missione).toBe(true);
  expect(errors).toEqual([]);
});
