import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  if (command === 'build') {
    let api: URL
    try { api = new URL(env.VITE_API_URL) } catch { throw new Error('Set VITE_API_URL to the HTTPS AppSail API URL before building.') }
    if (api.protocol !== 'https:' || api.username || api.password || api.search || api.hash ||
        !api.pathname.replace(/\/$/, '').endsWith('/api') ||
        /^(localhost|127\.|\[::1\])/.test(api.hostname)) {
      throw new Error('VITE_API_URL must be a public HTTPS URL ending in /api.')
    }
    if (env.VITE_ENABLE_DEMO_FALLBACKS === 'true') {
      throw new Error('Demo fallbacks must be disabled for deployment builds.')
    }
  }
  return {
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
      port: Number(process.env.ZC_SLATE_PORT) || 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'es2015',
    minify: 'esbuild', // esbuild is faster and more reliable
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // React core
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // Animation libraries
          'animation-vendor': ['framer-motion', 'gsap', '@gsap/react'],
          // UI libraries
          'ui-vendor': ['lucide-react', '@headlessui/react', 'react-hot-toast'],
          // Form libraries
          'form-vendor': ['react-hook-form', 'axios'],
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    chunkSizeWarningLimit: 500,
  },
  }
})
