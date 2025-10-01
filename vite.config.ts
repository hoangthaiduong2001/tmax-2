import reactRefresh from '@vitejs/plugin-react-refresh';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
    host: true,
  },
  build: {
    outDir: './build',
  },
  base: './',
  plugins: [
    react({
      tsDecorators: true,
    }),
    svgr(),
    {
      name: 'eslint',
      enforce: 'pre',
      apply: 'serve',
    },
    reactRefresh(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/'),
    },
  },
  optimizeDeps: {
    include: ['@mui/material/Unstable_Grid2/Grid2', '@mui/material/Tooltip'],
  },
});
