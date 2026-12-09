import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render, PRERENDER_ROUTES, getRouteMeta, renderHeadTags, buildSitemapXml } = await import(serverEntryUrl);

const HEAD_RE = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
if (!HEAD_RE.test(template)) {
  throw new Error('Missing <!-- SEO_HEAD_START --> ... <!-- SEO_HEAD_END --> markers in dist/index.html');
}

function buildHtmlForRoute(routePath, { appHtml = '', robotsOverride } = {}) {
  const meta = getRouteMeta(routePath, robotsOverride ? { robots: robotsOverride } : {});
  const headTags = renderHeadTags(meta);
  let html = template.replace(HEAD_RE, headTags);
  const rootReplacement = appHtml
    ? `<div id="root" data-route="${routePath}">${appHtml}</div>`
    : `<div id="root"></div>`;
  html = html.replace('<div id="root"></div>', rootReplacement);
  return html;
}

for (const route of PRERENDER_ROUTES) {
  const appHtml = render(route);
  const html = buildHtmlForRoute(route, { appHtml });
  const outPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\/|\/$/g, ''), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Prerendered ${route} -> ${path.relative(rootDir, outPath)}`);
}

// Clean 404.html for static hosts so unknown paths are not indexed as soft 404s.
const notFoundHtml = buildHtmlForRoute('/', { appHtml: '', robotsOverride: 'noindex, nofollow' });
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
console.log('Generated dist/404.html');

// Regenerate sitemap.xml in both public/ and dist/ from the route & page image catalog.
const sitemapXml = buildSitemapXml();
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
console.log('Generated public/sitemap.xml and dist/sitemap.xml');

// Remove temporary SSR bundle directory.
fs.rmSync(ssrDir, { recursive: true, force: true });
