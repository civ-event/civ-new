import { defineStore } from 'pinia';
import {
  fetchSession,
  fetchRoles,
  login as loginApi,
  logout as logoutApi,
  selectRole as selectRoleApi,
} from '../api/user';

const TOKEN_KEY = 'accessToken';

function applySession(store, data) {
  store.isLoggedIn = Boolean(data?.isLoggedIn);
  store.token = data?.token ?? null;
  store.userName = data?.userName ?? null;
  store.role = data?.role ?? null;
  if (store.token) {
    localStorage.setItem(TOKEN_KEY, store.token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('civ_event_token');
  }
  store.loaded = true;
}

export const useUserStore = defineStore('user', {
  state: () => ({
    loaded: false,
    isLoggedIn: false,
    token: null,
    userName: null,
    role: null,
    roles: [],
  }),
  getters: {
    hasRole: (state) => Boolean(state.role?.roleId),
    canParticipate: (state) => state.isLoggedIn && state.role && state.role.level >= 5,
    displayName: (state) => state.userName || state.role?.roleName || '',
  },
  actions: {
    async loadSession() {
      const data = await fetchSession();
      applySession(this, data);
    },
    async login(payload = {}) {
      // legacyLogin 已完成 login-and-bind-roles + 累充拉取，这里直接灌会话，避免再 loadSession
      const data = await loginApi(payload);
      applySession(this, {
        isLoggedIn: true,
        token: data.token,
        userName: data.userName ?? null,
        role: data.role ?? null,
      });
      return data;
    },
    async loadRoles() {
      const data = await fetchRoles();
      this.roles = data.roles ?? [];
      return this.roles;
    },
    async selectRole(roleId) {
      // legacySelectRole 已更新角色缓存与累充，勿再 loadSession（会重复 login-and-bind-roles）
      const data = await selectRoleApi({ roleId });
      this.role = data.role;
      return data.role;
    },
    setRole(role) {
      this.role = role;
    },
    async logout() {
      try {
        await logoutApi();
      } catch {
        // 本地也要清登录态
      }
      this.isLoggedIn = false;
      this.token = null;
      this.userName = null;
      this.role = null;
      this.roles = [];
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem('civ_event_token');
    },
  },
});
