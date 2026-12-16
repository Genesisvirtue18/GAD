/* Post-build: writes the published HTML for every route into dist/, wired
   to the hashed Vite assets, plus a 404 page. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { routePages } from './routes.js';
import { buildHead } from './head-template.js';
import { SITE_URL } from '../site-config.js';

const builtHome = await readFile(resolve('dist/index.html'), 'utf8');
/* Every module script Vite emitted, in order — with code splitting the
   entry chunk is the last of several, not the first. */
const js = [...builtHome.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+\.js)"/gi)].map(m => m[1]);
const css = builtHome.match(/<link[^>]+href="([^"]*\/assets\/[^\"]+\.css)"/i)?.[1];
if (!js.length || !css) throw new Error('Could not find the built application JS and CSS assets in dist/index.html.');
console.log(`publish-routes: wiring ${js.length} module chunk(s): ${js.map(f => f.split('/').pop()).join(', ')}`);
const assets = { js, css };

for (const route of routePages) {
  const output = resolve('dist', route.path, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, buildHead({
    title: route.title,
    description: route.description,
    path: route.path,
    schema: route.schema,
    assets
  }), 'utf8');
}

/* Vercel serves dist/404.html for unmatched paths with a real 404 status. */
const notFound = buildHead({
  title: 'Page not found | GAD Advanced Clinics',
  description: 'This page could not be found. Browse treatments, doctors and clinic locations at GAD Advanced Clinics, Janakpuri and Rajouri Garden.',
  path: '404',
  schema: null,
  assets
}).replace('<meta name="viewport"', '<meta name="robots" content="noindex,follow"><meta name="viewport"');
await writeFile(resolve('dist/404.html'), notFound, 'utf8');

console.log(`publish-routes: ${routePages.length} routes + 404, base ${SITE_URL}`);
