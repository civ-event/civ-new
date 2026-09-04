import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { messages } from '../i18n/messages';
import { useAppStore } from '../stores/app';

export function useI18n() {
  const { locale } = storeToRefs(useAppStore());

  function t(key, vars = {}) {
    const dict = messages[locale.value] || messages.en;
    let text = dict[key] ?? messages.en[key] ?? key;
    Object.entries(vars).forEach(([name, value]) => {
      text = text.replace(`{${name}}`, String(value));
    });
    return text;
  }

  return { t, locale: computed(() => locale.value) };
}
