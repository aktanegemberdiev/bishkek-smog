import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Replaces __SITE_URL__ in index.html with VITE_SITE_URL (no trailing slash)
 * so og:image / og:url are absolute for WhatsApp & Facebook crawlers.
 * Build with:  VITE_SITE_URL=https://your-domain.example npm run build
 */
function siteUrl(): Plugin {
  const url = (process.env.VITE_SITE_URL ?? '').replace(/\/$/, '');
  return {
    name: 'site-url',
    transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('__SITE_URL__', url) },
  };
}

export default defineConfig({
  plugins: [react(), siteUrl()],
  build: { target: 'es2020', cssCodeSplit: false },
});
