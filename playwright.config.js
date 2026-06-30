import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  testDir: './tests',

  timeout: 120000,

  outputDir: './artifacts/test-results',

  reporter: [
    ['html', {
      outputFolder: './artifacts/playwright-report',
      open: 'never'
    }],
    ['list']
  ],

  use: {

    baseURL: process.env.CLINICEA_URL,

    browserName: 'chromium',

    headless: false,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    viewport: {
      width: 1366,
      height: 768
    }
  }
});