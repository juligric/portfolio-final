import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Dos páginas en un solo sitio:
//   /       -> pantalla para elegir + el portfolio de Juli (src/)
//   /agus/  -> el portfolio de Agus (agus/src/)
// La carpeta public/ es compartida (las imágenes de Agus están en public/objetos/).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        juli: resolve(import.meta.dirname, 'index.html'),
        agus: resolve(import.meta.dirname, 'agus/index.html'),
      },
    },
  },
})
