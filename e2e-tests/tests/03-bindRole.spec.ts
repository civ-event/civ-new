import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 服务器/角色绑定冒烟测试
 */
test.describe('服务器/角色绑定', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
  });

  test('TC-3.1 登录后未绑定角色时显示绑定角色弹窗', async ({ page }) => {
    // mock userInfo 返回未绑定角色状态
    await page.route('**/api/user/user-extend-info**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            user_name: 'E2ETestUser',
            player_id: 'player_e2e_001',
            server_id: '',
            server_name: '',
            role_id: '',
            role_name: '',
            role_level: 0,
            check_in_total: 0,
            is_check_in_today: false,
            role_tickets: 0,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    // mock 已绑定角色列表为空
    await page.route('**/api/games/get-binded-roles**', async (route) => {
      await route.fulfill({
        json: { code: 200, data: [] },
      });
    });

    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await page.waitForTimeout(2000);

    // 应提示选择角色
    const selectCharText = page.locator('text=Please select a character');
    const characterListText = page.locator('text=Character List');
    const isBindDialogShown =
      (await selectCharText.isVisible()) || (await characterListText.isVisible());
    expect(isBindDialogShown).toBeTruthy();
  });

  test('TC-3.2 已绑定角色时页面正常展示活动内容', async ({ page }) => {
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);

    // 已绑定角色后应能看到签到模块或抽奖模块
    const signInModule = page.locator('text=Check-in Event').first();
    const lotteryModule = page.locator('text=Lucky Wheel').first();
    const hasContent =
      (await signInModule.isVisible()) || (await lotteryModule.isVisible());
    expect(hasContent).toBeTruthy();
  });

  test('TC-3.3 切换角色功能可正常触发', async ({ page }) => {
    // mock 角色列表
    await page.route('**/api/games/get-binded-roles**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: [
            { role_id: 'role_001', role_name: 'TestHero', server_id: 'server_1', server_name: 'S1', role_level: 10 },
            { role_id: 'role_002', role_name: 'TestHero2', server_id: 'server_2', server_name: 'S2', role_level: 15 },
          ],
        },
      });
    });

    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);

    // 点击切换角色
    const switchBtn = page.locator('text=Switch Character').first();
    if (await switchBtn.isVisible()) {
      await switchBtn.click();
      await page.waitForTimeout(1000);

      // 应弹出角色选择列表
      const roleList = page.locator('text=Character List');
      const hasRoleList = await roleList.isVisible();
      expect(hasRoleList).toBeTruthy();
    }
  });
});
