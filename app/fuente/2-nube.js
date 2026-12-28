// ===================== 2. NUBE: Firebase =====================
// templos/plantio               { dueno, jefes }        quién es el encargado
// templos/plantio/publicado     avisos, eventos, cadenas, devocionales, lecciones y cantos; solo escribe el encargado
// templos/plantio/peticiones    solo las leen quien la mandó y el encargado
// templos/plantio/hermanos      nombres de quienes usan la app; solo los ve el encargado
const N = window.NUBE_PRUEBA || { p: 'mi-servicio-fad39', k: 'AIzaSyBj88ExnzX2an8Y2OOgWfHmcDAh0189v_c', db: 'https://firestore.googleapis.com', au: 'https://identitytoolkit.googleapis.com' };
const RAIZ = `projects/${N.p}/databases/(default)/documents`, CASA = RAIZ + '/templos/plantio';
const ERR = { EMAIL_EXISTS: 'Ese correo ya tiene cuenta. Elige "Ya tengo cuenta".', INVALID_LOGIN_CREDENTIALS: 'El correo o la contraseña no coinciden.', EMAIL_NOT_FOUND: 'No hay cuenta con ese correo.', INVALID_PASSWORD: 'La contraseña no es correcta.', INVALID_EMAIL: 'Revisa el correo.', WEAK_PASSWORD: 'La contraseña debe tener al menos 6 letras o números.', OPERATION_NOT_ALLOWED: 'Falta activar Correo electrónico/contraseña en Authentication, dentro de Firebase.', CONFIGURATION_NOT_FOUND: 'Falta tocar Comenzar en Authentication, dentro de Firebase.', PERMISSION_DENIED: 'La nube no dio permiso. Avísale al encargado: faltan las reglas nuevas en Firestore.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Demasiados intentos. Espera unos minutos.' };

const llama = async (u, cuerpo, token, metodo = 'POST') => {
  let r; try { r = await fetch(u, { method: metodo, cache: 'no-store', headers: { ...(cuerpo ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: cuerpo ? JSON.stringify(cuerpo) : undefined }); }
  catch (e) { throw Error('No hay internet. Inténtalo otra vez.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const x = Array.isArray(j) ? j[0]?.error : j.error, c = String(x?.message || '').split(/[ :]/)[0], e = Error(ERR[c] || ERR[x?.status] || 'La nube no respondió bien (' + r.status + ').'); e.no = r.status === 404; throw e; }
  return j;
};
const entra = (correo, clave, nueva) => llama(`${N.au}/v1/accounts:${nueva ? 'signUp' : 'signInWithPassword'}?key=${N.k}`, { email: correo, password: clave, returnSecureToken: true });

// Cada celular tiene una cuenta callada, sin correo real, para que la nube sepa de quién es cada petición
let tok = '', vence = 0, enCurso = null;
const llave = () => {
  if (tok && Date.now() < vence) return Promise.resolve(tok);
  return enCurso ||= (async () => {
    try {
      const al = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
      let j;
      if (S.sil) j = await entra(S.sil.e, S.sil.k);
      else { const e = 'p' + al() + '@' + N.p + '.firebaseapp.com', k = al(); j = await entra(e, k, true); S.sil = { e, k, uid: j.localId }; save(); }
      tok = j.idToken; vence = Date.now() + j.expiresIn * 1000 - 12e4; enlaza(); return tok;
    } finally { enCurso = null; }
  })();
};

const aNube = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'boolean' ? { booleanValue: v } : { stringValue: String(v) }]));
const deNube = d => { const o = { id: d.name.split('/').pop() }; for (const k in d.fields) { const f = d.fields[k]; o[k] = f.stringValue ?? f.booleanValue ?? f.timestampValue ?? null; } return o; };
const nuevoId = () => Date.now().toString(36) + azar(1e9).toString(36);
// Escribe un documento; "sellos" son los campos que pone el reloj del servidor
const escribe = async (ruta, datos, sellos = [], nuevo = false) => llama(`${N.db}/v1/${RAIZ}:commit?key=${N.k}`, { writes: [{ update: { name: `${CASA}/${ruta}`, fields: aNube(datos) }, ...(nuevo ? {} : { updateMask: { fieldPaths: Object.keys(datos) } }), ...(sellos.length ? { updateTransforms: sellos.map(f => ({ fieldPath: f, setToServerValue: 'REQUEST_TIME' })) } : {}) }] }, await llave());
const borra = async ruta => llama(`${N.db}/v1/${CASA}/${ruta}?key=${N.k}`, null, await llave(), 'DELETE');
const busca = async (col, { orden, desde, campo, igual, tope = 100, padre = '' }) => {
  const f = desde ? { fieldFilter: { field: { fieldPath: orden }, op: 'GREATER_THAN', value: { timestampValue: desde } } } : campo ? { fieldFilter: { field: { fieldPath: campo }, op: 'EQUAL', value: { stringValue: igual } } } : null;
  const j = await llama(`${N.db}/v1/${CASA}${padre}:runQuery?key=${N.k}`, { structuredQuery: { from: [{ collectionId: col }], ...(f ? { where: f } : {}), ...(orden ? { orderBy: [{ field: { fieldPath: orden }, direction: 'DESCENDING' }] } : {}), limit: tope } }, await llave());
  return j.filter(x => x.document).map(x => deNube(x.document));
};
const cuantos = async id => { const j = await llama(`${N.db}/v1/${CASA}/publicado/${id}:runAggregationQuery?key=${N.k}`, { structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'oran' }] }, aggregations: [{ alias: 'n', count: {} }] } }, await llave()); return +(j[0]?.result?.aggregateFields?.n?.integerValue || 0); };

