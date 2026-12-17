import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    tabWidth: 2,
    semi: true,
    singleQuote: true,
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  pack: {
    entry: ['src/index.ts'],
    format: 'esm',
    platform: 'node',
    clean: true,
    dts: false,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
