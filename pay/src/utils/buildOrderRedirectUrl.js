/** 2 位语言码，与旧版 lang2 对齐 */
const LANG2 = {
  en: 'en', de: 'de', es: 'es', fr: 'fr', pt: 'pt',
  ar: 'ar', ru: 'ru', zh: 'zh', tw: 'zh', 'zh-tw': 'zh',
};

export function buildOrderRedirectUrl(orderId, lang = 'en') {
  const base = import.meta.env.VITE_ORDER_CALLBACK_BASE
    || 'https://channel.pay.nex-wave-tech.com/page/redirect/index';
  const lang2 = LANG2[String(lang).toLowerCase()] || 'en';
  const sep = base.includes('?') ? '&' : '?';
  // 旧版用 oid，不是 order_id
  if (base.includes('@oid@')) {
    return base.replace('@oid@', encodeURIComponent(orderId)) + `&lang=${lang2}`;
  }
  return `${base}${sep}oid=${encodeURIComponent(orderId)}&lang=${lang2}`;
}
