// Crea public/lista.json leyendo las carpetas de public/sonidos. No hace falta tocarlo.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const base = path.join(__dirname, 'public', 'sonidos'), lista = {};
for (const carpeta of fs.readdirSync(base)) {
  const dir = path.join(base, carpeta);
  if (!fs.statSync(dir).isDirectory()) continue;
  const vistos = new Set();
  lista[carpeta] = fs.readdirSync(dir).sort()
    .filter(f => /\.(mp3|m4a|wav|ogg)$/i.test(f))
    .filter(f => { // descarta archivos repetidos
      const h = crypto.createHash('md5').update(fs.readFileSync(path.join(dir, f))).digest('hex');
      return !vistos.has(h) && vistos.add(h);
    });
  console.log(carpeta + ': ' + lista[carpeta].length + ' sonidos');
}
fs.writeFileSync(path.join(__dirname, 'public', 'lista.json'), JSON.stringify(lista));
