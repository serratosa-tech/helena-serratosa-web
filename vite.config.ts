import { defineConfig } from 'vitest/config'
import tailwindcss from '@tailwindcss/vite'
import { prerender } from './vite/plugin-prerender.ts'

// Puertos propios de este proyecto (anotados en CLAUDE.md). Nunca 5173-5179 ni 4176-4179.
export default defineConfig({
  appType: 'mpa',
  oxc: { jsx: { runtime: 'automatic' } },
  plugins: [tailwindcss(), prerender()],
  server: { port: 5180, strictPort: true },
  preview: { port: 4180, strictPort: true },
  test: { include: ['tests/**/*.test.{ts,tsx}'] },
})
