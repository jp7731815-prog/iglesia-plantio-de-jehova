// Saca de la app lo que se enseña en la página web: muestra.js, dibujos.js y dibujos.css
// Uso: node armar-muestra.mjs ../app-iglesia-plantio
import fs from 'node:fs';
const app = process.argv[2], lee = f => fs.readFileSync(`${app}/${f}`, 'utf8');
// ============ QUÉ SE ENSEÑA. Lo demás se queda en la app ============
const CUENTOS = ['noe', 'david', 'jonas'];
const DISCIPULADO = ['Cómo orar', 'Cómo leer la Biblia', 'El pecado', 'El arrepentimiento'];
const ESTUDIOS = ['La armadura de Dios', 'El Padre nuestro'];
const CREEMOS = ['1. Dios', '2. Jesucristo', '3. El Espíritu Santo', '10. El bautismo', '14. La santidad'];
const HISTORIAS_SI = ['José perdona', 'El buen samaritano', 'El hijo que regresó'];
// ====================================================================
const archivos = ['lecciones', 'temas', 'historias', 'juegos', 'ninos'];
const a = new Function(archivos.map(f => lee(`contenido/${f}.js`)).join('\n') + '\nreturn { LECCIONES, TEMAS, HISTORIAS, TRIVIA, QUIEN, VERDAD, NINOS };')();
const BI = JSON.parse(lee('pantalla/biblia.json')).libros;
const cita = r => { const x = r.match(/^(.+) (\d+):(\d+)(?:-(\d+))?$/), b = BI.find(l => l.n === (x[1] === 'Salmo' ? 'Salmos' : x[1])); return b.c[x[2] - 1].slice(x[3] - 1, x[4] || x[3]).join(' '); };
const texto = x => x.trim().split('\n').map(r => r[0] === '@' ? ['v', r.slice(1).trim(), cita(r.slice(1).trim())] : '#-?'.includes(r[0]) ? [r[0], r.slice(1).trim()] : ['p', r]);
const toma = (l, k, t) => t.map(n => { const z = l.find(k(n)); if (!z) throw Error('No está en la app: ' + n); return z; });
const M = {
  cuentos: toma(a.NINOS, n => x => x.id === n, CUENTOS).map(({ id, t, c, x, e }) => ({ id, t, c, x, e })),
  discipulado: toma(a.LECCIONES, n => x => x[0] === n, DISCIPULADO).map(([t, s, x]) => ({ t, s, x: texto(x) })),
  estudios: toma(a.TEMAS, n => x => x[0] === 'estudios' && x[1] === n, ESTUDIOS).map(([, t, s, x]) => ({ t, s, x: texto(x) })),
  creemos: toma(a.TEMAS, n => x => x[0] === 'puntos' && x[1] === n, CREEMOS).map(([, t, s, x]) => ({ t: t.replace(/^\d+\. /, ''), s, x: texto(x) })),
  historias: toma(a.HISTORIAS, n => x => x.t === n, HISTORIAS_SI).map(h => ({ t: h.t, s: h.c, x: [...h.x.map(p => ['p', p]), ['#', '¿Qué aprendemos?'], ['p', h.e]] })),
  trivia: a.TRIVIA.slice(0, 40), quien: a.QUIEN.slice(0, 14), verdad: a.VERDAD.slice(0, 20),
  hay: { cuentos: a.NINOS.length, discipulado: a.LECCIONES.length, estudios: a.TEMAS.filter(t => t[0] === 'estudios').length, historias: a.HISTORIAS.length }
};
fs.writeFileSync('muestra.js', '// Lo hace armar-muestra.mjs con el contenido de la app. No se edita a mano.\nconst MUESTRA=' + JSON.stringify(M) + ';\n');
const dib = lee('contenido/ninos-dibujos.js'); fs.writeFileSync('dibujos.js', dib);
fs.writeFileSync('dibujos.css', lee('fuente/estilos.css').split('\n').filter(l => /^\.nk|^@keyframes nFlota|^@media\(prefers-reduced-motion:no-preference\)\{\.nk/.test(l)).join('\n') + '\n');
