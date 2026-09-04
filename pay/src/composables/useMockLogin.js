import { ref } from 'vue';
import { useUserStore } from '../stores/user';
import { useUiStore } from '../stores/ui';
import { useI18n } from './useI18n';
import { getCookie, ROLE_ID_COOKIE } from '../utils/cookies';
import { ensurePageAccess } from '../utils/ensurePageAccess';

export function useMockLogin(urlParams) {
  const userStore = useUserStore();
  const ui = useUiStore();
  const { t } = useI18n();
  const inputRoleId = ref(urlParams.value.roleId || '');

  async function afterLoginAccessCheck() {
    if (!userStore.role?.player_id) return;
    try {
      await ensurePageAccess({
        merchantShopCode: urlParams.value.gid,
        merchantId: urlParams.value.merchantId,
        userId: userStore.role.player_id,
        serverId: userStore.role.server_id,
        jumpOnFail: true,
      });
    } catch (e) {
      // 仅明确风控拒绝时清登录；网络抖动不踢掉已登录态
      const code = e?.code || e?.message || '';
      if (
        code === 'pay_reversal' ||
        code === 'forbidden_access_page' ||
        code === 'pay_not_reversal' ||
        code === 'Access denied'
      ) {
        userStore.logout();
        throw new Error('ACCESS_DENIED');
      }
    }
  }

  async function login() {
    const roleId = inputRoleId.value.trim();
    if (!roleId) return;
    ui.showLoading();
    try {
      await userStore.loginByRoleId(roleId, urlParams.value.gid);
      await afterLoginAccessCheck();
      urlParams.value.roleId = roleId;
      ui.showToast(t('loginSuccess'), 'success');
    } catch (e) {
      if (e.message === 'ACCESS_DENIED') {
        ui.showToast(t('accessDenied') || 'Access denied', 'error');
      } else {
        ui.showToast(
          t(userStore.loginError === 'ROLE_NOT_FOUND' ? 'roleNotFound' : 'loginFailed'),
          'error',
        );
      }
    } finally {
      ui.hideLoading();
    }
  }

  function logout() {
    userStore.logout();
    inputRoleId.value = '';
    urlParams.value.roleId = '';
  }

  /**
   * 对齐旧站 checkUrlRoleId：URL role_id 优先，否则 cookie role_id
   */
  async function tryAutoLogin() {
    const fromUrl = (urlParams.value.roleId || '').trim();
    const fromCookie = (getCookie(ROLE_ID_COOKIE) || '').trim();
    const roleId = fromUrl || fromCookie;
    if (!roleId) return;

    inputRoleId.value = roleId;
    try {
      await userStore.loginByRoleId(roleId, urlParams.value.gid);
      await afterLoginAccessCheck();
      urlParams.value.roleId = roleId;
    } catch {
      /* 无效角色保持未登录 */
    }
  }

  return { inputRoleId, login, logout, tryAutoLogin };
}
