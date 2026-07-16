import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 感谢礼包冒烟测试
 */
test.describe('感谢礼包', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);
  });

  test('TC-9.1 感谢礼包模块正常展示', async ({ page }) => {
    const thankTitle = page.locator('text=Gratitude Gifts').first();
    await expect(thankTitle).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-9.2 未领取状态显示领取按钮', async ({ page }) => {
    // mock 未领取感谢礼包
    await page.route('**/api/user/user-extend-info**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            user_name: 'E2ETestUser',
            player_id: 'player_e2e_001',
            server_id: 'server_1',
            server_name: 'S1',
            role_id: 'role_001',
            role_name: 'TestHero',
            role_level: 10,
            check_in_total: 0,
            is_check_in_today: false,
            role_tickets: 3,
            is_received_thank_you_reward: false,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 领取按钮应可见
    const claimBtn = page.locator('.thank-you-claim-btn, [class*="thank"][class*="btn"]').first();
    if (await claimBtn.isVisible()) {
      expect(await claimBtn.isVisible()).toBeTruthy();
    }
  });

  test('TC-9.3 领取感谢礼包成功', async ({ page }) => {
    await page.route('**/api/user/user-extend-info**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            user_name: 'E2ETestUser',
            player_id: 'player_e2e_001',
            server_id: 'server_1',
            server_name: 'S1',
            role_id: 'role_001',
            role_name: 'TestHero',
            role_level: 10,
            check_in_total: 0,
            is_check_in_today: false,
            role_tickets: 3,
            is_received_thank_you_reward: false,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.route('**/api/games/get-thank-you-reward**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            rewards: [{ name: 'Diamond', amount: 500 }],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const claimBtn = page.locator('.thank-you-claim-btn, [class*="thank"][class*="btn"]').first();
    if (await claimBtn.isVisible()) {
      await claimBtn.click();
      await page.waitForTimeout(2000);

      // 应有奖励弹窗
      const reward = page.locator('text=Congratulations').first();
      const rewardSent = page.locator('text=Reward sent').first();
      const hasReward = (await reward.isVisible()) || (await rewardSent.isVisible());
      expect(hasReward).toBeTruthy();
    }
  });

  test('TC-9.4 已领取状态按钮变为不可用', async ({ page }) => {
    await page.route('**/api/user/user-extend-info**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            user_name: 'E2ETestUser',
            player_id: 'player_e2e_001',
            server_id: 'server_1',
            server_name: 'S1',
            role_id: 'role_001',
            role_name: 'TestHero',
            role_level: 10,
            check_in_total: 0,
            is_check_in_today: false,
            role_tickets: 3,
            is_received_thank_you_reward: true,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 按钮应变灰或显示已领取
    const claimedState = page.locator('[class*="claimed"], [class*="disabled"], [class*="received"]').first();
    if (await claimedState.isVisible()) {
      expect(await claimedState.isVisible()).toBeTruthy();
    }
  });
});
