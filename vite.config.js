import { defineConfig } from 'vite';

export default defineConfig({
  base: './',            // rutas relativas: funciona en cualquier hosting o subcarpeta
  // Three.js (~540 kB) va en su propio chunk, cargado con import() solo para la obra 3D del héroe
  build: { target: 'esnext', chunkSizeWarningLimit: 600 },
});
