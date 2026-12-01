import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Requests to /api are passed to the backend (also used by "npm run preview").
  server: { proxy: { '/api': 'http://localhost:4000' } },
})
