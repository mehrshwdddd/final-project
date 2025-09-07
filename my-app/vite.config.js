import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),],
  test: {
    globals: true,          // تا test, expect, beforeEach شناخته بشن
    environment: 'jsdom',   // محیط مرورگر
    setupFiles: './src/test/setupTests.js',
  },
})
