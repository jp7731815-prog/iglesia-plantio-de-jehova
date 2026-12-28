// Prueba la app contra una copia local de Firebase, con las mismas reglas: un encargado y dos hermanos
import { chromium } from 'playwright-core';
import assert from 'node:assert';
import http from 'node:http';
import fs from 'node:fs';
const P = 'demo-iglesia', DB = 'http://127.0.0.1:8080', AU = 'http://127.0.0.1:9099';
const srv = http.createServer((q, r) => { const f = q.url === '/' ? 'index.html' : 'biblia.json'; r.setHeader('Content-Type', f.endsWith('html') ? 'text/html; charset=utf-8' : 'application/json'); r.end(fs.readFileSync('pantalla/' + f)); }).listen(8765);
const nav = await chromium.launch({ channel: 'chrome' }), mal = [];
const abre = async nombre => {
  const c = await nav.newContext({ timezoneId: 'America/Mexico_City', viewport: { width: 375, height: 800 } });
  await c.addInitScript(([P, DB, AU]) => { window.NUBE_PRUEBA = { p: P, k: 'x', db: DB, au: AU + '/identitytoolkit.googleapis.com' }; window.Telefono = { recordatorios: x => window.rec = JSON.parse(x), enlace: x => window.en = JSON.parse(x), compartir: x => window.com = x, hablar() {}, bateria() {} }; }, [P, DB, AU]);
  const g = await c.newPage(); g.on('pageerror', e => mal.push(nombre + ': ' + e.message)); await g.route(/fonts\./, r => r.abort());
  await g.goto('http://127.0.0.1:8765/', { waitUntil: 'domcontentloaded' }); await g.waitForSelector('[data-listo]');
  await g.fill('#nom', nombre); await g.click('#fn button'); await g.waitForFunction(() => window.en); return g;
};
const va = (g, a, i) => g.locator(`[data-a="${a}"]` + (i ? `[data-i="${i}"]` : '')).first().click();
const cierra = g => g.waitForSelector('dialog', { state: 'hidden' });
const entrar = async (g, modo, correo, clave) => { await g.click('#aj'); await va(g, 'encargado'); await g.selectOption('#f-m', modo); await g.fill('#f-c', correo); await g.fill('#f-p', clave); await g.click('#dk'); };

