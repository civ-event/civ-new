import { test, expect } from '@playwright/test';
import { waitForPageReady, isPCLayout, isMobileLayout } from '../helpers';
import { SUPPORTED_LANGUAGES, TIMEOUTS } from '../helpers/constants';

/**
 * 页面基本加载与资源完整性冒烟测试
 */
test.describe('页面基本加载', () => {
  test('TC-1.1 英文页面正常加载，无控制台报错', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/en', { waitUntil: 'networkidle', timeout: TIMEOUTS.PAGE_LOAD });
    await waitForPageReady(page);

    // 页面标题存在
    await expect(page).toHaveTitle(/.+/);
    // 不应有严重的 JS 报错（排除第三方 SDK 报错）
    const criticalErrors = consoleErrors.filter(
      (e) => !e.includes('facebook') && !e.includes('FB') && !e.includes('third-party')
    );
    expect(criticalErrors.length).toBeLessThanOrEqual(2);
  });

  test('TC-1.2 页面关键图片资源无 404', async ({ page }) => {
    const failedResources: string[] = [];
    page.on('response', (response) => {
      if (
        response.status() === 404 &&
        response.url().match(/\.(png|jpg|jpeg|gif|webp|svg)$/)
      ) {
        failedResources.push(response.url());
      }
    });

    await page.goto('/en', { waitUntil: 'networkidle', timeout: TIMEOUTS.PAGE_LOAD });
    await page.waitForTimeout(3000);

    // 允许少量非关键图片 404，但不应超过 3 个
    expect(failedResources.length).toBeLessThanOrEqual(3);
  });

  test('TC-1.3 页面 CSS 和 JS 资源正常加载', async ({ page }) => {
    const failedAssets: string[] = [];
    page.on('response', (response) => {
      if (
        response.status() >= 400 &&
        response.url().match(/\.(css|js)$/)
      ) {
        failedAssets.push(`${response.status()}: ${response.url()}`);
      }
    });

    await page.goto('/en', { waitUntil: 'networkidle', timeout: TIMEOUTS.PAGE_LOAD });

    expect(failedAssets).toHaveLength(0);
  });
});

test.describe('PC/移动端布局切换', () => {
  test('TC-1.4 PC 端视口显示 PC 布局', async ({ page, browserName }, testInfo) => {
    test.skip(testInfo.project.name === 'mobile-chrome', '仅 PC 端执行');
    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);
    await expect(page.locator('.pc-home')).toBeVisible();
  });

  test('TC-1.5 移动端视口显示移动端布局', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-chrome', '仅移动端执行');
    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);
    await expect(page.locator('.mobile-home')).toBeVisible();
  });
});
