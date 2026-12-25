import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import glsl from 'vite-plugin-glsl';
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
  base: '/',
  plugins: [
    react(),
    /* Enables importing .glsl / .vert / .frag shader files for custom 3D materials */
    glsl({
      include: ['**/*.glsl', '**/*.vert', '**/*.frag', '**/*.wgsl'],
      warnDuplicatedImports: false,
    }),
    {
      name: 'serve-seo-assets-and-prerender',
      configureServer: serveSeoAssetsMiddleware,
      configurePreviewServer: serveSeoAssetsMiddleware,
    }
  ],
  resolve: {
    /* Guarantee a single three.js / React instance across drei + fiber */
    dedupe: ['react', 'react-dom', 'three', '@react-three/fiber'],
  },
  optimizeDeps: {
    include: [
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      '@react-three/postprocessing',
      'postprocessing',
      'gsap',
      'gsap/ScrollTrigger',
      'lenis',
    ],
  },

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
    /* Keep heavy vendor chunks out of the initial document preload list. */
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (d) =>
            !d.includes('vendor-admin') &&
            !d.includes('vendor-supabase') &&
            !d.includes('vendor-three') &&
            !d.includes('recipe-data')
        ),
    },

    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vite's dynamic-import preload helper must live in its own tiny
          // chunk, otherwise Rollup drops it inside vendor-three and the whole
          // three.js bundle gets imported eagerly by the app entry.
          if (id.includes('preload-helper') || id.includes('vite/preload')) {
            return 'vite-preload-helper';
          }
          if (id.includes('node_modules')) {
            // Keep the whole 3D stack inside the lazily-imported scene chunk.
            // (No chunk name → Rollup co-locates it with SpiceBowlScene only.)
            if (
              id.includes('/three/') ||
              id.includes('/three-stdlib/') ||
              id.includes('/@react-three/') ||
              id.includes('/@react-spring/') ||
              id.includes('/@monogrid/') ||
              id.includes('/postprocessing/') ||
              id.includes('/camera-controls/') ||
              id.includes('/n8ao/') ||
              id.includes('/stats-gl/') ||
              id.includes('/maath/') ||
              id.includes('/troika-') ||
              id.includes('/meshline/') ||
              id.includes('/three-mesh-bvh/')
            ) {
              return 'vendor-three';
            }
            if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) {
              return 'vendor-admin-motion';
            }
            if (id.includes('/gsap/')) {
              return 'vendor-gsap';
            }
            if (id.includes('/lenis/')) {
              return 'vendor-lenis';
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
