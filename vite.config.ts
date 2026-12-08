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
          handler(html: string): string {
            if (!siteOrigin) {
              return html;
            }
            let out = html
              .replaceAll('content="./og-share.jpg"', `content="${siteOrigin}/og-share.jpg"`)
              .replaceAll('"./og-share.jpg"', `"${siteOrigin}/og-share.jpg"`)
              .replaceAll('href="./apple-touch-icon.png"', `href="${siteOrigin}/apple-touch-icon.png"`)
              .replaceAll('"./apple-touch-icon.png"', `"${siteOrigin}/apple-touch-icon.png"`)
              .replaceAll('href="./favicon.png"', `href="${siteOrigin}/favicon.png"`)
              .replace(
                '<meta property="og:type" content="website" />',
                `<link rel="canonical" href="${siteOrigin}/" />\n    <meta property="og:url" content="${siteOrigin}/" />\n    <meta property="og:type" content="website" />`,
              )
              .replace(
                '"name": "PrinceVicky Tech",',
                `"name": "PrinceVicky Tech",\n        "url": "${siteOrigin}/",`,
              );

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
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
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
        },
      },
    ],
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
