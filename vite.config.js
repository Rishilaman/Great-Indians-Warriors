import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  // ✅ Fix refresh issue with React Router
  build: {
    rollupOptions: {
      input: {
        main: 'index.html'
      }
    }
  },
  base: '/',
});

