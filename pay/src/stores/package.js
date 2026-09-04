import { defineStore } from 'pinia';
import { fetchPackageList } from '../api/pay';
import { unwrapApiResponse } from '../utils/apiResponse';
import { adaptPackageList } from '../utils/adaptPackageList';
import { filterChannelsByRules } from '../config/channelRules';
import { MOCK_CHANNELS, MOCK_PACKAGES } from '../mock/payData';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const usePackageStore = defineStore('package', {
  state: () => ({
    channels: [],
    packages: [],
    selectedChannelId: null,
    selectedTierKey: null,
    loading: false,
    userCountryCode: '',
  }),

  getters: {
    visiblePackages(state) {
      if (!state.selectedChannelId) return [];
      return state.packages.filter((p) => p.channelIds.includes(state.selectedChannelId));
    },

    selectedPackage(state) {
      return state.packages.find((p) => p.tierKey === state.selectedTierKey) || null;
    },

    selectedAmount(state) {
      const pkg = state.packages.find((p) => p.tierKey === state.selectedTierKey);
      if (!pkg || !state.selectedChannelId) return null;
      return pkg.amountByChannel[state.selectedChannelId] || null;
    },

    checkoutPrice(state) {
      const pkg = state.packages.find((p) => p.tierKey === state.selectedTierKey);
      if (!pkg) return { price: '--', currency: '' };
      return { price: pkg.label, currency: pkg.currency };
    },
  },

  actions: {
    selectChannel(channelId) {
      this.selectedChannelId = channelId;
      const first = this.visiblePackages[0];
      this.selectedTierKey = first?.tierKey || null;
    },

    selectTier(tierKey) {
      this.selectedTierKey = tierKey;
    },

    initDefault() {
      const firstChannel = this.channels[0];
      if (firstChannel) this.selectChannel(firstChannel.id);
    },

    async loadPackages({
      merchantShopCode,
      platform = 'web',
      lang = 'en',
      showTestPackage = '',
      userIp = '',
    } = {}) {
      this.loading = true;
      try {
        if (USE_MOCK) {
          this.channels = filterChannelsByRules(MOCK_CHANNELS, {
            countryCode: this.userCountryCode,
            lang,
          });
          this.packages = MOCK_PACKAGES;
        } else {
          const payload = await fetchPackageList({
            merchantShopCode,
            platform,
            showGeo: 'yes',
            showUsdRate: true,
            showTestPackage: showTestPackage || undefined,
            userIp: userIp || undefined,
          });
          const result = unwrapApiResponse(payload);
          this.userCountryCode =
            result.country_code ||
            result.countryCode ||
            result.geo?.country_code ||
            '';
          const { channels, packages } = adaptPackageList(result.data || []);
          this.channels = filterChannelsByRules(channels, {
            countryCode: this.userCountryCode,
            lang,
          });
          this.packages = packages;
        }
        this.initDefault();
      } finally {
        this.loading = false;
      }
    },
  },
});
