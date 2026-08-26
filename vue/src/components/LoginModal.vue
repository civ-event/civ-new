<template>
  <div
    v-show="visible"
    class="fcdg-login-host"
    aria-hidden="true"
  >
    <div ref="mountEl" class="fcdg-login-host__mount"></div>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { getLoginBoxOptions } from '../config/loginBox.js';
import { useUiStore } from '../stores/ui';
import { useUserStore } from '../stores/user';
import { useGlobalActions } from '../composables/useGlobalActions';
import { getErrorMessage } from '../utils/error';
import { mountFcdgLogin } from '../login/mountFcdgLogin.js';

const { t, locale } = useI18n();
const uiStore = useUiStore();
const userStore = useUserStore();
const { loginModalVisible: visible } = storeToRefs(uiStore);
const { openCharacterSelectModal } = useGlobalActions();

const mountEl = ref(null);
/** @type {null | (() => void)} */
let destroyIsland = null;
let submitting = false;
let mountVersion = 0;

function teardown() {
  if (destroyIsland) {
    destroyIsland();
    destroyIsland = null;
  }
}

async function handleLoginSuccess(payload) {
  if (submitting) return;
  const accessToken = payload?.data?.access_token;
  if (!accessToken) {
    uiStore.showToast(t('modal.loginFailed'), 'error');
    return;
  }

  submitting = true;
  uiStore.showLoading();
  try {
    await userStore.login({ accessToken });
    uiStore.closeLoginModal();
    uiStore.showToast(t('toast.loginSuccess'), 'success');
    await openCharacterSelectModal();
  } catch (error) {
    uiStore.showToast(getErrorMessage(error) || t('modal.loginFailed'), 'error');
  } finally {
    uiStore.hideLoading();
    submitting = false;
  }
}

watch(
  visible,
  async (open) => {
    const currentVersion = ++mountVersion;
    teardown();
    if (!open) return;
    await nextTick();
    if (!visible.value || currentVersion !== mountVersion || !mountEl.value) return;

    destroyIsland = mountFcdgLogin(mountEl.value, {
      options: getLoginBoxOptions(locale.value),
      onClose: () => uiStore.closeLoginModal(),
      onSuccess: handleLoginSuccess,
    });
  },
  { immediate: true },
);

watch(locale, async () => {
  const currentVersion = ++mountVersion;
  if (!visible.value) return;
  teardown();
  await nextTick();
  if (!visible.value || currentVersion !== mountVersion || !mountEl.value) return;
  destroyIsland = mountFcdgLogin(mountEl.value, {
    options: getLoginBoxOptions(locale.value),
    onClose: () => uiStore.closeLoginModal(),
    onSuccess: handleLoginSuccess,
  });
});

onBeforeUnmount(() => {
  teardown();
});
</script>

<style scoped>
.fcdg-login-host {
  position: fixed;
  inset: 0;
  z-index: 10050;
  pointer-events: none;
}

/* 对齐老项目 .login-box：视口垂直/水平居中 */
.fcdg-login-host__mount {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  display: flex;
  justify-content: center;
  pointer-events: auto;
}
</style>

<!--
  App.vue PSD 全局类名（.item / .text 等）会污染 fcdg-login-reg。
  仅在登录岛内重置冲突属性，不影响活动页其它节点。
-->
<style>
.fcdg-login-host .change-type .item {
  width: auto !important;
  height: auto !important;
  margin: 0 !important;
  background: none !important;
  background-image: none !important;
}

.fcdg-login-host .text,
.fcdg-login-host input.text {
  margin-top: 0 !important;
  font-family: inherit !important;
  font-weight: normal !important;
  line-height: normal !important;
  text-align: left !important;
  text-transform: none !important;
  white-space: normal !important;
  color: #555;
}

.fcdg-login-host .text span {
  font-weight: inherit !important;
}
</style>
