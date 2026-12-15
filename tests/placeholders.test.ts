import { describe, expect, it } from 'vitest';
import { site } from '../src/data/site';

// Lists contact facts still awaiting verification. With RELEASE=1 (release
// pipeline) any remaining placeholder fails the run, so none can ship.
const pending = Object.entries(site).filter(([, f]) => f.placeholder).map(([k]) => k);

describe('site facts', () => {
  it('reports placeholders still to confirm', () => {
    if (pending.length) console.info(`Placeholders to confirm: ${pending.join(', ')}`);
    if (process.env.RELEASE === '1') expect(pending).toEqual([]);
  });

  it('gives every verified fact a value', () => {
    for (const f of Object.values(site)) expect(f.value.trim()).not.toBe('');
  });
});
