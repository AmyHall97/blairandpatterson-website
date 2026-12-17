import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Rewrites /price-guide and /guide-price (with or without trailing slash)
// to /price-guide.html so Page 2 works in `npm run dev`, `npm run preview`
// and Bolt's preview. Cloudflare handles this in production via
// html_handling "auto-trailing-slash" in wrangler.jsonc.
function cleanUrls() {
  const rewrite = (req, _res, next) => {
    const [path, query] = req.url.split('?');
    if (/^\/(price-guide|guide-price)\/?$/.test(path)) {
      req.url = '/price-guide.html' + (query ? '?' + query : '');
    }
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [cleanUrls()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        priceGuide: resolve(import.meta.dirname, 'price-guide.html'),
        guidePrice: resolve(import.meta.dirname, 'guide-price.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
});
