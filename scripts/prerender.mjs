import { readFile, writeFile } from 'node:fs/promises';
import { head, body, canonical } from '../.prerender/prerender.js';

const template = await readFile('dist/index.html', 'utf8');
const root = '<div id="root"></div>';
if (!template.includes(root) || !template.includes('<title>')) throw Error('Missing HTML template slots');

// Static hosting can serve the page directly without passing through Apache.
const policy = [
  "default-src 'self'", "base-uri 'none'", "object-src 'none'", "form-action 'none'",
  "script-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com", "img-src 'self' data:",
].join('; ');
const html = template
  .replace(/<title>.*?<\/title>/, () =>
    `<meta http-equiv="Content-Security-Policy" content="${policy}">\n    ${head}`)
  .replace(root, () => `<div id="root">${body}</div>`);
await writeFile('dist/index.html', html);
await writeFile('dist/robots.txt', `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${canonical}sitemap.xml
`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${canonical}</loc></url>
</urlset>
`);
