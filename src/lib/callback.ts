// Shared callback-request validation. Runs on the server; never log input values.
// Field set from the implementation plan's data flow. Request types await D-23.

export const SAFE_TIMES = ['morning', 'afternoon', 'evening', 'any'] as const;
export const REQUEST_TYPES = ['housing', 'professional'] as const;
export const CONTACT_METHODS = ['phone', 'email'] as const;

export type CallbackRequest = {
  preferredName: string;
  contactMethod: (typeof CONTACT_METHODS)[number];
  contactValue: string;
  safeTime: (typeof SAFE_TIMES)[number];
  leaveMessage: boolean;
  requestType: (typeof REQUEST_TYPES)[number];
  submissionKey: string;
};

export type FieldName = keyof CallbackRequest;

/** Error messages say what to do, per GOV.UK error-message guidance. */
export type ValidationResult =
  | { ok: true; value: CallbackRequest }
  | { ok: false; errors: Partial<Record<FieldName, string>> };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Control characters and angle brackets are never needed in a name.
const UNSAFE_NAME = /[\u0000-\u001f\u007f<>]/;

function str(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === 'string' ? v.trim() : '';
}

function oneOf<T extends readonly string[]>(list: T, v: string): v is T[number] {
  return (list as readonly string[]).includes(v);
}

export function validateCallback(form: FormData): ValidationResult {
  const errors: Partial<Record<FieldName, string>> = {};

  const preferredName = str(form, 'preferredName');
  if (!preferredName) errors.preferredName = 'Enter the name you would like us to use';
  else if (preferredName.length > 60) errors.preferredName = 'Name must be 60 characters or fewer';
  else if (UNSAFE_NAME.test(preferredName)) errors.preferredName = 'Name must only include letters, spaces and punctuation';

  const contactMethod = str(form, 'contactMethod');
  let contactValue = str(form, 'contactValue');
  if (!oneOf(CONTACT_METHODS, contactMethod)) {
    errors.contactMethod = 'Select how we should contact you';
  } else if (contactMethod === 'phone') {
    const digits = contactValue.replace(/[\s()-]/g, '');
    if (!digits) errors.contactValue = 'Enter a phone number';
    else if (!/^\+?\d{10,15}$/.test(digits)) errors.contactValue = 'Enter a phone number, like 07700 900 982';
    else contactValue = digits;
  } else {
    if (!contactValue) errors.contactValue = 'Enter an email address';
    else if (contactValue.length > 254 || !EMAIL.test(contactValue))
      errors.contactValue = 'Enter an email address in the correct format, like name@example.com';
  }

  const safeTime = str(form, 'safeTime');
  if (!oneOf(SAFE_TIMES, safeTime)) errors.safeTime = 'Select a safe time for us to contact you';

  const leave = str(form, 'leaveMessage');
  if (leave !== 'yes' && leave !== 'no') errors.leaveMessage = 'Select yes if we can leave a message';

  const requestType = str(form, 'requestType');
  if (!oneOf(REQUEST_TYPES, requestType)) errors.requestType = 'Select what you need help with';

  const submissionKey = str(form, 'submissionKey');
  if (!UUID.test(submissionKey)) errors.submissionKey = 'Something went wrong. Reload the page and try again';

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      preferredName,
      contactMethod: contactMethod as CallbackRequest['contactMethod'],
      contactValue,
      safeTime: safeTime as CallbackRequest['safeTime'],
      leaveMessage: leave === 'yes',
      requestType: requestType as CallbackRequest['requestType'],
      submissionKey,
    },
  };
}

export const MAX_FORM_BYTES = 4096;

/**
 * Reads a urlencoded form body with a hard byte cap, independent of
 * Content-Length (which a chunked request can omit). Returns null if too large
 * or not urlencoded.
 */
export async function readFormCapped(request: Request, max = MAX_FORM_BYTES): Promise<FormData | 'too_large' | 'bad_type'> {
  const type = request.headers.get('content-type') ?? '';
  if (!type.startsWith('application/x-www-form-urlencoded')) return 'bad_type';
  if (!request.body) return new FormData();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await reader.cancel();
      return 'too_large';
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) { bytes.set(c, offset); offset += c.byteLength; }
  const params = new URLSearchParams(new TextDecoder().decode(bytes));
  const form = new FormData();
  for (const [k, v] of params) form.append(k, v);
  return form;
}

/** Opaque reference: grants no access to the record. Unambiguous alphabet. */
export function newReference(rand: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  const alphabet = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
  const bytes = rand(8);
  let out = '';
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return `SSH-${out.slice(0, 4)}-${out.slice(4)}`;
}
