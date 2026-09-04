/**
 * 风控/还款跳转与业务链接（对齐旧站 config.repaymentUrl）
 */

export function fillRepaymentUrl(template, {
  serverId = '',
  userId = '',
  gameCode = '',
  merchantId = '',
  platform = 'web',
} = {}) {
  return String(template || '')
    .replace(/@sid@/g, serverId || '')
    .replace(/@uid@/g, userId || '')
    .replace(/@gamecode@/g, gameCode || '')
    .replace(/@platform@/g, platform)
    .replace(/@merchant_id@/g, merchantId || '');
}

export function getRepaymentUrl(ctx = {}) {
  const tpl =
    import.meta.env.VITE_REPAYMENT_URL ||
    'https://sandbox-repayment.webpay.org/web/index.html?server_id=@sid@&user_id=@uid@&merchant_shop_code=@gamecode@&platform=@platform@&merchant_id=@merchant_id@';
  return fillRepaymentUrl(tpl, ctx);
}

export function getUnRepaymentTipUrl(ctx = {}) {
  const tpl =
    import.meta.env.VITE_UNREPAYMENT_TIP_URL ||
    'https://sandbox-repayment.webpay.org/web/tip.html?server_id=@sid@&user_id=@uid@&merchant_shop_code=@gamecode@&platform=@platform@&merchant_id=@merchant_id@';
  return fillRepaymentUrl(tpl, ctx);
}

/**
 * @returns {boolean} 是否已跳转
 */
export function jumpByAccessError(errorCode, ctx = {}) {
  if (errorCode === 'pay_reversal') {
    window.location.href = getRepaymentUrl(ctx);
    return true;
  }
  if (errorCode === 'forbidden_access_page' || errorCode === 'pay_not_reversal') {
    window.location.href = getUnRepaymentTipUrl(ctx);
    return true;
  }
  return false;
}

export const MDATA_APP_ID =
  import.meta.env.VITE_MDATA_APP_ID || '3065366221-topup';

export function bannerLinkFor(lang = 'en', slideIndex = 0) {
  if (slideIndex === 0) {
    const code = String(lang || 'en').slice(0, 2);
    return `https://popepoch-star.nex-wave-tech.com/${code}#recharge-page`;
  }
  return '';
}

/**
 * 活动导流弹窗目标站（对齐旧站 display_coupon_url1）
 * - 未配置：默认 popepoch-star（与旧 config 一致）
 * - 设为 '' / false / 0：关闭弹窗
 */
export function getDisplayCouponUrl1() {
  const v = import.meta.env.VITE_DISPLAY_COUPON_URL1;
  if (v === '' || v === '0' || v === 'false') return '';
  if (v == null || v === undefined) {
    return 'https://popepoch-star.nex-wave-tech.com';
  }
  return String(v).trim().replace(/\/+$/, '');
}

/** GO 跳转：display_coupon_url1/{lang} */
export function signInLotteryEventLink(lang = 'en') {
  const base = getDisplayCouponUrl1();
  if (!base) return '';
  const code = String(lang || 'en').toLowerCase().slice(0, 2) || 'en';
  return `${base}/${code}`;
}
