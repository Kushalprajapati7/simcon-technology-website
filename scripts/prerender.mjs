import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');
const PUBLIC_DIR = path.join(ROOT, 'public');

function getPriorityAndFreq(route) {
  if (route === '/') return { priority: '1.0', changefreq: 'weekly' };
  if (route === '/services' || route === '/projects') return { priority: '0.9', changefreq: 'weekly' };
  if (route.startsWith('/services/')) return { priority: '0.9', changefreq: 'monthly' };
  if (route.startsWith('/projects/')) return { priority: '0.8', changefreq: 'monthly' };
  if (['/about', '/accreditations', '/approvals', '/contact', '/reach'].includes(route)) {
    return { priority: '0.8', changefreq: 'monthly' };
  }
  if (['/privacy-policy', '/terms', '/cookie-policy'].includes(route)) {
    return { priority: '0.3', changefreq: 'yearly' };
  }
  return { priority: '0.7', changefreq: 'monthly' };
}

function buildSitemapXml(siteUrl, routes) {
  const today = new Date().toISOString().slice(0, 10);
  const entries = routes.map((route) => {
    const loc = `${siteUrl}${route}`;
    const { priority, changefreq } = getPriorityAndFreq(route);
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  const seoStartMarker = '<!--seo-head-start-->';
  const seoEndMarker = '<!--seo-head-end-->';
  const startIdx = template.indexOf(seoStartMarker);
  const endIdx = template.indexOf(seoEndMarker);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error('Missing <!--seo-head-start--> / <!--seo-head-end--> markers in dist/index.html');
  }
  if (!template.includes('<!--app-html-->')) {
    throw new Error('Missing <!--app-html--> marker in dist/index.html');
  }

  const serverModule = await import(pathToFileURL(SSR_ENTRY).href);
  const { render, CANONICAL_ROUTES, ALIAS_ROUTES, SITE_URL } = serverModule;

  // 1. Generate sitemap.xml strictly from canonical routes
  const sitemapXml = buildSitemapXml(SITE_URL, CANONICAL_ROUTES);
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // 2. Pre-render every canonical and alias route
  const allRoutes = [...CANONICAL_ROUTES, ...ALIAS_ROUTES];
  const beforeSeo = template.slice(0, startIdx);
  const afterSeo = template.slice(endIdx + seoEndMarker.length);

  for (const route of allRoutes) {
    const { html, headTags } = render(route);
    let pageHtml = `${beforeSeo}${headTags}${afterSeo}`;
    pageHtml = pageHtml.replace('<!--app-html-->', () => html);

    const outFile =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, pageHtml, 'utf-8');
  }

  // 3. Clean up temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true });

  console.log(`Pre-rendered ${allRoutes.length} routes (${CANONICAL_ROUTES.length} canonical + ${ALIAS_ROUTES.length} aliases).`);
  console.log(`Generated sitemap.xml with ${CANONICAL_ROUTES.length} canonical URLs.`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
