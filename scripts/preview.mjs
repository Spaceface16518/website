import { Miniflare } from 'miniflare';
import config from '../cloudflare.config.ts';

if (process.argv.includes('--build')) await import('./build.tsx');

const preview = new Miniflare({
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 8787),
  cf: false,
  workers: [
    {
      // Miniflare requires a script slot even when its assets service handles every URL.
      legacy: { serviceWorkerScript: "addEventListener('fetch', () => {});" },
      config: { ...config.worker, assets: { ...config.worker.assets, directory: 'dist' } },
    },
  ],
});
console.log(`Serving the prerendered site at ${await preview.ready}`);
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => preview.dispose());
}
