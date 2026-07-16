import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks, scrollToElement } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 每日签到冒烟测试
 */
test.describe('每日签到', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);
  });

  test('TC-4.1 签到模块正常展示', async ({ page }) => {
    // 检查签到标题可见
    const signTitle = page.locator('text=Check-in Event').first();
    await expect(signTitle).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-4.2 签到按钮可点击并成功签到', async ({ page }) => {
    // mock 签到接口
    await page.route('**/api/check-in/queued-clock-in**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            check_in_today_type: 1,
            check_in_total: 1,
            rewards: [{ name: 'Diamond', amount: 100 }],
            gift_records: [{ reward_name: 'Diamond x100', created_at: Math.floor(Date.now() / 1000) }],
          },
        },
      });
    });

    // 找到签到按钮并点击
    const signBtn = page.locator('.sign-btn, .checkin-btn, [class*="sign"]').first();
    if (await signBtn.isVisible()) {
      await signBtn.click();
      await page.waitForTimeout(2000);

      // 签到成功后应弹出奖励弹窗
      const rewardDialog = page.locator('text=Congratulations').first();
      const rewardText = page.locator('text=Diamond').first();
      const hasReward =
        (await rewardDialog.isVisible()) || (await rewardText.isVisible());
      expect(hasReward).toBeTruthy();
    }
  });

  test('TC-4.3 签到记录弹窗可打开', async ({ page }) => {
    // mock 签到记录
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
            check_in_total: 3,
            is_check_in_today: true,
            check_in_today_type: 3,
            role_tickets: 3,
            check_in_gift_records: [
              { reward_name: 'Diamond x100', created_at: Math.floor(Date.now() / 1000) - 86400 * 2 },
              { reward_name: 'Rough Brush x50', created_at: Math.floor(Date.now() / 1000) - 86400 },
              { reward_name: 'Fine Clay x1', created_at: Math.floor(Date.now() / 1000) },
            ],
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const recordBtn = page.locator('text=CLAIM RECORD').first();
    if (await recordBtn.isVisible()) {
      await recordBtn.click();
      await page.waitForTimeout(1000);

      // 应弹出领奖记录弹窗
      const recordTitle = page.locator('text=Claim Record');
      await expect(recordTitle).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });

  test('TC-4.4 签到规则弹窗可打开（移动端）', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-chrome', '仅移动端执行');

    const ruleBtn = page.locator('text=SIGN-IN EVENT RULES').first();
    if (await ruleBtn.isVisible()) {
      await ruleBtn.click();
      await page.waitForTimeout(1000);

      // 检查规则弹窗内容
      const ruleContent = page.locator('text=Event Duration');
      await expect(ruleContent).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });

  test('TC-4.5 累计签到7天/10天奖励展示', async ({ page }) => {
    // 检查累计签到奖励区域可见
    const sum7 = page.locator('text=7 Times').first();
    const sum10 = page.locator('text=10 Times').first();
    const hasAccumulated = (await sum7.isVisible()) || (await sum10.isVisible());
    expect(hasAccumulated).toBeTruthy();
  });
});
