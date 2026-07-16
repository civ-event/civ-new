import { Page } from '@playwright/test';

/**
 * 认证相关辅助工具
 * 模拟第三方登录后设置 accessToken 到 localStorage
 */

export interface AuthConfig {
  /** 测试用 accessToken（从后端获取或使用固定的测试 token） */
  accessToken: string;
  /** 基础 URL */
  baseURL: string;
}

/**
 * 模拟用户登录状态
 * 通过直接设置 localStorage 中的 accessToken 来绕过第三方 OAuth 登录流程
 */
export async function loginWithToken(page: Page, config: AuthConfig): Promise<void> {
  // 先访问页面以确保 localStorage 可用
  await page.goto(config.baseURL + '/en', { waitUntil: 'domcontentloaded' });

  // 设置 accessToken 到 localStorage
  await page.evaluate((token: string) => {
    localStorage.setItem('accessToken', token);
  }, config.accessToken);

  // 刷新页面以使 token 生效
  await page.reload({ waitUntil: 'networkidle' });
}

/**
 * 通过 API 模拟登录获取 token
 * 调用后端 login-and-bind-roles 接口
 */
export async function loginViaAPI(page: Page, params: {
  baseURL: string;
  apiURL: string;
  provider: string;
  providerToken: string;
  source: string;
}): Promise<string> {
  const response = await page.request.put(`${params.apiURL}/api/oauth/login-and-bind-roles`, {
    data: {
      provider: params.provider,
      token: params.providerToken,
      source: params.source,
    },
  });

  const data = await response.json();
  const accessToken = data.data?.access_token || data.access_token || '';

  if (accessToken) {
    await page.evaluate((token: string) => {
      localStorage.setItem('accessToken', token);
    }, accessToken);
  }

  return accessToken;
}

/**
 * 清除登录状态
 */
export async function logout(page: Page): Promise<void> {
  await page.evaluate(() => {
    localStorage.removeItem('accessToken');
  });
}

/**
 * 检查是否已登录（通过页面元素判断）
 */
export async function isLoggedIn(page: Page): Promise<boolean> {
  // 检查是否有退出登录按钮或角色切换按钮
  const logoutBtn = page.locator('text=Logout');
  const switchRoleBtn = page.locator('text=Switch Character');
  return (await logoutBtn.isVisible()) || (await switchRoleBtn.isVisible());
}
