import { defineConfig } from 'vitest/config';

// На GitHub Pages игра живёт по адресу /<имя-репозитория>/, локально — в корне.
export default defineConfig({
  base: process.env.PAGES_BASE ?? '/',
  build: { chunkSizeWarningLimit: 2000 },
  test: { include: ['tests/**/*.test.ts'] },
});
