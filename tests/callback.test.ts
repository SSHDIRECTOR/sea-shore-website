import { describe, expect, it } from 'vitest';
import { newReference, validateCallback } from '../src/lib/callback';

// Fictional values only (07700 900xxx is Ofcom's drama range).
function form(fields: Record<string, string>): FormData {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
}

const valid = {
  preferredName: 'Sam Example',
  contactMethod: 'phone',
  contactValue: '07700 900 982',
  safeTime: 'morning',
  leaveMessage: 'no',
  requestType: 'housing',
  submissionKey: '3f2b8c1e-6a4d-4e2f-9b7a-1c2d3e4f5a6b',
};

describe('validateCallback', () => {
  it('accepts a complete fictional request and normalises the phone number', () => {
    const r = validateCallback(form(valid));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.contactValue).toBe('07700900982');
      expect(r.value.leaveMessage).toBe(false);
    }
  });

  it('accepts email contact', () => {
    const r = validateCallback(form({ ...valid, contactMethod: 'email', contactValue: 'sam@example.com' }));
    expect(r.ok).toBe(true);
  });

  it('names every missing field with an instruction', () => {
    const r = validateCallback(new FormData());
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(
        ['contactMethod', 'leaveMessage', 'preferredName', 'requestType', 'safeTime', 'submissionKey'].sort(),
      );
      expect(r.errors.preferredName).toMatch(/^Enter /);
    }
  });

  it.each([
    ['contactValue', { contactValue: '12' }],
    ['contactValue', { contactMethod: 'email', contactValue: 'not-an-email' }],
    ['preferredName', { preferredName: '<script>' }],
    ['preferredName', { preferredName: 'x'.repeat(61) }],
    ['requestType', { requestType: 'admin' }],
    ['submissionKey', { submissionKey: 'abc' }],
    ['safeTime', { safeTime: 'midnight' }],
  ])('rejects bad %s', (field, override) => {
    const r = validateCallback(form({ ...valid, ...override }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toContain(field);
  });
});

describe('newReference', () => {
  it('has the opaque SSH-XXXX-XXXX shape without ambiguous characters', () => {
    for (let i = 0; i < 50; i++) expect(newReference()).toMatch(/^SSH-[A-HJKMNP-TV-Z2-9]{4}-[A-HJKMNP-TV-Z2-9]{4}$/);
  });
});
