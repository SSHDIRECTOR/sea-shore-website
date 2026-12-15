// Copies photos into a property folder, ready for the website.
//
//   pnpm add-photos <property-folder> <photo> [<photo> ...]
//   e.g. pnpm add-photos hall-green "C:\Photos\Kitchen.jpeg" "C:\Photos\Bedroom 1.jpeg"
//
// Each photo is turned the right way up, shrunk to at most 2000px, saved as
// photo-NN.jpg and stripped of ALL hidden data (GPS location, camera, date).
// It then prints the lines to paste into the property's details.md.
// Guide: docs/adding-properties.md
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [folder, ...photos] = process.argv.slice(2);
if (!folder || photos.length === 0) {
  console.error('Usage: pnpm add-photos <property-folder> <photo> [<photo> ...]');
  process.exit(1);
}
const dir = path.resolve('src/content/properties', folder);
if (!fs.existsSync(path.join(dir, 'details.md'))) {
  console.error(`No property folder at ${dir}. Copy src/content/properties/_template first.`);
  process.exit(1);
}

const taken = fs.readdirSync(dir).map((f) => /^photo-(\d+)\.jpg$/.exec(f)?.[1]).filter(Boolean).map(Number);
let next = taken.length ? Math.max(...taken) + 1 : 1;
const lines = [];
for (const src of photos) {
  const name = `photo-${String(next++).padStart(2, '0')}.jpg`;
  await sharp(src)
    .rotate() // apply the camera's orientation, then drop it
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(dir, name)); // sharp writes no metadata unless asked
  const meta = await sharp(path.join(dir, name)).metadata();
  if (meta.exif || meta.xmp || meta.iptc) throw new Error(`${name} still has hidden data; not safe to publish`);
  console.log(`added ${name}  <-  ${path.basename(src)}`);
  lines.push(`  - file: ./${name}\n    description: DESCRIBE WHAT THE PHOTO SHOWS\n    credit: Sea Shore Housing, own photo`);
}
console.log('\nPaste under "photos:" in details.md, then describe each photo:\n');
console.log(lines.join('\n'));
