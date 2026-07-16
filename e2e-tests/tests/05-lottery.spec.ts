import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks, scrollToElement } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 幸运转盘/抽奖冒烟测试
 */
test.describe('幸运转盘', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);
  });

  test('TC-5.1 幸运转盘模块正常展示', async ({ page }) => {
    const lotteryTitle = page.locator('text=Lucky Wheel').first();
    await expect(lotteryTitle).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-5.2 显示剩余抽奖券数量', async ({ page }) => {
    const ticketsText = page.locator('text=Lottery Tickets').first();
    await expect(ticketsText).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-5.3 抽奖一次成功', async ({ page }) => {
    // mock 抽奖接口
    await page.route('**/api/games/lottery-submit**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            rewards: [{ id: 7, name: 'Random Resource Chest', amount: 30 }],
            role_tickets: 2,
            lottery_gift_records: [
              { reward_name: 'Random Resource Chest x30', created_at: Math.floor(Date.now() / 1000) },
            ],
          },
        },
      });
    });

    // 点击抽奖按钮
    const drawBtn = page.locator('text=Draw X 1').first();
    if (await drawBtn.isVisible()) {
      await drawBtn.click();
      // 等待转盘动画完成
      await page.waitForTimeout(TIMEOUTS.ANIMATION);

      // 应弹出奖励提示
      const rewardDialog = page.locator('text=Congratulations').first();
      const rewardItem = page.locator('text=Resource Chest').first();
      const hasResult =
        (await rewardDialog.isVisible()) || (await rewardItem.isVisible());
      expect(hasResult).toBeTruthy();
    }
  });

  test('TC-5.4 抽奖券不足时提示', async ({ page }) => {
    // mock 用户无抽奖券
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
            role_tickets: 0,
            check_in_total: 0,
            is_check_in_today: false,
            placed: [[], [], [], []],
            bag: [],
          },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    const drawBtn = page.locator('text=Draw X 1').first();
    if (await drawBtn.isVisible()) {
      await drawBtn.click();
      await page.waitForTimeout(1500);

      // 应提示抽奖券不足
      const notEnough = page.locator('text=Not enough lottery tickets');
      const tipText = page.locator('text=not enough').first();
      const hasTip = (await notEnough.isVisible()) || (await tipText.isVisible());
      expect(hasTip).toBeTruthy();
    }
  });

  test('TC-5.5 抽奖券获取记录弹窗可打开', async ({ page }) => {
    const ticketRecordBtn = page.locator('text=LOTTERY TICKET ACQUISITION RECORD').first();
    if (await ticketRecordBtn.isVisible()) {
      await ticketRecordBtn.click();
      await page.waitForTimeout(1000);

      const recordTitle = page.locator('text=Lottery Ticket Record');
      await expect(recordTitle).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });

  test('TC-5.6 抽奖奖励记录弹窗可打开', async ({ page }) => {
    const rewardRecordBtn = page.locator('text=REWARDS RECORD').first();
    if (await rewardRecordBtn.isVisible()) {
      await rewardRecordBtn.click();
      await page.waitForTimeout(1000);

      const recordTitle = page.locator('text=Rewards Record');
      await expect(recordTitle).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });

  test('TC-5.7 抽奖规则弹窗可打开（移动端）', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-chrome', '仅移动端执行');

    const ruleBtn = page.locator('text=Event Rules').first();
    if (await ruleBtn.isVisible()) {
      await ruleBtn.click();
      await page.waitForTimeout(1000);

      const ruleContent = page.locator('text=Event Duration');
      await expect(ruleContent).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });
});