const j = await abre('Jorge'); await entrar(j, 'n', 'jorge@example.com', 'secreta1'); await cierra(j);
assert.ok((await j.evaluate(() => window.en)).jefe); assert.ok(!JSON.stringify(await j.evaluate(() => ({ ...localStorage }))).includes('secreta1'));
const m = await abre('Marisol'), b = await abre('Marbella');
// nadie más puede volverse encargado
await entrar(b, 'n', 'otra@example.com', 'secreta2'); await b.waitForFunction(() => document.querySelector('#de').textContent.includes('otro encargado')); await b.click('#dn'); await va(b, 'tab', 'inicio');
// Marisol manda dos peticiones: una abierta y una privada
const pide = async (g, t, v) => { await va(g, 'tab', 'oracion'); await va(g, 'pedir'); await g.fill('#f-t', t); await g.selectOption('#f-v', v); await g.click('#dk'); await cierra(g); await g.waitForSelector(`.ca:has-text("${t}")`); };
await pide(m, 'Por mi mamá', 'si'); await pide(m, 'Algo privado', 'no');
await va(j, 'tab', 'oracion'); await j.waitForSelector('.ca:has-text("Algo privado")'); assert.equal(await j.locator('.ca:has-text("Algo privado") [data-a=aCadena]').count(), 0);
await va(b, 'tab', 'oracion'); await b.waitForTimeout(1500); assert.ok(!(await b.innerText('#m')).includes('mamá'));
// el encargado hace la cadena, y a los demás les aparece
await j.locator('.ca:has-text("Por mi mamá") [data-a=aCadena]').click(); await j.click('#dk'); await cierra(j);
await b.waitForSelector('.ca:has-text("Oremos por Marisol")', { timeout: 30000 }); await b.locator('.ca:has-text("Oremos por Marisol") [data-a=orar]').click(); await b.waitForSelector('text=Está orando 1 persona');
assert.equal(await b.locator('[data-a=publicar],[data-a=editar],[data-a=quitar],[data-a=responder],[data-a=estado],[data-a=verOran]').count(), 0);
await va(j, 'tab', 'inicio'); await va(j, 'tab', 'oracion'); await j.waitForSelector('[data-a=verOran]', { timeout: 30000 }); await va(j, 'verOran'); await j.waitForSelector('dialog:has-text("Marbella")'); await j.click('#dk'); await cierra(j);
// responde, y Marisol lo ve
await va(j, 'filtro', 'nueva'); await j.locator('.ca:has-text("Algo privado") [data-a=responder]').click(); await j.fill('#f-r', 'Estamos contigo'); await j.click('#dk'); await cierra(j);
await m.waitForSelector('.ca:has-text("Estamos contigo")', { timeout: 40000 });
// publica cada cosa
const publica = async (k, d) => { await va(j, 'tab', 'avisos'); await va(j, 'publicar'); await j.selectOption('#f-k', k); await j.click('#dk'); await j.waitForSelector('#f-t'); for (const x in d) await j.fill('#f-' + x, d[x]); await j.click('#dk'); await cierra(j); };
const man = new Date(Date.now() + 9 * 864e5).toISOString().slice(0, 10);
await publica('evento', { t: 'Bautismos', f: man, h: '10:00', x: 'Lleva toalla' }); await publica('leccion', { t: 'Lección del pastor', x: 'Texto' }); await publica('canto', { t: 'Canto nuevo', l: 'https://youtu.be/abc' }); await publica('devocional', { t: 'Devocional del pastor', x: 'Hola <b>iglesia</b>' });
await va(b, 'tab', 'avisos'); await b.waitForSelector('text=Bautismos', { timeout: 40000 }); await b.waitForFunction(() => (window.rec || []).some(x => x[1].includes('Bautismos')));
await va(b, 'tab', 'inicio'); await b.waitForSelector('h3:has-text("Devocional del pastor")', { timeout: 40000 }); await va(b, 'ir', 'devocional'); assert.match(await b.innerText('#m'), /Hola <b>iglesia<\/b>/);
await va(b, 'tab', 'aprender'); await va(b, 'ir', 'discipulado'); await b.waitForSelector('text=Lección del pastor');
await j.click('text=Bautismos'); await va(j, 'quitar'); await j.click('#dk'); await cierra(j); await va(b, 'tab', 'avisos'); await b.waitForFunction(() => !document.querySelector('#m').innerText.includes('Bautismos'), null, { timeout: 40000 });
await j.click('#aj'); await va(j, 'hermanos'); await j.waitForSelector('#lh :text("Marisol")');
// alguien que intenta saltarse la app
{ const e = await b.evaluate(() => window.en), R = `${DB}/v1/projects/${P}/databases/(default)/documents`, t = (await (await fetch(`${AU}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=x`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e.e, password: e.k, returnSecureToken: true }) })).json()).idToken, H = { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' };
  const s = x => ({ stringValue: x }), pon = (r, f, x = ['s']) => fetch(`${R}:commit`, { method: 'POST', headers: H, body: JSON.stringify({ writes: [{ update: { name: `projects/${P}/databases/(default)/documents/templos/plantio/${r}`, fields: f }, updateTransforms: x.map(z => ({ fieldPath: z, setToServerValue: 'REQUEST_TIME' })) }] }) }).then(r => r.status);
  for (const c of ['peticiones', 'hermanos']) assert.equal((await fetch(`${R}/templos/plantio/${c}`, { headers: H })).status, 403, c);
  assert.equal((await fetch(`${R}/templos/plantio/publicado`)).status, 403);
  assert.equal(await pon('publicado/z', { k: s('aviso'), t: s('falso'), x: s(''), b: { booleanValue: false } }), 403);
  assert.equal(await pon('peticiones/z', { d: s('otro'), n: s('x'), k: s('oracion'), t: s('x'), w: s(''), v: { booleanValue: true }, r: s(''), e: s('nueva') }, ['s', 'm']), 403);
  assert.equal((await fetch(`${R}/templos/plantio`, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { dueno: s(e.sil), jefes: { arrayValue: { values: [s(e.sil)] } } } }) })).status, 403); }
// el encargado cambia de celular y entra con su correo
const j2 = await abre('Jorge'); await entrar(j2, 'v', 'jorge@example.com', 'mala123'); await j2.waitForFunction(() => document.querySelector('#de').textContent.includes('contraseña')); await j2.fill('#f-p', 'secreta1'); await j2.click('#dk'); await cierra(j2); await va(j2, 'tab', 'oracion'); await va(j2, 'filtro', 'orando'); await j2.waitForSelector('.ca:has-text("Algo privado")');
assert.deepEqual(mal, []); console.log('IGLESIA BIEN'); await nav.close(); srv.close();
