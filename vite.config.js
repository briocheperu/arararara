import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Al desplegar en GitHub Pages en un repo (no en usuario.github.io raíz),
// cambia `base` a '/nombre-del-repo/'
export default defineConfig({
  plugins: [react()],
  base: './',
})
