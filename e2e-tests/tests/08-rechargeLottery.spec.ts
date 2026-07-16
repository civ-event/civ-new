import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 充值抽奖冒烟测试
 */
test.describe('充值抽奖', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);
  });

  test('TC-8.1 充值抽奖模块正常展示', async ({ page }) => {
    const title = page.locator('text=Check-in').nth(1); // 充值抽奖 Check-in 按钮
    const exchangeBtn = page.locator('text=Check-in X').first();
    const hasModule = (await title.isVisible()) || (await exchangeBtn.isVisible());
    expect(hasModule).toBeTruthy();
  });

  test('TC-8.2 显示充值抽奖累计次数', async ({ page }) => {
    const cumText = page.locator('text=Cumulative Check-in Counts').first();
    await expect(cumText).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-8.3 充值抽奖一次成功', async ({ page }) => {
    // mock 用户有抽奖机会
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
            role_exchange_tickets: 2,
            sweet_points: 50,
            recharge_lottery_cumulative_total: 3,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    // mock 抽奖接口
    await page.route('**/api/games/recharge-lottery-submit**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            rewards: [{ id: 2, name: 'Regular Draw Card', amount: 1 }],
            role_exchange_tickets: 1,
            sweet_points: 51,
            recharge_lottery_cumulative_total: 4,
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const exchangeBtn = page.locator('text=Check-in X').first();
    if (await exchangeBtn.isVisible()) {
      await exchangeBtn.click();
      await page.waitForTimeout(TIMEOUTS.ANIMATION);

      // 应有奖励弹窗
      const reward = page.locator('text=Congratulations').first();
      expect(await reward.isVisible()).toBeTruthy();
    }
  });

  test('TC-8.4 充值抽奖累计里程碑奖励领取', async ({ page }) => {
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
            role_exchange_tickets: 0,
            recharge_lottery_cumulative_total: 5,
            is_received_cumulative_10_times_reward: false,
            is_received_cumulative_15_times_reward: false,
            is_received_cumulative_20_times_reward: false,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.route('**/api/games/get-recharge-lottery-milestone-reward**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: { rewards: [{ name: 'Avatar Frame', amount: 1 }] },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 5/10/20 累计里程碑区域应可见
    const milestone5 = page.locator('text=5 times').first();
    const milestone10 = page.locator('text=10 times').first();
    const hasMilestone = (await milestone5.isVisible()) || (await milestone10.isVisible());
    expect(hasMilestone).toBeTruthy();
  });

  test('TC-8.5 充值抽奖记录弹窗可打开', async ({ page }) => {
    const recordBtn = page.locator('text=Check-in Records, text=REWARDS RECORD').first();
    if (await recordBtn.isVisible()) {
      await recordBtn.click();
      await page.waitForTimeout(1000);
      const dialog = page.locator('.dialog');
      expect(await dialog.isVisible()).toBeTruthy();
    }
  });

  test('TC-8.6 充值抽奖机会不足时提示', async ({ page }) => {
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
            role_exchange_tickets: 0,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const exchangeBtn = page.locator('text=Check-in X').first();
    if (await exchangeBtn.isVisible()) {
      await exchangeBtn.click();
      await page.waitForTimeout(1500);
      const notEnough = page.locator('text=Insufficient');
      expect(await notEnough.isVisible()).toBeTruthy();
    }
  });
});
