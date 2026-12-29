import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Relative paths let the built site run from a domain root or a sub-folder.
  base: './',
})
