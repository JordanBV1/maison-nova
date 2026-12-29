import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' hace que los archivos funcionen en cualquier subcarpeta
// (por ejemplo, https://usuario.github.io/nombre-del-repo/)
export default defineConfig({
  base: './',
  plugins: [react()],
})
