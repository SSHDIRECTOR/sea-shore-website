// Rules every property folder must follow (docs/adding-properties.md).
// Used by the content schema (src/content.config.ts), the property pages and
// tests/properties.test.ts, so a mistake stops the build before it can go live.

// A full UK postcode, such as "B8 3PF".
const POSTCODE = /\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/i;
// A house number followed by a capitalised street name, such as "99 Example Road".
// Case-sensitive so ordinary sentences ("4 rooms close to buses") pass.
const STREET =
  /\b\d+[a-zA-Z]?,?\s+(?:[A-Z][a-zA-Z'-]*\s+){1,3}(?:Road|Rd|Street|St|Avenue|Ave|Crescent|Lane|Close|Drive|Way|Grove|Place|Terrace|Court|Gardens|Walk|Hill|Row|Square|Mews|Parade|Park)\b/;

/** Returns a reason if the text looks like it contains a street address. */
export function addressProblem(text: string | undefined): string | undefined {
  if (!text) return undefined;
  if (POSTCODE.test(text)) return 'contains a postcode';
  if (STREET.test(text)) return 'contains a house number and street name';
  return undefined;
}

/** Throws with a plain-English message if any of the texts look like an address. */
export function assertNoAddress(where: string, texts: Record<string, string | undefined>) {
  for (const [field, text] of Object.entries(texts)) {
    const problem = addressProblem(text);
    if (problem) {
      throw new Error(
        `${where}: "${field}" ${problem}. The site never publishes property addresses; use the area name only.`,
      );
    }
    if (priceProblem(text)) {
      throw new Error(`${where}: "${field}" mentions a price. Prices are not shown on the site; people are asked to get in touch.`);
    }
  }
}

// Prices are not advertised (owner's decision, 9 Dec 2026): visitors are asked to call or get in touch.
const PRICE = /£\s?\d|\d\s?(?:pounds|gbp)\b|\bper\s+(?:week|month|night)\b|\bpcm\b|\bp\/?w\b/i;

/** Returns a reason if the text looks like it advertises a price. */
export function priceProblem(text: string | undefined): string | undefined {
  return text && PRICE.test(text) ? 'mentions a price' : undefined;
}
