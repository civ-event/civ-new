import { useAppStore } from '../stores/app';
import { parsePayUrlParams, buildPayUrlQuery } from '../utils/urlParams';
import { resolveLocale } from '../i18n/supportedLocales';

export function applyDocumentLocale(locale) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const langAttr = locale === 'ar' ? 'ar' : locale;
  document.documentElement.lang = langAttr;
  document.documentElement.dir = dir;
  if (document.body) document.body.dir = dir;
}

/**
 * 对齐旧站：语言切换整页 reload（带齐 query）
 * @param {import('vue').Ref<object>|null} urlParamsRef
 */
export function useLangSwitch(urlParamsRef = null) {
  const appStore = useAppStore();

  function applyLang(langCode) {
    const locale = resolveLocale(langCode);
    appStore.setLocale(locale);
    applyDocumentLocale(locale);

    const current = urlParamsRef?.value || parsePayUrlParams();
    const next = {
      ...current,
      lang: langCode,
      locale,
    };
    const query = buildPayUrlQuery(next);
    const qs = new URLSearchParams(query).toString();
    window.location.href = `${window.location.pathname}?${qs}`;
  }

  function currentLangCode() {
    return urlParamsRef?.value?.lang || parsePayUrlParams().lang || 'en';
  }

  return { applyLang, currentLangCode, applyDocumentLocale };
}
