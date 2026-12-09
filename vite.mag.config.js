import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Second version (clean magazine). Built after the main site into the same dist, own assets folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020', outDir: 'dist', emptyOutDir: false, assetsDir: 'assets-mag', assetsInlineLimit: 0,
    rollupOptions: { input: 'magazine.html' },
  },
});
