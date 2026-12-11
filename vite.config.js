import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function serveSeoAssetsMiddleware(server) {
  server.middlewares.use((req, res, next) => {
    const url = (req.url || '').split('?')[0].split('#')[0];
    
    // Explicit MIME delivery for /robots.txt
    if (url === '/robots.txt') {
      const robotsPath = path.resolve('public/robots.txt');
      if (fs.existsSync(robotsPath)) {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.end(fs.readFileSync(robotsPath, 'utf8'));
      }
    }

    // Explicit MIME delivery for XML sitemaps (/sitemap.xml, /sitemap-pages.xml, /sitemap-posts.xml)
    if (url.endsWith('.xml')) {
      const xmlFilename = url.startsWith('/') ? url.slice(1) : url;
      const xmlPath = path.resolve('public', xmlFilename);
      if (fs.existsSync(xmlPath)) {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.end(fs.readFileSync(xmlPath, 'utf8'));
      }
    }

    // Explicit Pre-rendered HTML delivery for SSG routes
    if (url && url !== '/' && !url.includes('.')) {
      const clean = url.replace(/\/+$/, '');
      const candidate = path.resolve('public', clean.startsWith('/') ? clean.slice(1) : clean, 'index.html');
      if (fs.existsSync(candidate)) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(fs.readFileSync(candidate, 'utf8'));
      }
    }

    next();
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-seo-assets-and-prerender',
      configureServer: serveSeoAssetsMiddleware,
      configurePreviewServer: serveSeoAssetsMiddleware,
    }
  ],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    cors: true,
  },
  esbuild: {
    legalComments: 'none',
    minifyIdentifiers: true,
    minifySyntax: true,
    minifyWhitespace: true,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    cssMinify: true,
    minify: 'esbuild',
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (d) =>
            !d.includes('vendor-admin') &&
            !d.includes('vendor-supabase') &&
            !d.includes('recipe-data')
        ),
    },
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) {
              return 'vendor-admin-motion';
            }
            if (id.includes('/lucide-react/')) {
              return 'vendor-lucide';
            }
            if (
              id.includes('/node_modules/react/') ||
              id.includes('/node_modules/react-dom/') ||
              id.includes('/node_modules/react-router/') ||
              id.includes('/node_modules/react-router-dom/') ||
              id.includes('/node_modules/scheduler/') ||
              id.includes('/node_modules/@remix-run/')
            ) {
              return 'vendor-react';
            }
            if (id.includes('/@supabase/')) {
              return 'vendor-supabase';
            }
            return 'vendor-libs';
          }
          if (id.includes('src/data/recipeSummaries')) {
            return 'recipe-summaries';
          }
          if (id.includes('src/data/initialRecipes') || id.includes('src/data/recipeArticles')) {
            return 'recipe-data';
          }
        }
      }
    }
  }
});
