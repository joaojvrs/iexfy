import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/oportunidades': 'http://localhost:3001',
      '/dashboard': 'http://localhost:3001',
    },
  },
});