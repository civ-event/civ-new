import { onMounted, onUnmounted, ref } from 'vue';
import { useUiStore } from '../stores/ui';
import { useI18n } from './useI18n';
import {
  isChromiumBrowser,
  isIosLike,
  isStandaloneMode,
} from '../utils/pwaEnv';
import {
  getDeferredInstallPrompt,
  onInstallPromptChange,
  promptInstall,
} from '../pwa/installPrompt';

export function useAddToHomeScreen() {
  const visible = ref(false);
  const iosHintOpen = ref(false);
  const canNativeInstall = ref(false);
  const ui = useUiStore();
  const { t } = useI18n();

  let unsubscribe = () => {};

  function syncPromptState(prompt) {
    canNativeInstall.value = Boolean(prompt);
    updateVisibility();
  }

  function updateVisibility() {
    visible.value = !isStandaloneMode();
  }

  onMounted(() => {
    if (isStandaloneMode()) return;

    syncPromptState(getDeferredInstallPrompt());
    unsubscribe = onInstallPromptChange(syncPromptState);
  });

  onUnmounted(() => {
    unsubscribe();
  });

  function showInstallFallback() {
    if (isIosLike()) {
      iosHintOpen.value = true;
      return;
    }
    if (isChromiumBrowser()) {
      ui.showToast(t('addToHomeRefresh'), 'info');
      return;
    }
    ui.showToast(t('addToHomeUnavailable'), 'info');
  }

  async function install() {
    const outcome = await promptInstall();

    if (outcome === 'accepted') {
      visible.value = false;
      return;
    }

    if (outcome === 'dismissed') return;

    showInstallFallback();
  }

  function closeIosHint() {
    iosHintOpen.value = false;
  }

  return {
    visible,
    iosHintOpen,
    canNativeInstall,
    install,
    closeIosHint,
  };
}
