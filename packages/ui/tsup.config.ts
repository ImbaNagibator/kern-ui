import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  target: 'es2022',
  // Components are client-side: every entry needs the directive so bundlers
  // do not try to evaluate them in a React Server Components environment.
  banner: { js: '"use client";' },
  external: ['react', 'react-dom'],
});
