// Junta todo (estilos, motor y capítulos) en un solo HTML para mandar por mail o WhatsApp.
// Uso, desde esta carpeta:  node armar-archivo-unico.js
const fs = require('fs'), path = require('path');
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8');

const appjs = leer('app.js');
const archivos = [...appjs.matchAll(/file: '([\w-]+\.html)'/g)].map(m => m[1]);
const capitulos = archivos.map(f =>
  leer(f).match(/<script>([\s\S]*?)<\/script>/)[1].trim() + '\nwindow.LIBRO[window.CAPITOLO.id] = window.CAPITOLO;');

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Italiano A1 · A2</title>
<style>
${leer('app.css')}
</style>
</head>
<body>
<main></main>
<script>
window.LIBRO = {};
${capitulos.join('\n\n')}
delete window.CAPITOLO;
</script>
<script>
${appjs}
</script>
</body>
</html>
`;

const salida = path.join(__dirname, 'italiano.html');
fs.writeFileSync(salida, html);
console.log(archivos.length + ' capitulos -> ' + salida + ' (' + Math.round(html.length / 1024) + ' KB)');
