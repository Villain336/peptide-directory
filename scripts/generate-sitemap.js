const fs = require('fs').promises;
const path = require('path');

async function siteUrlFromConfig() {
  const cfgPath = path.join(process.cwd(), 'astro.config.mjs');
  try {
    const cfg = await fs.readFile(cfgPath, 'utf8');
    const m = cfg.match(/site:\s*['"](.*?)['"]/);
    if (m) return m[1];
  } catch (e) {
    // ignore
  }
  return 'https://your-site.netlify.app';
}

async function readBlogSlugs() {
  const blogDir = path.join(process.cwd(), 'src', 'content', 'blog');
  try {
    const files = await fs.readdir(blogDir);
    const slugs = [];
    for (const f of files) {
      if (!f.endsWith('.md')) continue;
      const content = await fs.readFile(path.join(blogDir, f), 'utf8');
      const m = content.match(/slug:\s*["'](.+?)["']/);
      if (m) slugs.push({ slug: m[1], file: f, date: (content.match(/date:\s*["'](.+?)["']/)||[])[1] || null });
      else slugs.push({ slug: f.replace(/\.md$/, ''), file: f, date: null });
    }
    return slugs;
  } catch (e) {
    return [];
  }
}

function buildSitemapXml(site, pages) {
  const urls = pages.map((p) => `  <url>\n    <loc>${site.replace(/\/$/, '')}${p.loc}</loc>\n    <lastmod>${p.lastmod || new Date().toISOString().slice(0,10)}</lastmod>\n    <changefreq>${p.changefreq || 'weekly'}</changefreq>\n    <priority>${p.priority || '0.5'}</priority>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

(async function main(){
  const site = process.env.SITE_URL || await siteUrlFromConfig();
  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'daily' },
    { loc: '/blog/', priority: '0.8' },
    { loc: '/directory/', priority: '0.8' },
    { loc: '/contact/', priority: '0.6' },
  ];

  const slugs = await readBlogSlugs();
  for (const s of slugs) {
    pages.push({ loc: `/blog/${s.slug}/`, priority: '0.7', lastmod: s.date });
  }

  const xml = buildSitemapXml(site, pages);

  // write to dist and public
  try {
    const outDist = path.join(process.cwd(), 'dist', 'sitemap.xml');
    await fs.mkdir(path.dirname(outDist), { recursive: true });
    await fs.writeFile(outDist, xml, 'utf8');
  } catch (e) {
    // ignore
  }

  try {
    const outPublic = path.join(process.cwd(), 'public', 'sitemap.xml');
    await fs.writeFile(outPublic, xml, 'utf8');
  } catch (e) {
    // ignore
  }

  console.log('sitemap.xml generated');
})();
