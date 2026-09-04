/** FAQ / 合规链接（对标 develop language/mpopen） */
const FAQ_BY_LANG = {
  en: 'https://www.popepoch.com/faq',
  de: 'https://www.popepoch.com/faq',
  es: 'https://www.popepoch.com/faq',
  fr: 'https://www.popepoch.com/faq',
  pt: 'https://www.popepoch.com/faq',
  ar: 'https://www.popepoch.com/faq',
  ru: 'https://www.popepoch.com/faq',
  zh: 'https://www.popepoch.com/faq',
};

export const PRIVACY_POLICY_URL =
  import.meta.env.VITE_PRIVACY_POLICY_URL ||
  'https://profile.nex-wave-tech.com/static-page/privacy-policy-en.html';

export const TERMS_URL =
  'https://profile.nex-wave-tech.com/static-page/terms-of-service-en.html';

export const PRIVACY_SETTINGS_URL =
  'https://profile.nex-wave-tech.com/static-page/privacy-control-en.html';

export function getFaqUrl(lang = 'en') {
  const fromEnv = import.meta.env.VITE_FAQ_URL;
  if (fromEnv) return fromEnv;
  return FAQ_BY_LANG[lang] || FAQ_BY_LANG.en;
}
