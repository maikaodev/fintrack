import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/_test_/setupTests.ts',
    include: [
      'src/_test_/unit-test/**/*.test.ts',
      'src/_test_/component-test/**/*.test.tsx',
    ],
  },
});

