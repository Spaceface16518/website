import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';
import { transform } from '@solidjs/compiler';

// Node loads TypeScript natively. Compile just the TSX modules for static HTML.
registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith('.tsx')) return nextLoad(url, context);
    const filename = fileURLToPath(url);
    const { code } = transform(readFileSync(filename, 'utf8'), {
      filename,
      generate: 'ssr',
      hydratable: false,
    });
    return { format: 'module-typescript', source: code, shortCircuit: true };
  },
});
