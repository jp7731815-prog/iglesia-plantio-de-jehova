// ===================== 6. ACCIONES: lo que pasa al tocar cada botón (data-a) =====================
const VISTAS = { inicio: vInicio, biblia: vBiblia, oracion: vOracion, aprender: vAprender, avisos: vAvisos, ajustes: vAjustes, devocional: vDevocional, libros: vLibros, caps: vCaps, marcados: vMarcados, buscar: vBuscar, discipulado: vDiscipulado, leccion: vLeccion, historias: vHistorias, historia: vHistoria, memoria: vMemoria, aprende: vAprende, himnos: vHimnos, himno: vHimno, juegos: vJuegos, juego: vJuego, aviso: vAviso, hermanos: vHermanos };
let vista = { v: 'inicio', i: '' }, pila = [];
const esTab = v => TABS.some(t => t[0] === v);
const pinta = (quieto = false) => {
  if (!S.n) { $('m').innerHTML = vBienvenida(); $('nv').hidden = $('aj').hidden = $('atras').hidden = true; $('fn').onsubmit = e => { e.preventDefault(); const n = $('nom').value.trim(); if (n.length < 2) return $('en').textContent = 'Escribe tu nombre para entrar.'; S.n = n; save(); pinta(); recuerda(); registra().catch(() => {}); traer(true); }; return; }
  const y = scrollY; document.documentElement.style.setProperty('--tam', S.tam + 'px');
  $('m').innerHTML = VISTAS[vista.v](vista.i); $('nv').hidden = $('aj').hidden = false; $('atras').hidden = !pila.length;
  if (vista.v === 'avisos' || vista.v === 'aviso') { const u = Math.max(S.vis, ...S.P.map(x => Date.parse(x.s))); if (u > S.vis) { S.vis = u; save(); } }
  const raiz = esTab(vista.v) ? vista.v : pila.map(p => p.v).findLast(esTab), nu = { avisos: porVer(), oracion: S.jefe ? nuevas() : 0 };
  $('nv').innerHTML = TABS.map(([k, t]) => `<button data-a="tab" data-i="${k}"${k === raiz ? ' aria-current="page"' : ''}>${ico(k)}${t}${nu[k] ? `<span class="nu">${nu[k] > 99 ? '99+' : nu[k]}</span>` : ''}</button>`).join('');
  if (vista.v === 'ajustes') $('hd').onchange = e => { S.hora = +e.target.value; save(); recuerda(); toast(S.hora < 0 ? 'Ya no te avisamos del versículo.' : 'Listo, te avisamos cada día.'); };
  if (vista.v === 'buscar') { $('fb').onsubmit = e => { e.preventDefault(); $('q').blur(); buscaEn($('q').value.trim()); }; }
  scrollTo(0, quieto ? y : 0);
};
const ir = (v, i = '') => { pila.push({ ...vista, y: scrollY }); vista = { v, i }; elegidos = []; tapa = 0; pinta(); if (v === 'hermanos') listaHermanos(); };
window.atras = () => { if (elegidos.length) { elegidos = []; pinta(true); return true; } const p = pila.pop(); if (p) { vista = p; pinta(); scrollTo(0, p.y || 0); return true; } if (S.n && vista.v !== 'inicio') { vista = { v: 'inicio', i: '' }; pinta(); return true; } return false; };
$('atras').onclick = () => window.atras(); $('aj').onclick = () => { if (vista.v !== 'ajustes') ir('ajustes'); };

const registra = async () => { await llave(); if (S.reg === hoy() + S.n) return; await escribe('hermanos/' + S.sil.uid, { n: S.n }, ['s']); S.reg = hoy() + S.n; save(); };
const listaHermanos = async () => { try { const l = (await busca('hermanos', { orden: 's', tope: 300 })).sort((a, b) => a.n.localeCompare(b.n, 'es')); if ($('lh')) $('lh').innerHTML = `<p style="margin-top:8px">${l.length} en total</p><div class="li">${l.map(x => `<button style="cursor:default"><span><b>${esc(x.n)}</b></span></button>`).join('')}</div>`; } catch (e) { if ($('lh')) $('lh').innerHTML = `<p class="mal" style="margin-top:12px">${esc(e.message)}</p>`; } };
const pub = i => S.P.find(x => x.id === i), LINK = 'https://github.com/jp7731815-prog/iglesia-plantio-de-jehova/releases/latest/download/IglesiaPlantioDeJehova.apk';

