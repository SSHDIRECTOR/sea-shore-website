// Which properties the site shows. Live builds show only published ones;
// `pnpm dev` also shows drafts (with a Draft label) so they can be checked first.
import { getCollection, type CollectionEntry } from 'astro:content';
import { assertNoAddress } from './property-rules';

export type Property = CollectionEntry<'properties'>;

// PUBLIC_SHOW_DRAFTS=true builds a private preview that includes drafts. Never set it on the live build.
const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

export async function getProperties(): Promise<Property[]> {
  const all = await getCollection('properties', (p) => p.data.published || showDrafts);
  for (const p of all) assertNoAddress(`src/content/properties/${p.id}`, { 'folder name': p.id.replace(/-/g, ' '), description: p.body });
  return all.sort((a, b) => Number(b.data.published) - Number(a.data.published) || a.data.name.localeCompare(b.data.name));
}
