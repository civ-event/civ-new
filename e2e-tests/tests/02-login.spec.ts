import { test, expect } from '@playwright/test';
import { loginWithToken, logout, waitForPageReady } from '../helpers';
import { TIMEOUTS, API_PATHS } from '../helpers/constants';

/**
 * 登录与认证冒烟测试
 */
test.describe('登录与认证', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test('TC-2.1 未登录状态页面显示登录入口', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 应该能看到 Login 按钮或登录弹窗
    const loginBtn = page.locator('text=Login');
    const loginVisible = await loginBtn.isVisible();

    // 未登录时应该展示登录按钮或自动弹出登录框
    expect(loginVisible).toBeTruthy();
  });

  test('TC-2.2 设置 accessToken 后模拟登录成功', async ({ page }) => {
    // 模拟 userInfo API 响应
    await page.route('**/api/user/user-extend-info**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            user_name: 'E2ETestUser',
            player_id: 'player_e2e_001',
            server_id: 'server_1',
            server_name: 'S1-TestServer',
            role_id: 'role_001',
            role_name: 'TestHero',
            role_level: 10,
            check_in_total: 0,
            is_check_in_today: false,
            role_tickets: 3,
            recharge_total: 0,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.route('**/api/time/get-timestamp**', async (route) => {
      await route.fulfill({
        json: { code: 200, data: { timestamp: Math.floor(Date.now() / 1000) } },
      });
    });

    await page.route('**/api/activities/time-config**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            sign_activity_time: '2025-01-01 ~ 2026-12-31',
            wheel_activity_time: '2025-01-01 ~ 2026-12-31',
            recharge_lottery_time: '2025-01-01 ~ 2026-12-31',
            recharge_reward_time: '2025-01-01 ~ 2026-12-31',
            thank_you_time: '2025-01-01 ~ 2026-12-31',
            puzzle_time: '2025-01-01 ~ 2026-12-31',
          },
        },
      });
    });

    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);

    // 登录后应能看到角色名或切换角色按钮
    const switchRoleBtn = page.locator('text=Switch Character');
    const userName = page.locator('text=E2ETestUser');
    const isLoggedIn =
      (await switchRoleBtn.isVisible()) || (await userName.isVisible());
    expect(isLoggedIn).toBeTruthy();
  });

  test('TC-2.3 token 无效时返回 403 弹出登录框', async ({ page }) => {
    // 模拟 403 响应
    await page.route('**/api/user/user-extend-info**', async (route) => {
      await route.fulfill({
        status: 200,
        json: { code: 403, message: 'Unauthorized' },
      });
    });

    await page.route('**/api/time/get-timestamp**', async (route) => {
      await route.fulfill({
        json: { code: 200, data: { timestamp: Math.floor(Date.now() / 1000) } },
      });
    });

    await page.route('**/api/activities/time-config**', async (route) => {
      await route.fulfill({
        json: { code: 200, data: {} },
      });
    });

    await page.goto('/en', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('accessToken', 'invalid-token-xxx');
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    // 应该显示登录按钮（被踢回未登录状态）
    const loginBtn = page.locator('text=Login');
    await expect(loginBtn).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
  });
});
