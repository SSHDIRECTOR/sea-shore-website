import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { policies } from '../src/data/policies';

// Every document listed on /policies/ must exist in public/documents/, and every
// PDF in that folder must be listed (so nothing is published by accident).
const dir = path.resolve('public/documents');

describe('policies and procedures', () => {
  it('has a file for every listed document', () => {
    for (const p of policies) expect(fs.existsSync(path.join(dir, p.file)), p.file).toBe(true);
  });

  it('shows the right file size', () => {
    for (const p of policies) expect(Math.round(fs.statSync(path.join(dir, p.file)).size / 1024), p.file).toBe(p.kb);
  });

  it('lists every PDF in public/documents', () => {
    const listed = new Set(policies.map((p) => p.file));
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.pdf'))) expect(listed.has(f), f).toBe(true);
  });

  it('uses safe, lower-case file names', () => {
    for (const p of policies) expect(p.file).toMatch(/^[a-z0-9-]+\.pdf$/);
  });

  it('keeps document properties free of personal names', () => {
    for (const p of policies) {
      const raw = fs.readFileSync(path.join(dir, p.file)).toString('latin1');
      const author = raw.match(/\/Author\s*\(([^)]*)\)/)?.[1] ?? '';
      expect(author === '' || /^Sea Shore/.test(author), `${p.file} author "${author}"`).toBe(true);
    }
  });
});
