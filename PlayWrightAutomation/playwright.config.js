// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  //testDir: './tests',
  //testDir: './eventHubTests',
  //testDir: './APITesting',
  testDir: './pageObjectTests',
  reporter: 'html',
  
  timeout: 30000,
  expect: {
    timeout: 30000
  } ,
  use: {
    trace: 'retain-on-failure',
    headless: true,
    browserName: 'chromium',
    actionTimeout: 50 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot: 'on',
  },

});

