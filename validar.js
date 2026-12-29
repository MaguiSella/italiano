// Valida la estructura de datos de cada capítulo. Uso: node validar.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = process.argv[2] || __dirname;
let errori = 0;
const err = (f, m) => { errori++; console.log('ERROR ' + f + ': ' + m); };
const appjs = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
new vm.Script(appjs);
const files = [...appjs.matchAll(/id: '(\w+)', file: '([\w-]+\.html)'/g)].map(m => ({ id: m[1], file: m[2] }));
for (const { id, file } of files) {
  if (!fs.existsSync(path.join(dir, file))) { err(file, 'no existe'); continue; }
  const html = fs.readFileSync(path.join(dir, file), 'utf8');
  const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const win = {};
  vm.runInNewContext(src, { window: win });
  const c = win.CAPITOLO;
  if (c.id !== id) err(file, 'id ' + c.id + ' != ' + id);
  if (!c.titolo || !c.sub) err(file, 'falta titolo/sub');
  c.impara.forEach((s, k) => {
    if (!s.titolo || !Array.isArray(s.voci) || !s.voci.length) err(file, 'impara ' + k);
    s.voci.forEach(v => { if (!v.it || !v.es) err(file, 'voce sin it/es en ' + s.titolo); });
  });
  const conta = {};
  c.esercizi.forEach((e, k) => {
    const n = file + ' #' + (k + 1);
    conta[e.tipo] = (conta[e.tipo] || 0) + 1;
    if (e.tipo === 'scelta') {
      if (!e.domanda || !Array.isArray(e.opzioni) || e.opzioni.length < 2 || e.opzioni[e.giusta] === undefined) err(n, 'scelta mal');
      if (new Set(e.opzioni).size !== e.opzioni.length) err(n, 'opciones repetidas');
    } else if (e.tipo === 'completa') {
      if (!e.frase || e.frase.split('___').length !== 2 || !e.risposte || !e.risposte.length) err(n, 'completa mal');
    } else if (e.tipo === 'abbina') {
      if (!e.coppie || e.coppie.some(p => p.length !== 2)) err(n, 'abbina mal');
      else for (const lado of [0, 1]) if (new Set(e.coppie.map(p => p[lado])).size !== e.coppie.length) err(n, 'abbina con repetidos');
    } else if (e.tipo === 'ordina') {
      if (!e.domanda || !e.parole || e.parole.length < 3) err(n, 'ordina mal');
    } else if (e.tipo === 'traduci') {
      if (!e.domanda || !e.risposte || !e.risposte.length) err(n, 'traduci mal');
    } else if (e.tipo === 'carta') {
      if (!e.fronte || !e.retro) err(n, 'carta mal');
    } else if (e.tipo === 'scrivi') {
      if (!e.domanda || !e.modello) err(n, 'scrivi mal');
    } else if (e.tipo === 'dialogo') {
      if (!e.domanda || !Array.isArray(e.battute) || !e.battute.some(b => b.tu) || e.battute.some(b => b.tu ? !b.modello : !(b.chi && b.it))) err(n, 'dialogo mal');
    } else err(n, 'tipo desconocido ' + e.tipo);
  });
  console.log(file.padEnd(30), c.impara.length + ' secciones,', c.esercizi.length + ' ejercicios', JSON.stringify(conta));
}
console.log(files.length + ' capitulos, ' + errori + ' errores');
