import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/src/renderers/')) return 'three-renderers';
          if (id.includes('/node_modules/three/src/nodes/')) return 'three-nodes';
          if (id.includes('/node_modules/three/')) return 'three';
          if (id.includes('/node_modules/@react-three/fiber/')) return 'fiber';
          if (id.includes('/node_modules/@react-three/drei/')) return 'drei';
          if (id.includes('/node_modules/@react-three/postprocessing/') || id.includes('/node_modules/postprocessing/')) return 'postprocessing';
          if (id.includes('/node_modules/framer-motion/')) return 'motion';
        },
      },
    },
  },
});
