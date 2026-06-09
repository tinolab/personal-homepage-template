import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { transformSync } from 'esbuild'

const minifyHtml = (): Plugin => {
  return {
    name: 'html-minify',
    apply: 'build',
    transformIndexHtml(html) {
      let result = html.replace(/<!--[\s\S]*?-->/g, '')

      result = result.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (match, openTag, content, closeTag) => {
        const trimmed = content.trim()
        if (!trimmed || openTag.toLowerCase().includes('src=')) return match
        
        try {
          const { code } = transformSync(trimmed, { 
            minify: true,
            legalComments: 'none',
            target: 'es2015'
          })
          return `${openTag.trim()}${code.trim()}${closeTag.trim()}`
        } catch (e) {
          console.warn('Inline script minification failed:', e)
          return match
        }
      })

      return result
        .split('\n')
        .map(line => line.trim())
        .join('')
        .trim()
    }
  }
}

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    minifyHtml(),
  ],
  esbuild: {
    drop: ['console', 'debugger'] as any,
  },
  server: {
    host: true,
    port: 5173,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    reportCompressedSize: false,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-vue-next')) return 'lucide-icons'
            if (id.includes('vue') || id.includes('pinia')) return 'vue-vendor'
            return 'vendor'
          }
        }
      }
    }
  }
})
