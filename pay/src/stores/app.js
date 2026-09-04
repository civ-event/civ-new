import { defineStore } from 'pinia';
import { LOCALE_CODES, resolveLocale } from '../i18n/supportedLocales';

export const useAppStore = defineStore('app', {
  state: () => ({
    locale: 'en',
  }),
  actions: {
    setLocale(localeOrLang) {
      const locale = resolveLocale(localeOrLang);
      this.locale = LOCALE_CODES.includes(locale) ? locale : 'en';
    },
  },
});
