// Prepara la copia local de Firebase y publica una cadena y una petición, para ver si el celular avisa con la app cerrada
const P = 'demo-iglesia', R = `http://127.0.0.1:8080/v1/projects/${P}/databases/(default)/documents/templos/plantio`;
const api = async (u, o) => { const r = await fetch(u, { ...o, headers: { 'Content-Type': 'application/json', ...o.headers } }), j = await r.json(); if (!r.ok) throw Error(u + ' ' + JSON.stringify(j)); return j; };
const s = x => ({ stringValue: x }), b = x => ({ booleanValue: x }), ya = () => ({ timestampValue: new Date().toISOString() }), pon = (r, fields) => api(R + r, { method: 'PATCH', headers: { Authorization: 'Bearer owner' }, body: JSON.stringify({ fields }) });
if (process.argv[2] === 'preparar') {
  const e = `p1@${P}.firebaseapp.com`, u = await api('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=x', { method: 'POST', body: JSON.stringify({ email: e, password: 'secreta1', returnSecureToken: true }) });
  await pon('', { dueno: s('jefe'), jefes: { arrayValue: { values: [s(u.localId)] } } });
  await pon('/publicado/viejo', { k: s('aviso'), t: s('Aviso viejo'), x: s('No debe sonar'), nu: b(true), b: b(false), d: s('jefe'), s: ya() });
  console.log(JSON.stringify({ e, k: 'secreta1', sil: u.localId, jefe: true, api: 'x', p: P, local: '10.0.2.2' }));
} else {
  await pon('/publicado/n1', { k: s('cadena'), t: s('Por los enfermos'), x: s('Oremos hoy a las ocho'), nu: b(true), b: b(false), d: s('jefe'), s: ya() });
  await pon('/peticiones/n2', { d: s('otro'), n: s('Marisol'), k: s('oracion'), t: s('Por mi familia'), w: s(''), v: b(false), r: s(''), e: s('nueva'), s: ya(), m: ya() }); console.log('mandado');
}
