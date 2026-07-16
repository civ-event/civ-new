import { test, expect } from '@playwright/test';
import { waitForPageReady, setupAllMocks, loginWithToken } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 兼容性与响应式冒烟测试
 */
test.describe('兼容性与响应式', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
  });

  test('TC-11.1 iPhone SE 小屏设备布局正常', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 375, height: 667 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1',
    });
    const page = await context.newPage();
    await setupAllMocks(page);

    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 移动端布局应展示
    await expect(page.locator('.mobile-home')).toBeVisible();
    // 页面不应有水平滚动条
    const hasHorizontalScroll = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalScroll).toBeFalsy();

    await context.close();
  });

  test('TC-11.2 iPad 平板设备布局正常', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1',
    });
    const page = await context.newPage();
    await setupAllMocks(page);

    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 平板应展示移动端布局
    await expect(page.locator('.mobile-home')).toBeVisible();

    await context.close();
  });

  test('TC-11.3 1920x1080 PC 端全屏布局正常', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    });
    const page = await context.newPage();
    await setupAllMocks(page);

    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // PC 端布局应展示
    await expect(page.locator('.pc-home')).toBeVisible();

    await context.close();
  });

  test('TC-11.4 Android Chrome 移动端布局正常', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 393, height: 851 },
      userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    });
    const page = await context.newPage();
    await setupAllMocks(page);

    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    await expect(page.locator('.mobile-home')).toBeVisible();

    await context.close();
  });

  test('TC-11.5 页面渲染无 JS 报错', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (error) => {
      jsErrors.push(error.message);
    });

    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 允许少量第三方 SDK 报错
    const criticalErrors = jsErrors.filter(
      (e) => !e.includes('facebook') && !e.includes('FB') && !e.includes('google')
    );
    expect(criticalErrors.length).toBeLessThanOrEqual(1);
  });
});
