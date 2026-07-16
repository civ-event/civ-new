import { test, expect } from '@playwright/test';
import { waitForPageReady, setupAllMocks, loginWithToken } from '../helpers';
import { SUPPORTED_LANGUAGES, TIMEOUTS } from '../helpers/constants';

/**
 * 多语言切换冒烟测试
 */
test.describe('多语言切换', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
  });

  test('TC-10.1 所有语言路径页面可正常加载', async ({ page }) => {
    for (const lang of SUPPORTED_LANGUAGES) {
      const response = await page.goto(lang.path, { waitUntil: 'domcontentloaded', timeout: TIMEOUTS.PAGE_LOAD });
      expect(response?.status()).toBeLessThan(400);
    }
  });

  test('TC-10.2 英文切换到日文后页面内容变化', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 记录英文页面内容
    const enContent = await page.textContent('body');

    // 导航到日文
    await page.goto('/ja', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const jaContent = await page.textContent('body');

    // 内容应不同（语言切换后文本变化）
    expect(enContent).not.toBe(jaContent);
  });

  test('TC-10.3 切换语言后 URL 路径正确更新', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 直接导航到 /es
    await page.goto('/es', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    expect(page.url()).toContain('/es');
  });

  test('TC-10.4 中文页面正常展示', async ({ page }) => {
    await page.goto('/zh', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 中文页面应有中文内容
    const body = await page.textContent('body');
    // 检查是否包含中文字符
    const hasChinese = /[\u4e00-\u9fa5]/.test(body || '');
    expect(hasChinese).toBeTruthy();
  });

  test('TC-10.5 韩文页面正常展示', async ({ page }) => {
    await page.goto('/ko', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const body = await page.textContent('body');
    // 检查是否包含韩文字符
    const hasKorean = /[\uac00-\ud7af]/.test(body || '');
    expect(hasKorean).toBeTruthy();
  });

  test('TC-10.6 泰语页面正常展示', async ({ page }) => {
    await page.goto('/th', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const body = await page.textContent('body');
    // 检查是否包含泰语字符
    const hasThai = /[\u0e00-\u0e7f]/.test(body || '');
    expect(hasThai).toBeTruthy();
  });

  test('TC-10.7 无效语言路径回退到默认页面', async ({ page }) => {
    const response = await page.goto('/xx', { waitUntil: 'networkidle' });
    // 不应 404，应回退到默认语言
    expect(response?.status()).toBeLessThan(400);
    await waitForPageReady(page);
    // 页面内容应正常展示
    const body = await page.textContent('body');
    expect(body).toBeTruthy();
  });
});
