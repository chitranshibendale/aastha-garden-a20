import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import spaRoutes from './scripts/spa-routes.js'

// The site lives at https://chitranshibendale.github.io/aastha-garden-a20/
export default defineConfig({
  plugins: [react(), spaRoutes()],
  base: '/aastha-garden-a20/',
})
