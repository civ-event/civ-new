/**
 * 测试服 channel_logo / dns_object_url 常 403 或为空。
 * 对齐旧站 SelectChannelFirstShop 的生产 CDN 兜底。
 */

/** ruleKey = channel_code>channel_sub_code */
export const FALLBACK_CHANNEL_LOGOS = {
  'paypal>': 'https://res.pay.mars.games/paypal_20200605162835',
  'stripe>': 'https://res.pay.mars.games/stripe_20251119180023',
  'xsolla>3431': 'https://res.pay.mars.games/xsolla_3431_20250901182207',
  'xsolla>3175': 'https://res.pay.mars.games/xsolla_3175_20250901182231',
  'xsolla>3679': 'https://res.pay.mars.games/xsolla_3679_20250901182250',
  'paymentwalloasis>alipay': 'https://res.pay.mars.games/undefined_20221118163201',
};

/** key = String(virtual_goods) */
export const FALLBACK_PACKAGE_ICONS = {
  499: 'https://res.pay.mars.games/ef8df03a-9ad3-11f1-88d3-0242ac110004_20260818151047.png',
  999: 'https://res.pay.mars.games/d3adfaea-a14a-11f1-946f-0242ac110009_20260826203657.png',
  1499: 'https://res.pay.mars.games/dc50cc4a-a14a-11f1-8b76-0242ac110009_20260826203712.png',
  1999: 'https://res.pay.mars.games/e86c9bf8-a14a-11f1-9ad5-0242ac110009_20260826203732.png',
  2999: 'https://res.pay.mars.games/f192f13c-a14a-11f1-a9c6-0242ac110009_20260826203747.png',
  4999: 'https://res.pay.mars.games/fc91458e-a14a-11f1-8cfb-0242ac110005_20260826203806.png',
  9999: 'https://res.pay.mars.games/0ab76fbc-a14b-11f1-85d8-0242ac110009_20260826203829.png',
  19999: 'https://res.pay.mars.games/12962b42-a14b-11f1-8d72-0242ac110009_20260826203843.png',
  49999: 'https://res.pay.mars.games/1a9e77e0-a14b-11f1-b990-0242ac110002_20260826203856.png',
};

export function resolveChannelLogo(channel = {}) {
  const ruleKey = channel.ruleKey || `${channel.channelCode || ''}>${channel.channelSubCode || ''}`;
  if (FALLBACK_CHANNEL_LOGOS[ruleKey]) return FALLBACK_CHANNEL_LOGOS[ruleKey];
  const logo = channel.logo || channel.channel_logo || '';
  if (!logo || typeof logo !== 'string') return '';
  const trimmed = logo.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  return trimmed;
}

export function resolvePackageIcon(pkg = {}) {
  const primary = pkg.eventLogo || pkg.objectUrl || pkg.dns_object_url || '';
  if (primary && /^https?:\/\//i.test(primary)) return primary;
  const key = String(pkg.virtualGoods ?? pkg.virtual_goods ?? '');
  return FALLBACK_PACKAGE_ICONS[key] || '';
}
