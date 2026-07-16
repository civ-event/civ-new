import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// 加载项目根目录的 .env 文件
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // 冒烟测试按顺序执行，避免数据竞争
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1, // 单进程执行，保证测试顺序
  reporter: [
    ['html', { outputFolder: './reports/html' }],
    ['list'],
  ],
  outputDir: './reports/test-results',

  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  /* 全局 setup：执行数据库清理 */
  globalSetup: './global-setup.ts',

  projects: [
    // 移动端测试 - iPhone 14
    {
      name: 'mobile-chrome',
      use: {
        ...devices['iPhone 14'],
      },
    },
    // PC 端测试 - Chrome
    {
      name: 'desktop-chrome',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
      },
    },
  ],
});
