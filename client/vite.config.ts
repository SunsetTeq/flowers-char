import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  resolve: {
    alias: {
      '@app': '/src/app',
      '@pages': '/src/pages',
      '@widgets': '/src/widgets',
      '@features': '/src/features',
      '@entities': '/src/entities',
      // '@shared': '/src/shared',
      '@api': '/src/shared/api',
      '@constants': '/src/shared/config/constants',
      '@hooks': '/src/shared/lib/hooks',
      '@slices': '/src/shared/model/slices',
      '@utils': '/src/shared/lib/utils',
      '@type': '/src/shared/model/types',
      '@ui': '/src/shared/ui',
    },
  },
});
