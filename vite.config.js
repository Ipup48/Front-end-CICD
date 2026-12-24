import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // (คงค่า base: '/Front-end-CICD/' ของเดิมไว้ถ้ามี)
})