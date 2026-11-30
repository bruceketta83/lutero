// Il mondo: dopo la fine dei capitoli, l'incrocio fuori dalle porte delle città porta alle altre città.
const { test, expect } = require('@playwright/test');

const CAPITOLO_1 = ['prologo', 'vista-campi', 'libro-legge', 'voto', 'convento', 'compito', 'risma', 'agnes-1', 'avviso-letto', 'agnes-2',
  'lutero-1', 'missione', 'spalatino-1', 'divieto', 'passaggio', 'parole', 'lettera', 'ritorno', 'salmi', 'riga', 'prova',
  'autunno', 'tesi', 'porta', 'lavoro-tesi', 'tesi-composta', 'mappa', 'finale'];
const CAPITOLO_2 = ['cap2', 'tesi13-compito', 'tesi13', 'viaggio', 'vista-grimma', 'kaspar-1', 'notaio-aiuto', 'apertura', 'karlstadt',
  'disputa', 'verbale', 'saluto', 'ritorno-lipsia', 'finale2'];

async function prepara(page, flags) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`file mancante (${r.status()}): ${r.url()}`); });
  await page.goto('mondo/');
  await page.evaluate((f) => { MONDO.veloce = 8; f.forEach(setFlag); }, flags);
  return errors;
}
const fermo = (page) => page.waitForFunction(() => !stato.cammina && !stato.dissolvenza, null, { timeout: 30000 });
const dove = (page) => page.evaluate(() => [stato.idMappa, stato.idStanza]);
async function usa(page, id) {
  expect(await page.evaluate((id) => MONDO.usa(id), id)).toBe(true);
  await fermo(page); await page.waitForTimeout(80);
}

test('dopo il capitolo 1: dalla porta di Wittenberg all\'incrocio, poi a Jüterbog e ritorno', async ({ page }) => {
  test.setTimeout(90_000);
  const errors = await prepara(page, CAPITOLO_1);
  await page.evaluate(() => teletrasporta('wittenberg', 26, 32));
  await fermo(page);
  await usa(page, 'strada');
  expect(await dove(page)).toEqual(['incrocio', 'incrocio']);
  await expect(page.locator('#data')).toHaveText('Sassonia, dicembre 1517');

  // Lipsia è chiusa prima del capitolo 2.
  await usa(page, 'verso-lipsia');
  expect(await dove(page)).toEqual(['incrocio', 'incrocio']);
  await expect(page.locator('#dialogo')).toContainText('Lipsia');

  // Il cartello: solo le città aperte.
  await usa(page, 'cartello');
  await expect(page.locator('#scelte button', { hasText: 'Vai a Jüterbog' })).toHaveCount(1);
  await expect(page.locator('#scelte button', { hasText: 'Vai a Lipsia' })).toHaveCount(0);
  await page.locator('#scelte button', { hasText: 'Resta qui' }).click();

  // A piedi verso Jüterbog: si arriva al confine, la predica è finita.
  await usa(page, 'verso-jueterbog');
  expect(await dove(page)).toEqual(['campagna', 'confine']);
  await page.evaluate(() => teletrasporta('campagna', 30, 9));
  await fermo(page);
  expect(await page.evaluate(() => !!MONDO.persona('tetzel'))).toBe(false);
  await expect(page.locator('#data')).toHaveText('Jüterbog, dicembre 1517');

  // Ritorno: il bordo ovest della campagna porta all'incrocio, la strada a nord a Wittenberg.
  await page.evaluate(() => teletrasporta('campagna', 3, 9));
  await fermo(page);
  await usa(page, 'wittenberg');
  expect(await dove(page)).toEqual(['incrocio', 'incrocio']);
  await usa(page, 'verso-wittenberg');
  expect(await dove(page)).toEqual(['wittenberg', 'chiesa']);
  expect(errors).toEqual([]);
});

test('dopo il capitolo 2: dal cartello a Lipsia, la disputa è finita, poi dalla porta di Grimma all\'incrocio', async ({ page }) => {
  test.setTimeout(90_000);
  const errors = await prepara(page, [...CAPITOLO_1, ...CAPITOLO_2]);
  await page.evaluate(() => { const a = ARRIVI.incrocio; teletrasporta(a.mappa, a.x, a.y); });
  await fermo(page);
  await usa(page, 'cartello');
  await page.locator('#scelte button', { hasText: 'Vai a Lipsia' }).click();
  await fermo(page);
  expect(await dove(page)).toEqual(['lipsia', 'grimma']);
  await expect(page.locator('#data')).toHaveText('Lipsia, luglio 1519');
  expect(await page.evaluate(() => !!MONDO.persona('karlstadt'))).toBe(false);

  await usa(page, 'porta-grimma');
  expect(await dove(page)).toEqual(['incrocio', 'incrocio']);
  expect(errors).toEqual([]);
});

test('durante il capitolo 2 la porta di Grimma resta chiusa', async ({ page }) => {
  const errors = await prepara(page, [...CAPITOLO_1, 'cap2', 'tesi13-compito', 'tesi13', 'viaggio', 'vista-grimma']);
  await page.evaluate(() => teletrasporta('lipsia', 40, 12));
  await fermo(page);
  await usa(page, 'porta-grimma');
  expect(await dove(page)).toEqual(['lipsia', 'grimma']);
  expect(errors).toEqual([]);
});
