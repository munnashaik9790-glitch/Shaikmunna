import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          animation: ['framer-motion', 'gsap', 'lenis'],
          carousel: ['swiper'],
          icons: ['react-icons'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
})
