import { Page, expect } from '@playwright/test';
import { TIMEOUTS } from './constants';

/**
 * 页面操作辅助工具
 */

/**
 * 等待页面完全加载（包括 API 请求和动画）
 */
export async function waitForPageReady(page: Page): Promise<void> {
  // 等待网络空闲
  await page.waitForLoadState('networkidle');
  // 等待 loading 弹窗消失
  const loading = page.locator('.loading');
  if (await loading.isVisible()) {
    await loading.waitFor({ state: 'hidden', timeout: TIMEOUTS.API_RESPONSE });
  }
}

/**
 * 导航到指定语言版本页面
 */
export async function navigateToLang(page: Page, langCode: string): Promise<void> {
  await page.goto(`/${langCode}`, { waitUntil: 'networkidle' });
  await waitForPageReady(page);
}

/**
 * 等待弹窗出现
 */
export async function waitForDialog(page: Page): Promise<void> {
  await page.locator('.dialog').waitFor({
    state: 'visible',
    timeout: TIMEOUTS.DIALOG_APPEAR,
  });
}

/**
 * 关闭当前弹窗（点击确认/OK/关闭按钮）
 */
export async function closeDialog(page: Page): Promise<void> {
  const okBtn = page.locator('.dialog').locator('text=OK');
  const confirmBtn = page.locator('.dialog').locator('text=Confirm');
  const closeBtn = page.locator('.dialog .close-btn');

  if (await okBtn.isVisible()) {
    await okBtn.click();
  } else if (await confirmBtn.isVisible()) {
    await confirmBtn.click();
  } else if (await closeBtn.isVisible()) {
    await closeBtn.click();
  }

  // 等待弹窗消失
  await page.waitForTimeout(500);
}

/**
 * 检查页面是否有错误弹窗
 */
export async function hasErrorDialog(page: Page): Promise<boolean> {
  const errorText = page.locator('text=Operation failed');
  return await errorText.isVisible();
}

/**
 * 检查活动是否在有效期内
 */
export async function isEventActive(page: Page): Promise<boolean> {
  const eventEndText = page.locator('text=Currently not during the event period');
  return !(await eventEndText.isVisible());
}

/**
 * 滚动到指定元素
 */
export async function scrollToElement(page: Page, selector: string): Promise<void> {
  const element = page.locator(selector).first();
  await element.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300); // 等待滚动动画
}

/**
 * 获取页面上的通知消息文本
 */
export async function getNotificationText(page: Page): Promise<string | null> {
  const notification = page.locator('.notification');
  if (await notification.isVisible()) {
    return await notification.textContent();
  }
  return null;
}

/**
 * 截图辅助函数
 */
export async function takeNamedScreenshot(page: Page, name: string): Promise<void> {
  await page.screenshot({
    path: `./reports/screenshots/${name}.png`,
    fullPage: true,
  });
}

/**
 * 验证页面基本资源是否加载完整（无 404 错误）
 */
export async function verifyNoResourceErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];

  page.on('response', (response) => {
    if (response.status() === 404 && response.url().match(/\.(png|jpg|css|js)$/)) {
      errors.push(`404: ${response.url()}`);
    }
  });

  await page.waitForTimeout(2000);
  return errors;
}

/**
 * 检查当前是否为 PC 布局
 */
export async function isPCLayout(page: Page): Promise<boolean> {
  return await page.locator('.pc-home').isVisible();
}

/**
 * 检查当前是否为移动端布局
 */
export async function isMobileLayout(page: Page): Promise<boolean> {
  return await page.locator('.mobile-home').isVisible();
}
