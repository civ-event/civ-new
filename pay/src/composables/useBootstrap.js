import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { parsePayUrlParams } from '../utils/urlParams';
import { useAppStore } from '../stores/app';
import { useUiStore } from '../stores/ui';
import { ensurePageAccess } from '../utils/ensurePageAccess';
import { usePackageStore } from '../stores/package';
import { useMockLogin } from './useMockLogin';
import { useI18n } from './useI18n';
import { applyDocumentLocale } from './useLangSwitch';

export function useBootstrap() {
  const route = useRoute();
  const appStore = useAppStore();
  const ui = useUiStore();
  const pkgStore = usePackageStore();
  const { t } = useI18n();
  const urlParams = ref(parsePayUrlParams());
  const ready = ref(false);
  const error = ref('');

  const { tryAutoLogin, inputRoleId, login, logout } = useMockLogin(urlParams);

  async function bootstrap() {
    ready.value = false;
    error.value = '';
    urlParams.value = parsePayUrlParams();
    inputRoleId.value = urlParams.value.roleId || '';
    appStore.setLocale(urlParams.value.locale);
    applyDocumentLocale(urlParams.value.locale);

    if (!urlParams.value.gid) {
      error.value = t('missingGid');
      ready.value = true;
      return;
    }

    ui.showLoading();
    try {
      await ensurePageAccess({
        merchantShopCode: urlParams.value.gid,
        merchantId: urlParams.value.merchantId,
        userId: '',
        jumpOnFail: true,
      });

      await pkgStore.loadPackages({
        merchantShopCode: urlParams.value.gid,
        lang: urlParams.value.lang,
        showTestPackage: urlParams.value.showTestPackage,
        userIp: urlParams.value.userIp,
      });

      await tryAutoLogin();
    } catch (e) {
      error.value = e.message || 'bootstrap failed';
    } finally {
      ui.hideLoading();
      ready.value = true;
    }
  }

  watch(
    () => route.fullPath,
    (path, prevPath) => {
      if (route.name !== 'pay') return;
      // 语言整页 reload 后不再特判；SPA 残留路径仍防抖
      if (
        prevPath &&
        path.replace(/([?&])lang=[^&]*/g, '$1').replace(/[?&]$/, '') ===
          prevPath.replace(/([?&])lang=[^&]*/g, '$1').replace(/[?&]$/, '')
      ) {
        const params = parsePayUrlParams();
        urlParams.value.lang = params.lang;
        urlParams.value.locale = params.locale;
        appStore.setLocale(params.locale);
        applyDocumentLocale(params.locale);
        return;
      }
      bootstrap();
    },
    { immediate: true },
  );

  return { urlParams, ready, error, bootstrap, inputRoleId, login, logout };
}
