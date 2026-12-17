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
  retries: 1,
  //testDir: './tests',
  //testDir: './eventHubTests',
  //testDir: './APITesting',
  testDir: './pageObjectTests',
  //reporter: 'html',
  reporter: [
    ['line'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
      },
    ],
  ],
  projects: 
  [
    {
      name: 'chrome',
      use: 
      {
          trace: 'retain-on-failure',
          headless: true,
          browserName: 'chromium',
          actionTimeout: 50 * 1000,
          navigationTimeout: 30 * 1000,
          screenshot: 'on',
          ignoreHTTPSErrors: true,
          //video: 'retain-on-failure' //Record video for each test, but remove all videos from successful tests
      }
    },
    /*{
      name: 'safari',
      use: 
      {
          trace: 'retain-on-failure',
          headless: false,
          browserName: 'webkit',
          actionTimeout: 50 * 1000,
          navigationTimeout: 30 * 1000,
          screenshot: 'off',
          ...devices['Nexus 4'],
          ignoreHTTPSErrors: true
      }
    },
    {
      name: 'firefox',
      use: 
      {
          trace: 'retain-on-failure',
          headless: false,
          browserName: 'firefox',
          actionTimeout: 50 * 1000,
          navigationTimeout: 30 * 1000,
          screenshot: 'off',
          viewport: {width:720, height:720},
          ignoreHTTPSErrors: true,
          //video: 'retain-on-failure'
      }
    }*/

  ],
  timeout: 30000,
  expect: {
    timeout: 30000
  } ,

});

