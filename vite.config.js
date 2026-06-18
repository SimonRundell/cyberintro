import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, existsSync } from 'fs'

const cfg = existsSync('.config.json')
  ? JSON.parse(readFileSync('.config.json', 'utf-8'))
  : {}

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_API_BASE': JSON.stringify(cfg.apiBase ?? '/api')
  }
})
