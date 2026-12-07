import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  // three.js n'est importé que par la scène 3D (chargée en différé) : il finit dans un fichier à part.
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 1000,
  },
});
