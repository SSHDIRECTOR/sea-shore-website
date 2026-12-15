import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { indexablePaths, noindexPaths } from '../src/data/search';

const pagesDir = new URL('../src/pages/', import.meta.url);
const read = (f: string) => readFileSync(new URL(f, pagesDir), 'utf8');

describe('search settings', () => {
  it('lists each indexable path once, with a trailing slash', () => {
    expect(new Set(indexablePaths).size).toBe(indexablePaths.length);
    for (const p of indexablePaths) expect(p).toMatch(/^\/([a-z-]+\/)?$/);
  });

  it('never lists a noindex page in the sitemap', () => {
    for (const p of noindexPaths) expect(indexablePaths).not.toContain(p);
  });

  it('agrees with the pages that set noindex', () => {
    const flagged = readdirSync(pagesDir)
      .filter((f) => f.endsWith('.astro') && /<Base[^>]*\bnoindex\b/.test(read(f)))
      .map((f) => `/${f.replace(/\.astro$/, '').replace(/^index$/, '')}/`.replace('//', '/'));
    expect(flagged.sort()).toEqual([...noindexPaths].sort());
  });

  // A path can be a single file (contact.astro), a folder (accommodation/index.astro)
  // or a slug in [slug].astro. Home pages under /accommodation/ come from content, not this list.
  it('has a page file for every indexable path', () => {
    const slugPage = read('[slug].astro');
    for (const p of indexablePaths) {
      const name = p === '/' ? 'index' : p.slice(1, -1);
      const files = readdirSync(pagesDir, { recursive: true }).map((f) => String(f).replace(/\\/g, '/'));
      const exists = files.includes(`${name}.astro`) || files.includes(`${name}/index.astro`) || slugPage.includes(`slug: '${name}'`);
      expect(exists, p).toBe(true);
    }
  });
});
