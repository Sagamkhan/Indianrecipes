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

    // Explicit MIME delivery for /sitemap.xml
    if (url === '/sitemap.xml') {
      const sitemapPath = path.resolve('public/sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.end(fs.readFileSync(sitemapPath, 'utf8'));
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
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom']
        }
      }
    }
  }
});
