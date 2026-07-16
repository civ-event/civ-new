import { Page, Route } from '@playwright/test';
import { API_PATHS } from './constants';

/**
 * API Mock 工具
 * 用于在不依赖真实后端时模拟 API 响应
 */

/** 模拟用户信息响应 */
export const mockUserInfo = {
  code: 200,
  data: {
    user_name: 'TestUser',
    player_id: 'test_player_001',
    server_id: 'server_1',
    server_name: 'Test Server',
    role_id: 'role_001',
    role_name: 'TestHero',
    role_level: 10,
    check_in_total: 0,
    is_check_in_today: false,
    check_in_today_type: 1,
    role_tickets: 3,
    role_exchange_tickets: 0,
    recharged_num: 0,
    sweet_points: 0,
    recharge_total: 0,
    is_received_499_reward: false,
    is_received_999_reward: false,
    is_received_1999_reward: false,
    is_received_2999_reward: false,
    is_received_4999_reward: false,
    is_received_9999_reward: false,
    is_received_cumulative_10_times_reward: false,
    is_received_cumulative_15_times_reward: false,
    is_received_cumulative_20_times_reward: false,
    is_received_thank_you_reward: false,
    is_received_accumulated_7_reward: false,
    is_received_accumulated_10_reward: false,
    is_received_coupons: false,
    recharge_lottery_cumulative_total: 0,
    placed: [[], [], [], []],
    bag: [],
    puzzle_tasks_status: {
      checkIn: false,
      shareFBGroup: false,
      visitRecharge: false,
      shareEvent: false,
    },
  },
};

/** 模拟签到成功响应 */
export const mockSignInSuccess = {
  code: 200,
  data: {
    check_in_today_type: 1,
    check_in_total: 1,
    rewards: [{ name: 'Diamond', amount: 100 }],
  },
};

/** 模拟抽奖成功响应 */
export const mockLotterySuccess = {
  code: 200,
  data: {
    rewards: [{ id: 3, name: 'Basic Brush', amount: 10 }],
    role_tickets: 2,
  },
};

/** 模拟时间戳响应 */
export const mockTimestamp = {
  code: 200,
  data: {
    timestamp: Math.floor(Date.now() / 1000),
    formatted_time: new Date().toISOString(),
  },
};

/** 模拟活动时间配置 */
export const mockTimeConfig = {
  code: 200,
  data: {
    sign_activity_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
    wheel_activity_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
    coupon_validity_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
    recharge_lottery_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
    recharge_reward_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
    thank_you_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
    puzzle_time: '2025-01-01 00:00:00 ~ 2026-12-31 23:59:59',
  },
};

/**
 * 设置所有 API mock（完全脱离后端运行）
 */
export async function setupAllMocks(page: Page): Promise<void> {
  await page.route('**/api/time/get-timestamp**', async (route: Route) => {
    await route.fulfill({ json: mockTimestamp });
  });

  await page.route('**/api/activities/time-config**', async (route: Route) => {
    await route.fulfill({ json: mockTimeConfig });
  });

  await page.route('**/api/user/user-extend-info**', async (route: Route) => {
    await route.fulfill({ json: mockUserInfo });
  });

  await page.route('**/api/check-in/queued-clock-in**', async (route: Route) => {
    await route.fulfill({ json: mockSignInSuccess });
  });

  await page.route('**/api/games/lottery-submit**', async (route: Route) => {
    await route.fulfill({ json: mockLotterySuccess });
  });
}

/**
 * 拦截指定 API 并返回自定义响应
 */
export async function mockAPI(page: Page, urlPattern: string, response: object): Promise<void> {
  await page.route(`**${urlPattern}**`, async (route: Route) => {
    await route.fulfill({ json: response });
  });
}

/**
 * 等待指定 API 请求完成
 */
export async function waitForAPI(page: Page, urlPattern: string, timeout = 15000) {
  return page.waitForResponse(
    (resp) => resp.url().includes(urlPattern) && resp.status() === 200,
    { timeout }
  );
}
