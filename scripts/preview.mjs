import { Miniflare } from 'miniflare';
import config from '../wrangler.json' with { type: 'json' };

if (process.argv.includes('--build')) await import('./build.tsx');

const preview = new Miniflare({
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 8787),
  cf: false,
  workers: [
    {
      // Miniflare requires a script slot even when its assets service handles every URL.
      legacy: { serviceWorkerScript: "addEventListener('fetch', () => {});" },
      config: {
        name: config.name,
        compatibilityDate: config.compatibility_date,
        assets: {
          directory: config.assets.directory,
          notFoundHandling: config.assets.not_found_handling,
        },
      },
    },
  ],
});
console.log(`Serving the prerendered site at ${await preview.ready}`);
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => preview.dispose());
}
