import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' makes every asset path relative, so the built site works at
// https://vengngy-s.github.io/MyPortfolio/ and on a custom domain without changes.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
