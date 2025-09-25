import { writeFileSync } from 'fs';
import { join } from 'path';

const SITE_URL = process.env.SITE_URL || 'https://royal-coons-geneva.vercel.app';

const routes = [
  '/',
  '/elevage',
  '/reproducteurs',
  '/chatons',
  '/adoption',
  '/temoignages',
  '/contact',
  '/mentions-legales'
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

const outputPath = join(process.cwd(), 'dist', 'sitemap.xml');

try {
  writeFileSync(outputPath, sitemap);
  console.log('✅ Sitemap generated successfully at:', outputPath);
} catch (error) {
  console.error('❌ Error generating sitemap:', error);
  process.exit(1);
}