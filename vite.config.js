import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    cssCodeSplit: false,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-icons')) return 'icons';
          if (
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/scheduler') ||
            /node_modules\/react\//.test(id)
          )
            return 'react-vendor';
          return undefined;
        }
      },
      input: {
        home: resolve(process.cwd(), 'index.html'),
        parvinder: resolve(process.cwd(), 'doctors/dr-parvinder-singh-arora/index.html'),
        simrandeep: resolve(process.cwd(), 'doctors/dr-simrandeep-kaur/index.html')
      }
    }
  }
});
