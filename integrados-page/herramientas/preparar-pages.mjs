#!/usr/bin/env node
// preparar-pages.mjs: adapta el build a una subcarpeta, como GitHub Pages (/integradogs/).
//
// Uso (después de `ng build --base-href /integradogs/`):
//   node herramientas/preparar-pages.mjs dist/integrados-page/browser /integradogs/
//
// Por qué existe: el código pide los recursos de public/ con rutas absolutas (url(/img/...),
// href="/fonts/..."). En la raíz de un dominio (Cloudflare) funcionan; en una subcarpeta no,
// y Angular no deja usar rutas relativas en el CSS. El código fuente no se toca: este paso
// solo corre en la publicación de Pages.
//
// Qué hace:
//   1. En .html, .css y .js antepone la subcarpeta a url(/x/, href="/x/ y src="/x/, donde
//      x es cada carpeta de primer nivel del build (img, fonts...).
//   2. Agrega <meta name="robots" content="noindex"> a los HTML: es una vista previa para el
//      cliente, no el sitio definitivo.
//   3. Falla si no cambió nada o si queda alguna ruta absoluta sin ajustar.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const [carpeta, baseCruda] = process.argv.slice(2);
if (!carpeta || !baseCruda) {
  console.error('Uso: node herramientas/preparar-pages.mjs <carpeta-del-build> </subcarpeta/>');
  process.exit(1);
}
const base = `/${baseCruda.replace(/^\/+|\/+$/g, '')}/`;
if (base === '//') {
  console.error('La subcarpeta no puede ser la raíz: en la raíz el build no necesita este paso.');
  process.exit(1);
}

const recursos = readdirSync(carpeta).filter((n) => statSync(join(carpeta, n)).isDirectory());
if (recursos.length === 0) {
  console.error(`No hay carpetas de recursos en ${carpeta}. ¿Corriste ng build?`);
  process.exit(1);
}
const grupo = recursos.map((r) => r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const absoluta = new RegExp(`(url\\(\\s*['"]?|(?:href|src)=['"])/(${grupo})/`, 'g');
const META = '<meta name="robots" content="noindex">';

const archivos = readdirSync(carpeta, { recursive: true })
  .map((n) => join(carpeta, n))
  .filter((r) => ['.html', '.css', '.js'].includes(extname(r)) && statSync(r).isFile());

let cambios = 0;
for (const ruta of archivos) {
  const original = readFileSync(ruta, 'utf8');
  let texto = original.replace(absoluta, (_, antes, recurso) => {
    cambios++;
    return `${antes}${base}${recurso}/`;
  });
  if (extname(ruta) === '.html' && !texto.includes(META)) {
    texto = texto.replace(/<head>/i, `<head>${META}`);
  }
  if (texto !== original) writeFileSync(ruta, texto);
}

const pendientes = archivos.filter((r) => new RegExp(absoluta.source).test(readFileSync(r, 'utf8')));
if (cambios === 0 || pendientes.length > 0) {
  console.error(
    cambios === 0
      ? 'No encontré rutas absolutas que ajustar: revisa la carpeta del build.'
      : `Quedaron rutas sin ajustar en: ${pendientes.join(', ')}`,
  );
  process.exit(1);
}
console.log(`Listo: ${cambios} rutas ajustadas a ${base} en ${archivos.length} archivos (${recursos.join(', ')}).`);
