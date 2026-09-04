/** URL ?lang= 与 store locale / i18n 字典 key 的对应 */
export const LANG_MAP = {
  en: 'en',
  de: 'de',
  es: 'es',
  fr: 'fr',
  pt: 'pt',
  ar: 'ar',
  ru: 'ru',
  zh: 'zh',
  tw: 'zh',
  'zh-tw': 'zh',
};

/** 与老 WAP 一致的 7 语切换列表（不含 zh，与线上一致） */
export const SUPPORTED_LOCALES = [
  { lang: 'en', label: 'English' },
  { lang: 'de', label: 'Deutsch' },
  { lang: 'es', label: 'Español' },
  { lang: 'fr', label: 'Français' },
  { lang: 'pt', label: 'Português' },
  { lang: 'ar', label: 'العربية' },
  { lang: 'ru', label: 'Русский' },
];

export const LOCALE_CODES = [...new Set([...Object.values(LANG_MAP), 'zh'])];

export function resolveLocale(langRaw = 'en') {
  const key = String(langRaw || 'en').toLowerCase();
  return LANG_MAP[key] || 'en';
}

export function resolveLangCode(langRaw = 'en') {
  const key = String(langRaw || 'en').toLowerCase();
  if (LANG_MAP[key]) return key === 'tw' || key === 'zh-tw' ? 'zh' : key;
  return 'en';
}
