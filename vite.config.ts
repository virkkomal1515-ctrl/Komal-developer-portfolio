import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Crawl and share metadata that needs the site's public URL.
 * Set VITE_SITE_URL (e.g. https://komal.dev) in the host's build settings or in .env.production.
 * With it, the build adds a canonical link, absolute og:url / og:image (needed for LinkedIn, WhatsApp
 * and Slack link previews), sitemap.xml, and a robots.txt that points to the sitemap.
 */
const siteMeta = (rawUrl: string | undefined): Plugin => {
  const site = rawUrl?.trim().replace(/\/+$/, '') || '';
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      if (!site) return html;
      return html
        .replace('<meta property="og:image" content="/og-image.png" />', `<meta property="og:image" content="${site}/og-image.png" />`)
        .replace(
          '</head>',
          `  <link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />\n    <meta name="twitter:image" content="${site}/og-image.png" />\n  </head>`,
        );
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(site ? ['', `Sitemap: ${site}/sitemap.xml`] : [])].join('\n') + '\n';
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (!site) {
        this.warn('VITE_SITE_URL is not set: building without canonical URL, sitemap.xml or absolute og:image.');
        return;
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = [`${site}/`, `${site}/Komalpreet-Kaur-Resume.pdf`];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n')}\n</urlset>\n`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
};

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), siteMeta(env.VITE_SITE_URL)],
  };
});
