import { defineConfig } from '@playwright/test';
const port = 8173;
const baseURL = 'http://127.0.0.1:' + port;
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  workers: 1,
  timeout: 30000,
  use: { baseURL, reducedMotion: 'reduce', channel: process.env.BROWSER_CHANNEL || undefined },
  webServer: { command: 'node tools/serve.js', url: baseURL, env: { PORT: String(port) } },
});
