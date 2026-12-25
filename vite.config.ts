import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('katex')) return 'vendor-katex'
            if (id.includes('prismjs')) return 'vendor-prism'
            if (id.includes('gsap') || id.includes('@gsap')) return 'vendor-gsap'
            if (id.includes('react') || id.includes('lucide-react')) return 'vendor-react'
          }
          const chapterMatch = id.match(/src\/content\/([a-z-]+)\/([0-9]{2}-[^/]+)\//)
          if (chapterMatch) {
            return `content-${chapterMatch[1]}-${chapterMatch[2]}`
          }
        },
      },
    },
  },
})
