import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use relative asset paths so the built site works whether it is dropped at the
// root of a domain or inside a subfolder on Netlify Drop / Cloudflare Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
})
