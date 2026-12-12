import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function resolveSiteOrigin(): string {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    process.env.APP_URL ||
    '';
  return raw.replace(/\/+$/, '');
}

export default defineConfig(() => {
  const siteOrigin = resolveSiteOrigin();

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-social-meta-origin',
        transformIndexHtml: {
          order: 'pre',
          handler(html: string, ctx): string {
            if (!siteOrigin) {
              return html;
            }
            const relHtmlPath = path
              .relative(__dirname, ctx.filename)
              .replace(/\\/g, '/');
            const pageUrl =
              relHtmlPath === 'index.html'
                ? `${siteOrigin}/`
                : `${siteOrigin}/${relHtmlPath}`;

            let out = html
              .replaceAll('content="./og-share.jpg"', `content="${siteOrigin}/og-share.jpg"`)
              .replaceAll('content="../og-share.jpg"', `content="${siteOrigin}/og-share.jpg"`)
              .replaceAll('"./og-share.jpg"', `"${siteOrigin}/og-share.jpg"`)
              .replaceAll('href="./apple-touch-icon.png"', `href="${siteOrigin}/apple-touch-icon.png"`)
              .replaceAll('href="../apple-touch-icon.png"', `href="${siteOrigin}/apple-touch-icon.png"`)
              .replaceAll('"./apple-touch-icon.png"', `"${siteOrigin}/apple-touch-icon.png"`)
              .replaceAll('href="./favicon.png"', `href="${siteOrigin}/favicon.png"`)
              .replaceAll('href="../favicon.png"', `href="${siteOrigin}/favicon.png"`)
              .replace(
                /<meta property="og:type" content="(website|article)" \/>/,
                `<link rel="canonical" href="${pageUrl}" />\n    <meta property="og:url" content="${pageUrl}" />\n    <meta property="og:type" content="$1" />`,
              )
              .replace(
                '"name": "PrinceVicky Tech",',
                `"name": "PrinceVicky Tech",\n        "url": "${siteOrigin}/",`,
              )
              .replaceAll('"./#organization"', `"${siteOrigin}/#organization"`)
              .replaceAll('"./#website"', `"${siteOrigin}/#website"`);

            if (siteOrigin.startsWith('https://')) {
              out = out.replace(
                `<meta property="og:image" content="${siteOrigin}/og-share.jpg" />`,
                `<meta property="og:image" content="${siteOrigin}/og-share.jpg" />\n    <meta property="og:image:secure_url" content="${siteOrigin}/og-share.jpg" />`,
              );
            }

            return out;
          },
        },
      },
      // Copies src/assets into dist/ and stamps resolved origin into robots.txt / sitemap.xml
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          if (siteOrigin && fs.existsSync(distDir)) {
            const robotsPath = path.join(distDir, 'robots.txt');
            if (fs.existsSync(robotsPath)) {
              const robotsTxt = fs
                .readFileSync(robotsPath, 'utf8')
                .replace('Sitemap: /sitemap.xml', `Sitemap: ${siteOrigin}/sitemap.xml`);
              fs.writeFileSync(robotsPath, robotsTxt, 'utf8');
            }

            const sitemapPath = path.join(distDir, 'sitemap.xml');
            if (fs.existsSync(sitemapPath)) {
              const sitemapXml = fs
                .readFileSync(sitemapPath, 'utf8')
                .replaceAll('<loc>/', `<loc>${siteOrigin}/`);
              fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          services: path.resolve(__dirname, 'services.html'),
          privacy: path.resolve(__dirname, 'privacy.html'),
          journalSpeed: path.resolve(__dirname, 'journal/speed-wins-clients.html'),
          journalPortals: path.resolve(__dirname, 'journal/navigable-portals.html'),
          journalWorkflow: path.resolve(
            __dirname,
            'journal/wireframe-to-production.html',
          ),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
