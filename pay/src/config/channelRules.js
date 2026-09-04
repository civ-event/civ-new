/**
 * 对标 develop config.showChannelRules
 * 元素格式：channel_code>channel_sub_code（如 paypal>、xsolla>3175）
 */
export const SHOW_CHANNEL_RULES = {
  default: [
    'paypal>',
    'stripe>',
    'xsolla>3175',
    'xsolla>3431',
    'xsolla>3679',
    'paymentwalloasis>alipay',
  ],
};

/**
 * @param {Array<{ ruleKey?: string, channelCode?: string, channelSubCode?: string }>} channels
 * @param {{ countryCode?: string, lang?: string }} opts
 */
export function filterChannelsByRules(channels = [], { countryCode = '', lang = 'en' } = {}) {
  const lang2 = String(lang || 'en').toLowerCase().slice(0, 2).toUpperCase();
  const country = String(countryCode || '').toUpperCase();
  const exactKey = `${country}-${lang2}`;
  const langOnlyKey = `-${lang2}`;

  let ruleList = SHOW_CHANNEL_RULES.default;
  if (SHOW_CHANNEL_RULES[exactKey]) ruleList = SHOW_CHANNEL_RULES[exactKey];
  else if (SHOW_CHANNEL_RULES[langOnlyKey]) ruleList = SHOW_CHANNEL_RULES[langOnlyKey];

  const ordered = [];
  ruleList.forEach((ruleKey) => {
    const hit = channels.find((ch) => channelRuleKey(ch) === ruleKey);
    if (hit) ordered.push(hit);
  });

  // 规则未命中任何渠道时，回退展示全部，避免空白页
  return ordered.length ? ordered : channels;
}

export function channelRuleKey(ch = {}) {
  if (ch.ruleKey) return ch.ruleKey;
  const code = ch.channelCode || '';
  const sub = ch.channelSubCode || '';
  return `${code}>${sub}`;
}
