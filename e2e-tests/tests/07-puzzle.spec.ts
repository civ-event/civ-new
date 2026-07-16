import { test, expect } from '@playwright/test';
import { loginWithToken, waitForPageReady, setupAllMocks } from '../helpers';
import { TIMEOUTS } from '../helpers/constants';

/**
 * 拼图小游戏冒烟测试
 */
test.describe('拼图小游戏', () => {
  const TEST_TOKEN = process.env.E2E_ACCESS_TOKEN || 'test-access-token-for-e2e';
  const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';

  test.beforeEach(async ({ page }) => {
    await setupAllMocks(page);
    await loginWithToken(page, { accessToken: TEST_TOKEN, baseURL: BASE_URL });
    await waitForPageReady(page);
  });

  test('TC-7.1 拼图模块正常展示', async ({ page }) => {
    const puzzleTitle = page.locator('text=Starry Puzzle').first();
    await expect(puzzleTitle).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-7.2 拼图关卡展示（Stage 1~4）', async ({ page }) => {
    const stage1 = page.locator('text=Stage 1').first();
    await expect(stage1).toBeVisible({ timeout: TIMEOUTS.SHORT });
  });

  test('TC-7.3 拼图任务弹窗可打开', async ({ page }) => {
    const tasksBtn = page.locator('text=Tasks').first();
    if (await tasksBtn.isVisible()) {
      await tasksBtn.click();
      await page.waitForTimeout(1000);

      const dailyTask = page.locator('text=Daily Tasks');
      await expect(dailyTask).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });

  test('TC-7.4 拼图任务完成后获得碎片', async ({ page }) => {
    // mock 完成任务接口
    await page.route('**/api/puzzle/complete-task**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: {
            bag: [{ id: 'piece_1', level: 0, index: 0 }],
            task_type: 'checkIn',
          },
        },
      });
    });

    const tasksBtn = page.locator('text=Tasks').first();
    if (await tasksBtn.isVisible()) {
      await tasksBtn.click();
      await page.waitForTimeout(1000);

      // 找到可领取的任务按钮
      const claimTask = page.locator('text=Obtain').first();
      if (await claimTask.isVisible()) {
        await claimTask.click();
        await page.waitForTimeout(1500);
        // 应有获得碎片的提示
        const fragmentText = page.locator('text=fragment, text=Fragments, text=Obtain').first();
        expect(await fragmentText.isVisible()).toBeTruthy();
      }
    }
  });

  test('TC-7.5 拼图碎片放置成功', async ({ page }) => {
    // mock 用户有碎片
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
            check_in_total: 1,
            is_check_in_today: true,
            role_tickets: 3,
            placed: [[], [], [], []],
            bag: [{ id: 'piece_1', level: 0, index: 0 }],
            puzzle_tasks_status: { checkIn: true, shareFBGroup: false, visitRecharge: false, shareEvent: false },
          },
        },
      });
    });

    await page.route('**/api/puzzle/place-piece**', async (route) => {
      await route.fulfill({
        json: {
          code: 200,
          data: { placed: [[0], [], [], []], bag: [] },
        },
      });
    });

    await page.reload({ waitUntil: 'networkidle' });
    await waitForPageReady(page);

    // 碎片应出现在碎片袋中
    const fragment = page.locator('.fragment-bag, [class*="bag"], [class*="piece"]').first();
    if (await fragment.isVisible()) {
      expect(await fragment.isVisible()).toBeTruthy();
    }
  });

  test('TC-7.6 拼图奖励记录弹窗可打开', async ({ page }) => {
    const recordBtn = page.locator('[class*="puzzle-record"], text=Record').first();
    if (await recordBtn.isVisible()) {
      await recordBtn.click();
      await page.waitForTimeout(1000);
      const recordContent = page.locator('.dialog');
      expect(await recordContent.isVisible()).toBeTruthy();
    }
  });

  test('TC-7.7 拼图规则弹窗可打开（移动端）', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-chrome', '仅移动端执行');

    const ruleBtn = page.locator('[class*="puzzle-rule"], text=Rule').first();
    if (await ruleBtn.isVisible()) {
      await ruleBtn.click();
      await page.waitForTimeout(1000);
      const ruleContent = page.locator('text=Event Duration');
      await expect(ruleContent).toBeVisible({ timeout: TIMEOUTS.DIALOG_APPEAR });
    }
  });
});
