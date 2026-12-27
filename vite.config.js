import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base relativa: funciona em github.io/repositorio e em domínio próprio
export default defineConfig({ base: './', plugins: [react()] })
