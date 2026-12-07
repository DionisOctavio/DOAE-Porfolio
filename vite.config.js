import { defineConfig } from 'vite';

export default defineConfig({
  base: './',            // rutas relativas: funciona en cualquier hosting o subcarpeta
  build: { target: 'esnext' },
});
