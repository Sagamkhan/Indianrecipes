import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-prerendered-html',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = (req.url || '').split('?')[0].split('#')[0];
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
