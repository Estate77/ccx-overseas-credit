import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/ccx-overseas-credit/',
  server: { port: 8200, host: true }
})
