import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    env: {
      NODE_ENV: 'test',
    },

    include: [
      'src/**/*.test.ts',
      'src/**/*.spec.ts',
    ],

    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/dist-electron/**',
    ],

    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },

  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
