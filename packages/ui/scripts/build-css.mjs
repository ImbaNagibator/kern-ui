import { build } from 'esbuild';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Bundle the stylesheet entry into a single dist/styles.css with every
// component stylesheet inlined in import order.
await build({
  entryPoints: [resolve(root, 'src/styles/index.css')],
  outfile: resolve(root, 'dist/styles.css'),
  bundle: true,
  target: ['es2020'],
  logLevel: 'info',
});
