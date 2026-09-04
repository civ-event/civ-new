import { calcBonusPercent } from './calcBonusPercent';

/**
 * 把 package/list 的 result.data 转成页面 store 用的结构
 * @param {Array} channelRows - 接口 result.data（每个元素是一个支付渠道）
 * @returns {{ channels: Array, packages: Array }}
 */
export function adaptPackageList(channelRows = []) {
  const channels = [];
  const packageMap = new Map();

  for (const row of channelRows) {
    if (row.status !== 'Y') continue;

    const channelId = row.id;
    const diamondsLabel = row.merchant_shop_diamonds || 'Diamonds';

    channels.push({
      id: channelId,
      name: row.channel_show_name || row.channel_sub_name || row.channel_name,
      logo: row.channel_logo || row.logo_140_70 || row.logo_35_20 || '',
      redirectType: row.channel_redirect_type || 'blank',
      channelCode: row.channel_code,
      channelSubCode: row.channel_sub_code || '',
      // 与旧站 showChannelRules 对齐：channel_code>channel_sub_code
      ruleKey: `${row.channel_code || ''}>${row.channel_sub_code || ''}`,
    });

    const pkgList = row.package_list?.package || [];

    for (const pkg of pkgList) {
      if (pkg.status !== 'Y') continue;

      const tierKey = pkg.amount_product_id;

      if (!packageMap.has(tierKey)) {
        packageMap.set(tierKey, {
          tierKey,
          label: pkg.show_price || pkg.price,
          currency: pkg.show_currency || pkg.price_currency,
          virtualGoods: pkg.virtual_goods ?? '',
          virtualGoodsLabel: diamondsLabel,
          virtualGoodsReward: pkg.virtual_goods_reward ?? '',
          bonusPercent: calcBonusPercent(pkg.virtual_goods, pkg.virtual_goods_reward),
          objectUrl: pkg.dns_object_url || pkg.object_url || '',
          eventLogo: pkg.event_logo || '',
          channelIds: [],
          amountByChannel: {},
        });
      }

      const tier = packageMap.get(tierKey);

      if (!tier.objectUrl && (pkg.dns_object_url || pkg.object_url)) {
        tier.objectUrl = pkg.dns_object_url || pkg.object_url;
      }
      if (!tier.eventLogo && pkg.event_logo) {
        tier.eventLogo = pkg.event_logo;
      }

      if (!tier.channelIds.includes(channelId)) {
        tier.channelIds.push(channelId);
      }

      tier.amountByChannel[channelId] = {
        amountId: pkg.amount_id,
        productId: pkg.amount_product_id,
        redirectType: row.channel_redirect_type || 'blank',
        payPrice: pkg.pay_price,
        payCurrency: pkg.pay_currency,
      };
    }
  }

  const packages = [...packageMap.values()].sort(
    (a, b) => Number(a.label) - Number(b.label),
  );

  return { channels, packages };
}
