const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    channel: 'chrome', // use the installed Google Chrome
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'saucedemo',
      testIgnore: '**/thecoop/**',
      use: { baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'thecoop',
      testMatch: '**/thecoop/**/*.spec.ts',
      use: { baseURL: 'https://thecoop.com' },
    },
  ],
});
