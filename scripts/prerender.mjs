import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const SITE_URL = 'https://beeconsolns.vercel.app';
const TODAY = new Date().toISOString().slice(0, 10);

// Keep route metadata synced with src/config/seo.ts
const ROUTES = [
  {
    path: '/',
    title: 'Beecon Solutions | Innovation. Technology. Solutions.',
    description:
      'Beecon Solutions is an emerging tech startup in Kerala, India building Quink print automation, software products, AI, automation, and UI/UX solutions.',
    robots: 'index, follow',
    priority: '1.0',
    changefreq: 'weekly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'index.html'),
  },
  {
    path: '/about',
    title: 'About Us | Beecon Solutions',
    description:
      'Learn about Beecon Solutions, an emerging unincorporated technology venture in Kerala, India turning ideas into practical, impactful digital products.',
    robots: 'index, follow',
    priority: '0.8',
    changefreq: 'monthly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'about', 'index.html'),
  },
  {
    path: '/services',
    title: 'Services & Expertise | Beecon Solutions',
    description:
      'Software development, product engineering, workflow automation, AI solutions, UI/UX design, and technology innovation from Kerala, India.',
    robots: 'index, follow',
    priority: '0.9',
    changefreq: 'monthly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'services', 'index.html'),
  },
  {
    path: '/products/quink',
    title: 'Quink Print Automation Platform | Beecon Solutions',
    description:
      'Quink simplifies printing with online document upload, print configuration, digital payments, automated job queues, multi-printer routing, and live tracking.',
    robots: 'index, follow',
    ogImage: `${SITE_URL}/og-quink.png`,
    ogImageAlt: 'Quink Print Automation Platform by Beecon Solutions',
    priority: '0.9',
    changefreq: 'weekly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'products', 'quink', 'index.html'),
  },
  {
    path: '/team',
    title: 'Founding Team | Beecon Solutions',
    description:
      'Meet the five founders behind Beecon Solutions: CEO Sanoj Koshy and co-founders Jagan J. P., Vaishnav S., Allan Varghese Skriah, and Madhav S. Pillai.',
    robots: 'index, follow',
    priority: '0.7',
    changefreq: 'monthly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'team', 'index.html'),
  },
  {
    path: '/contact',
    title: 'Contact Us | Beecon Solutions',
    description:
      'Reach Beecon Solutions in Kerala, India for product engineering, Quink inquiries, collaborations, or technology partnerships at beeconsoln@gmail.com.',
    robots: 'index, follow',
    priority: '0.8',
    changefreq: 'monthly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'contact', 'index.html'),
  },
  {
    path: '/blog',
    title: 'Insights & Blog | Beecon Solutions',
    description:
      'Practical notes on print automation, software engineering, workflow automation, AI for small teams, and building a tech startup in Kerala, India.',
    robots: 'index, follow',
    priority: '0.7',
    changefreq: 'weekly',
    includeInSitemap: true,
    outFile: path.join(distDir, 'blog', 'index.html'),
  },
  {
    path: '/404',
    title: 'Page Not Found | Beecon Solutions',
    description:
      'The page you requested could not be found on Beecon Solutions. Explore our products, services, team, or get in touch.',
    robots: 'noindex, nofollow',
    includeInSitemap: false,
    outFile: path.join(distDir, '404.html'),
  },
];

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadBlock(route, jsonLdScript) {
  const canonical = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const t = escapeAttr(route.title);
  const d = escapeAttr(route.description);
  const img = escapeAttr(route.ogImage ?? `${SITE_URL}/og-default.png`);
  const imgAlt = escapeAttr(
    route.ogImageAlt ?? 'Beecon Solutions — Innovation. Technology. Solutions. Kerala, India.'
  );
  const canonicalTag =
    route.path === '/404' ? '' : `\n    <link rel="canonical" href="${canonical}" />`;
  const jsonLdTag = jsonLdScript ? `\n    ${jsonLdScript}` : '';

  return [
    `<title>${t}</title>`,
    `    <meta name="description" content="${d}" />`,
    `    <meta name="robots" content="${route.robots}" />${canonicalTag}`,
    `    <meta property="og:title" content="${t}" />`,
    `    <meta property="og:description" content="${d}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:url" content="${canonical}" />`,
    `    <meta property="og:image" content="${img}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${imgAlt}" />`,
    `    <meta property="og:site_name" content="Beecon Solutions" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${t}" />`,
    `    <meta name="twitter:description" content="${d}" />`,
    `    <meta name="twitter:image" content="${img}" />`,
    `    <meta name="twitter:image:alt" content="${imgAlt}" />${jsonLdTag}`,
  ].join('\n');
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const entryPath = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render, getPageJsonLd, serializeJsonLd } = await import(entryPath);

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const jsonLd = getPageJsonLd(route.path);
    const jsonLdScript = jsonLd
      ? `<script id="beecon-jsonld" type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`
      : '';
    const headHtml = buildHeadBlock(route, jsonLdScript);

    const html = template
      .replace(
        /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
        () => `<!--SEO_HEAD_START-->\n    ${headHtml}\n    <!--SEO_HEAD_END-->`
      )
      .replace('<!--APP_HTML-->', () => appHtml);

    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, html, 'utf8');
    console.log(`Prerendered: ${route.path} -> ${path.relative(rootDir, route.outFile)}`);
  }

  // Generate sitemap.xml strictly from indexable canonical URLs
  const sitemapUrls = ROUTES.filter((r) => r.includeInSitemap)
    .map((r) => {
      const loc = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${TODAY}</lastmod>`,
        `    <changefreq>${r.changefreq}</changefreq>`,
        `    <priority>${r.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  // Generate robots.txt pointing to canonical sitemap
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /admin/',
    'Disallow: /staging/',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  // Remove temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log('Generated dist/sitemap.xml & dist/robots.txt and cleaned dist-ssr/.');
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