// Formulario para publicar o cambiar algo
const forma = (k, p = {}) => {
  const c = { aviso: [['t', 'Título', 'text', p.t], ['x', 'Aviso', 'area', p.x]], evento: [['t', '¿Qué evento es?', 'text', p.t], ['f', 'Fecha', 'date', p.f || hoy()], ['h', 'Hora', 'time', p.h], ['x', 'Detalles', 'area', p.x]], cadena: [['t', '¿Por qué vamos a orar?', 'text', p.t], ['x', 'Detalles', 'area', p.x], ['f', 'Último día (opcional)', 'date', p.f]], devocional: [['t', 'Título', 'text', p.t], ['f', '¿Para qué día?', 'date', p.f || hoy()], ['x', 'Devocional', 'area', p.x]], leccion: [['t', 'Título', 'text', p.t], ['x', 'Lección', 'area', p.x]], canto: [['t', 'Nombre del canto', 'text', p.t], ['l', 'Enlace del video', 'url', p.l], ['x', 'Notas, por ejemplo el tono', 'area', p.x]] }[k];
  pide(p.id ? 'Cambiar' : TIPOS[k], [...c, ['nu', '¿Avisar a todos con una notificación?', 'sel', p.id ? 'no' : 'si', [['si', 'Sí, avisar'], ['no', 'No, solo publicarlo']]]], async () => {
    const v = i => c.some(z => z[0] === i) ? val(i) : ''; if (!v('t')) return 'Escribe el título.'; if (k === 'evento' && !v('f')) return 'Escoge la fecha.'; if (k === 'devocional' && !(v('f') && v('x'))) return 'Escribe el devocional y escoge el día.'; if (v('l') && !/^https:\/\//.test(v('l'))) return 'El enlace debe empezar con https://';
    await escribe('publicado/' + (p.id || nuevoId()), { k, t: v('t'), x: v('x'), f: v('f'), h: v('h'), l: v('l'), nu: val('nu') === 'si', b: false, d: S.sil.uid }, ['s'], true);
    if (p.pet) await cambiaPet(p.pet, { e: 'orando' }).catch(() => {});
    await espera(); toast(p.id ? 'Se cambió.' : 'Publicado.');
  }, p.id ? 'Guardar' : 'Publicar');
};
const espera = async () => { while (trayendo) await new Promise(r => setTimeout(r, 80)); await traer(); pinta(true); };
const cambiaPet = (id, d) => escribe('peticiones/' + id, d, ['m']);
const pedir = (k = 'oracion', t = '') => pide('Tu petición', [['k', '¿Qué necesitas?', 'sel', k, Object.entries(TPET)], ['t', 'Cuéntanos', 'area', t], ['w', 'WhatsApp (opcional)', 'tel'], ['v', '¿Quién puede saberlo?', 'sel', 'no', [['no', 'Solo el encargado'], ['si', 'Toda la iglesia, para que oren']]]], async () => {
  if (!val('t')) return 'Escribe tu petición.'; await llave();
  await escribe('peticiones/' + nuevoId(), { d: S.sil.uid, n: S.n, k: val('k'), t: val('t'), w: val('w'), v: val('v') === 'si', r: '', e: 'nueva' }, ['s', 'm'], true);
  if (vista.v !== 'oracion') { vista = { v: 'oracion', i: '' }; pila = []; } await espera(); toast('Tu petición se envió.');
}, 'Enviar');

const A = {
  ...JUEGA,
  tab(v) { vista = { v, i: '' }; pila = []; elegidos = []; pinta(); if (v === 'oracion' || v === 'avisos') traer(); },
  ir(x) { const [v, ...i] = x.split('/'); ir(v, i.join('/')); }, cambia(x) { const [v, i] = x.split('/'); vista = { v, i }; tapa = 0; pinta(); },
  // Biblia
  cap(n) { let c = S.cap + +n, l = S.lib; if (c < 0) { l--; if (l < 0) return; c = BI[l].c.length - 1; } else if (c >= BI[l].c.length) { l++; c = 0; if (l > 65) return; } S.lib = l; S.cap = c; elegidos = []; save(); pinta(); },
  libro(l) { BI[l].c.length === 1 ? A.abreCap(l + ':0') : ir('caps', +l); },
  abreCap(x) { const [l, c, v] = x.split(':'); S.lib = +l; S.cap = +c; save(); vista = { v: 'biblia', i: '' }; pila = []; elegidos = v ? [+v] : []; pinta(); if (v) document.querySelector(`[data-v="${v}"]`)?.scrollIntoView({ block: 'center' }); },
  abreRef(r) { const p = partes(r), y = pila.concat({ ...vista, y: scrollY }); A.abreCap(`${p.l}:${p.c}:${p.a - 1}`); pila = y; $('atras').hidden = false; },
  leePasaje(x) { const m = x.match(/^(.+?) (\d+)/), l = BI.findIndex(b => b.n === m[1]), y = pila.concat({ ...vista, y: scrollY }); A.abreCap(l + ':' + (m[2] - 1)); pila = y; $('atras').hidden = false; },
  letra(n) { S.tam = Math.min(30, Math.max(14, S.tam + +n)); save(); pinta(true); },
  marca() { const k = elegidos.map(i => `${S.lib}:${S.cap}:${i}`), q = k.every(x => S.mar[x]); k.forEach(x => { if (q) delete S.mar[x]; else S.mar[x] = 1; }); elegidos = []; save(); pinta(true); },
  comV() { const v = BI[S.lib].c[S.cap]; comparte([...elegidos].sort((a, b) => a - b).map(i => v[i]).join(' ') + '\n' + refElegida()); }, oirV() { const v = BI[S.lib].c[S.cap]; lee([...elegidos].sort((a, b) => a - b).map(i => v[i]).join(' ')); }, nadaV() { elegidos = []; pinta(true); },
  oirCap() { lee((nomCap(S.lib, S.cap) + '. ' + BI[S.lib].c[S.cap].join(' ')).slice(0, 3900)); },
  rv60() { window.open(`https://www.biblegateway.com/passage/?search=${encodeURIComponent(BI[S.lib].n + ' ' + (S.cap + 1))}&version=RVR1960`, '_blank') || (location.href = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(BI[S.lib].n + ' ' + (S.cap + 1))}&version=RVR1960`); },
  comRef(r) { comparte(cita(r) + '\n' + r); }, oirRef(r) { lee(cita(r)); },
  comDev() { const d = devHoy(); comparte([d.t, d.r ? cita(d.r) + ' (' + d.r + ')' : '', d.x, d.h].filter(Boolean).join('\n\n')); }, oirDev() { const d = devHoy(); lee([d.t, d.r ? cita(d.r) : '', d.x, d.h].filter(Boolean).join('. ')); },
  oirHis(i) { const h = HISTORIAS[i]; lee([h.t, ...h.x, h.e].join('. ')); },
  // Aprender
  termina(k) { if (S.lec[k]) delete S.lec[k]; else S.lec[k] = 1; save(); pinta(true); if (S.lec[k]) toast('Muy bien. Quedó anotado.'); }, tapa() { tapa = (tapa + 1) % 4; pinta(true); },
  duda(t) { pedir('estudio', `Tengo una duda sobre la lección "${t}": `); }, pedir: () => pedir(),
  // Oración
  async orar(i) { const ya = S.oro[i]; try { await llave(); if (ya) await borra(`publicado/${i}/oran/${S.sil.uid}`); else await escribe(`publicado/${i}/oran/${S.sil.uid}`, { n: S.n }, ['s']); if (ya) delete S.oro[i]; else S.oro[i] = 1; quienes[i] = Math.max(0, (quienes[i] || 0) + (ya ? -1 : 1)); save(); pinta(true); if (!ya) toast('Gracias por orar.'); } catch (e) { toast(e.message); } },
  async verOran(i) { try { const l = await busca('oran', { padre: '/publicado/' + i }); pide('Están orando', [['z', l.map(x => x.n).join(', ') || 'Nadie todavía.', 'txt']], () => '', 'Cerrar'); } catch (e) { toast(e.message); } },
  filtro(k) { filtro = k; pinta(true); },
  async estado(x) { const [id, e] = x.split(':'); try { await cambiaPet(id, { e }); await espera(); toast(e === 'orando' ? 'Pasó a Orando.' : 'Pasó a Atendidas.'); } catch (y) { toast(y.message); } },
  responder(i) { const q = S.Q.find(x => x.id === i); pide('Responder a ' + q.n, [['r', 'Tu respuesta', 'area', q.r]], async () => { if (!val('r')) return 'Escribe la respuesta.'; await cambiaPet(i, { r: val('r'), e: q.e === 'nueva' ? 'orando' : q.e }); await espera(); toast('Le va a llegar tu respuesta.'); }, 'Enviar'); },
  aCadena(i) { const q = S.Q.find(x => x.id === i); forma('cadena', { t: 'Oremos por ' + q.n, x: q.t, pet: i }); },
  borraPet(i) { pide('¿Borrar esta petición?', [['z', 'También se borra para quien la mandó.', 'txt']], async () => { await borra('peticiones/' + i); S.Q = S.Q.filter(x => x.id !== i); S.pet = S.pet.filter(x => x.id !== i); save(); pinta(true); }, 'Borrar'); }, borraMia(i) { pide('¿Borrar tu petición?', [['z', 'El encargado ya no la va a ver.', 'txt']], async () => { await borra('peticiones/' + i); S.pet = S.pet.filter(x => x.id !== i); S.Q = S.Q.filter(x => x.id !== i); save(); pinta(true); }, 'Borrar'); },
  // Encargado
  publicar() { pide('¿Qué quieres publicar?', [['k', 'Escoge', 'sel', 'aviso', Object.entries(TIPOS)]], () => { const k = val('k'); setTimeout(() => forma(k), 30); }, 'Seguir'); },
  editar(i) { const p = pub(i); forma(p.k, p); },
  quitar(i) { pide('¿Borrar "' + pub(i).t + '"?', [['z', 'Se quita de todos los celulares.', 'txt']], async () => { await escribe('publicado/' + i, { t: '', x: '', b: true, nu: false }, ['s']); S.P = S.P.filter(x => x.id !== i); if (vista.v === 'aviso') window.atras(); await espera(); }, 'Borrar'); },
  hermanos() { ir('hermanos'); }, invitar() { comparte(`Iglesia Plantío de Jehová\n\nYa tenemos app: la Biblia, devocional, peticiones de oración y avisos.\n\n1. Descárgala aquí (Android): ${LINK}\n2. Ábrela y escribe tu nombre.\n\nSi el celular pregunta, permite instalar desde el navegador.`); },
  encargado() {
    pide('Entrada del encargado', [['m', '¿Ya tienes cuenta en Plantío de Jehová o Mi Servicio?', 'sel', 'v', [['v', 'Sí, ya tengo cuenta'], ['n', 'No, crear una']]], ['c', 'Correo', 'email', S.mail], ['p', 'Contraseña', 'password']], async () => {
      if (!val('c') || val('p').length < 6) return 'Escribe tu correo y una contraseña de 6 letras o más.';
      await llave(); const j = await entra(val('c'), val('p'), val('m') === 'n'), u = `${N.db}/v1/${CASA}?key=${N.k}`; let t = null;
      try { t = await llama(u, null, j.idToken, 'GET'); } catch (e) { if (!e.no) throw e; }
      if (t && t.fields.dueno.stringValue !== j.localId) return 'Esta iglesia ya tiene otro encargado.';
      const l = [...new Set([...(t?.fields.jefes.arrayValue.values || []).map(x => x.stringValue), S.sil.uid])].slice(-10);
      await llama(u, { fields: { dueno: { stringValue: j.localId }, jefes: { arrayValue: { values: l.map(x => ({ stringValue: x })) } } } }, j.idToken, 'PATCH');
      S.jefe = 1; S.mail = val('c'); save(); enlaza(); vista = { v: 'inicio', i: '' }; pila = []; while (trayendo) await new Promise(r => setTimeout(r, 80)); await traer(true); pinta(); toast('Ya eres el encargado en este celular.');
    }, 'Entrar');
  },
  dejar() { pide('¿Dejar de ser encargado en este celular?', [['z', 'Lo publicado se queda en la nube. Para volver, entras otra vez con tu correo.', 'txt']], () => { S.jefe = 0; S.Q = []; S.qm = ''; save(); enlaza(); pinta(); }, 'Sí, dejar'); },
  // Ajustes
  nombre() { pide('Tu nombre', [['n', '¿Cómo te llamas?', 'text', S.n]], async () => { if (val('n').length < 2) return 'Escribe tu nombre.'; S.n = val('n').slice(0, 40); save(); pinta(); registra().catch(() => {}); }); },
  bat() { S.bat = 1; save(); T.bateria(); pinta(true); }, mapa() { window.open('https://maps.app.goo.gl/Po9uQSmGQbBoLLuP9', '_blank'); }, comAviso(i) { const x = pub(i); comparte([x.t, x.f ? larga(x.f) + (x.h ? ', ' + hora12(x.h) : '') : '', x.x, x.l].filter(Boolean).join('\n')); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.i);
  const v = e.target.closest('#bi [data-v]'); if (v) { const i = +v.dataset.v; elegidos = elegidos.includes(i) ? elegidos.filter(x => x !== i) : [...elegidos, i]; pinta(true); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.n) { pinta(true); traer(); } });
cargaBiblia.then(() => { pinta(); recuerda(); if (S.n) { enlaza(); traer(true); if (S.sil) registra().catch(() => {}); } document.documentElement.dataset.listo = '1'; }); // la revisión de GitHub busca esto: no lo borres
