import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = 'src/assets/icons';
const OUT_FILE = 'src/includes/sprite.svg';

const files = (await readdir(SRC_DIR)).filter((f) => f.endsWith('.svg')).sort();

const toCurrentColor = (markup) =>
  markup.replace(/\b(fill|stroke)="(?!none|currentColor|url)[^"]*"/g, '$1="currentColor"');

const symbols = [];

for (const file of files) {
  const id = path.parse(file).name;
  const source = (await readFile(path.join(SRC_DIR, file), 'utf8')).trim();
  const root = source.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/i);

  if (!root) {
    console.warn(`! ${file}: не схоже на SVG, пропущено`);
    continue;
  }

  const [, attrs, inner] = root;
  const viewBox =
    attrs.match(/viewBox="([^"]+)"/i)?.[1] ??
    `0 0 ${attrs.match(/width="([\d.]+)/i)?.[1] ?? 32} ${attrs.match(/height="([\d.]+)/i)?.[1] ?? 32}`;

  symbols.push(`<symbol id="${id}" viewBox="${viewBox}">${toCurrentColor(inner.trim())}</symbol>`);
  console.log(`✓ ${id} (${viewBox})`);
}

const sprite = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">\n${symbols.join('\n')}\n</svg>\n`;

await writeFile(OUT_FILE, sprite);
console.log(`\n${OUT_FILE}: ${symbols.length} символів`);
