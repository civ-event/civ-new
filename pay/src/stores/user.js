import { defineStore } from 'pinia';
import { fetchRoleInfo } from '../api/pay';
import { unwrapApiResponse } from '../utils/apiResponse';
import { adaptRoleInfo } from '../utils/adaptRoleInfo';
import { mockFetchRole } from '../mock/payData';
import {
  ROLE_ID_COOKIE,
  clearCookie,
  isCookieConsentAllowed,
  setCookie,
} from '../utils/cookies';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const useUserStore = defineStore('user', {
  state: () => ({
    role: null,
    loginError: '',
  }),
  getters: {
    isLoggedIn: (s) => Boolean(s.role?.role_id),
    displayName: (s) => s.role?.role_name || '',
  },
  actions: {
    persistRoleCookie() {
      if (!this.role?.role_id) return;
      if (!isCookieConsentAllowed()) return;
      setCookie(ROLE_ID_COOKIE, this.role.role_id);
    },

    async loginByRoleId(roleId, merchantShopCode) {
      this.loginError = '';
      const id = String(roleId || '').trim();
      if (!id) {
        this.loginError = 'LOGIN_FAILED';
        throw new Error('LOGIN_FAILED');
      }

      try {
        if (USE_MOCK) {
          this.role = await mockFetchRole(id);
          this.persistRoleCookie();
          return;
        }

        const payload = await fetchRoleInfo({
          merchantShopCode,
          roleId: id,
        });
        const result = unwrapApiResponse(payload);
        const role = adaptRoleInfo(result);

        if (!role.role_id) {
          const err = new Error('ROLE_NOT_FOUND');
          err.code = 'ROLE_NOT_FOUND';
          throw err;
        }

        this.role = role;
        this.persistRoleCookie();
      } catch (e) {
        this.role = null;
        const msg = (e.message || '').toLowerCase();
        const isNotFound =
          e.code === 'ROLE_NOT_FOUND' ||
          msg.includes('not found') ||
          msg.includes('不存在');

        this.loginError = isNotFound ? 'ROLE_NOT_FOUND' : 'LOGIN_FAILED';
        throw e;
      }
    },

    logout() {
      this.role = null;
      this.loginError = '';
      clearCookie(ROLE_ID_COOKIE);
    },
  },
});
