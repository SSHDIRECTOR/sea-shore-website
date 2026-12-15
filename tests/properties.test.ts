import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { addressProblem, priceProblem } from '../src/lib/property-rules';

// Checks every property folder (docs/adding-properties.md). The content schema
// checks the details themselves when the site builds.
const root = path.resolve('src/content/properties');
const folders = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

describe('address rule', () => {
  it('spots postcodes and street addresses', () => {
    expect(addressProblem('Near B8 3PF')).toBeDefined();
    expect(addressProblem('b313ab')).toBeDefined();
    expect(addressProblem('99 Example Road')).toBeDefined();
    expect(addressProblem('12a, Long Park Lane')).toBeDefined();
  });
  it('lets ordinary descriptions through', () => {
    expect(addressProblem('Hall Green, Birmingham')).toBeUndefined();
    expect(addressProblem('A shared house with 4 rooms close to buses')).toBeUndefined();
    expect(addressProblem('2 bathrooms and a garden')).toBeUndefined();
  });
});

describe('no-prices rule', () => {
  it('spots prices', () => {
    for (const s of ['Rent £185', '185 per week', '£92.50 a week', '£650 pcm']) expect(priceProblem(s)).toBeDefined();
  });
  it('lets ordinary descriptions through', () => {
    for (const s of ['Hall Green, Birmingham', 'A shared house with 6 bedrooms', 'Washing machine']) expect(priceProblem(s)).toBeUndefined();
  });
});

describe.each(folders)('property folder %s', (folder) => {
  const dir = path.join(root, folder);
  const files = fs.readdirSync(dir);

  it('has a details.md and a lowercase, address-free folder name', () => {
    expect(files).toContain('details.md');
    expect(folder).toMatch(/^_?[a-z0-9-]+$/);
    expect(folder).not.toMatch(/\d/);
  });

  it('never mentions an address or a price in details.md', () => {
    const text = fs.readFileSync(path.join(dir, 'details.md'), 'utf8');
    expect(addressProblem(text)).toBeUndefined();
    expect(priceProblem(text)).toBeUndefined();
    expect(text).not.toMatch(/^s*#?s*(rent|service_charge|price)/im);
  });

  it('uses every photo in the folder and lists none that are missing', () => {
    const text = fs.readFileSync(path.join(dir, 'details.md'), 'utf8');
    const listed = [...text.matchAll(/file:\s*\.\/(\S+)/g)].map((m) => m[1]);
    const images = files.filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
    expect([...listed].sort()).toEqual([...images].sort());
  });

  it('has photos with no hidden data (GPS location, camera, date)', async () => {
    for (const f of files.filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))) {
      const meta = await sharp(path.join(dir, f)).metadata();
      expect({ file: f, exif: !!meta.exif, xmp: !!meta.xmp, iptc: !!meta.iptc }).toEqual({ file: f, exif: false, xmp: false, iptc: false });
    }
  });
});
