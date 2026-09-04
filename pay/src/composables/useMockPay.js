import { useUserStore } from '../stores/user';
import { usePackageStore } from '../stores/package';
import { useUiStore } from '../stores/ui';
import { mockPlaceOrder } from '../mock/payData';
import { useI18n } from './useI18n';
import { usePayResultNavigation } from './usePayResultNavigation';

export function useMockPay() {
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
      const res = await mockPlaceOrder();
      sessionStorage.setItem('last_order_id', res.order_id);

      if (amount?.redirectType === 'popup') {
        ui.openCashier({
          title: t('mockCashier'),
          url: res.cashier_url,
          mode: 'iframe',
        });
      } else {
        goToResult(res.order_id);
      }
    } finally {
      ui.hideLoading();
    }
  }

  return { submitPay };
}
