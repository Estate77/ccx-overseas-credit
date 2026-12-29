import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 离线单文件构建：所有 JS/CSS 内联进一个 index.html，可直接双击打开（file://）
export default defineConfig({
  plugins: [vue(), viteSingleFile()],
  base: './',
  build: {
    outDir: 'dist-offline',
    emptyOutDir: true,
    reportCompressedSize: false
  }
})
