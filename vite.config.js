import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' face ca pagina să meargă și pe user.github.io/repo, și pe domeniul tău
export default defineConfig({ plugins: [react()], base: './' })
