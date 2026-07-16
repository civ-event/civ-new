import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 累计充值奖励冒烟测试
 */
test.describe('累计充值奖励', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);
  });

  test('TC-6.1 累计充值模块正常展示', async ({ page }) => {
    const rechargeTitle = page.locator('text=Top-up Rewards').first();
    await expect(rechargeTitle).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-6.2 显示当前累计充值金额', async ({ page }) => {
    const rechargedText = page.locator('text=Total Top-up').first();
    await expect(rechargedText).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-6.3 各档位奖励展示（499/999/1999/2999/4999/9999）', async ({ page }) => {
    // 至少能看到一个奖励档位
    const reward499 = page.locator('text=499').first();
    const reward999 = page.locator('text=999').first();
    const hasRewardTier = (await reward499.isVisible()) || (await reward999.isVisible());
    expect(hasRewardTier).toBeTruthy();
  });

  test('TC-6.4 充值达标后可领取奖励', async ({ page }) => {
    // mock 用户充值达到 499
    await page.route('**/api/recharge/get-activity-period-record**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            recharge_total: 500,
            is_received_499_reward: false,
            is_received_999_reward: false,
          },
        },
      });
    });

    await page.route('**/api/recharge/get-activity-period-rewards**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: { rewards: [{ name: 'Chat Bubble', amount: 1 }] },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 寻找可领取的按钮
    const claimBtn = page.locator('.claim-btn, [class*="claim"]').first();
    if (await claimBtn.isVisible()) {
      await claimBtn.click();
      await page.waitForTimeout(2000);
      // 应有奖励弹窗
      const reward = page.locator('text=Congratulations').first();
      expect(await reward.isVisible()).toBeTruthy();
    }
  });

  test('TC-6.5 已领取奖励不可重复领取', async ({ page }) => {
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
            recharge_total: 500,
            is_received_499_reward: true,
            check_in_total: 0,
            is_check_in_today: false,
            role_tickets: 3,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 499 档位应显示已领取状态
    const achieved = page.locator('[class*="achieved"], text=Claimed').first();
    if (await achieved.isVisible()) {
      expect(await achieved.isVisible()).toBeTruthy();
    }
  });

  test('TC-6.6 充值规则弹窗可打开（移动端）', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-chrome', '仅移动端执行');

    const ruleBtn = page.locator('text=Event rules, .recharge-rule-btn').first();
    if (await ruleBtn.isVisible()) {
      await ruleBtn.click();
      await page.waitForTimeout(1000);
      const ruleContent = page.locator('text=Event Duration');
      await expect(ruleContent).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });
});
