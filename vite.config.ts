import { defineConfig } from 'vitest/config';
import solid from '@solidjs/vite-plugin';

export default defineConfig({
  plugins: [solid()],
  test: { environment: 'jsdom', include: ['src/tests/**/*.test.tsx'] },
  resolve: { conditions: ['browser'] },
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'styles' },
    rollupOptions: { external: ['solid-js', '@solidjs/web'] },
  },
});
