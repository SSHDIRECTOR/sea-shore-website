import type { APIRoute } from 'astro';
import { isPreview } from '../data/search';

export const prerender = true;

// Production allows crawling and names the sitemap; preview and staging builds block everything.
export const GET: APIRoute = ({ site }) => {
  const body = isPreview(import.meta.env)
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
