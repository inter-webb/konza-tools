import path from 'node:path';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/__tests__/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/__tests__/**',
        'src/test/**',
        // Placeholder tools: they fake their result and are not linked in the
        // app. Delete a tool's line here when you build it for real.
        'src/tools/background-removal/**',
        'src/tools/pdf-compress/**',
        'src/tools/pdf-convert/**',
        'src/tools/pdf-merge/**',
        // Used only by those placeholder tools
        'src/components/ui/{label,progress,select,slider,switch}.tsx',
      ],
      thresholds: { lines: 85, functions: 85, statements: 85, branches: 85 },
    },
  },
});
