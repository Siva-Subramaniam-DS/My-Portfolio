import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Fonts and the hero portrait are only discovered once the JS and CSS have
// loaded. Preloading them lets them download alongside the bundle, so the first
// layout already uses Poppins (no second full-page layout when fonts swap in)
// and the portrait is ready when the hero appears.
const CRITICAL = [
  { test: /assets\/poppins-latin-(400|500|600|700)-normal-[\w-]+\.woff2$/, as: 'font', type: 'font/woff2' },
  { test: /assets\/fa-(solid-900|brands-400)-[\w-]+\.woff$/, as: 'font', type: 'font/woff' },
  { test: /assets\/P1-[\w-]+\.webp$/, as: 'image', type: 'image/webp' }
]

const preloadCriticalAssets = () => ({
  name: 'preload-critical-assets',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      if (!ctx.bundle) return html
      return Object.keys(ctx.bundle).flatMap((file) => {
        const match = CRITICAL.find(({ test }) => test.test(file))
        if (!match) return []
        const attrs = { rel: 'preload', href: `./${file}`, as: match.as, type: match.type }
        if (match.as === 'font') attrs.crossorigin = 'anonymous'
        else attrs.fetchpriority = 'high'
        return [{ tag: 'link', attrs, injectTo: 'head' }]
      })
    }
  }
})

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), preloadCriticalAssets()],
  build: {
    rollupOptions: {
      output: {
        // Security: Don't expose source maps in production
        sourcemap: false,
      }
    }
  },
  define: {
    // Security: Remove console logs in production
    __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
  }
})
