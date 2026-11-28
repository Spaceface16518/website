import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  use: { baseURL, javaScriptEnabled: false },
  webServer: {
    command: 'npm run preview',
    env: { HOST: '127.0.0.1', PORT: '4173' },
    url: baseURL,
  },
});
