import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Permite publicar tanto en GitHub Pages como en un dominio propio.
  base: './'
});
