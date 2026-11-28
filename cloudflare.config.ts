import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'amrit-rathie-website',
    compatibilityDate: '2026-11-23',
    assets: { notFoundHandling: '404-page' },
  },
});
