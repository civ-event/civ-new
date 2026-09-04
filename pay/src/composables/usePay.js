import { useUserStore } from '../stores/user';
import { usePackageStore } from '../stores/package';
import { useUiStore } from '../stores/ui';
import { placeOrder } from '../api/pay';
import { unwrapApiResponse } from '../utils/apiResponse';
import { buildOrderBody } from '../utils/buildOrderBody';
import { mockPlaceOrder } from '../mock/payData';
import { useI18n } from './useI18n';
import { usePayResultNavigation } from './usePayResultNavigation';
import { buildOrderRedirectUrl } from '../utils/buildOrderRedirectUrl';
import { jumpByAccessError } from '../config/payLinks';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export function usePay(urlParams) {
  const userStore = useUserStore();
  const pkgStore = usePackageStore();
  const ui = useUiStore();
  const { t } = useI18n();
  const { goToResult } = usePayResultNavigation();

  async function submitPay() {
    if (!userStore.isLoggedIn) {
      ui.showToast(t('pleaseLoginFirst'), 'error');
      return;
    }
    if (!pkgStore.selectedChannelId) {
      ui.showToast(t('selectPayment'), 'error');
      return;
    }
    if (!pkgStore.selectedTierKey) {
      ui.showToast(t('selectTier'), 'error');
      return;
    }

    const amount = pkgStore.selectedAmount;
    ui.showLoading();
    try {
      let result;
      if (USE_MOCK) {
        result = await mockPlaceOrder();
        sessionStorage.setItem('last_order_id', result.order_id);
        if (amount?.redirectType === 'popup') {
          ui.openCashier({ title: t('payNow'), url: result.cashier_url, mode: 'iframe' });
        } else {
          goToResult(result.order_id);
        }
        return;
      }

      const payload = await placeOrder(buildOrderBody({
        merchantShopCode: urlParams.value.gid,
        role: userStore.role,
        amount,
        urlParams: urlParams.value,
      }));
      result = unwrapApiResponse(payload);
      sessionStorage.setItem('last_order_id', result.order_id);

      const channel = pkgStore.channels.find((c) => c.id === pkgStore.selectedChannelId);
      const redirectUrl = buildOrderRedirectUrl(result.order_id, urlParams.value.lang);

      if (channel?.channelCode === 'windows') {
        ui.showToast('Windows Store not supported on web', 'error');
        return;
      }

      if (channel?.redirectType === 'popup') {
        ui.openCashier({ title: t('payNow'), url: redirectUrl, mode: 'iframe' });
        return;
      }

      window.location.href = redirectUrl;
    } catch (e) {
      const code =
        e.payload?.result?.error_code ||
        e.payload?.exception?.extra ||
        e.payload?.message ||
        e.code ||
        '';
      const jumped = jumpByAccessError(code, {
        serverId: userStore.role?.server_id,
        userId: userStore.role?.player_id,
        gameCode: urlParams.value.gid,
        merchantId: urlParams.value.merchantId,
      });
      if (jumped) return;
      ui.showToast(e.message || t('loginFailed'), 'error');
    } finally {
      ui.hideLoading();
    }
  }

  return { submitPay };
}
