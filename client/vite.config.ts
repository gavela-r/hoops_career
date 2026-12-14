import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Dentro de Docker el backend se llama "server"; fuera de Docker, localhost.
const apiTarget = process.env.VITE_API_TARGET ?? 'http://localhost:3000'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    host: true, // escucha en 0.0.0.0 para que el contenedor (y el móvil) puedan entrar
    port: 5173,
    watch: {
      // En Windows los cambios de archivos no llegan al contenedor sin polling
      usePolling: process.env.CHOKIDAR_USEPOLLING === 'true',
    },
    proxy: {
      '/api': apiTarget,
    },
  },
})
