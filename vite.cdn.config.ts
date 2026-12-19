// Builds the no-React bundle for any website: cdn/juice.min.js (script tag) and cdn/juice.esm.js (import).
import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: false,
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: 'cdn',
    emptyOutDir: true,
    lib: {
      entry: 'src/juice/vanilla.ts',
      name: 'Juice',
      formats: ['iife', 'es'],
      fileName: (f) => (f === 'iife' ? 'juice.min.js' : 'juice.esm.js'),
    },
    minify: true,
  },
})
