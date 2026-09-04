/** 步骤2 Mock：渠道 + 档位（mpopen 先选渠道） */

export const MOCK_CHANNELS = [
  { id: 'paypal', name: 'PayPal', logo: '', channelCode: 'paypal', channelSubCode: '', ruleKey: 'paypal>' },
  { id: 'stripe', name: 'Stripe', logo: '', channelCode: 'stripe', channelSubCode: '', ruleKey: 'stripe>' },
  { id: 'xsolla-google', name: 'Google Pay', logo: '', channelCode: 'xsolla', channelSubCode: '3175', ruleKey: 'xsolla>3175' },
  { id: 'xsolla-apple', name: 'Apple Pay', logo: '', channelCode: 'xsolla', channelSubCode: '3431', ruleKey: 'xsolla>3431' },
];

export const MOCK_PACKAGES = [
  {
    tierKey: 'pkg-099',
    label: '0.99',
    currency: 'USD',
    virtualGoods: '100',
    virtualGoodsLabel: 'Diamonds',
    virtualGoodsReward: '',
    objectUrl: '',
    eventLogo: '',
    channelIds: ['paypal', 'stripe', 'xsolla-google'],
    amountByChannel: {
      paypal: { amountId: 'amt-099-paypal', productId: 'normal.mpopen.99', redirectType: 'blank' },
      stripe: { amountId: 'amt-099-stripe', productId: 'normal.mpopen.99', redirectType: 'blank' },
      'xsolla-google': { amountId: 'amt-099-gpay', productId: 'normal.mpopen.99', redirectType: 'blank' },
    },
  },
  {
    tierKey: 'pkg-499',
    label: '4.99',
    currency: 'USD',
    virtualGoods: '499',
    virtualGoodsLabel: 'Diamonds',
    virtualGoodsReward: '25',
    bonusPercent: 5,
    objectUrl: '',
    eventLogo: '',
    channelIds: ['paypal', 'stripe', 'xsolla-apple'],
    amountByChannel: {
      paypal: { amountId: 'amt-499-paypal', productId: 'normal.mpopen.499', redirectType: 'blank' },
      stripe: { amountId: 'amt-499-stripe', productId: 'normal.mpopen.499', redirectType: 'blank' },
      'xsolla-apple': { amountId: 'amt-499-apple', productId: 'normal.mpopen.499', redirectType: 'blank' },
    },
  },
  {
    tierKey: 'pkg-999',
    label: '9.99',
    currency: 'USD',
    virtualGoods: '999',
    virtualGoodsLabel: 'Diamonds',
    virtualGoodsReward: '50',
    bonusPercent: 5,
    objectUrl: '',
    eventLogo: '',
    channelIds: ['paypal', 'stripe', 'xsolla-google'],
    amountByChannel: {
      paypal: { amountId: 'amt-999-paypal', productId: 'normal.mpopen.999', redirectType: 'blank' },
      stripe: { amountId: 'amt-999-stripe', productId: 'normal.mpopen.999', redirectType: 'blank' },
      'xsolla-google': { amountId: 'amt-999-gpay', productId: 'normal.mpopen.999', redirectType: 'blank' },
    },
  },
];

export function mockFetchRole(roleId) {
  if (!roleId || roleId === '000') {
    const err = new Error('ROLE_NOT_FOUND');
    err.code = 'ROLE_NOT_FOUND';
    return Promise.reject(err);
  }
  return Promise.resolve({
    role_id: roleId,
    role_name: `Hero-${String(roleId).slice(-4)}`,
    role_level: 12,
    player_id: '535048302600500',
    server_id: '1',
    server_name: 'S1',
  });
}

export function mockPlaceOrder() {
  const orderId = `MOCK-${Date.now()}`;
  return Promise.resolve({
    order_id: orderId,
    cashier_url: `/mock-cashier.html?oid=${encodeURIComponent(orderId)}`,
  });
}
