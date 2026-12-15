import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Third version (client fixes: category icons in the top bar). Built after the main site into the same dist, own assets folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020', outDir: 'dist', emptyOutDir: false, assetsDir: 'assets-v3', assetsInlineLimit: 0,
    rollupOptions: { input: 'v3.html' },
  },
});
