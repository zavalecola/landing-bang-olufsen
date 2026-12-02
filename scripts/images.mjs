import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'images-src';
const OUT_DIR = 'src/assets/images';

const RENAME = {
  img1: 'hero-main',
  img2: 'product-a5',
  img3: 'product-hx',
  img4: 'product-theatre',
  img5: 'speakers-1',
  img6: 'speakers-2',
  img7: 'earphones-1',
  img8: 'earphones-2',
  img9: 'smart-home-1',
  img10: 'smart-home-2',
  img11: 'feature-timeless',
};

const PROFILES = [
  { prefix: 'hero-', widths: [640, 1280, 2520], ratio: null },
  { prefix: 'feature-', widths: [640, 1280, 2520], ratio: null },
  { prefix: 'product-', widths: [324, 648, 1200], ratio: null },
  { prefix: '', widths: [498, 996, 1200], ratio: null },
];

const FORMATS = {
  avif: (img) => img.avif({ quality: 50 }),
  webp: (img) => img.webp({ quality: 75 }),
  jpg: (img) => img.flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }),
};

await mkdir(SRC_DIR, { recursive: true });

const files = (await readdir(SRC_DIR)).filter((f) => /\.(png|jpe?g|webp|tiff?)$/i.test(f));

if (files.length === 0) {
  console.error(`У папці ${SRC_DIR}/ немає зображень`);
  process.exit(1);
}

await mkdir(OUT_DIR, { recursive: true });

for (const file of files) {
  const base = path.parse(file).name;
  const name = RENAME[base] ?? base;
  const profile = PROFILES.find((p) => name.startsWith(p.prefix));
  const input = path.join(SRC_DIR, file);

  const { width: srcWidth } = await sharp(input).metadata();
  const maxWidth = Math.max(...profile.widths);

  if (srcWidth < maxWidth) {
    console.warn(`! ${file}: ширина ${srcWidth}px менша за ${maxWidth}px, версію буде збільшено`);
  }

  for (const width of profile.widths) {
    for (const [ext, encode] of Object.entries(FORMATS)) {
      const resize = profile.ratio
        ? { width, height: Math.round(width * profile.ratio), fit: 'cover' }
        : { width };
      const image = sharp(input).rotate().resize(resize);

      await encode(image).toFile(path.join(OUT_DIR, `${name}-${width}.${ext}`));
    }
  }

  console.log(`✓ ${file} -> ${name}`);
}