// ---- Traer lo nuevo. La primera vez trae todo; después, solo lo que cambió.
let trayendo = false, malNube = '', quienes = {};
const mezcla = (viejo, nuevo) => { const m = new Map(viejo.map(x => [x.id, x])); nuevo.forEach(x => m.set(x.id, x)); return [...m.values()].filter(x => !x.b); };
const traer = async (todo = false) => {
  if (trayendo || !S.n) return; trayendo = true;
  try {
    const p = await busca('publicado', { orden: 's', desde: todo ? '' : S.u, tope: 200 });
    if (p.length) S.u = p[0].s;
    S.P = (todo ? p.filter(x => !x.b) : mezcla(S.P, p)).sort((a, b) => a.s < b.s ? 1 : -1).slice(0, 200);
    let q = [];
    if (S.jefe) { q = await busca('peticiones', { orden: 'm', desde: todo ? '' : S.qm, tope: 150 }); if (q.length) S.qm = q[0].m; S.Q = (todo ? q : mezcla(S.Q, q)).sort((a, b) => a.s < b.s ? 1 : -1); }
    if (todo || vista.v === 'oracion') S.pet = (await busca('peticiones', { campo: 'd', igual: S.sil.uid, tope: 60 })).sort((a, b) => a.s < b.s ? 1 : -1);
    const cad = cadenas().slice(0, 4); if (cad.length && (todo || vista.v === 'oracion' || vista.v === 'inicio')) for (const c of cad) quienes[c.id] = await cuantos(c.id);
    malNube = ''; save(); recuerda();
    if ((todo || p.length || q.length || vista.v === 'oracion') && !$('dg').open) pinta(true);
  } catch (e) { const antes = malNube; malNube = e.message; if (antes !== malNube && !$('dg').open) pinta(true); }
  finally { trayendo = false; }
};
let vuelta = 0;
setInterval(() => { if (document.hidden || !S.n) return; vuelta++; if (vuelta % (vista.v === 'oracion' || S.jefe ? 2 : 4) === 0) traer(); }, 7500);

const deTipo = k => S.P.filter(x => x.k === k);
const cadenas = () => deTipo('cadena');
const porVer = () => S.P.filter(x => /aviso|evento|cadena/.test(x.k) && Date.parse(x.s) > S.vis).length;
const nuevas = () => S.Q.filter(x => x.e === 'nueva').length;

// ---- Lo que hace el celular aunque la app esté cerrada
let enl = '';
const enlaza = () => { if (!T?.enlace || !S.sil || !S.n) return; const j = JSON.stringify({ e: S.sil.e, k: S.sil.k, sil: S.sil.uid, jefe: !!S.jefe, api: N.k, p: N.p }); if (j !== enl) { enl = j; T.enlace(j); } };
const recuerda = () => {
  if (!T?.recordatorios || !BI || !S.n) return;
  const l = [], ya = Date.now();
  if (S.hora >= 0) for (let i = 0; i < 40; i++) { const d = fecha(hoy()); d.setDate(d.getDate() + i); d.setHours(S.hora, 0, 0, 0); if (+d > ya) { const r = VERSICULOS[(numDia() + i) % VERSICULOS.length]; l.push([+d, 'Versículo de hoy: ' + r, cita(r)]); } }
  for (const e of deTipo('evento')) if (e.f >= hoy()) { const a = fecha(e.f, '19:00'); a.setDate(a.getDate() - 1); if (+a > ya) l.push([+a, 'Mañana: ' + e.t, larga(e.f) + (e.h ? ' a las ' + hora12(e.h) : '')]); if (e.h) { const b = +fecha(e.f, e.h) - 72e5; if (b > ya) l.push([b, 'Hoy: ' + e.t, 'A las ' + hora12(e.h)]); } }
  T.recordatorios(JSON.stringify(l.sort((a, b) => a[0] - b[0]).slice(0, 95)));
};
