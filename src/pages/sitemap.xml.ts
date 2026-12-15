import type { APIRoute } from 'astro';
import { indexablePaths, isPreview } from '../data/search';
import { getProperties } from '../lib/properties';

export const prerender = true;

// Fixed pages from src/data/search.ts, plus one page per published home
// (/accommodation/<folder>/). Drafts are never listed, even in a draft preview.
// Preview builds publish an empty sitemap so staging never advertises pages.
export const GET: APIRoute = async ({ site }) => {
  const homes = (await getProperties()).filter((p) => p.data.published).map((p) => `/accommodation/${p.id}/`);
  const paths = isPreview(import.meta.env) ? [] : [...indexablePaths, ...homes];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
