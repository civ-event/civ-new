import { defineStore } from 'pinia';

export const useUiStore = defineStore('ui', {
  state: () => ({
    loading: false,
    toast: { message: '', type: 'info' },
    cashier: { visible: false, title: '', url: '', mode: 'blank' },
    faqVisible: false,
    helpVisible: false,
  }),
  actions: {
    showLoading() { this.loading = true; },
    hideLoading() { this.loading = false; },
    openCashier({ title, url, mode = 'iframe' }) {
      this.cashier = { visible: true, title, url, mode };
    },
    closeCashier() {
      this.cashier = { visible: false, title: '', url: '', mode: 'blank' };
    },
    openFaq() { this.faqVisible = true; },
    closeFaq() { this.faqVisible = false; },
    openHelp() { this.helpVisible = true; },
    closeHelp() { this.helpVisible = false; },
    showToast(message, type = 'info') {
      this.toast = { message, type };
      clearTimeout(this._t);
      this._t = setTimeout(() => {
        this.toast = { message: '', type: 'info' };
      }, 3000);
    },
  },
});
