import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import wasm from 'vite-plugin-wasm';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    wasm()
  ],
  assetsInclude: ['**/*.wasm', '**/*.glb'],
  base: '/Portfolio_CV',
  build: {
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
  optimizeDeps: {
    include: [
      '@react-three/rapier',
      'meshline' // hoặc '@react-three/meshline' nếu bạn dùng package này
    ],
  },
});